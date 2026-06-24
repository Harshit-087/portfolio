import ProjectsPage from "@/components/pages/ProjectsPage";
import { fetchPortfolioData } from "@/lib/portfolio-data";

export default async function Projects() {
  const data = await fetchPortfolioData();

  return <ProjectsPage projects={data.projects} />;
}
