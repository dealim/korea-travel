import { useState, useCallback } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import * as Toast from '@radix-ui/react-toast'
import { TravelCard } from '@/components/TravelCard'
import { FilterChips } from '@/components/FilterChips'
import { useTags, useLike } from '@/hooks/useDestinations'
import { destinationApi, type Destination } from '@/lib/api'
import { haptic, shareDestination } from '@/lib/utils'
import '@/styles/globals.css'

const queryClient = new QueryClient()

function App() {
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [exclude, setExclude] = useState<number[]>([])
  const [current, setCurrent] = useState<Destination | null>(null)
  const [history, setHistory] = useState<Destination[]>([])
  const [isFlipping, setIsFlipping] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [toast, setToast] = useState('')

  const { data: tags = [] } = useTags()
  const { mutate: like } = useLike()

  const spin = useCallback(async () => {
    if (isLoading) return
    haptic([50, 30, 80])
    setIsFlipping(true)
    setIsLoading(true)
    try {
      const dest = await destinationApi.getRandom(selectedTags, exclude)
      setTimeout(() => {
        setCurrent(dest)
        setHistory(prev => [dest, ...prev].slice(0, 12))
        setExclude(prev => [...prev, dest.id])
        haptic([100])
        setIsFlipping(false)
        setIsLoading(false)
      }, 400)
    } catch {
      setIsFlipping(false)
      setIsLoading(false)
      setToast('더 이상 뽑을 여행지가 없어요!')
    }
  }, [isLoading, selectedTags, exclude])

  const handleShare = () => {
    if (!current) return
    shareDestination(current)
    setToast('🔗 링크 복사됨!')
  }

  const handleLike = () => {
    if (!current) return
    like(current.id)
  }

  return (
    <Toast.Provider swipeDirection="right">
      <div className="flex flex-col items-center justify-center min-h-screen px-6 py-10">
        <h1 className="text-3xl font-extrabold mb-2 tracking-tight">🗺️ 한국 여행 뽑기</h1>
        <p className="text-sm text-slate-400 mb-8">어디로 떠날지 모르겠다면? 운명에 맡겨봐요!</p>

        <FilterChips tags={tags} selected={selectedTags} onChange={setSelectedTags} />

        <div className="my-9">
          <TravelCard
            destination={current}
            isFlipping={isFlipping}
            onShare={handleShare}
            onLike={handleLike}
          />
        </div>

        <button
          onClick={spin}
          disabled={isLoading}
          className="px-12 py-4 rounded-2xl text-lg font-bold disabled:opacity-60 disabled:cursor-not-allowed transition-all hover:-translate-y-0.5 active:translate-y-0"
          style={{ background: 'linear-gradient(135deg,#e94560,#c62a47)', boxShadow: '0 8px 30px rgba(233,69,96,0.45)' }}
        >
          ✈️ 뽑기!
        </button>

        {history.length > 0 && (
          <>
            <p className="mt-10 text-xs text-slate-500 uppercase tracking-widest mb-3">최근 뽑힌 여행지</p>
            <div className="flex flex-wrap gap-2 justify-center max-w-2xl">
              {history.map((d, i) => (
                <span key={i} className="px-3 py-1 rounded-full bg-white/8 text-xs text-slate-400">
                  {d.emoji} {d.name}
                </span>
              ))}
            </div>
            <button
              onClick={() => { setHistory([]); setExclude([]) }}
              className="mt-3 text-xs text-slate-600 border border-white/10 px-4 py-1 rounded-full hover:border-red-400 hover:text-red-400 transition-colors"
            >
              기록 지우기
            </button>
          </>
        )}
      </div>

      <Toast.Root
        open={!!toast}
        onOpenChange={open => !open && setToast('')}
        className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-white/15 backdrop-blur-md text-white px-5 py-2.5 rounded-full text-sm"
      >
        <Toast.Description>{toast}</Toast.Description>
      </Toast.Root>
      <Toast.Viewport />
    </Toast.Provider>
  )
}

export default function Root() {
  return (
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  )
}
