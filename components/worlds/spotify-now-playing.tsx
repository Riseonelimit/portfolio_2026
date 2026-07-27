"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, AudioLines } from "lucide-react";

type SpotifyTrack = {
  title: string;
  artist?: string;
  album?: string;
  artwork?: string;
  url: string;
  progressMs: number;
  durationMs: number;
};

type SpotifyState = {
  configured: boolean;
  isPlaying: boolean;
  track: SpotifyTrack | null;
  favorites?: SpotifyTrack[];
  profileUrl?: string;
  unavailable?: boolean;
};

const initialState: SpotifyState = {
  configured: false,
  isPlaying: false,
  track: null,
};

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function SpotifyNowPlaying({
  profileUrl,
}: {
  profileUrl?: string;
}) {
  const [spotify, setSpotify] = useState<SpotifyState>(initialState);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;

    const loadPlayback = async () => {
      try {
        const response = await fetch(`${basePath}/api/spotify/now-playing`, {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Spotify playback is unavailable");
        }

        const playback = (await response.json()) as SpotifyState;
        if (active) {
          setSpotify(playback);
          setLoaded(true);
        }
      } catch {
        if (active) {
          setSpotify((current) => ({ ...current, unavailable: true }));
          setLoaded(true);
        }
      }
    };

    void loadPlayback();
    const interval = window.setInterval(loadPlayback, 30_000);

    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

  const progress = spotify.track?.durationMs
    ? Math.min(
        100,
        (spotify.track.progressMs / spotify.track.durationMs) * 100,
      )
    : 0;
  const resolvedProfileUrl = spotify.profileUrl ?? profileUrl;
  const playbackStatus = !loaded
    ? "Checking"
    : spotify.isPlaying
      ? "Playing now"
      : "Offline";

  return (
    <div className="spotify-now" aria-live="polite">
      <div className="spotify-now__top">
        <span>
          <AudioLines size={15} />
          Spotify
        </span>
        <span className={spotify.isPlaying ? "is-live" : ""}>
          {playbackStatus}
        </span>
      </div>

      {!loaded ? (
        <div className="spotify-now__empty">
          <strong>Checking the soundtrack…</strong>
        </div>
      ) : spotify.track ? (
        <div className="spotify-now__track">
          <div
            className="spotify-now__art"
            role="img"
            aria-label={`${spotify.track.title} artwork`}
            style={
              spotify.track.artwork
                ? { backgroundImage: `url("${spotify.track.artwork}")` }
                : undefined
            }
          />
          <div className="spotify-now__copy">
            <span>{spotify.isPlaying ? "Currently playing" : "Last track"}</span>
            <strong>{spotify.track.title}</strong>
            <p>{spotify.track.artist}</p>
            <div className="spotify-now__progress" aria-hidden="true">
              <i style={{ width: `${progress}%` }} />
            </div>
          </div>
          <a
            href={spotify.track.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${spotify.track.title} on Spotify`}
          >
            <ArrowUpRight size={18} />
          </a>
        </div>
      ) : (
        <div className="spotify-now__empty">
          <strong>
            Offline.
          </strong>
          <p>
            {spotify.configured
              ? "Nothing is playing right now."
              : "Spotify is not connected yet."}
          </p>
        </div>
      )}

      {resolvedProfileUrl ? (
        <a
          className="spotify-now__profile"
          href={resolvedProfileUrl}
          target="_blank"
          rel="noreferrer"
        >
          Open my Spotify <ArrowUpRight size={15} />
        </a>
      ) : null}

      {spotify.favorites?.length ? (
        <div className="spotify-favorites">
          <span>Most played · six months</span>
          <ol>
            {spotify.favorites.map((track, index) => (
              <li key={track.url}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <strong>{track.title}</strong>
                  <p>{track.artist}</p>
                </div>
                <a
                  href={track.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${track.title} on Spotify`}
                >
                  <ArrowUpRight size={15} />
                </a>
              </li>
            ))}
          </ol>
        </div>
      ) : null}
    </div>
  );
}
