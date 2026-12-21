import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone, Mail } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-14 bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="bg-gradient-to-br from-primary via-primary to-lavender rounded-2xl p-8 md:p-12 text-center relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-display text-primary-foreground mb-4">
              Ready to Give Your Child the Best Start?
            </h2>
            <p className="text-base text-primary-foreground/80 mb-8 max-w-xl mx-auto">
              Join our community of learners and watch your child blossom. Enrollment for the new academic year is now open!
            </p>

            <div className="flex justify-center mb-8">
              <Button variant="hero" size="lg" asChild>
                <Link to="/admissions" className="group">
                  Apply Now
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-primary-foreground/80">
              <a href="tel:+27717983248" className="flex items-center gap-3 hover:text-secondary transition-colors">
                <div className="w-9 h-9 rounded-full bg-primary-foreground/10 flex items-center justify-center">
                  <Phone className="w-4 h-4" />
                </div>
                <span className="text-sm">(+27) 71 798 3248</span>
              </a>
              <a href="mailto:mosengela.nkosinathi02@gmail.com" className="flex items-center gap-3 hover:text-secondary transition-colors">
                <div className="w-9 h-9 rounded-full bg-primary-foreground/10 flex items-center justify-center">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="text-sm">mosengela.nkosinathi02@gmail.com</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
