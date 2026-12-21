export type Writer = {
  id: string;
  slug: string;
  name: string;
  role: string;
  bio: string;
  avatarUrl?: string;
  twitter?: string;
  linkedin?: string;
  articleCount: number;
  featured?: boolean;
};

export const writers: Writer[] = [
  {
    id: "steve-sumbi",
    slug: "steve-sumbi",
    name: "Steve Sumbi",
    role: "Lead Writer & Editor",
    bio: "Lead Writer & Editor at The Shilingi Times covering African markets, monetary policy, currency movements, and fintech infrastructure.",
    twitter: "https://x.com/shilingiapp",
    articleCount: 1,
    featured: true,
  },
  {
    id: "finesse",
    slug: "finesse",
    name: "Finesse",
    role: "Writer & Tech Lead",
    bio: "Writer & Tech Lead building Shilingi's software platform and writing practical breakdowns on personal finance, money habits, and tech-driven wealth building.",
    twitter: "https://x.com/shilingiapp",
    linkedin: "https://linkedin.com/company/shilingi",
    articleCount: 3,
    featured: true,
  },
  {
    id: "felix-omariba",
    slug: "felix-omariba",
    name: "Felix Omariba",
    role: "Growth Lead & Writer",
    bio: "Growth Lead & Writer at The Shilingi Times covering Money Market Funds, Treasury yields, and everyday saving strategies across East Africa.",
    twitter: "https://x.com/shilingiapp",
    articleCount: 1,
    featured: true,
  },
];

export function getWriterById(id: string): Writer | undefined {
  return writers.find((w) => w.id === id || w.slug === id);
}

export function getWriterByName(name: string): Writer | undefined {
  return writers.find(
    (w) =>
      w.name.toLowerCase() === name.toLowerCase() ||
      name.toLowerCase().includes(w.name.toLowerCase())
  );
}
