import { Button } from "@/components/ui/button";
import { Menu, X, ExternalLink } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="relative bg-background/95 backdrop-blur-sm border-b border-border/50 sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo and Club Name */}
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">MSU</span>
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-foreground">Claude Builder Club</span>
            <span className="text-xs text-muted-foreground hidden sm:block">Michigan State University</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8">
          <a href="#about" className="text-foreground hover:text-primary transition-colors">About</a>
          <a href="#programs" className="text-foreground hover:text-primary transition-colors">Programs</a>
          <a href="#events" className="text-foreground hover:text-primary transition-colors">Events</a>
          <a href="#projects" className="text-foreground hover:text-primary transition-colors">Projects</a>
          <a href="#resources" className="text-foreground hover:text-primary transition-colors">Resources</a>
        </nav>

        {/* Desktop Social CTAs */}
        <div className="hidden lg:flex items-center space-x-3">
          <Button variant="outline" size="sm" asChild>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
              📸 Instagram
            </a>
          </Button>
          <Button variant="secondary" size="sm" asChild>
            <a href="https://discord.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
              💬 Discord
            </a>
          </Button>
          <Button variant="hero" size="sm" asChild>
            <a href="https://forms.google.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
              📝 Join Us <ExternalLink className="w-3 h-3" />
            </a>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden p-2 text-foreground hover:text-primary transition-colors"
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden absolute top-16 left-0 right-0 bg-background border-b border-border shadow-large">
          <nav className="container mx-auto px-4 py-4 space-y-4">
            <a href="#about" className="block py-2 text-foreground hover:text-primary transition-colors">About</a>
            <a href="#programs" className="block py-2 text-foreground hover:text-primary transition-colors">Programs</a>
            <a href="#events" className="block py-2 text-foreground hover:text-primary transition-colors">Events</a>
            <a href="#projects" className="block py-2 text-foreground hover:text-primary transition-colors">Projects</a>
            <a href="#resources" className="block py-2 text-foreground hover:text-primary transition-colors">Resources</a>
            
            <div className="pt-4 border-t border-border space-y-3">
              <Button variant="outline" size="sm" className="w-full justify-center" asChild>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                  📸 Follow on Instagram
                </a>
              </Button>
              <Button variant="secondary" size="sm" className="w-full justify-center" asChild>
                <a href="https://discord.com" target="_blank" rel="noopener noreferrer">
                  💬 Join Discord
                </a>
              </Button>
              <Button variant="hero" size="sm" className="w-full justify-center" asChild>
                <a href="https://forms.google.com" target="_blank" rel="noopener noreferrer">
                  📝 Apply to Join
                </a>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;