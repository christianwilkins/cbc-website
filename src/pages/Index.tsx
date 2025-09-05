import Hero from "@/components/Hero";
import About from "@/components/About";
import Programs from "@/components/Programs";
import Events from "@/components/Events";
import Projects from "@/components/Projects";
import Resources from "@/components/Resources";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <About />
      <Programs />
      <Events />
      <Projects />
      <Resources />
    </div>
  );
};

export default Index;
