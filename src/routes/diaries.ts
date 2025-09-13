import express, { Response } from "express";
import diaryService from "../services/diaryService";
import { DiaryEntry, RedactedDiaryEntry } from "../types";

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

router.post("/", (_req, res) => {
  return res.send("Saving a Diary Entry");
});

export default router;
