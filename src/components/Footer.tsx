import { Button } from "@/components/ui/button";
import { ExternalLink, Instagram, MessageCircle, FileText, Mail, MapPin, Clock } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Club Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary-foreground/20 rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">MSU</span>
              </div>
              <span className="font-semibold">Claude Builder Club</span>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Building safer AI together at Michigan State University. Join our community 
              of responsible AI developers and researchers.
            </p>
            <div className="flex items-center gap-2 text-sm text-primary-foreground/80">
              <MapPin className="w-4 h-4" />
              <span>Engineering Building, MSU</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-primary-foreground">Quick Links</h3>
            <nav className="space-y-2">
              <a href="#about" className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm">
                About Us
              </a>
              <a href="#programs" className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm">
                Programs
              </a>
              <a href="#events" className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm">
                Events
              </a>
              <a href="#projects" className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm">
                Projects
              </a>
              <a href="#resources" className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm">
                Resources
              </a>
            </nav>
          </div>

          {/* Meeting Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-primary-foreground">Meetings</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-2 text-sm">
                <Clock className="w-4 h-4 mt-0.5 text-primary-foreground/60" />
                <div className="text-primary-foreground/80">
                  <div>Tuesdays at 7:00 PM</div>
                  <div className="text-xs text-primary-foreground/60">Weekly General Meetings</div>
                </div>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 text-primary-foreground/60" />
                <div className="text-primary-foreground/80">
                  <div>Engineering Building</div>
                  <div className="text-xs text-primary-foreground/60">Room 3405</div>
                </div>
              </div>
            </div>
          </div>

          {/* Connect With Us */}
          <div className="space-y-4">
            <h3 className="font-semibold text-primary-foreground">Connect With Us</h3>
            <div className="space-y-3">
              <Button variant="secondary" size="sm" className="w-full justify-start" asChild>
                <a href="https://discord.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4" />
                  Join Discord Community
                </a>
              </Button>
              
              <Button variant="outline" size="sm" className="w-full justify-start bg-transparent border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10" asChild>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  <Instagram className="w-4 h-4" />
                  Follow on Instagram
                </a>
              </Button>
              
              <Button variant="accent" size="sm" className="w-full justify-start" asChild>
                <a href="https://forms.google.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Apply for Membership
                  <ExternalLink className="w-3 h-3 ml-auto" />
                </a>
              </Button>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="border-t border-primary-foreground/20 pt-8 mb-8">
          <div className="bg-primary-foreground/5 rounded-2xl p-6 text-center">
            <h3 className="text-xl font-semibold mb-2 text-primary-foreground">
              Ready to Build the Future of AI?
            </h3>
            <p className="text-primary-foreground/80 mb-4 text-sm">
              Join our community of builders, researchers, and safety advocates
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-lg mx-auto">
              <Button variant="secondary" size="sm" asChild>
                <a href="https://discord.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  💬 Join Discord
                </a>
              </Button>
              <Button variant="outline" size="sm" className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" asChild>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  📸 Follow Journey
                </a>
              </Button>
              <Button variant="accent" size="sm" asChild>
                <a href="https://forms.google.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  📝 Apply Now
                </a>
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-primary-foreground/20 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-primary-foreground/60 text-sm text-center md:text-left">
              <p>© 2024 MSU Claude Builder Club. Building safer AI together.</p>
              <p className="text-xs mt-1">Affiliated with MSU Computer Science Department</p>
            </div>
            
            <div className="flex items-center gap-4 text-primary-foreground/60 text-xs">
              <span>AI Safety First</span>
              <span>•</span>
              <span>Helpful, Honest, Harmless</span>
              <span>•</span>
              <span>Anthropic Community</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;