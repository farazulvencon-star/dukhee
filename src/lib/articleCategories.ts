/* স্বাস্থ্য পরামর্শের বিষয় — ক্লায়েন্ট আর সার্ভার দুদিকেই চলে (ডাটাবেস ছাড়া)। */
export const ARTICLE_CATEGORIES = ["general", "mother_child", "elderly", "nutrition", "diseases", "first_aid", "mental"] as const;
export type ArticleCategory = (typeof ARTICLE_CATEGORIES)[number];
export const categoryLabel: Record<ArticleCategory, { en: string; bn: string }> = {
  general: { en: "General health", bn: "সাধারণ স্বাস্থ্য" },
  mother_child: { en: "Mother and child", bn: "মা ও শিশু" },
  elderly: { en: "Elderly care", bn: "বয়স্কদের যত্ন" },
  nutrition: { en: "Food and nutrition", bn: "খাবার ও পুষ্টি" },
  diseases: { en: "Common diseases", bn: "সাধারণ রোগ" },
  first_aid: { en: "First aid", bn: "প্রাথমিক চিকিৎসা" },
  mental: { en: "Mind and stress", bn: "মন ও দুশ্চিন্তা" },
};
export const isCategory = (v: unknown): v is ArticleCategory => ARTICLE_CATEGORIES.includes(v as ArticleCategory);
