import express, { Request, Response } from "express";
import diaryService from "../services/diaryService";
import { DiaryEntry, NewDiaryEntry, RedactedDiaryEntry } from "../types";
import { errorMiddleware, newDiaryParser } from "../utils/middleware";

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

router.post(
  "/",
  newDiaryParser,
  (
    req: Request<unknown, unknown, NewDiaryEntry>,
    res: Response<DiaryEntry>,
  ) => {
    const addedEntry = diaryService.addDiary(req.body);
    return res.json(addedEntry);
  },
);

router.use(errorMiddleware);

export default router;
