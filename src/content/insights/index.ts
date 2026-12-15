import type { Article } from "../types";
import { hospitalityArticles } from "./batch-a";
import { propertyArticles } from "./batch-b";
import { technologyArticles } from "./batch-c";

export const articles: Article[] = [...hospitalityArticles, ...propertyArticles, ...technologyArticles];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
