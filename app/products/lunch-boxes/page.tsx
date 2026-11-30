// Generated: one static page per catalog category.
import CategoryPage, { categoryMetadata } from "@/components/CategoryPage";

export const metadata = categoryMetadata("lunch-boxes");

export default function Page() {
  return <CategoryPage slug="lunch-boxes" />;
}
