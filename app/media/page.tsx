import MediaPageClient from "@/components/media/MediaPageClient";
import { getMediaPageData } from "@/lib/media-page";

export default async function MediaPage() {
  const data = await getMediaPageData();

  return <MediaPageClient data={data} />;
}
