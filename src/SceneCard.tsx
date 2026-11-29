import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  random,
  Img,
  staticFile,
} from "remotion";
import { LyricScene } from "./lyricsData";

interface SceneCardProps {
  scene: LyricScene;
}

export const SceneCard: React.FC<SceneCardProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Snappy Alight Motion Exponential Elastic Spring
  const punchSpring = spring({
    frame,
    fps,
    config: {
      damping: 10,
      mass: 0.35,
      stiffness: 300,
    },
  });

  const outroDuration = 10;
  const outroStart = Math.max(0, scene.durationInFrames - outroDuration);
  const outroProgress = interpolate(
    frame,
    [outroStart, scene.durationInFrames],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Alight Motion Signature Zoom Pulse & Directional Shake
  const isBeatDrop = frame < 8;
  const shakeAmp = isBeatDrop ? 18 : 2.5;
  const shakeX = (random(`shk-x-${frame}`) - 0.5) * shakeAmp;
  const shakeY = (random(`shk-y-${frame}`) - 0.5) * shakeAmp;

  // 3D Motion Drift
  const rotateZ = interpolate(punchSpring, [0, 1], [-10, 0]) + Math.sin(frame / 14) * 2;
  const scale = interpolate(punchSpring, [0, 1], [0.45, 1]) * interpolate(frame, [0, scene.durationInFrames], [1, 1.22]) * interpolate(outroProgress, [0, 1], [1, 1.45]);

  // RGB Split / Chromatic Aberration
  const chromaticOffset = isBeatDrop ? 12 : Math.sin(frame / 4) * 3.5;

  // Film Strobe / Flash Cut
  const flashOpacity = frame < 4 ? 0.75 : 0;

  // Audio Equalizer Waveform Simulation
  const eqBars = Array.from({ length: 16 }).map((_, i) => {
    const h = 12 + Math.abs(Math.sin(frame * 0.3 + i * 0.5)) * (isBeatDrop ? 70 : 45);
    return { id: i, h };
  });

  return (
    <div
      style={{
        width,
        height,
        position: "relative",
        backgroundColor: "#030206",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Inter', -apple-system, sans-serif",
      }}
    >
      {/* Background Anime Sky Texture with Zoom */}
      <div
        style={{
          position: "absolute",
          inset: -60,
          transform: `scale(${1.15 + (frame / scene.durationInFrames) * 0.15})`,
          filter: "brightness(0.35) contrast(1.3) blur(2px)",
        }}
      >
        <Img src={staticFile("bg_stars.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>

      {/* Atmospheric Radial Color Wash */}
      <div
        style={{
          position: "absolute",
          width: 850,
          height: 850,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${scene.accentColor}35 0%, transparent 70%)`,
          filter: "blur(90px)",
          pointerEvents: "none",
        }}
      />

      {/* Retro VHS Scanlines */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 4px)",
          pointerEvents: "none",
          opacity: 0.65,
          zIndex: 30,
        }}
      />

      {/* Vignette Border */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.9) 100%)",
          pointerEvents: "none",
          zIndex: 25,
        }}
      />

      {/* White Beat Flash */}
      {flashOpacity > 0 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "#ffffff",
            opacity: flashOpacity,
            zIndex: 40,
            pointerEvents: "none",
          }}
        />
      )}

      {/* Top HUD: Anime Season Watermark */}
      <div
        style={{
          position: "absolute",
          top: 64,
          left: 60,
          right: 60,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          zIndex: 35,
          fontSize: 16,
          fontWeight: 700,
          letterSpacing: "0.2em",
          color: "rgba(255, 255, 255, 0.6)",
        }}
      >
        <span style={{ color: scene.accentColor }}>✦ {scene.subText} ✦</span>
        <span style={{ fontFamily: "monospace", fontSize: 13, color: "#94a3b8" }}>
          REC [00:{Math.floor(frame / fps).toString().padStart(2, "0")}]
        </span>
      </div>

      {/* Central 3D Typography Stage */}
      <div
        style={{
          position: "relative",
          zIndex: 20,
          transform: `translate3d(${shakeX}px, ${shakeY}px, 0) scale(${scale}) rotateZ(${rotateZ}deg)`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "0 40px",
        }}
      >
        {/* Japanese Subtitle Kana Header */}
        <div
          style={{
            fontSize: 24,
            fontWeight: 800,
            letterSpacing: "0.3em",
            color: "rgba(255, 255, 255, 0.8)",
            marginBottom: 20,
            textShadow: `0 0 15px ${scene.accentColor}`,
          }}
        >
          {scene.japaneseText}
        </div>

        {/* Word Matrix with Alight Motion Stagger Pop */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
            gap: "18px 26px",
            maxWidth: 1000,
          }}
        >
          {scene.words.map((word, wIdx) => {
            const isWordActive = frame >= word.startFrame;
            const wSpring = spring({
              frame: Math.max(0, frame - word.startFrame),
              fps,
              config: { damping: 9, mass: 0.28, stiffness: 350 },
            });

            const wScale = isWordActive
              ? interpolate(wSpring, [0, 1], [0.2, word.highlight ? 1.25 : 1.05])
              : 0;
            const wOpacity = isWordActive ? interpolate(wSpring, [0, 1], [0, 1]) : 0;
            const glow = word.color || scene.accentColor;

            return (
              <div
                key={wIdx}
                style={{
                  position: "relative",
                  display: "inline-block",
                  transform: `scale(${wScale})`,
                  opacity: wOpacity,
                }}
              >
                {/* Chromatic Red Shadow (Alight Motion Glitch) */}
                {word.highlight && (
                  <span
                    style={{
                      position: "absolute",
                      left: chromaticOffset,
                      top: 0,
                      fontSize: 88,
                      fontWeight: 900,
                      letterSpacing: "-0.04em",
                      color: "#f43f5e",
                      opacity: 0.75,
                      filter: "blur(1.5px)",
                      userSelect: "none",
                      pointerEvents: "none",
                    }}
                  >
                    {word.text}
                  </span>
                )}

                {/* Chromatic Cyan Shadow */}
                {word.highlight && (
                  <span
                    style={{
                      position: "absolute",
                      left: -chromaticOffset,
                      top: 0,
                      fontSize: 88,
                      fontWeight: 900,
                      letterSpacing: "-0.04em",
                      color: "#38bdf8",
                      opacity: 0.75,
                      filter: "blur(1.5px)",
                      userSelect: "none",
                      pointerEvents: "none",
                    }}
                  >
                    {word.text}
                  </span>
                )}

                {/* Main Crisp Letter Layer */}
                <span
                  style={{
                    position: "relative",
                    fontSize: word.highlight ? 88 : 74,
                    fontWeight: 900,
                    letterSpacing: "-0.04em",
                    textTransform: "uppercase",
                    color: word.highlight ? "#ffffff" : "#cbd5e1",
                    textShadow: word.highlight
                      ? `0 0 25px ${glow}, 0 0 55px ${glow}, 0 0 110px ${glow}`
                      : "0 10px 30px rgba(0,0,0,0.9)",
                    WebkitTextStroke: word.highlight ? `2.5px ${glow}` : "none",
                  }}
                >
                  {word.text}
                </span>
              </div>
            );
          })}
        </div>

        {/* Dynamic Energy Divider */}
        <div
          style={{
            marginTop: 44,
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div style={{ width: 80, height: 3, background: `linear-gradient(90deg, transparent, ${scene.accentColor})` }} />
          <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: scene.accentColor, boxShadow: `0 0 15px ${scene.accentColor}` }} />
          <div style={{ width: 80, height: 3, background: `linear-gradient(90deg, ${scene.accentColor}, transparent)` }} />
        </div>
      </div>

      {/* Bottom Audio Spectrum Bars */}
      <div
        style={{
          position: "absolute",
          bottom: 80,
          display: "flex",
          alignItems: "flex-end",
          gap: 6,
          zIndex: 35,
        }}
      >
        {eqBars.map((bar) => (
          <div
            key={bar.id}
            style={{
              width: 5,
              height: bar.h,
              borderRadius: 3,
              background: `linear-gradient(to top, ${scene.accentColor} 0%, #ffffff 100%)`,
              boxShadow: `0 0 10px ${scene.accentColor}`,
            }}
          />
        ))}
      </div>
    </div>
  );
};
