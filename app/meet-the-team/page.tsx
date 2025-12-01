import MeetTheTeamPageClient from "@/components/team/MeetTheTeamPageClient";
import { getTeamPageData } from "@/lib/team-page";

export default async function MeetTheTeamPage() {
  const data = await getTeamPageData();

  return <MeetTheTeamPageClient data={data} />;
}

