import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Shield, Zap, Heart } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "SafeChat Assistant",
      description: "A Claude-powered chatbot with built-in safety guardrails for campus mental health support.",
      status: "In Development",
      team: "5 members",
      tech: ["Claude API", "React", "Node.js"],
      impact: "Mental Health",
      icon: Heart,
      color: "accent"
    },
    {
      title: "Research Paper Summarizer",
      description: "Tool for automatically summarizing AI safety research papers with accuracy verification.",
      status: "Beta Testing",
      team: "3 members",
      tech: ["Claude API", "Python", "FastAPI"],
      impact: "Academic Research",
      icon: Shield,
      color: "copper"
    },
    {
      title: "Ethical AI Grader",
      description: "Assists professors in providing consistent, fair feedback on programming assignments.",
      status: "Deployed",
      team: "4 members",
      tech: ["Claude API", "TypeScript", "Docker"],
      impact: "Education",
      icon: Zap,
      color: "primary"
    }
  ];

  return (
    <section id="projects" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Student <span className="bg-gradient-hero bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Our members collaborate on innovative projects that demonstrate responsible AI usage 
            while addressing real-world challenges in education, research, and community service.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {projects.map((project, index) => (
            <Card key={index} className="border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-large transition-all duration-300 hover:scale-[1.02] group">
              <CardHeader>
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 bg-gradient-${project.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <project.icon className="w-6 h-6 text-white" />
                  </div>
                  <Badge 
                    variant={project.status === "Deployed" ? "default" : "secondary"}
                    className="text-xs"
                  >
                    {project.status}
                  </Badge>
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  {project.description}
                </p>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Team Size:</span>
                    <span className="font-medium">{project.team}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Impact Area:</span>
                    <span className="font-medium text-accent">{project.impact}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1">
                  {project.tech.map((tech, techIndex) => (
                    <Badge key={techIndex} variant="outline" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-2 pt-2">
                  <Button variant="outline" size="sm" className="flex-1 text-xs">
                    <Github className="w-3 h-3 mr-1" />
                    Code
                  </Button>
                  <Button variant="secondary" size="sm" className="flex-1 text-xs">
                    <ExternalLink className="w-3 h-3 mr-1" />
                    Demo
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-card/80 to-secondary/50 border border-border/50 rounded-3xl p-8 md:p-12 text-center backdrop-blur-sm">
          <h3 className="text-2xl font-semibold mb-4">Have a Project Idea?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            We're always looking for new project ideas that demonstrate responsible AI usage. 
            Join our community to propose your ideas and find collaborators.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" asChild>
              <a href="https://discord.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                💬 Discuss Ideas on Discord
              </a>
            </Button>
            <Button variant="outline" asChild>
              <a href="https://forms.google.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                📝 Submit Project Proposal
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;