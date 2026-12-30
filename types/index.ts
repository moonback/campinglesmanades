export type FAQItem = { question: string; answer: string; category: string };
export type Feature = { title: string; text: string; icon: string };
export type PageContent = {
  slug: string;
  title: string;
  eyebrow: string;
  intro: string;
  description: string;
  sections: { title: string; body: string; items?: string[] }[];
};