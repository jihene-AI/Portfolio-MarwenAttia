import { GraduationCap, MapPin, Trophy } from "lucide-react";

const AboutSection = () => {
  const stats = [
    { value: "36", label: "Years Old" },
    { value: "10+", label: "Years Teaching" },
    { value: "3", label: "Countries" },
    { value: "6+", label: "Schools" },
  ];

  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="animate-slide-in-left">
            <p className="text-secondary font-medium tracking-widest uppercase mb-4">
              About Me
            </p>
            <h2 className="font-display text-5xl md:text-6xl text-foreground mb-6">
              PASSION FOR<br />
              <span className="text-gradient">PHYSICAL EDUCATION</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              I am a dedicated Physical Education teacher with a passion for nurturing young minds and bodies through the power of sports and physical activity. My journey began in Tunisia and has taken me across the globe to the United Arab Emirates.
            </p>
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                <GraduationCap className="text-secondary" size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Education</h3>
                <p className="text-muted-foreground">
                  Institut Supérieur du Sport et de l'Education Physique de Sfax, Tunisia
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="text-secondary" size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Current Location</h3>
                <p className="text-muted-foreground">
                  Sharjah, United Arab Emirates
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                <Trophy className="text-secondary" size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Achievement</h3>
                <p className="text-muted-foreground">
                  Star of the Noujoom Competition
                </p>
              </div>
            </div>
          </div>

          {/* Right - Stats */}
          <div className="grid grid-cols-2 gap-6 animate-slide-in-right">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-card p-8 rounded-2xl shadow-card text-center hover:shadow-elevated transition-shadow"
              >
                <p className="font-display text-5xl md:text-6xl text-gradient mb-2">
                  {stat.value}
                </p>
                <p className="text-muted-foreground font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
