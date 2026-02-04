import { Soundscape, SoundCategory } from "@/types";

export const soundscapes: Soundscape[] = [
  {
    id: "sound-release",
    title: "Release / Discharge",
    category: "release",
    duration: 2,
    movementCue: "Shake out your hands and let tension leave through your fingertips.",
  },
  {
    id: "sound-soothe",
    title: "Soothe / Downshift",
    category: "soothe",
    duration: 3,
    movementCue: "Place one hand on your heart and breathe slowly.",
  },
  {
    id: "sound-ground",
    title: "Ground / Contain",
    category: "ground",
    duration: 2,
    movementCue: "Press your feet firmly into the floor and feel the earth beneath you.",
  },
  {
    id: "sound-activate",
    title: "Activate / Prepare",
    category: "activate",
    duration: 2,
    movementCue: "Stand tall, roll your shoulders back, and take an expansive breath.",
  },
  {
    id: "sound-neutral",
    title: "Neutral Focus",
    category: "neutral",
    duration: 3,
    movementCue: "Sit comfortably and let your gaze soften.",
  },
];

export const soundCategoryLabels: Record<SoundCategory, string> = {
  release: "Release / Discharge",
  soothe: "Soothe / Downshift",
  ground: "Ground / Contain",
  activate: "Activate / Prepare",
  neutral: "Neutral Focus",
};

export function getSoundscapeById(id: string): Soundscape | undefined {
  return soundscapes.find((s) => s.id === id);
}
