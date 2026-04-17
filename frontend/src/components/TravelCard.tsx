import * as Tooltip from '@radix-ui/react-tooltip'
import { Destination } from '@/lib/api'
import { cn } from '@/lib/utils'

interface Props {
  destination: Destination | null
  isFlipping: boolean
  onShare: () => void
  onLike: () => void
}

export function TravelCard({ destination, isFlipping, onShare, onLike }: Props) {
  return (
    <Tooltip.Provider>
      <div className="w-80 h-48" style={{ perspective: '1000px' }}>
        <div
          className={cn(
            'card-flip w-full h-full relative rounded-2xl',
            isFlipping && 'shaking',
          )}
        >
          {destination ? (
            <div
              className="absolute inset-0 rounded-2xl flex flex-col items-center justify-center p-5"
              style={{
                background: 'linear-gradient(135deg, #e94560, #c62a47)',
                boxShadow: '0 20px 60px rgba(233,69,96,0.4)',
              }}
            >
              <span className="text-5xl mb-2">{destination.emoji}</span>
              <span className="text-2xl font-extrabold tracking-tight">{destination.name}</span>
              <span className="text-sm text-white/80 mt-1">{destination.sub}</span>
              <span className="mt-2 px-3 py-0.5 rounded-full bg-black/20 text-xs">
                {destination.tags.join(' · ')}
              </span>
              <div className="mt-3 flex gap-2">
                <Tooltip.Root>
                  <Tooltip.Trigger asChild>
                    <button
                      onClick={onShare}
                      className="px-3 py-1 rounded-full border border-white/40 bg-white/15 text-xs hover:bg-white/25 transition-colors"
                    >
                      📤 공유
                    </button>
                  </Tooltip.Trigger>
                  <Tooltip.Portal>
                    <Tooltip.Content className="bg-black/80 text-white text-xs px-2 py-1 rounded">
                      링크 복사 또는 공유
                      <Tooltip.Arrow className="fill-black/80" />
                    </Tooltip.Content>
                  </Tooltip.Portal>
                </Tooltip.Root>
                <button
                  onClick={onLike}
                  className="px-3 py-1 rounded-full border border-white/40 bg-white/15 text-xs hover:bg-white/25 transition-colors"
                >
                  ❤️ {destination.likeCount}
                </button>
              </div>
            </div>
          ) : (
            <div className="absolute inset-0 rounded-2xl flex flex-col items-center justify-center border-2 border-dashed border-white/20 bg-white/5">
              <span className="text-4xl opacity-40">🎲</span>
              <span className="text-sm text-white/40 mt-3">버튼을 눌러 여행지를 뽑아봐요!</span>
            </div>
          )}
        </div>
      </div>
    </Tooltip.Provider>
  )
}
