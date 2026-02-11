import { Project } from "./data";
import { Code, ShoppingCart, Zap, Layout, Palette } from "lucide-react";

// Helper to assign a random icon for visual appeal since GitHub API doesn't provide one
const icons = [ShoppingCart, Layout, Zap, Palette, Code];
let iconIndex = 0;

function getNextIcon() {
  const icon = icons[iconIndex % icons.length];
  iconIndex++;
  return icon;
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  topics: string[];
}

export async function fetchDreamaniaCodeProjects(): Promise<Project[]> {
  const username = "DreamaniaCode";
  // Fetch up to 100 repositories, sorted by update time
  const url = `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`;

  try {
    const response = await fetch(url, {
      // Use Next.js fetch caching options
      next: { revalidate: 3600 }, // Revalidate every hour
      headers: {
        'Accept': 'application/vnd.github.v3+json',
      },
    });

    if (!response.ok) {
      console.error(`GitHub API error: ${response.status} - ${response.statusText}`);
      return [];
    }

    const repos: GitHubRepo[] = await response.json();

    return repos.map((repo) => ({
      id: repo.id.toString(),
      // Convert slug (e.g., 'my-project-name') to Title Case (e.g., 'My Project Name')
      title: repo.name.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
      description: repo.description || "A high-quality, open-source project developed by Dreamania Code.",
      // Use topics if available, otherwise use the primary language, or default to 'General'
      tags: repo.topics.length > 0 ? repo.topics.slice(0, 4) : (repo.language ? [repo.language] : ["General"]),
      price: 0, // Defaulting to 0 for fetched GitHub repos
      link: repo.html_url,
      buyLink: repo.html_url,
      icon: getNextIcon(),
    }));
  } catch (error) {
    console.error("Failed to fetch projects from GitHub:", error);
    return [];
  }
}