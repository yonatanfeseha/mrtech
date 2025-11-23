import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Work from "@/components/Work";
import Contact from "@/components/Contact";
import Team from "@/components/Team";

const Index = () => {
  return (
    <div className="overflow-x-hidden">
      <Navigation />
      <Hero />
      <About />
      <Work />
      <Team />
      <Contact />
    </div>
  );
};

export default Index;
