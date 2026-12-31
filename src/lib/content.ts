import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import gfm from "remark-gfm";

const CONTENT_ROOT = path.join(process.cwd(), "content");
const PRODUCTS_DIR = path.join(CONTENT_ROOT, "products");
const JOURNAL_DIR = path.join(CONTENT_ROOT, "journal");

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
  gallery?: string[];
  buyUrl: string;
  featured: boolean;
  inStock: boolean;
  order: number;
  summary: string;
  contentHtml: string;
}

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

export async function getAllProducts(): Promise<ProductItem[]> {
  const files = readMarkdownFiles(PRODUCTS_DIR);

  const products = await Promise.all(
    files.map(async (filename) => {
      const slug = filename.replace(/\.md$/, "");
      const fullPath = path.join(PRODUCTS_DIR, filename);
      const raw = fs.readFileSync(fullPath, "utf8");
      const { data, content } = matter(raw);
      const contentHtml = await markdownToHtml(content);

      return {
        slug,
        title: String(data.title ?? slug),
        subtitle: String(data.subtitle ?? ""),
        category: String(data.category ?? "제철 농산물"),
        price: Number(data.price ?? 0),
        unit: String(data.unit ?? ""),
        origin: String(data.origin ?? "국내산"),
        certification: String(data.certification ?? "친환경 인증"),
        season: String(data.season ?? "연중"),
        image: String(data.image ?? "/images/hero-farm.jpg"),
        gallery: Array.isArray(data.gallery) ? data.gallery.map(String) : undefined,
        buyUrl: String(data.buyUrl ?? ""),
        featured: Boolean(data.featured ?? false),
        inStock: data.inStock !== false,
        order: Number(data.order ?? 99),
        summary: String(data.summary ?? ""),
        contentHtml,
      } satisfies ProductItem;
    })
  );

  return products.sort((a, b) => a.order - b.order);
}

export async function getProductBySlug(slug: string): Promise<ProductItem | null> {
  const fullPath = path.join(PRODUCTS_DIR, `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;

  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);
  const contentHtml = await markdownToHtml(content);

  return {
    slug,
    title: String(data.title ?? slug),
    subtitle: String(data.subtitle ?? ""),
    category: String(data.category ?? "제철 농산물"),
    price: Number(data.price ?? 0),
    unit: String(data.unit ?? ""),
    origin: String(data.origin ?? "국내산"),
    certification: String(data.certification ?? "친환경 인증"),
    season: String(data.season ?? "연중"),
    image: String(data.image ?? "/images/hero-farm.jpg"),
    gallery: Array.isArray(data.gallery) ? data.gallery.map(String) : undefined,
    buyUrl: String(data.buyUrl ?? ""),
    featured: Boolean(data.featured ?? false),
    inStock: data.inStock !== false,
    order: Number(data.order ?? 99),
    summary: String(data.summary ?? ""),
    contentHtml,
  };
}

export async function getAllJournalPosts(): Promise<JournalPost[]> {
  const files = readMarkdownFiles(JOURNAL_DIR);

  const posts = await Promise.all(
    files.map(async (filename) => {
      const slug = filename.replace(/\.md$/, "");
      const fullPath = path.join(JOURNAL_DIR, filename);
      const raw = fs.readFileSync(fullPath, "utf8");
      const { data, content } = matter(raw);
      const contentHtml = await markdownToHtml(content);

      return {
        slug,
        title: String(data.title ?? slug),
        date: String(data.date ?? "2026-01-01"),
        author: String(data.author ?? "자연이야기 농장지기"),
        farmLocation: String(data.farmLocation ?? "산지 농장"),
        weather: data.weather ? String(data.weather) : undefined,
        category: String(data.category ?? "영농일지"),
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        coverImage: String(data.coverImage ?? "/images/journal-sprouts.jpg"),
        excerpt: String(data.excerpt ?? ""),
        readingTime: estimateReadingTime(content),
        relatedProduct: data.relatedProduct ? String(data.relatedProduct) : undefined,
        contentHtml,
      } satisfies JournalPost;
    })
  );

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getJournalPostBySlug(slug: string): Promise<JournalPost | null> {
  const fullPath = path.join(JOURNAL_DIR, `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;

  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);
  const contentHtml = await markdownToHtml(content);

  return {
    slug,
    title: String(data.title ?? slug),
    date: String(data.date ?? "2026-01-01"),
    author: String(data.author ?? "자연이야기 농장지기"),
    farmLocation: String(data.farmLocation ?? "산지 농장"),
    weather: data.weather ? String(data.weather) : undefined,
    category: String(data.category ?? "영농일지"),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    coverImage: String(data.coverImage ?? "/images/journal-sprouts.jpg"),
    excerpt: String(data.excerpt ?? ""),
    readingTime: estimateReadingTime(content),
    relatedProduct: data.relatedProduct ? String(data.relatedProduct) : undefined,
    contentHtml,
  };
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("ko-KR").format(price) + "원";
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}
