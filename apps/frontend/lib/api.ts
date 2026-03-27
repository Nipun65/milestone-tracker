import axios from "axios";
import { Milestone, CreateMilestoneDTO } from "@milestone/types";

const API = "http://localhost:5000";

export const getMilestones = async (): Promise<Milestone[]> => {
  const res = await axios.get<Milestone[]>(`${API}/milestones`);
  return res.data;
};

export const addMilestone = async (data: CreateMilestoneDTO) => {
  return axios.post(`${API}/milestones`, data);
};

export const deleteMilestone = async (id: string) => {
  return axios.delete(`${API}/milestones/${id}`);
};