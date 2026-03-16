export const TRACKS = ["Literature", "Mathematics", "Science"] as const;
export type Track = (typeof TRACKS)[number];

export const DAYS = [
  "Saturday",
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
] as const;
export type Day = (typeof DAYS)[number];

export type PlannerTask = {
  id: string;
  day: Day;
  subject: string;
  title: string;
  completed: boolean;
};
