// Generated: one static page per catalog category.
import CategoryPage, { categoryMetadata } from "@/components/CategoryPage";

export const metadata = categoryMetadata("mugs");

export default function Page() {
  return <CategoryPage slug="mugs" />;
}
