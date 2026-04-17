import axios from 'axios'

const client = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
})

export interface Destination {
  id: number
  name: string
  emoji: string
  sub: string
  region: string
  tags: string[]
  likeCount: number
}

export const destinationApi = {
  getAll: () =>
    client.get<Destination[]>('/destinations').then(r => r.data),

  getRandom: (tags: string[] = [], exclude: number[] = []) =>
    client.get<Destination>('/destinations/random', {
      params: { tags: tags.join(','), exclude: exclude.join(',') },
    }).then(r => r.data),

  getTags: () =>
    client.get<string[]>('/destinations/tags').then(r => r.data),

  like: (id: number) =>
    client.post<Destination>(`/destinations/${id}/like`).then(r => r.data),
}
