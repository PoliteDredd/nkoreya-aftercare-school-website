import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock, Facebook } from "lucide-react";
import logoImg from "@/assets/logo.jpg";

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 pt-12 pb-6">
        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">

          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2.5 group w-fit">
              <img
                src={logoImg}
                alt="Nkoreya Tutoring Services Logo"
                className="h-12 w-auto object-contain rounded-lg group-hover:scale-105 transition-transform duration-300"
              />
              <div>
                <p className="font-display text-base text-secondary leading-tight">Nkoreya</p>
                <p className="text-xs text-muted-foreground">Tutoring Services</p>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Shaping young minds for a bright future through quality education, care, and creativity since 2024.
            </p>
            <a
              href="https://www.facebook.com/story.php?story_fbid=122114640717174076&id=61585222303605&rdid=VdN5g4TlryyrvM6G&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2Fp%2F1b5mK2vwdQ%2F#"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-9 h-9 rounded-lg bg-muted/20 items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              aria-label="Visit our Facebook page"
            >
              <Facebook className="w-4 h-4" />
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-secondary uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { href: "/about", label: "About Us" },
                { href: "/academics", label: "Academics" },
                { href: "/admissions", label: "Admissions" },
                { href: "/gallery", label: "Gallery" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-secondary transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-secondary uppercase tracking-wider mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span className="text-sm text-muted-foreground leading-snug">
                  Thabang Primary School, Inyoni Road &amp; Thakadu Rd, Vosloorus Ext 3, South Africa
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <span className="text-sm text-muted-foreground">(+27) 71 798 3248</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <span className="text-sm text-muted-foreground">(+27) 68 348 2412</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <span className="text-sm text-muted-foreground">mosengela.nkosinathi02@gmail.com</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <span className="text-sm text-muted-foreground">dlaminitumelo152@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-sm font-semibold text-secondary uppercase tracking-wider mb-4">Hours</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <div className="text-sm">
                  <p className="text-muted-foreground">Mon – Fri</p>
                  <p className="text-secondary font-medium">15:00 – 18:30</p>
                  <p className="text-muted-foreground mt-1.5">Saturday</p>
                  <p className="text-secondary font-medium">08:00 – 12:00</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <div className="text-sm">
                  <p className="text-muted-foreground">Office Hours</p>
                  <p className="text-secondary font-medium">09:30 – 18:00</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-muted/15 pt-5 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-muted-foreground">
            © 2026 Nkoreya Tutoring Services. All rights reserved.
          </p>
          <div className="flex gap-5">
            <a href="#" className="text-xs text-muted-foreground hover:text-secondary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-muted-foreground hover:text-secondary transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
