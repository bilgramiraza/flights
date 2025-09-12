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

const addDiary = () => {
  return null;
};

export default {
  getEntries,
  getRedactedEntries,
  addDiary,
};
