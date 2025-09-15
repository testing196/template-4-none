import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-balance mb-6">About Our Company</h2>
            <p className="text-lg text-muted-foreground text-pretty mb-6">
              With over a decade of experience, we've been at the forefront of innovation, helping businesses transform
              and thrive in an ever-changing digital landscape. Our commitment to excellence and customer satisfaction
              drives everything we do.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">Expert Team</h3>
                  <p className="text-muted-foreground">
                    Our skilled professionals bring years of industry experience to every project.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">Proven Results</h3>
                  <p className="text-muted-foreground">
                    We've helped hundreds of businesses achieve their goals and exceed expectations.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">24/7 Support</h3>
                  <p className="text-muted-foreground">
                    Our dedicated support team is always here when you need us most.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <img src="/images/about-image.png" alt="About us" className="w-full h-[400px] object-cover" />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
