import { Phrase, PhraseCategory, PhraseTone } from "@/types";

export const phrases: Phrase[] = [
  {
    id: "phrase-1",
    category: "askingForTime",
    textEn: "I need some time to think about this.",
    textSv: "Jag behöver lite tid att tänka på det här.",
    tone: "neutral",
  },
  {
    id: "phrase-2",
    category: "askingForTime",
    textEn: "Could I get back to you on this tomorrow?",
    textSv: "Kan jag återkomma om det här imorgon?",
    tone: "polite",
  },
  {
    id: "phrase-3",
    category: "askingForTime",
    textEn: "I'll need more time before I can commit.",
    textSv: "Jag behöver mer tid innan jag kan bestämma mig.",
    tone: "firm",
  },
  {
    id: "phrase-4",
    category: "askingForTime",
    textEn: "Later.",
    textSv: "Senare.",
    tone: "minimal",
  },
  
  {
    id: "phrase-5",
    category: "sayingNo",
    textEn: "That doesn't work for me right now.",
    textSv: "Det funkar inte för mig just nu.",
    tone: "neutral",
  },
  {
    id: "phrase-6",
    category: "sayingNo",
    textEn: "Thank you for thinking of me, but I'll have to pass.",
    textSv: "Tack för att du tänkte på mig, men jag måste tacka nej.",
    tone: "polite",
  },
  {
    id: "phrase-7",
    category: "sayingNo",
    textEn: "No, I can't take that on.",
    textSv: "Nej, jag kan inte ta på mig det.",
    tone: "firm",
  },
  {
    id: "phrase-8",
    category: "sayingNo",
    textEn: "No.",
    textSv: "Nej.",
    tone: "minimal",
  },
  
  {
    id: "phrase-9",
    category: "settingLimits",
    textEn: "I'm not available after 5pm.",
    textSv: "Jag är inte tillgänglig efter kl 17.",
    tone: "neutral",
  },
  {
    id: "phrase-10",
    category: "settingLimits",
    textEn: "I'd prefer to keep work within office hours.",
    textSv: "Jag föredrar att hålla jobbet inom kontorstid.",
    tone: "polite",
  },
  {
    id: "phrase-11",
    category: "settingLimits",
    textEn: "That's outside my role.",
    textSv: "Det ligger utanför min roll.",
    tone: "firm",
  },
  {
    id: "phrase-12",
    category: "settingLimits",
    textEn: "Not my responsibility.",
    textSv: "Inte mitt ansvar.",
    tone: "minimal",
  },
  
  {
    id: "phrase-13",
    category: "clarifyingExpectations",
    textEn: "What exactly do you need from me?",
    textSv: "Vad exakt behöver du från mig?",
    tone: "neutral",
  },
  {
    id: "phrase-14",
    category: "clarifyingExpectations",
    textEn: "Could you help me understand the priority here?",
    textSv: "Kan du hjälpa mig förstå prioriteringen här?",
    tone: "polite",
  },
  {
    id: "phrase-15",
    category: "clarifyingExpectations",
    textEn: "I need clearer expectations before I proceed.",
    textSv: "Jag behöver tydligare förväntningar innan jag går vidare.",
    tone: "firm",
  },
  {
    id: "phrase-16",
    category: "clarifyingExpectations",
    textEn: "Unclear.",
    textSv: "Oklart.",
    tone: "minimal",
  },
  
  {
    id: "phrase-17",
    category: "endingConversations",
    textEn: "I need to get back to my work now.",
    textSv: "Jag måste återgå till mitt arbete nu.",
    tone: "neutral",
  },
  {
    id: "phrase-18",
    category: "endingConversations",
    textEn: "Let's continue this another time.",
    textSv: "Låt oss fortsätta det här en annan gång.",
    tone: "polite",
  },
  {
    id: "phrase-19",
    category: "endingConversations",
    textEn: "I'm going to stop you there.",
    textSv: "Jag måste avbryta dig där.",
    tone: "firm",
  },
  {
    id: "phrase-20",
    category: "endingConversations",
    textEn: "Done for now.",
    textSv: "Klart för nu.",
    tone: "minimal",
  },
];

export const phraseCategoryLabels: Record<PhraseCategory, string> = {
  askingForTime: "Asking for Time",
  sayingNo: "Saying No",
  settingLimits: "Setting Limits",
  clarifyingExpectations: "Clarifying Expectations",
  endingConversations: "Ending Conversations",
};

export const phraseToneLabels: Record<PhraseTone, string> = {
  neutral: "Neutral",
  polite: "Polite",
  firm: "Firm",
  minimal: "Minimal",
};

export function getPhrasesByCategory(category: PhraseCategory): Phrase[] {
  return phrases.filter((p) => p.category === category);
}
