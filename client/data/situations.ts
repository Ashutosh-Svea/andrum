import { Situation, SituationCategory } from "@/types";

export const situations: Situation[] = [
  { id: "sit-fika", title: "Fika", category: "social", practiceId: "fika" },
  { id: "sit-meeting", title: "Meetings", category: "social", practiceId: "before-meeting" },
  { id: "sit-presenting", title: "Presenting", category: "social", practiceId: "before-presentation" },
  { id: "sit-entering-room", title: "Entering a Room", category: "social", practiceId: "entering-room" },
  
  { id: "sit-overstimulated", title: "Overstimulated", category: "regulation", practiceId: "overstimulated" },
  { id: "sit-anxious", title: "Anxious", category: "regulation", practiceId: "anxious" },
  { id: "sit-frozen", title: "Frozen", category: "regulation", practiceId: "body-scan" },
  { id: "sit-wired-tired", title: "Wired / Tired", category: "regulation", practiceId: "micro-break" },
  
  { id: "sit-before-meeting", title: "Before Meeting", category: "boosting", practiceId: "before-meeting" },
  { id: "sit-before-delivery", title: "Before Delivery", category: "boosting", practiceId: "before-presentation" },
  { id: "sit-before-confrontation", title: "Before Confrontation", category: "boosting", practiceId: "before-meeting" },
  
  { id: "sit-after-heady", title: "After Heady Meeting", category: "soothing", practiceId: "after-heady-meeting" },
  { id: "sit-after-load", title: "After High Mental Load", category: "soothing", practiceId: "after-heady-meeting" },
  { id: "sit-after-angry", title: "After Angry Customer", category: "soothing", practiceId: "after-angry-customer" },
  
  { id: "sit-boundary", title: "Boundary Crossed", category: "resetting", practiceId: "boundary-crossed" },
  { id: "sit-aggressive", title: "Aggressive Coworker", category: "resetting", practiceId: "boundary-crossed" },
  { id: "sit-space-invaded", title: "Space Invaded", category: "resetting", practiceId: "boundary-crossed" },
  
  { id: "sit-posture", title: "Posture Check", category: "sovereignty", practiceId: "posture-check" },
  { id: "sit-body-scan", title: "Body Scan", category: "sovereignty", practiceId: "body-scan" },
  { id: "sit-space-awareness", title: "Space Awareness", category: "sovereignty", practiceId: "posture-check" },
];

export const situationCategoryLabels: Record<SituationCategory, string> = {
  social: "Social",
  regulation: "Regulation",
  boosting: "Boosting (Before)",
  soothing: "Soothing (After)",
  resetting: "Resetting",
  sovereignty: "Sovereignty",
};

export function getSituationsByCategory(category: SituationCategory): Situation[] {
  return situations.filter((s) => s.category === category);
}
