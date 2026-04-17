import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function haptic(pattern: number[] = [60]) {
  try { navigator.vibrate?.(pattern) } catch (_) {}
}

export function shareDestination(dest: { name: string; emoji: string; sub: string }) {
  const url = `${location.origin}${location.pathname}?dest=${encodeURIComponent(dest.name)}`
  if (navigator.share) {
    navigator.share({
      title: `✈️ 내 여행지: ${dest.name}`,
      text: `${dest.emoji} ${dest.name} (${dest.sub})\n어디 갈지 모르겠으면 뽑아봐!`,
      url,
    })
  } else {
    navigator.clipboard?.writeText(url)
  }
}
