import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  Video,
  staticFile,
} from "remotion";
import { MUSHOKU_SCENES } from "./lyricsData";
import { SceneCard } from "./SceneCard";

export const TypographyAnimation: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#02040a" }}>
      {/* Background Anime Edit B-Roll Video Layer (Muted, dynamic loop) */}
      <AbsoluteFill style={{ opacity: 0.35, filter: "contrast(1.25) saturate(1.4) blur(1px)", transform: "scale(1.08)" }}>
        <Video
          src={staticFile("ref_clip.mp4")}
          muted
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </AbsoluteFill>

      {/* Dark Vignette Overlay for Crisp Typography Contrast */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(3, 7, 18, 0.45) 0%, rgba(2, 6, 23, 0.95) 90%)",
          mixBlendMode: "multiply",
        }}
      />

      {/* Synchronized Exact Audio Track (JVKE - Her) */}
      <Audio src={staticFile("her_song.webm")} />

      {/* Dynamic Keyframed Typography Sequences */}
      {MUSHOKU_SCENES.map((scene) => (
        <Sequence
          key={scene.id}
          from={scene.startFrame}
          durationInFrames={scene.durationInFrames}
        >
          <SceneCard scene={scene} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
