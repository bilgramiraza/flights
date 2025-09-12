import express from "express";

const router = express.Router();

router.get("/", (_res, res) => {
  return res.send("Fetching all diaries");
});

router.post("/", (_req, res) => {
  return res.send("Saving a Diary Entry");
});

export default router;
