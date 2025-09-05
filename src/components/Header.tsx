import { Button } from "@/components/ui/button";

const Header = () => {
  return (
    <header className="bg-background border-b border-border">
      <div className="max-w-6xl mx-auto px-6 py-8 flex items-center justify-between">
        <h1 className="text-xl font-semibold text-foreground">Claude Builder Club</h1>
        
        <nav className="flex items-center gap-6">
          <Button variant="ghost" size="sm" asChild>
            <a href="https://discord.gg/3ev5sVWB" target="_blank" rel="noopener noreferrer">
              Discord
            </a>
          </Button>
          <Button variant="ghost" size="sm" asChild>
            <a href="https://www.instagram.com/claudemsu/" target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          </Button>
          <Button variant="accent" size="sm" asChild>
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