import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Shield, Zap, ExternalLink } from "lucide-react";
import heroImage from "@/assets/hero-ai-club.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-secondary/30 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="AI and technology visualization"
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-background/95" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-primary opacity-5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-gradient-accent opacity-5 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-secondary/50 border border-border/50 rounded-full px-4 py-2 mb-8 backdrop-blur-sm">
            <Shield className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-foreground">Building Safer AI Together</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6">
            <span className="text-foreground">MSU</span>
            <br />
            <span className="bg-gradient-hero bg-clip-text text-transparent">
              Claude Builder Club
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed">
            Exploring responsible AI development and research at Michigan State University. 
            Join our community of builders creating helpful, honest, and harmless AI solutions.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 mb-12">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Users className="w-5 h-5 text-accent" />
              <span className="font-medium">50+ Active Members</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Zap className="w-5 h-5 text-copper" />
              <span className="font-medium">Weekly Workshops</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Shield className="w-5 h-5 text-accent" />
              <span className="font-medium">Safety-First Approach</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button variant="hero" size="lg" className="text-lg px-8" asChild>
              <a href="https://discord.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                💬 Join Our Discord
                <ArrowRight className="w-5 h-5" />
              </a>
            </Button>
            
            <Button variant="outline" size="lg" className="text-lg px-8" asChild>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                📸 Follow Our Journey
              </a>
            </Button>
          </div>

          {/* Secondary CTA */}
          <div className="text-center">
            <p className="text-muted-foreground mb-4">Ready to build the future of AI?</p>
            <Button variant="accent" size="lg" asChild>
              <a href="https://forms.google.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                📝 Apply for Membership
                <ExternalLink className="w-4 h-4" />
              </a>
            </Button>
          </div>

          {/* Meeting Info */}
          <div className="mt-16 p-6 bg-card/50 border border-border/50 rounded-2xl backdrop-blur-sm max-w-md mx-auto">
            <h3 className="font-semibold text-foreground mb-2">Weekly Meetings</h3>
            <p className="text-muted-foreground text-sm">
              Tuesdays at 7:00 PM<br />
              Engineering Building, Room 3405
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;