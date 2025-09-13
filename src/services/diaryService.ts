import diaries from "../../data/entries";
import { DiaryEntry, RedactedDiaryEntry } from "../types";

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

const addDiary = () => {
  return null;
};

export default {
  getEntries,
  getRedactedEntries,
  findById,
  addDiary,
};
