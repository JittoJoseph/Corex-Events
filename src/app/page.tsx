import FestHome from "@/components/fest-home";
import NoFest from "@/components/no-fest";
import { getEvents, getLiveFest } from "@/lib/fest";

export default async function Home() {
  const fest = await getLiveFest();
  if (!fest) return <NoFest />;
  const events = await getEvents(fest._id);
  return <FestHome fest={fest} events={events} basePath="" />;
}
