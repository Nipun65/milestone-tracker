import express from "express"
import type { Request, Response } from "express";
import cors from "cors";
import { v4 as uuid } from "uuid";
import type { Milestone, CreateMilestoneDTO } from "@milestone/types";

const app = express();
app.use(cors());
app.use(express.json());

let milestones: Milestone[] = [];

// GET
app.get("/milestones", (req: Request, res: Response) => {
  res.json([...milestones].sort((a, b) => b.createdAt - a.createdAt));
});

// POST
app.post("/milestones", (req: Request<{}, {}, CreateMilestoneDTO>, res: Response) => {
  const { title, description, category, tags } = req.body;

  const newMilestone: Milestone = {
    id: uuid(),
    title,
    description,
    category,
    tags,
    createdAt: Date.now(),
  };

  milestones.push(newMilestone);
  res.status(201).json(newMilestone);
});

// DELETE
app.delete("/milestones/:id", (req: Request, res: Response) => {
  milestones = milestones.filter(m => m.id !== req.params.id);
  res.json({ success: true });
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});