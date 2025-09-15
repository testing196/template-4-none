import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Zap, Shield, Users, TrendingUp, Clock, Award } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Experience blazing-fast performance that keeps your business moving at the speed of innovation.",
  },
  {
    icon: Shield,
    title: "Secure & Reliable",
    description: "Enterprise-grade security ensures your data and operations are protected around the clock.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Seamless collaboration tools that bring your team together, no matter where they are.",
  },
  {
    icon: TrendingUp,
    title: "Growth Analytics",
    description: "Powerful insights and analytics to help you make data-driven decisions for growth.",
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description: "Round-the-clock availability ensures your business never stops, even when you do.",
  },
  {
    icon: Award,
    title: "Award Winning",
    description: "Recognized by industry leaders for excellence in innovation and customer satisfaction.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">Why Choose Us</h2>
          <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
            Discover the features and benefits that set us apart from the competition and make us the preferred choice
            for businesses worldwide.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-pretty">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
