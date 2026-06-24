<<<<<<< HEAD
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";
import { client } from "@/sanity/client";

const DATA_QUERY = `{
  "profile": *[_type == "profile"][0],
  "projects": *[_type == "project"] | order(_createdAt desc){
    ...,
    "imageUrl": imageUrl
  },
  "skills": *[_type == "skill"] | order(title asc)
}`;

export default async function Page() {
  const data = await client.fetch(DATA_QUERY);

  return (
    <main className="min-h-screen bg-background selection:bg-brand-primary/30 selection:text-white">
      <Navbar />
      <Hero profile={data.profile} />
      
      <div className="space-y-32 pb-32">
        <About profile={data.profile} />
        <Skills skills={data.skills} />
        
        <Projects projects={data.projects} />

        <section id="contact" className="container mx-auto px-6 py-24 text-center">
          <div className="glass-dark p-12 md:p-24 rounded-[3rem] relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/20 blur-[100px]" />
             <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-secondary/20 blur-[100px]" />
             
             <h2 className="text-4xl md:text-7xl font-black tracking-tight mb-8">Let's build something <br /><span className="text-gradient">legendary.</span></h2>
             <p className="text-xl text-foreground/60 mb-12 max-w-xl mx-auto">
               Currently looking for new opportunities and interesting projects to collaborate on.
             </p>
             <a 
               href={`mailto:${data.profile?.email || "harsh@example.com"}`}
               className="inline-block px-12 py-6 bg-white text-black font-black rounded-full hover:scale-105 transition-transform active:scale-95"
             >
               Get In Touch
             </a>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
=======
import HomePage from "@/components/pages/HomePage";
import { fetchPortfolioData } from "@/lib/portfolio-data";

export default async function Page() {
  const data = await fetchPortfolioData();

  return <HomePage profile={data.profile} />;
}
>>>>>>> feature/skills-ui
