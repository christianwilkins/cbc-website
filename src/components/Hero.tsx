import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="bg-background py-32">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h1 className="text-5xl font-semibold text-foreground mb-6 leading-tight">
          Claude Builder Club
        </h1>
        
        <p className="text-xl text-muted-foreground mb-4">
          at Michigan State University
        </p>
        
        <p className="text-lg text-muted-foreground mb-16 max-w-2xl mx-auto">
          Building responsible AI together.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="accent" size="lg" asChild>
            <a href="https://discord.gg/3ev5sVWB" target="_blank" rel="noopener noreferrer">
              Discord
            </a>
          </Button>
          
          <Button variant="outline" size="lg" asChild>
            <a href="https://www.instagram.com/claudemsu/" target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          </Button>
          
          <Button variant="outline" size="lg" asChild>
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