import { useState } from 'react'
import { team } from '../data/team'

// যেকোনো YouTube লিংক থেকে ১১ অক্ষরের ভিডিও আইডি বের করে
function getYouTubeId(url = '') {
  const m = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/
  )
  return m ? m[1] : ''
}

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="ml-1 h-8 w-8 fill-current">
    <path d="M8 5v14l11-7z" />
  </svg>
)

function VideoCard({ member, isPlaying, onPlay }) {
  const id = getYouTubeId(member.youtube)

  return (
    <article className="overflow-hidden rounded-2xl border-t-4 border-brand bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl">
      <div className="relative aspect-video bg-neutral-900">
        {!id ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-neutral-400">
            <PlayIcon />
            <span className="font-nav text-sm font-semibold uppercase tracking-wide">
              Video coming soon
            </span>
          </div>
        ) : isPlaying ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={`${member.name} – video`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={onPlay}
            aria-label={`Play video: ${member.name}`}
            className="group absolute inset-0"
          >
            <img
              src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand text-white shadow-lg ring-4 ring-white/40 transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-dark">
              <PlayIcon />
            </span>
          </button>
        )}
      </div>

      <div className="p-5 text-center">
        <h3 className="font-display text-2xl font-bold leading-tight">{member.name}</h3>
        {member.role && (
          <p className="mt-1 font-nav text-sm font-semibold uppercase tracking-wide text-brand">
            {member.role}
          </p>
        )}
      </div>
    </article>
  )
}

export default function Team() {
  const [current, setCurrent] = useState(null) // এখন কোন কার্ডের ভিডিও চলছে

  return (
    <section id="team" className="bg-soft py-16 md:py-20">
      <div className="mx-auto max-w-[1160px] px-6">
        <div className="mx-auto max-w-[40em] text-center">
          <h2 className="font-display text-[clamp(32px,4.4vw,46px)] font-bold uppercase leading-[1.05]">
            Meet our team
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 bg-brand" />
          <p className="mt-5 text-neutral-600">
            The people who answer your call, visit your home and install your door.
            Press play to hear from our team in their own words.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((m, i) => (
            <VideoCard
              key={i}
              member={m}
              isPlaying={current === i}
              onPlay={() => setCurrent(i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
