import { NewsFeed } from "@/components/news/NewsFeed";

export default function NewsPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold text-text-primary">News Feed</h1>
      <NewsFeed />
    </section>
  );
}
