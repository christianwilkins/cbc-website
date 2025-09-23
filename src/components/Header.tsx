import { Button } from "@/components/ui/button";

const Header = () => {
  return (
    <header className="relative bg-card/80 backdrop-blur-sm border-b border-border">
      {/* Floating background elements */}
      <div className="bg-element bg-element-1 animate-float"></div>
      
      <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between relative z-10">
        <h1 className="text-xl font-semibold text-foreground animate-fade-up">
          Claude Builder Club
        </h1>
        
        <nav className="flex items-center gap-4 animate-fade-up">
          <Button variant="ghost" size="sm" asChild className="transition-all duration-300 hover:scale-105">
            <a href="https://discord.gg/heUpNAYszg" target="_blank" rel="noopener noreferrer">
              Discord
            </a>
          </Button>
          <Button variant="ghost" size="sm" asChild className="transition-all duration-300 hover:scale-105">
            <a href="https://www.instagram.com/claudemsu/" target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          </Button>
          <Button variant="accent" size="sm" asChild className="hover:scale-105">
            <a href="https://docs.google.com/forms/d/e/1FAIpQLScP9LuFwiHEx806tv9zczjCIEzqO1Zjb-FjB4XWoa6BS1NNKQ/viewform" target="_blank" rel="noopener noreferrer">
              Join
            </a>
          </Button>
        </nav>
      </div>
    </header>
  );
};

export default Header;