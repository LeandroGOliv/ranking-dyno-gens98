export interface Channel {
  name: string
  youtubeUrl: string
  instagramUrl: string
  photo: string
  /** YouTube playlist of the event; embedded on the home page when set. */
  playlistId?: string
}

export const channel: Channel = {
  name: 'Gens98',
  youtubeUrl: 'https://www.youtube.com/@Gens_98',
  instagramUrl: 'https://www.instagram.com/gens_98/',
  photo: '/channel.jpg',
}
