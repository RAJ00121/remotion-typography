export interface WordCue {
  text: string;
  startFrame: number;
  endFrame: number;
  highlight?: boolean;
  color?: string;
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
}

// 30 FPS Alight Motion Keyframe Choreography for Mushoku Tensei Emotional Edit
export const MUSHOKU_SCENES: LyricScene[] = [
  {
    id: "scene-1",
    startFrame: 0,
    durationInFrames: 75,
    primaryText: "SHE WAS MY WHOLE WORLD",
    japaneseText: "彼女は私の全世界だった",
    subText: "MUSHOKU TENSEI // SYLPHIETTE",
    words: [
      { text: "SHE", startFrame: 5, endFrame: 22, highlight: true, color: "#4ade80" },
      { text: "WAS", startFrame: 23, endFrame: 38 },
      { text: "MY", startFrame: 39, endFrame: 50 },
      { text: "WORLD", startFrame: 51, endFrame: 72, highlight: true, color: "#38bdf8" },
    ],
    characterTheme: "sylphiette",
    accentColor: "#4ade80",
  },
  {
    id: "scene-2",
    startFrame: 75,
    durationInFrames: 80,
    primaryText: "THROUGH ASHES AND STORM",
    japaneseText: "灰と嵐を抜けて",
    subText: "TELEPORTATION INCIDENT",
    words: [
      { text: "THROUGH", startFrame: 5, endFrame: 26 },
      { text: "ASHES", startFrame: 27, endFrame: 52, highlight: true, color: "#f43f5e" },
      { text: "AND", startFrame: 53, endFrame: 62 },
      { text: "STORM", startFrame: 63, endFrame: 78, highlight: true, color: "#fb923c" },
    ],
    characterTheme: "eris",
    accentColor: "#f43f5e",
  },
  {
    id: "scene-3",
    startFrame: 155,
    durationInFrames: 95,
    primaryText: "I STILL HEAR HER VOICE",
    japaneseText: "今も彼女の声が聞こえる",
    subText: "MEMORIES OF FITTOA",
    words: [
      { text: "I STILL", startFrame: 6, endFrame: 28 },
      { text: "HEAR", startFrame: 29, endFrame: 55, highlight: true, color: "#a855f7" },
      { text: "HER", startFrame: 56, endFrame: 70 },
      { text: "VOICE", startFrame: 71, endFrame: 92, highlight: true, color: "#ec4899" },
    ],
    characterTheme: "roxy",
    accentColor: "#a855f7",
  },
  {
    id: "scene-4",
    startFrame: 250,
    durationInFrames: 110,
    primaryText: "THIS SECOND CHANCE AT LIFE",
    japaneseText: "この二度目の人生で",
    subText: "RUDEUS GREYRAT",
    words: [
      { text: "THIS", startFrame: 5, endFrame: 25 },
      { text: "SECOND", startFrame: 26, endFrame: 55, highlight: true, color: "#facc15" },
      { text: "CHANCE", startFrame: 56, endFrame: 82, highlight: true, color: "#38bdf8" },
      { text: "TO LOVE", startFrame: 83, endFrame: 105, highlight: true, color: "#10b981" },
    ],
    characterTheme: "rudeus",
    accentColor: "#38bdf8",
  }
];

export const TOTAL_DURATION_FRAMES = 360; // 12 seconds hyper-condensed viral edit
