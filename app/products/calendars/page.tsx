// Generated: one static page per catalog category.
import CategoryPage, { categoryMetadata } from "@/components/CategoryPage";

export const metadata = categoryMetadata("calendars");

export default function Page() {
  return <CategoryPage slug="calendars" />;
}
