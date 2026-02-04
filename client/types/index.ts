export type TimeBlock = "morning" | "focus" | "lunch" | "afternoon" | "endOfDay" | "offWork";

export type WorkdayStatus = "active" | "clockedOut";

export interface UserSettings {
  workStartTime: string;
  workEndTime: string;
  lunchStartTime: string;
  lunchDuration: number;
  language: "en" | "sv";
  companionModeEnabled: boolean;
  notificationsEnabled: boolean;
}

export interface Practice {
  id: string;
  title: string;
  duration: number;
  category: string;
  steps: string[];
  soundscapeId?: string;
}

export interface PracticeHistory {
  id: string;
  practiceId: string;
  practiceTitle: string;
  completedAt: string;
  duration: number;
}

export type SituationCategory = "social" | "regulation" | "boosting" | "soothing" | "resetting" | "sovereignty";

export interface Situation {
  id: string;
  title: string;
  category: SituationCategory;
  practiceId: string;
}

export type SoundCategory = "release" | "soothe" | "ground" | "activate" | "neutral";

export interface Soundscape {
  id: string;
  title: string;
  category: SoundCategory;
  duration: number;
  movementCue: string;
}

export type PhraseTone = "neutral" | "polite" | "firm" | "minimal";

export type PhraseCategory = "askingForTime" | "sayingNo" | "settingLimits" | "clarifyingExpectations" | "endingConversations";

export interface Phrase {
  id: string;
  category: PhraseCategory;
  textEn: string;
  textSv: string;
  tone: PhraseTone;
}
