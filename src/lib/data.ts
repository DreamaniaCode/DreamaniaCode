import { LucideIcon, Code, ShoppingCart, Zap, Layout, Palette } from "lucide-react";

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

export const mockProjects: Project[] = [
  {
    id: "p1",
    title: "E-commerce Platform Starter",
    description: "A high-performance, full-stack e-commerce solution built with Next.js and Stripe integration.",
    tags: ["Next.js", "TypeScript", "Stripe", "Tailwind CSS"],
    price: 499.99,
    link: "#",
    buyLink: "#",
    icon: ShoppingCart,
  },
  {
    id: "p2",
    title: "SaaS Dashboard Template",
    description: "A comprehensive administrative dashboard template featuring charts, user management, and dark mode.",
    tags: ["React", "Recharts", "Shadcn/UI", "Zod"],
    price: 299.99,
    link: "#",
    buyLink: "#",
    icon: Layout,
  },
  {
    id: "p3",
    title: "AI Prompt Generator",
    description: "A sleek application for generating and managing creative prompts using modern web technologies.",
    tags: ["AI", "Next.js", "API Integration", "Context API"],
    price: 199.99,
    link: "#",
    buyLink: "#",
    icon: Zap,
  },
  {
    id: "p4",
    title: "Design System Boilerplate",
    description: "A reusable component library and documentation site for consistent UI development.",
    tags: ["Storybook", "React", "Design Tokens", "Accessibility"],
    price: 149.99,
    link: "#",
    buyLink: "#",
    icon: Palette,
  },
];