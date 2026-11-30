import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  random,
} from "remotion";
import { LyricScene } from "./lyricsData";

interface SceneCardProps {
  scene: LyricScene;
}

export const SceneCard: React.FC<SceneCardProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Alight Motion Signature Exponential Elastic Spring Curve
  const enterSpring = spring({
    frame,
    fps,
    config: {
      damping: 12,
      mass: 0.35,
      stiffness: 320,
    },
  });

  const outroDuration = 12;
  const outroStart = Math.max(0, scene.durationInFrames - outroDuration);
  const outroProgress = interpolate(
    frame,
    [outroStart, scene.durationInFrames],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Velocity Pan & Directional Camera Shake on Beat Drops
  const isImpact = frame < 8;
  const amp = isImpact ? scene.cameraShakeIntensity * 1.6 : scene.cameraShakeIntensity * 0.25;
  const shakeX = (random(`shk-x-${scene.id}-${frame}`) - 0.5) * amp;
  const shakeY = (random(`shk-y-${scene.id}-${frame}`) - 0.5) * amp;

  // Alight Motion 3D Tilt & Glide
  const rotZ = interpolate(enterSpring, [0, 1], [-8, 0]) + Math.sin(frame / 12) * 1.5;
  const zoomFactor = scene.zoomDirection === "in"
    ? interpolate(frame, [0, scene.durationInFrames], [0.95, 1.15])
    : scene.zoomDirection === "out"
    ? interpolate(frame, [0, scene.durationInFrames], [1.2, 1.0])
    : interpolate(enterSpring, [0, 1], [0.8, 1.08]);

  const scale = zoomFactor * interpolate(outroProgress, [0, 1], [1, 1.35]);
  const opacity = interpolate(outroProgress, [0, 0.9], [1, 0]);

  // Chromatic Aberration RGB Split
  const chromaticShift = isImpact ? 14 : Math.sin(frame / 3.5) * 4;

  // White Impact Flash on scene cut
  const flashOpacity = frame < 4 ? 0.75 : frame < 7 ? 0.25 : 0;

  // Active word detection
  const currentWord = scene.words.find(
    (w) => frame >= w.startFrame && frame <= w.endFrame
  ) || scene.words[scene.words.length - 1];

  return (
    <div
      style={{
        width,
        height,
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Montserrat', 'Inter', -apple-system, sans-serif",
        transform: `translate3d(${shakeX}px, ${shakeY}px, 0px) rotate(${rotZ}deg) scale(${scale})`,
        opacity,
      }}
    >
      {/* Dynamic Glow Aura */}
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${scene.glowColor} 0%, transparent 70%)`,
          filter: "blur(110px)",
          pointerEvents: "none",
        }}
      />

      {/* Impact White Flash */}
      {flashOpacity > 0 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "#ffffff",
            opacity: flashOpacity,
            mixBlendMode: "screen",
            pointerEvents: "none",
            zIndex: 50,
          }}
        />
      )}

      {/* Decorative Anime HUD & Subtitle Header */}
      <div
        style={{
          position: "absolute",
          top: 140,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
        }}
      >
        <div
          style={{
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: "0.35em",
            color: scene.accentColor,
            textTransform: "uppercase",
            textShadow: `0 0 15px ${scene.glowColor}`,
          }}
        >
          {scene.subText}
        </div>
        <div
          style={{
            fontSize: 26,
            fontWeight: 400,
            letterSpacing: "0.2em",
            color: "rgba(255, 255, 255, 0.65)",
            fontFamily: "'Noto Sans JP', sans-serif",
          }}
        >
          {scene.japaneseText}
        </div>
      </div>

      {/* Kinetic Big Typography Block */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 40px",
          textAlign: "center",
          position: "relative",
          zIndex: 10,
        }}
      >
        {/* Kinetic Words Row */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
            gap: "16px 24px",
            maxWidth: 1000,
          }}
        >
          {scene.words.map((w, idx) => {
            const isWordActive = frame >= w.startFrame && frame <= w.endFrame;
            const hasWordPassed = frame > w.endFrame;

            const wordSpring = spring({
              frame: Math.max(0, frame - w.startFrame),
              fps,
              config: { damping: 10, mass: 0.3, stiffness: 350 },
            });

            const wordScale = isWordActive
              ? interpolate(wordSpring, [0, 1], [0.65, (w.scale || 1.15) * 1.12])
              : hasWordPassed
              ? 1.0
              : 0.85;

            const wordOpacity = isWordActive ? 1 : hasWordPassed ? 0.75 : 0.2;
            const wordColor = isWordActive
              ? (w.color || scene.accentColor)
              : hasWordPassed
              ? "#ffffff"
              : "rgba(255, 255, 255, 0.3)";

            return (
              <span
                key={idx}
                style={{
                  fontSize: 78,
                  fontWeight: 900,
                  letterSpacing: "-0.01em",
                  color: wordColor,
                  display: "inline-block",
                  transform: `scale(${wordScale})`,
                  opacity: wordOpacity,
                  textTransform: "uppercase",
                  transition: "color 0.1s ease",
                  textShadow: isWordActive
                    ? `0 0 35px ${w.color || scene.glowColor}, ${chromaticShift}px 0 0 rgba(239, 68, 68, 0.7), -${chromaticShift}px 0 0 rgba(59, 130, 246, 0.7)`
                    : "0 4px 12px rgba(0,0,0,0.8)",
                  WebkitTextStroke: isWordActive ? `1px ${w.color || scene.accentColor}` : "none",
                }}
              >
                {w.text}
              </span>
            );
          })}
        </div>

        {/* Primary Punch Line Glow Box */}
        <div
          style={{
            marginTop: 40,
            padding: "8px 28px",
            borderRadius: 30,
            border: `1.5px solid ${scene.accentColor}88`,
            background: `rgba(0, 0, 0, 0.65)`,
            backdropFilter: "blur(12px)",
            boxShadow: `0 0 25px ${scene.glowColor}`,
          }}
        >
          <span
            style={{
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: "0.25em",
              color: "#ffffff",
              textTransform: "uppercase",
            }}
          >
            {scene.primaryText}
          </span>
        </div>
      </div>

      {/* Bottom Alight Motion Audio Visualizer Waves */}
      <div
        style={{
          position: "absolute",
          bottom: 150,
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        {Array.from({ length: 22 }).map((_, i) => {
          const h = 10 + Math.abs(Math.sin(frame * 0.35 + i * 0.45)) * (isImpact ? 65 : 38);
          return (
            <div
              key={i}
              style={{
                width: 6,
                height: h,
                backgroundColor: i % 2 === 0 ? scene.accentColor : scene.secondaryColor,
                borderRadius: 4,
                boxShadow: `0 0 10px ${scene.accentColor}`,
                opacity: 0.85,
              }}
            />
          );
        })}
      </div>
    </div>
  );
};
