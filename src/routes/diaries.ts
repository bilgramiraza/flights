import express, { Response } from "express";
import diaryService from "../services/diaryService";
import { RedactedDiaryEntry } from "../types";

const router = express.Router();

router.get("/", (_res, res: Response<RedactedDiaryEntry[]>) => {
  return res.send(diaryService.getRedactedEntries());
});

router.post("/", (_req, res) => {
  return res.send("Saving a Diary Entry");
});

export default router;
