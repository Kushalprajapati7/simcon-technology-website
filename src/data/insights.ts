export interface InsightArticle {
  id: string;
  slug: string;
  title: string;
  category: "Technical Paper" | "Engineering Note" | "Methodology";
  date: string;
  readTime: string;
  summary: string;
  content: string[];
  keyTakeaways: string[];
  relatedServices: string[];
}

export const INSIGHTS: InsightArticle[] = [];
