import { useMemo } from "react";
import { TimeBlock, WorkdayStatus, UserSettings } from "@/types";

const DEFAULT_SETTINGS: UserSettings = {
  workStartTime: "08:00",
  workEndTime: "17:00",
  lunchStartTime: "12:00",
  lunchDuration: 45,
  language: "en",
  companionModeEnabled: true,
  notificationsEnabled: false,
};

function parseTime(timeStr: string): { hours: number; minutes: number } {
  const [hours, minutes] = timeStr.split(":").map(Number);
  return { hours, minutes };
}

function timeToMinutes(hours: number, minutes: number): number {
  return hours * 60 + minutes;
}

export function useWorkdayStatus(settings: UserSettings = DEFAULT_SETTINGS) {
  return useMemo(() => {
    const now = new Date();
    const currentHours = now.getHours();
    const currentMinutes = now.getMinutes();
    const currentTimeInMinutes = timeToMinutes(currentHours, currentMinutes);

    const workStart = parseTime(settings.workStartTime);
    const workEnd = parseTime(settings.workEndTime);
    const lunchStart = parseTime(settings.lunchStartTime);
    const lunchEnd = {
      hours: Math.floor((lunchStart.hours * 60 + lunchStart.minutes + settings.lunchDuration) / 60),
      minutes: (lunchStart.minutes + settings.lunchDuration) % 60,
    };

    const workStartMinutes = timeToMinutes(workStart.hours, workStart.minutes);
    const workEndMinutes = timeToMinutes(workEnd.hours, workEnd.minutes);
    const lunchStartMinutes = timeToMinutes(lunchStart.hours, lunchStart.minutes);
    const lunchEndMinutes = timeToMinutes(lunchEnd.hours, lunchEnd.minutes);

    let timeBlock: TimeBlock;
    let status: WorkdayStatus;
    let primaryAction: { id: string; label: string };

    if (currentTimeInMinutes < workStartMinutes) {
      timeBlock = "offWork";
      status = "clockedOut";
      primaryAction = { id: "clock-in", label: "Clock In (to Yourself)" };
    } else if (currentTimeInMinutes >= workStartMinutes && currentTimeInMinutes < workStartMinutes + 60) {
      timeBlock = "morning";
      status = "active";
      primaryAction = { id: "clock-in", label: "Clock In (to Yourself)" };
    } else if (currentTimeInMinutes >= lunchStartMinutes && currentTimeInMinutes < lunchEndMinutes) {
      timeBlock = "lunch";
      status = "active";
      primaryAction = { id: "calm-lunch", label: "Calm Lunch" };
    } else if (currentTimeInMinutes >= workEndMinutes - 60 && currentTimeInMinutes < workEndMinutes) {
      timeBlock = "endOfDay";
      status = "active";
      primaryAction = { id: "clock-out", label: "Clock Out" };
    } else if (currentTimeInMinutes >= workEndMinutes) {
      timeBlock = "offWork";
      status = "clockedOut";
      primaryAction = { id: "clock-out", label: "Clock Out" };
    } else if (currentTimeInMinutes < lunchStartMinutes) {
      timeBlock = "focus";
      status = "active";
      primaryAction = { id: "micro-break", label: "Take a Break" };
    } else {
      timeBlock = "afternoon";
      status = "active";
      primaryAction = { id: "micro-break", label: "Take a Break" };
    }

    const timeBlockLabels: Record<TimeBlock, string> = {
      morning: "Morning",
      focus: "Focus",
      lunch: "Lunch",
      afternoon: "Afternoon",
      endOfDay: "End of Day",
      offWork: "Off Work",
    };

    return {
      timeBlock,
      timeBlockLabel: timeBlockLabels[timeBlock],
      status,
      statusLabel: status === "active" ? "Workday: Active" : "Clocked Out",
      primaryAction,
    };
  }, [settings]);
}
