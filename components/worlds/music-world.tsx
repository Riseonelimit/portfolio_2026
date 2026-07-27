import { Headphones, Music2 } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { WorldHeading } from "@/components/journey/world-heading";
import { FavoriteTracks } from "@/components/worlds/favorite-tracks";
import { WorldDoodles } from "@/components/worlds/world-doodles";

export function MusicWorld() {
  return (
    <section
      id="music"
      className="world world--music"
      data-world="music"
    >
      <div className="music-aurora" aria-hidden="true" />
      <div className="music-grid" aria-hidden="true" />
      <WorldDoodles variant="music" />

      <div className="music-intro section-shell">
        <WorldHeading
          number="04"
          eyebrow="Music"
          title={
            <>
              Soundtrack
              <br />
              for{" "}
              <span className="music-focus-word">
                focus.
                <span className="music-focus-word__bars" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
              </span>
            </>
          }
          summary="Five songs for focus, feeling, long roads, and the quieter hours between everything."
        />
        <Reveal className="music-vibe-note" delay={0.1}>
          <Headphones size={28} />
          <span>PRESS PLAY</span>
          <strong>FEEL<br />EVERYTHING</strong>
          <p>Pick a track below. Let the page breathe with it.</p>
        </Reveal>
      </div>

      <div className="listening-notes section-shell">
        <div className="listening-notes__heading">
          <Music2 size={21} />
          <span>FIVE ON REPEAT</span>
        </div>
        <Reveal>
          <FavoriteTracks />
        </Reveal>
      </div>
    </section>
  );
}
