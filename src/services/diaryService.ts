import diaries from "../../data/entries";
import { DiaryEntry, NewDiaryEntry, RedactedDiaryEntry } from "../types";

const getEntries = (): DiaryEntry[] => {
  return diaries;
};

const getRedactedEntries = (): RedactedDiaryEntry[] => {
  return diaries.map(({ id, date, weather, visibility }) => ({
    id,
    date,
    weather,
    visibility,
  }));
};

const findById = (id: number): DiaryEntry | undefined => {
  const entry = diaries.find((item) => item.id === id);
  return entry;
};

const addDiary = (newEntry: NewDiaryEntry): DiaryEntry => {
  const newDiaryEntry = {
    id: Math.max(...diaries.map((entry) => entry.id)) + 1,
    ...newEntry,
  };

  diaries.push(newDiaryEntry);
  return newDiaryEntry;
};

export default {
  getEntries,
  getRedactedEntries,
  findById,
  addDiary,
};
