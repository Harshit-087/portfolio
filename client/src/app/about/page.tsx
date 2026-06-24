import AboutPage from "@/components/pages/AboutPage";
import { fetchPortfolioData } from "@/lib/portfolio-data";

export default async function About() {
  const data = await fetchPortfolioData();

  return <AboutPage profile={data.profile} skills={data.skills} />;
}
