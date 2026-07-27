import { Music2 } from "lucide-react";
import { musicConnections } from "@/data/content";
import { Reveal } from "@/components/motion/reveal";
import { WorldHeading } from "@/components/journey/world-heading";
import { SpotifyNowPlaying } from "@/components/worlds/spotify-now-playing";

export function MusicWorld() {
  return (
    <section
      id="music"
      className="world world--music"
      data-world="music"
    >
      <div className="music-aurora" aria-hidden="true" />
      <div className="music-grid" aria-hidden="true" />

      <div className="music-intro section-shell">
        <WorldHeading
          number="04"
          eyebrow="Music"
          title={
            <>
              Soundtrack
              <br />
              for focus.
            </>
          }
          summary="Part of long builds, open roads, and the quieter hours between both."
        />
        <Reveal className="music-signal" delay={0.1}>
          <SpotifyNowPlaying
            profileUrl={process.env.NEXT_PUBLIC_SPOTIFY_PROFILE_URL}
          />
        </Reveal>
      </div>

      <div className="listening-notes section-shell">
        <div className="listening-notes__heading">
          <Music2 size={21} />
          <span>MUSIC + WORK</span>
        </div>
        <Reveal className="detail-table-wrap">
          <table className="detail-table detail-table--music">
            <thead>
              <tr>
                <th scope="col">Context</th>
                <th scope="col">Detail</th>
                <th scope="col">Connection</th>
              </tr>
            </thead>
            <tbody>
              {musicConnections.map((item) => (
                <tr key={`${item.context}-${item.detail}`}>
                  <td data-label="Context">{item.context}</td>
                  <td data-label="Detail">{item.detail}</td>
                  <td data-label="Connection">{item.meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  );
}
