import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="relative bg-gradient-warm py-32 overflow-hidden">
      {/* Floating background elements */}
      <div className="bg-element bg-element-1 animate-float"></div>
      <div className="bg-element bg-element-2 animate-float-delayed"></div>
      <div className="bg-element bg-element-3 animate-pulse-soft"></div>
      
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <h1 className="text-6xl font-semibold text-foreground mb-8 leading-tight animate-fade-up" style={{animationDelay: '0.1s'}}>
          Claude Builder Club
        </h1>
        
        <p className="text-xl text-muted-foreground mb-6 animate-fade-up" style={{animationDelay: '0.2s'}}>
          at Michigan State University
        </p>
        
        <p className="text-lg text-muted-foreground mb-16 max-w-2xl mx-auto animate-fade-up" style={{animationDelay: '0.3s'}}>
          Building responsible AI together.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center animate-fade-up" style={{animationDelay: '0.4s'}}>
          <Button variant="accent" size="lg" asChild className="hover:scale-105 shadow-glow">
            <a href="https://discord.gg/heUpNAYszg" target="_blank" rel="noopener noreferrer">
              Discord
            </a>
          </Button>
          
          <Button variant="outline" size="lg" asChild className="hover:scale-105">
            <a href="https://www.instagram.com/claudemsu/" target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          </Button>
          
          <Button variant="outline" size="lg" asChild className="hover:scale-105">
            <a href="https://docs.google.com/forms/d/e/1FAIpQLScP9LuFwiHEx806tv9zczjCIEzqO1Zjb-FjB4XWoa6BS1NNKQ/viewform" target="_blank" rel="noopener noreferrer">
              Join Us
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;