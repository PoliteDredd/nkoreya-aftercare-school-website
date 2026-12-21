import { Heart, Shield, Lightbulb, Users, Palette, TreePine } from "lucide-react";

const features = [
  {
    icon: Heart,
    title: "Nurturing Environment",
    description: "A warm, caring atmosphere where every child feels valued and supported.",
    color: "bg-coral-light text-coral",
  },
  {
    icon: Shield,
    title: "Safe & Secure",
    description: "State-of-the-art security systems and trained staff ensure your child's safety.",
    color: "bg-sky-light text-sky",
  },
  {
    icon: Users,
    title: "Small Class Sizes",
    description: "Individual attention with a 15:1 student-to-teacher ratio for personalized learning.",
    color: "bg-lavender-light text-lavender",
  },
 
];

export function Features() {
  return (
    <section className="py-14 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <span className="inline-block bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-semibold mb-3">
            Why Choose Us
          </span>
          <h2 className="text-2xl md:text-3xl font-display text-foreground mb-3">
            What Makes Us <span className="text-gradient">Special</span>
          </h2>
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
            We combine traditional values with modern education to create the perfect learning experience
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-card p-6 rounded-2xl shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-display text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
