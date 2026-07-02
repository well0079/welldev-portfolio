import Navbar from "@/features/navbar";
import Hero from "@/features/hero";
import About from "@/features/about";
import Projects from "@/features/projects";
import Services from "@/features/services";
import Contact from "@/features/contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Services />
      <Contact />
    </>
  );
}