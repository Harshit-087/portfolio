import ContactPage from "@/components/pages/ContactPage";
import { fetchPortfolioData } from "@/lib/portfolio-data";

export default async function Contact() {
  const data = await fetchPortfolioData();

  return <ContactPage profile={data.profile} />;
}
