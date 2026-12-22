import type { Channel } from '@/data/channel'

import { SectionTitle } from './SectionTitle'

const buttonClass =
  'rounded px-3 py-1.5 text-center font-display text-sm font-extrabold text-white uppercase hover:brightness-110 focus-visible:ring-2 focus-visible:ring-foreground focus-visible:outline-none'

export function ChannelCard({ channel }: { channel: Channel }) {
  return (
    <section>
      <SectionTitle accent=" canal" className="text-center md:text-left">
        O
      </SectionTitle>
      <div className="flex items-center gap-3 rounded-[10px] border border-[#26262a] bg-card p-3">
        <img
          src={channel.photo}
          alt={channel.name}
          width={160}
          height={160}
          className="size-14 flex-none rounded-full object-cover"
        />
        <div className="min-w-0 flex-1 text-xs text-muted-foreground">
          <p className="font-display text-xl leading-tight font-black text-foreground uppercase italic">
            {channel.name}
          </p>
          <p>Carros, projetos e o Ranking Dyno RS.</p>
        </div>
        <div className="flex flex-col gap-1.5">
          <a
            href={channel.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonClass} bg-[#d90000]`}
          >
            YouTube
          </a>
          <a
            href={channel.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonClass} bg-linear-45 from-[#c13584] to-[#6b3fb0]`}
          >
            Instagram
          </a>
        </div>
      </div>
      {channel.playlistId && (
        <iframe
          title="Playlist do evento no YouTube"
          src={`https://www.youtube-nocookie.com/embed/videoseries?list=${channel.playlistId}`}
          loading="lazy"
          allowFullScreen
          className="mt-3 aspect-video w-full rounded-[10px]"
        />
      )}
    </section>
  )
}
