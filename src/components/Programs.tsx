import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Users, Code, BookOpen, Zap, Heart, Mic, Trophy } from "lucide-react";

const Programs = () => {
  const programs = [
    {
      icon: BookOpen,
      title: "AI Safety Research Papers",
      description: "Weekly discussions on cutting-edge research in AI alignment, safety, and responsible development.",
      schedule: "Tuesdays 7:00 PM",
      level: "All Levels",
      badge: "Research Focus",
      color: "accent"
    },
    {
      icon: Code,
      title: "Claude API Workshops",
      description: "Hands-on sessions covering prompt engineering, API integration, and best practices.",
      schedule: "Thursdays 6:00 PM",
      level: "Beginner-Friendly",
      badge: "Technical",
      color: "copper"
    },
    {
      icon: Zap,
      title: "AI Safety Hackathons",
      description: "48-hour events building beneficial AI applications with safety as the primary consideration.",
      schedule: "Monthly Weekends",
      level: "Intermediate+",
      badge: "Competition",
      color: "primary"
    },
    {
      icon: Mic,
      title: "Guest Speaker Series",
      description: "Industry experts, researchers, and Anthropic team members share insights and experiences.",
      schedule: "Bi-weekly Fridays",
      level: "All Levels",
      badge: "Industry",
      color: "accent"
    },
    {
      icon: Users,
      title: "Project Teams",
      description: "Collaborative groups working on semester-long AI projects with real-world impact.",
      schedule: "Ongoing",
      level: "All Levels",
      badge: "Collaborative",
      color: "copper"
    },
    {
      icon: Heart,
      title: "Community Service AI",
      description: "Using AI tools responsibly to support local nonprofits and community organizations.",
      schedule: "Monthly Saturdays",
      level: "All Levels",
      badge: "Service",
      color: "accent"
    }
  ];

  return (
    <section id="programs" className="py-24 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Programs & <span className="bg-gradient-hero bg-clip-text text-transparent">Activities</span>
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            From research discussions to hands-on workshops, our diverse programs cater to all 
            skill levels and interests in the AI safety and development space.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((program, index) => (
            <Card key={index} className="border-border/50 bg-card/80 backdrop-blur-sm hover:shadow-medium transition-all duration-300 hover:scale-[1.02] group">
              <CardHeader>
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 bg-gradient-${program.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <program.icon className="w-6 h-6 text-white" />
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {program.badge}
                  </Badge>
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                  {program.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  {program.description}
                </p>
                <div className="space-y-2 pt-4 border-t border-border/50">
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="w-4 h-4 text-accent" />
                    <span className="text-muted-foreground">{program.schedule}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="w-4 h-4 text-copper" />
                    <span className="text-muted-foreground">{program.level}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-card/80 to-secondary/50 border border-border/50 rounded-2xl p-8 backdrop-blur-sm max-w-2xl mx-auto">
            <h3 className="text-2xl font-semibold mb-4">Ready to Get Involved?</h3>
            <p className="text-muted-foreground mb-6">
              Join our Discord community to stay updated on all programs and activities, 
              or apply for membership to participate fully.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Badge variant="outline" className="text-sm py-2 px-4">
                💬 Discord for updates
              </Badge>
              <Badge variant="outline" className="text-sm py-2 px-4">
                📝 Membership for full participation
              </Badge>
              <Badge variant="outline" className="text-sm py-2 px-4">
                📸 Instagram for highlights
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Programs;