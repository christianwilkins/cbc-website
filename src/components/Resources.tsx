import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, BookOpen, Code, Shield, Video, Download, Star } from "lucide-react";

const Resources = () => {
  const resources = [
    {
      category: "Getting Started",
      icon: BookOpen,
      color: "accent",
      items: [
        {
          title: "Claude API Quickstart Guide",
          description: "Step-by-step tutorial for beginners to start building with Claude",
          type: "Tutorial",
          difficulty: "Beginner",
          link: "#"
        },
        {
          title: "Prompt Engineering Fundamentals",
          description: "Learn the basics of effective prompt design and optimization",
          type: "Guide",
          difficulty: "Beginner",
          link: "#"
        }
      ]
    },
    {
      category: "AI Safety Research",
      icon: Shield,
      color: "primary",
      items: [
        {
          title: "Constitutional AI Paper",
          description: "Anthropic's groundbreaking research on AI safety through constitutional methods",
          type: "Research Paper",
          difficulty: "Advanced",
          link: "#"
        },
        {
          title: "AI Alignment Reading List",
          description: "Curated collection of essential papers in AI safety and alignment",
          type: "Collection",
          difficulty: "Intermediate",
          link: "#"
        }
      ]
    },
    {
      category: "Code & APIs",
      icon: Code,
      color: "copper",
      items: [
        {
          title: "Claude API Documentation",
          description: "Official Anthropic documentation for Claude's API",
          type: "Documentation",
          difficulty: "All Levels",
          link: "#"
        },
        {
          title: "Club Project Templates",
          description: "Starter code and templates for common Claude applications",
          type: "Code",
          difficulty: "Intermediate",
          link: "#"
        }
      ]
    },
    {
      category: "Learning Materials",
      icon: Video,
      color: "accent",
      items: [
        {
          title: "Weekly Meeting Recordings",
          description: "Access to recorded presentations and discussions from our meetings",
          type: "Video",
          difficulty: "All Levels",
          link: "#"
        },
        {
          title: "Workshop Slides Archive",
          description: "Presentation materials from all our hands-on workshops",
          type: "Slides",
          difficulty: "All Levels",
          link: "#"
        }
      ]
    }
  ];

  const externalLinks = [
    {
      title: "Anthropic Academy",
      description: "Official educational resources from Anthropic",
      url: "https://anthropic.com",
      badge: "Official"
    },
    {
      title: "Claude Documentation",
      description: "Complete API reference and guides",
      url: "https://docs.anthropic.com",
      badge: "Documentation"
    },
    {
      title: "AI Safety Research Hub",
      description: "Latest research papers and publications",
      url: "https://aisafety.org",
      badge: "Research"
    },
    {
      title: "MSU Computer Science",
      description: "Department resources and course information",
      url: "https://cse.msu.edu",
      badge: "Academic"
    }
  ];

  return (
    <section id="resources" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Learning <span className="bg-gradient-hero bg-clip-text text-transparent">Resources</span>
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Comprehensive collection of guides, research papers, code examples, and learning materials 
            to help you master Claude AI and advance AI safety research.
          </p>
        </div>

        {/* Resource Categories */}
        <div className="space-y-12 mb-16">
          {resources.map((category, categoryIndex) => (
            <div key={categoryIndex}>
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-10 h-10 bg-gradient-${category.color} rounded-xl flex items-center justify-center`}>
                  <category.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground">{category.category}</h3>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {category.items.map((item, itemIndex) => (
                  <Card key={itemIndex} className="border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-medium transition-all duration-300 hover:scale-[1.02]">
                    <CardHeader>
                      <div className="flex items-start justify-between mb-2">
                        <Badge variant="secondary" className="text-xs">
                          {item.type}
                        </Badge>
                        <Badge 
                          variant={item.difficulty === "Beginner" ? "default" : item.difficulty === "Intermediate" ? "secondary" : "outline"}
                          className="text-xs"
                        >
                          {item.difficulty}
                        </Badge>
                      </div>
                      <CardTitle className="text-lg">{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-muted-foreground text-sm">
                        {item.description}
                      </p>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="flex-1 text-xs">
                          <BookOpen className="w-3 h-3 mr-1" />
                          View Resource
                        </Button>
                        <Button variant="secondary" size="sm" className="text-xs">
                          <Download className="w-3 h-3" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* External Resources */}
        <div className="mb-12">
          <h3 className="text-2xl font-semibold mb-8 text-center">External Resources</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {externalLinks.map((link, index) => (
              <Card key={index} className="border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-medium transition-all duration-300 hover:scale-[1.02] group">
                <CardHeader className="text-center">
                  <Badge variant="outline" className="text-xs mb-2 mx-auto w-fit">
                    {link.badge}
                  </Badge>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors duration-300">
                    {link.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                  <p className="text-muted-foreground text-sm">
                    {link.description}
                  </p>
                  <Button variant="outline" size="sm" className="w-full" asChild>
                    <a href={link.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                      <ExternalLink className="w-3 h-3" />
                      Visit Resource
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Member Resources CTA */}
        <div className="bg-gradient-to-r from-card/80 to-secondary/50 border border-border/50 rounded-3xl p-8 md:p-12 text-center backdrop-blur-sm">
          <h3 className="text-2xl font-semibold mb-4">Access Exclusive Member Resources</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Club members get access to exclusive resources including recorded workshops, 
            project templates, and our private knowledge base with curated research papers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" asChild>
              <a href="https://forms.google.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                📝 Apply for Membership
                <ExternalLink className="w-4 h-4" />
              </a>
            </Button>
            <Button variant="outline" asChild>
              <a href="https://discord.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                💬 Ask Questions on Discord
              </a>
            </Button>
          </div>
          
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Badge variant="outline" className="text-sm py-1 px-3">
              <Star className="w-3 h-3 mr-1" />
              Exclusive Workshops
            </Badge>
            <Badge variant="outline" className="text-sm py-1 px-3">
              <Code className="w-3 h-3 mr-1" />
              Code Templates
            </Badge>
            <Badge variant="outline" className="text-sm py-1 px-3">
              <Shield className="w-3 h-3 mr-1" />
              Safety Research
            </Badge>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resources;