"use client";

import { useState } from "react";
import { ArrowUpRight, AudioLines, Play } from "lucide-react";
import { favoriteTracks } from "@/data/content";

export function FavoriteTracks() {
  const [activeId, setActiveId] = useState<string>(
    favoriteTracks[0].spotifyId,
  );
  const activeTrack =
    favoriteTracks.find((track) => track.spotifyId === activeId) ??
    favoriteTracks[0];

  return (
    <div className="favorite-player">
      <div className="favorite-player__stage">
        <div className="favorite-player__meta">
          <span>
            <AudioLines size={15} />
            Now in focus
          </span>
          <span>{activeTrack.number} / 05</span>
        </div>

        <div className="favorite-player__copy" aria-live="polite">
          <span>{activeTrack.feeling}</span>
          <strong>{activeTrack.title}</strong>
          <p>{activeTrack.artist}</p>
        </div>

        <div className="favorite-player__wave" aria-hidden="true">
          {Array.from({ length: 24 }, (_, index) => (
            <i
              key={index}
              style={{
                "--wave-index": index,
                "--wave-height": `${24 + ((index * 29) % 70)}%`,
                "--wave-delay": `${index * -0.045}s`,
              } as React.CSSProperties}
            />
          ))}
        </div>

        <iframe
          key={activeTrack.spotifyId}
          title={`Play ${activeTrack.title} by ${activeTrack.artist}`}
          src={`https://open.spotify.com/embed/track/${activeTrack.spotifyId}?utm_source=generator&theme=0`}
          width="100%"
          height="152"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
        />
      </div>

      <ol className="favorite-track-list" aria-label="Anand's five favourite tracks">
        {favoriteTracks.map((track) => {
          const isActive = track.spotifyId === activeId;

          return (
            <li key={track.spotifyId}>
              <button
                type="button"
                className={isActive ? "is-active" : undefined}
                onClick={() => setActiveId(track.spotifyId)}
                aria-pressed={isActive}
              >
                <span>{track.number}</span>
                <span>
                  <strong>{track.title}</strong>
                  <small>{track.artist}</small>
                </span>
                <Play size={16} fill="currentColor" />
              </button>
              <a
                href={`https://open.spotify.com/track/${track.spotifyId}`}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${track.title} on Spotify`}
              >
                <ArrowUpRight size={15} />
              </a>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
