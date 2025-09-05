import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, MapPin, Users, ExternalLink } from "lucide-react";

const Events = () => {
  const upcomingEvents = [
    {
      date: "Dec 10",
      time: "7:00 PM",
      title: "AI Safety Research Paper Discussion",
      location: "Engineering Building 3405",
      description: "Deep dive into 'Constitutional AI: Harmlessness from AI Feedback' by Anthropic researchers.",
      type: "Research",
      attendees: "15+ expected"
    },
    {
      date: "Dec 17",
      time: "6:00 PM",
      title: "Claude API Workshop: Advanced Prompting",
      location: "Engineering Building 3405",
      description: "Learn advanced prompt engineering techniques and API best practices.",
      type: "Workshop",
      attendees: "20+ expected"
    },
    {
      date: "Jan 14-15",
      time: "All Day",
      title: "AI Safety Hackathon",
      location: "MSU Engineering Building",
      description: "48-hour hackathon focused on building beneficial AI applications with safety first.",
      type: "Hackathon",
      attendees: "40+ expected"
    }
  ];

  const pastHighlights = [
    {
      title: "Guest Speaker: Anthropic Researcher",
      date: "Nov 2024",
      description: "Dr. Sarah Chen discussed the latest developments in constitutional AI and safety research.",
      attendees: "50+ members"
    },
    {
      title: "MSU AI Safety Week",
      date: "Oct 2024",
      description: "Week-long series of events promoting responsible AI development across campus.",
      attendees: "200+ participants"
    },
    {
      title: "Claude API Launch Workshop",
      date: "Sep 2024",
      description: "Hands-on workshop introducing members to Claude's API and prompt engineering.",
      attendees: "35+ members"
    }
  ];

  return (
    <section id="events" className="py-24 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Events & <span className="bg-gradient-hero bg-clip-text text-transparent">Calendar</span>
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Join us for workshops, research discussions, hackathons, and special events that bring 
            together the MSU AI community and industry experts.
          </p>
        </div>

        {/* Upcoming Events */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold mb-8 text-center">Upcoming Events</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.map((event, index) => (
              <Card key={index} className="border-border/50 bg-card/80 backdrop-blur-sm hover:shadow-medium transition-all duration-300 hover:scale-[1.02]">
                <CardHeader>
                  <div className="flex items-start justify-between mb-4">
                    <div className="bg-gradient-primary text-primary-foreground rounded-lg px-3 py-2 text-sm font-semibold">
                      {event.date}
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {event.type}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{event.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground text-sm">
                    {event.description}
                  </p>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4 text-accent" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4 text-accent" />
                      <span>{event.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users className="w-4 h-4 text-copper" />
                      <span>{event.attendees}</span>
                    </div>
                  </div>

                  <Button variant="outline" size="sm" className="w-full mt-4">
                    <Calendar className="w-4 h-4 mr-2" />
                    Add to Calendar
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Past Highlights */}
        <div className="mb-12">
          <h3 className="text-2xl font-semibold mb-8 text-center">Recent Highlights</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {pastHighlights.map((event, index) => (
              <Card key={index} className="border-border/50 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline" className="text-xs">
                      {event.date}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{event.attendees}</span>
                  </div>
                  <CardTitle className="text-lg">{event.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">
                    {event.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Event Registration CTA */}
        <div className="bg-gradient-to-r from-card/80 to-secondary/50 border border-border/50 rounded-3xl p-8 md:p-12 text-center backdrop-blur-sm">
          <h3 className="text-2xl font-semibold mb-4">Stay Updated on Events</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Never miss an event! Join our Discord for real-time updates, or follow us on Instagram 
            for event highlights and behind-the-scenes content.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" asChild>
              <a href="https://discord.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                💬 Join Discord for Updates
              </a>
            </Button>
            <Button variant="accent" asChild>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                📸 Follow on Instagram
              </a>
            </Button>
            <Button variant="outline" asChild>
              <a href="https://forms.google.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                📝 Apply for Membership
                <ExternalLink className="w-4 h-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Events;