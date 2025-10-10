import express, { Response } from "express";
import diaryService from "../services/diaryService";
import { DiaryEntry, RedactedDiaryEntry } from "../types";
import { toNewDiaryEntry } from "../utils";
import z from "zod";

const router = express.Router();

router.get("/", (_req, res: Response<RedactedDiaryEntry[]>) => {
  return res.send(diaryService.getRedactedEntries());
});

router.get("/:id", (req, res: Response<DiaryEntry | { error: string }>) => {
  const id = Number(req.params.id);
  const diary = diaryService.findById(id);

  if (diary) {
    return res.send(diary);
  } else {
    return res.status(404).send({ error: "Diary Entry Not Found" });
  }
});

router.post("/", (req, res) => {
  try {
    const newDiaryEntry = toNewDiaryEntry(req.body);
    const addedEntry = diaryService.addDiary(newDiaryEntry);
    return res.json(addedEntry);
  } catch (error: unknown) {
    if (error instanceof z.ZodError) {
      return res.status(400).send({ error: error.issues });
    } else {
      return res.status(400).send({ error: "Unknown Error" });
    }
  }
});

export default router;
