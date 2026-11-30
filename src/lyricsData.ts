export interface WordCue {
  text: string;
  startFrame: number;
  endFrame: number;
  highlight?: boolean;
  color?: string;
  scale?: number;
}

export interface LyricScene {
  id: string;
  startFrame: number;
  durationInFrames: number;
  primaryText: string;
  japaneseText: string;
  subText?: string;
  words: WordCue[];
  characterTheme: "sylphiette" | "eris" | "roxy" | "rudeus";
  accentColor: string;
  secondaryColor: string;
  glowColor: string;
  cameraShakeIntensity: number;
  zoomDirection: "in" | "out" | "snap";
}

// 30 FPS Alight Motion Keyframe Choreography for "HER SONG BY JVKE" - Mushoku Tensei
// Exact 19 Seconds (570 Frames) matching the reference video audio
export const MUSHOKU_SCENES: LyricScene[] = [
  {
    id: "scene-1-alive",
    startFrame: 0,
    durationInFrames: 130, // 0.0s - 4.33s
    primaryText: "WITH YOU, I'M ALIVE",
    japaneseText: "あなたとなら、生きていける",
    subText: "MUSHOKU TENSEI // SYLPHIETTE",
    characterTheme: "sylphiette",
    accentColor: "#4ade80", // Sylphiette green
    secondaryColor: "#a7f3d0",
    glowColor: "rgba(74, 222, 128, 0.6)",
    cameraShakeIntensity: 8,
    zoomDirection: "in",
    words: [
      { text: "WITH", startFrame: 0, endFrame: 15 },
      { text: "YOU,", startFrame: 16, endFrame: 35, highlight: true, color: "#4ade80" },
      { text: "I'M", startFrame: 36, endFrame: 55 },
      { text: "ALIVE", startFrame: 56, endFrame: 125, highlight: true, color: "#38bdf8", scale: 1.3 },
    ],
  },
  {
    id: "scene-2-trust",
    startFrame: 130,
    durationInFrames: 95, // 4.33s - 7.5s
    primaryText: "TRIED TO TRUST, BUT IT BURNED ME",
    japaneseText: "信じようとしたが、身を焦がされた",
    subText: "THE DEAD END // ERIS BOREAS",
    characterTheme: "eris",
    accentColor: "#f43f5e", // Eris fiery crimson
    secondaryColor: "#fbcfe8",
    glowColor: "rgba(244, 63, 94, 0.7)",
    cameraShakeIntensity: 14,
    zoomDirection: "snap",
    words: [
      { text: "TRIED", startFrame: 0, endFrame: 16 },
      { text: "TO", startFrame: 17, endFrame: 28 },
      { text: "TRUST,", startFrame: 29, endFrame: 46, highlight: true, color: "#fb923c" },
      { text: "BURNED", startFrame: 47, endFrame: 70, highlight: true, color: "#f43f5e", scale: 1.25 },
      { text: "ME", startFrame: 71, endFrame: 90 },
    ],
  },
  {
    id: "scene-3-slowly",
    startFrame: 225,
    durationInFrames: 120, // 7.5s - 11.5s
    primaryText: "I DIDN'T KNOW WHAT I WAS LOOKING FOR",
    japaneseText: "何を探していたのかすら分からなかった",
    subText: "WATER GODDESS // ROXY MIGURDIA",
    characterTheme: "roxy",
    accentColor: "#a855f7", // Roxy mystic purple
    secondaryColor: "#e9d5ff",
    glowColor: "rgba(168, 85, 247, 0.7)",
    cameraShakeIntensity: 10,
    zoomDirection: "out",
    words: [
      { text: "I DIDN'T", startFrame: 0, endFrame: 25 },
      { text: "KNOW", startFrame: 26, endFrame: 50 },
      { text: "WHAT", startFrame: 51, endFrame: 68 },
      { text: "LOOKING", startFrame: 69, endFrame: 92, highlight: true, color: "#c084fc" },
      { text: "FOR", startFrame: 93, endFrame: 115, highlight: true, color: "#38bdf8" },
    ],
  },
  {
    id: "scene-4-found-her",
    startFrame: 345,
    durationInFrames: 225, // 11.5s - 19.0s (Climax / Beat Drop)
    primaryText: "'TIL I FOUND HER",
    japaneseText: "彼女を見つけるまでは",
    subText: "SECOND CHANCE // RUDEUS GREYRAT",
    characterTheme: "rudeus",
    accentColor: "#38bdf8", // Rudeus mana sky blue & gold
    secondaryColor: "#facc15",
    glowColor: "rgba(56, 189, 248, 0.85)",
    cameraShakeIntensity: 22,
    zoomDirection: "snap",
    words: [
      { text: "'TIL", startFrame: 0, endFrame: 25, highlight: false },
      { text: "I", startFrame: 26, endFrame: 55, highlight: false },
      { text: "FOUND", startFrame: 56, endFrame: 95, highlight: true, color: "#facc15", scale: 1.35 },
      { text: "HER.", startFrame: 96, endFrame: 215, highlight: true, color: "#38bdf8", scale: 1.5 },
    ],
  },
];

export const TOTAL_DURATION_FRAMES = 570; // 19 seconds @ 30 FPS
