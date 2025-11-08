import { LucideIcon } from "lucide-react";

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  price: number;
  link: string;
  buyLink: string;
  icon: LucideIcon;
}