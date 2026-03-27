export interface Milestone {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  createdAt: number;
}

export interface CreateMilestoneDTO {
  title: string;
  description: string;
  category: string;
  tags: string[];
}