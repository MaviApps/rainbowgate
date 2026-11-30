// Generated: one static page per catalog category.
import CategoryPage, { categoryMetadata } from "@/components/CategoryPage";

export const metadata = categoryMetadata("lamps");

export default function Page() {
  return <CategoryPage slug="lamps" />;
}
