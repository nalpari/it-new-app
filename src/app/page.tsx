import { supabase } from "@/lib/supabase";
import type { News } from "@/types/database";
import NewsList from "@/components/NewsList";

async function getNews(): Promise<News[]> {
  const { data, error } = await supabase
    .from("news")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching news:", error);
    return [];
  }

  return data || [];
}

export const revalidate = 0;

export default async function Home() {
  const news = await getNews();

  return (
    <div className="min-h-screen bg-background">
      <NewsList initialNews={news} />
    </div>
  );
}
