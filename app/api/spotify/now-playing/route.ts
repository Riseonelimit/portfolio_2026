import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-static";

type SpotifyItem = {
  type: "track" | "episode";
  name: string;
  duration_ms: number;
  external_urls: { spotify: string };
  artists?: Array<{ name: string }>;
  album?: {
    name: string;
    images: Array<{ url: string; width: number; height: number }>;
  };
  show?: {
    name: string;
    images: Array<{ url: string; width: number; height: number }>;
  };
};

type SpotifyPlayback = {
  is_playing: boolean;
  progress_ms: number | null;
  item: SpotifyItem | null;
};

function serializeTrack(item: SpotifyItem, progressMs = 0) {
  const artwork =
    item.type === "track"
      ? item.album?.images[0]?.url
      : item.show?.images[0]?.url;

  return {
    title: item.name,
    artist:
      item.type === "track"
        ? item.artists?.map((artist) => artist.name).join(", ")
        : item.show?.name,
    album: item.type === "track" ? item.album?.name : item.show?.name,
    artwork,
    url: item.external_urls.spotify,
    progressMs,
    durationMs: item.duration_ms,
  };
}

export async function GET() {
  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
  const refreshToken = process.env.SPOTIFY_REFRESH_TOKEN;

  if (!clientId || !clientSecret || !refreshToken) {
    return NextResponse.json(
      { configured: false, isPlaying: false, track: null },
      { headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    const tokenResponse = await fetch("https://accounts.spotify.com/api/token", {
      method: "POST",
      headers: {
        Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString("base64")}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        grant_type: "refresh_token",
        refresh_token: refreshToken,
      }),
      cache: "no-store",
    });

    if (!tokenResponse.ok) {
      throw new Error(`Spotify token request failed: ${tokenResponse.status}`);
    }

    const token = (await tokenResponse.json()) as { access_token: string };
    const authorization = { Authorization: `Bearer ${token.access_token}` };
    const [playbackResponse, favoritesResponse, profileResponse] =
      await Promise.all([
      fetch("https://api.spotify.com/v1/me/player/currently-playing", {
        headers: authorization,
        cache: "no-store",
      }),
      fetch(
        "https://api.spotify.com/v1/me/top/tracks?limit=4&time_range=medium_term",
        {
          headers: authorization,
          cache: "no-store",
        },
      ),
      fetch("https://api.spotify.com/v1/me", {
        headers: authorization,
        cache: "no-store",
      }),
    ]);

    const favorites = favoritesResponse.ok
      ? (
          (await favoritesResponse.json()) as {
            items: SpotifyItem[];
          }
        ).items.map((item) => serializeTrack(item))
      : [];
    const profileUrl = profileResponse.ok
      ? (
          (await profileResponse.json()) as {
            external_urls?: { spotify?: string };
          }
        ).external_urls?.spotify
      : undefined;

    if (playbackResponse.status === 204) {
      return NextResponse.json(
        {
          configured: true,
          isPlaying: false,
          track: null,
          favorites,
          profileUrl,
        },
        { headers: { "Cache-Control": "no-store" } },
      );
    }

    if (!playbackResponse.ok) {
      throw new Error(
        `Spotify playback request failed: ${playbackResponse.status}`,
      );
    }

    const playback = (await playbackResponse.json()) as SpotifyPlayback;
    const item = playback.item;

    return NextResponse.json(
      {
        configured: true,
        isPlaying: playback.is_playing,
        track: item ? serializeTrack(item, playback.progress_ms ?? 0) : null,
        favorites,
        profileUrl,
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return NextResponse.json(
      {
        configured: true,
        isPlaying: false,
        track: null,
        favorites: [],
        unavailable: true,
      },
      {
        status: 502,
        headers: { "Cache-Control": "no-store" },
      },
    );
  }
}
