import { Facebook, Twitter, Instagram, Linkedin, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-sidebar text-sidebar-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold text-sidebar-primary mb-4">YourBrand</h3>
            <p className="text-sidebar-foreground/80 mb-4">
              Transforming businesses with innovative solutions and expert guidance. Your success is our mission.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-sidebar-foreground/60 hover:text-sidebar-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-sidebar-foreground/60 hover:text-sidebar-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-sidebar-foreground/60 hover:text-sidebar-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-sidebar-foreground/60 hover:text-sidebar-primary transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-sidebar-foreground/80 hover:text-sidebar-primary transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="text-sidebar-foreground/80 hover:text-sidebar-primary transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#features" className="text-sidebar-foreground/80 hover:text-sidebar-primary transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a
                  href="#testimonials"
                  className="text-sidebar-foreground/80 hover:text-sidebar-primary transition-colors"
                >
                  Testimonials
                </a>
              </li>
              <li>
                <a href="#contact" className="text-sidebar-foreground/80 hover:text-sidebar-primary transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sidebar-foreground/80 hover:text-sidebar-primary transition-colors">
                  Consulting
                </a>
              </li>
              <li>
                <a href="#" className="text-sidebar-foreground/80 hover:text-sidebar-primary transition-colors">
                  Development
                </a>
              </li>
              <li>
                <a href="#" className="text-sidebar-foreground/80 hover:text-sidebar-primary transition-colors">
                  Support
                </a>
              </li>
              <li>
                <a href="#" className="text-sidebar-foreground/80 hover:text-sidebar-primary transition-colors">
                  Training
                </a>
              </li>
              <li>
                <a href="#" className="text-sidebar-foreground/80 hover:text-sidebar-primary transition-colors">
                  Maintenance
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact Info</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-sidebar-primary" />
                <span className="text-sidebar-foreground/80">hello@yourbrand.com</span>
              </div>
              <p className="text-sidebar-foreground/80">+1 (555) 123-4567</p>
              <p className="text-sidebar-foreground/80">
                123 Business Street
                <br />
                Suite 100
                <br />
                City, State 12345
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-sidebar-border mt-8 pt-8 text-center">
          <p className="text-sidebar-foreground/60">
            © 2024 YourBrand. All rights reserved. | Privacy Policy | Terms of Service
          </p>
        </div>
      </div>
    </footer>
  )
}
