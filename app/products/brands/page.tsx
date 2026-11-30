// Generated: one static page per catalog category.
import CategoryPage, { categoryMetadata } from "@/components/CategoryPage";

export const metadata = categoryMetadata("brands");

export default function Page() {
  return <CategoryPage slug="brands" />;
}
