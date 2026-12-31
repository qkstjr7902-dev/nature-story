import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import gfm from "remark-gfm";

const CONTENT_ROOT = path.join(process.cwd(), "content");
const PRODUCTS_DIR = path.join(CONTENT_ROOT, "products");
const JOURNAL_DIR = path.join(CONTENT_ROOT, "journal");
const VALID_SLUG_RE = /^[a-zA-Z0-9_-]+$/;

export interface ProductItem {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  price: number;
  unit: string;
  origin: string;
  certification: string;
  season: string;
  image: string;
  buyUrl: string;
  featured: boolean;
  inStock: boolean;
  order: number;
  summary: string;
  contentHtml: string;
}

export type ProductSummary = Omit<ProductItem, "contentHtml">;

export interface JournalPost {
  slug: string;
  title: string;
  date: string;
  author: string;
  farmLocation: string;
  weather?: string;
  category: string;
  tags: string[];
  coverImage: string;
  excerpt: string;
  readingTime: string;
  relatedProduct?: string;
  contentHtml: string;
}

export type JournalSummary = Omit<JournalPost, "contentHtml">;

function isValidSlug(slug: string): boolean {
  return VALID_SLUG_RE.test(slug);
}

function parseFiniteNumber(value: unknown, fallback: number): number {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : fallback;
  }
  if (typeof value === "string") {
    const normalized = value.replace(/,/g, "").trim();
    if (!normalized) return fallback;
    const parsed = Number(normalized);
    return Number.isFinite(parsed) ? parsed : fallback;
  }
  return fallback;
}

function parseDateString(value: unknown, fallback: string): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  if (typeof value === "string") {
    const trimmed = value.trim();
    return trimmed || fallback;
  }
  return fallback;
}

function parseOptionalString(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return trimmed ? trimmed : undefined;
}

async function markdownToHtml(markdown: string): Promise<string> {
  const processed = await remark().use(gfm).use(html).process(markdown);
  return processed.toString();
}

function estimateReadingTime(text: string): string {
  const charCount = text.replace(/\s+/g, "").length;
  const minutes = Math.max(1, Math.ceil(charCount / 450));
  return `${minutes}분 읽기`;
}

function readMarkdownFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md") && !file.startsWith("_"));
}

function parseProductFrontmatter(
  slug: string,
  data: Record<string, unknown>
): ProductSummary {
  return {
    slug,
    title: String(data.title ?? slug),
    subtitle: String(data.subtitle ?? ""),
    category: String(data.category ?? "제철 농산물"),
    price: parseFiniteNumber(data.price, 0),
    unit: String(data.unit ?? ""),
    origin: String(data.origin ?? "국내산"),
    certification: String(data.certification ?? "친환경 인증"),
    season: String(data.season ?? "연중"),
    image: String(data.image ?? "/images/hero-farm.jpg"),
    buyUrl: String(data.buyUrl ?? ""),
    featured: Boolean(data.featured ?? false),
    inStock: data.inStock !== false,
    order: parseFiniteNumber(data.order, 99),
    summary: String(data.summary ?? ""),
  };
}

async function parseProductMarkdown(
  slug: string,
  raw: string
): Promise<ProductItem> {
  const { data, content } = matter(raw);
  const contentHtml = await markdownToHtml(content);

  return {
    ...parseProductFrontmatter(slug, data),
    contentHtml,
  };
}

function parseJournalFrontmatter(
  slug: string,
  data: Record<string, unknown>,
  content: string
): JournalSummary {
  return {
    slug,
    title: String(data.title ?? slug),
    date: parseDateString(data.date, "2026-01-01"),
    author: String(data.author ?? "자연이야기 농장지기"),
    farmLocation: String(data.farmLocation ?? "산지 농장"),
    weather: parseOptionalString(data.weather),
    category: String(data.category ?? "영농일지"),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    coverImage: String(data.coverImage ?? "/images/journal-sprouts.jpg"),
    excerpt: String(data.excerpt ?? ""),
    readingTime: estimateReadingTime(content),
    relatedProduct: parseOptionalString(data.relatedProduct),
  };
}

async function parseJournalMarkdown(
  slug: string,
  raw: string
): Promise<JournalPost> {
  const { data, content } = matter(raw);
  const contentHtml = await markdownToHtml(content);

  return {
    ...parseJournalFrontmatter(slug, data, content),
    contentHtml,
  };
}

export function getAllProductSummaries(): ProductSummary[] {
  const files = readMarkdownFiles(PRODUCTS_DIR);

  const products = files.map((filename) => {
    const slug = filename.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(PRODUCTS_DIR, filename), "utf8");
    const { data } = matter(raw);
    return parseProductFrontmatter(slug, data);
  });

  return products.sort(
    (a, b) => a.order - b.order || a.slug.localeCompare(b.slug)
  );
}

export function getAllJournalSummaries(): JournalSummary[] {
  const files = readMarkdownFiles(JOURNAL_DIR);

  const posts = files.map((filename) => {
    const slug = filename.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(JOURNAL_DIR, filename), "utf8");
    const { data, content } = matter(raw);
    return parseJournalFrontmatter(slug, data, content);
  });

  return posts.sort(
    (a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug)
  );
}

export async function getAllProducts(): Promise<ProductItem[]> {
  const files = readMarkdownFiles(PRODUCTS_DIR);

  const products = await Promise.all(
    files.map((filename) => {
      const slug = filename.replace(/\.md$/, "");
      const raw = fs.readFileSync(path.join(PRODUCTS_DIR, filename), "utf8");
      return parseProductMarkdown(slug, raw);
    })
  );

  return products.sort(
    (a, b) => a.order - b.order || a.slug.localeCompare(b.slug)
  );
}

export async function getProductBySlug(
  slug: string
): Promise<ProductItem | null> {
  if (!isValidSlug(slug)) return null;
  const fullPath = path.join(PRODUCTS_DIR, `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;

  const raw = fs.readFileSync(fullPath, "utf8");
  return parseProductMarkdown(slug, raw);
}

export async function getAllJournalPosts(): Promise<JournalPost[]> {
  const files = readMarkdownFiles(JOURNAL_DIR);

  const posts = await Promise.all(
    files.map((filename) => {
      const slug = filename.replace(/\.md$/, "");
      const raw = fs.readFileSync(path.join(JOURNAL_DIR, filename), "utf8");
      return parseJournalMarkdown(slug, raw);
    })
  );

  return posts.sort(
    (a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug)
  );
}

export async function getJournalPostBySlug(
  slug: string
): Promise<JournalPost | null> {
  if (!isValidSlug(slug)) return null;
  const fullPath = path.join(JOURNAL_DIR, `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;

  const raw = fs.readFileSync(fullPath, "utf8");
  return parseJournalMarkdown(slug, raw);
}
