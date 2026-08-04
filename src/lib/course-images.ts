import development from "@/assets/cat-development.jpg";
import design from "@/assets/cat-design.jpg";
import marketing from "@/assets/cat-marketing.jpg";
import data from "@/assets/cat-data.jpg";
import business from "@/assets/cat-business.jpg";

const map: Record<string, string> = {
  "cat-development": development,
  "cat-design": design,
  "cat-marketing": marketing,
  "cat-data": data,
  "cat-business": business,
};

export function courseImage(key: string | null | undefined): string {
  if (!key) return development;
  if (key.startsWith("http")) return key;
  return map[key] ?? development;
}