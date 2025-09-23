import { Button } from "@/components/ui/button";

const Connect = () => {
  return (
    <section className="relative bg-gradient-warm py-24 overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-3xl font-medium text-foreground mb-16 animate-fade-up">Connect</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="claude-card p-8 animate-fade-up" style={{animationDelay: '0.1s'}}>
            <h3 className="text-lg font-medium text-foreground mb-4">Discord</h3>
            <p className="text-muted-foreground mb-6">Join our community discussions</p>
            <Button variant="outline" size="lg" className="w-full hover:scale-105" asChild>
              <a href="https://discord.gg/heUpNAYszg" target="_blank" rel="noopener noreferrer">
                Join Discord
              </a>
            </Button>
          </div>
          
          <div className="claude-card p-8 animate-fade-up" style={{animationDelay: '0.2s'}}>
            <h3 className="text-lg font-medium text-foreground mb-4">Instagram</h3>
            <p className="text-muted-foreground mb-6">Follow our journey</p>
            <Button variant="outline" size="lg" className="w-full hover:scale-105" asChild>
              <a href="https://www.instagram.com/claudemsu/" target="_blank" rel="noopener noreferrer">
                Follow Us
              </a>
            </Button>
          </div>
          
          <div className="claude-card p-8 animate-fade-up" style={{animationDelay: '0.3s'}}>
            <h3 className="text-lg font-medium text-foreground mb-4">Join</h3>
            <p className="text-muted-foreground mb-6">Apply for membership</p>
            <Button variant="accent" size="lg" className="w-full hover:scale-105 shadow-glow" asChild>
              <a href="https://docs.google.com/forms/d/e/1FAIpQLScP9LuFwiHEx806tv9zczjCIEzqO1Zjb-FjB4XWoa6BS1NNKQ/viewform" target="_blank" rel="noopener noreferrer">
                Apply Now
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Connect;