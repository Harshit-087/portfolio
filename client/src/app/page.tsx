import HomePage from "@/components/pages/HomePage";
import { fetchPortfolioData } from "@/lib/portfolio-data";

export default async function Page() {
  const data = await fetchPortfolioData();

  return <HomePage profile={data.profile} />;
}
