import type { Track } from "@/lib/types";

export const SUBJECTS_BY_TRACK: Record<Track, string[]> = {
  Literature: ["Arabic", "History", "Geography", "Philosophy", "English"],
  Mathematics: ["Mathematics", "Physics", "Chemistry", "English", "Arabic"],
  Science: ["Biology", "Chemistry", "Physics", "Geology", "English"],
};
