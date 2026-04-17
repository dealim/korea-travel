import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { destinationApi } from '@/lib/api'

export function useTags() {
  return useQuery({
    queryKey: ['tags'],
    queryFn: destinationApi.getTags,
    staleTime: Infinity,
  })
}

export function useRandom(tags: string[], exclude: number[]) {
  return useQuery({
    queryKey: ['random', tags, exclude],
    queryFn: () => destinationApi.getRandom(tags, exclude),
    enabled: false,   // 수동으로만 실행
    retry: false,
  })
}

export function useLike() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: destinationApi.like,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['random'] }),
  })
}
