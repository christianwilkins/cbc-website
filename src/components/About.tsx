import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Users, Brain, Target, Lightbulb, BookOpen } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Shield,
      title: "Safety First",
      description: "Following Anthropic's principles of helpful, honest, and harmless AI development"
    },
    {
      icon: Brain,
      title: "Cutting-Edge Research",
      description: "Exploring the latest in AI safety, alignment, and responsible development practices"
    },
    {
      icon: Users,
      title: "Collaborative Community",
      description: "Building together with fellow students, researchers, and industry professionals"
    },
    {
      icon: Target,
      title: "Practical Applications",
      description: "Creating real-world solutions that demonstrate responsible AI usage"
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Pushing boundaries while maintaining ethical standards and safety protocols"
    },
    {
      icon: BookOpen,
      title: "Education",
      description: "Learning from academic research and sharing knowledge with the MSU community"
    }
  ];

  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About the <span className="bg-gradient-hero bg-clip-text text-transparent">Claude Builder Club</span>
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed mb-8">
            The MSU Claude Builder Club is a student organization dedicated to exploring AI safety, 
            conducting research, and building applications using Anthropic's Claude AI. We bridge 
            the gap between academic research and practical application, emphasizing responsible 
            AI development at every step.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <span className="bg-accent/10 text-accent px-3 py-1 rounded-full border border-accent/20">AI Safety Research</span>
            <span className="bg-copper/10 text-copper px-3 py-1 rounded-full border border-copper/20">Claude API Development</span>
            <span className="bg-primary/10 text-primary px-3 py-1 rounded-full border border-primary/20">MSU Computer Science</span>
          </div>
        </div>

        {/* Mission Statement */}
        <div className="bg-gradient-to-r from-card/50 to-secondary/30 border border-border/50 rounded-3xl p-8 md:p-12 mb-16 backdrop-blur-sm">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-2xl font-semibold mb-4 text-foreground">Our Mission</h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              "To foster a community of responsible AI builders at Michigan State University, 
              advancing the field of AI safety while creating innovative applications that 
              benefit humanity. We are committed to the principles of building AI systems 
              that are helpful, honest, and harmless."
            </p>
          </div>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((value, index) => (
            <Card key={index} className="border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-medium transition-all duration-300 hover:scale-[1.02]">
              <CardHeader className="text-center pb-4">
                <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <CardTitle className="text-xl">{value.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Partnership */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-4">Proudly affiliated with</p>
          <div className="flex flex-wrap justify-center items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-accent-foreground font-bold text-sm">MSU</span>
              </div>
              <span className="font-semibold text-foreground">MSU Computer Science Department</span>
            </div>
            <div className="w-px h-8 bg-border hidden sm:block" />
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xs">AI</span>
              </div>
              <span className="font-semibold text-foreground">Anthropic Community</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;