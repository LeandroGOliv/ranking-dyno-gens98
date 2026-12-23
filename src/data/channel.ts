export interface Channel {
  name: string
  youtubeUrl: string
  instagramUrl: string
  photo: string
  /** YouTube playlist with the event's videos. */
  playlistUrl: string
  /** Id of a YouTube playlist to embed on the home page; optional. */
  playlistId?: string
}

export const channel: Channel = {
  name: 'Gens98',
  youtubeUrl: 'https://www.youtube.com/@Gens_98',
  instagramUrl: 'https://www.instagram.com/gens_98/',
  playlistUrl: 'https://www.youtube.com/playlist?list=PLMIJz3RSdTonRZwYH-uoBvgYQ63udHe3Y',
  photo: '/channel.jpg',
}
