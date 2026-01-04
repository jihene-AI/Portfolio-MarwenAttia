import { Building2 } from "lucide-react";

interface Experience {
  period: string;
  school: string;
  location: string;
  isCurrent?: boolean;
}

const experiences: Experience[] = [
  {
    period: "Present",
    school: "School in Sharjah",
    location: "Sharjah, UAE",
    isCurrent: true,
  },
  {
    period: "Previous",
    school: "School in Al Ain",
    location: "Al Ain, UAE",
  },
  {
    period: "Earlier",
    school: "College Les Elites",
    location: "Sousse, Tunisia",
  },
  {
    period: "Earlier",
    school: "Ecole des Soeurs",
    location: "Sousse, Tunisia",
  },
  {
    period: "Earlier",
    school: "Ecole Marie Curie",
    location: "Sousse, Tunisia",
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 bg-muted">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-secondary font-medium tracking-widest uppercase mb-4">
            Career Journey
          </p>
          <h2 className="font-display text-5xl md:text-6xl text-foreground">
            PROFESSIONAL<br />
            <span className="text-gradient">EXPERIENCE</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border md:left-1/2 md:-translate-x-1/2" />

            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative flex items-center gap-8 mb-12 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-secondary z-10">
                  {exp.isCurrent && (
                    <span className="absolute inset-0 rounded-full bg-secondary animate-ping opacity-50" />
                  )}
                </div>

                {/* Content Card */}
                <div
                  className={`ml-20 md:ml-0 md:w-[calc(50%-2rem)] bg-card p-6 rounded-2xl shadow-card hover:shadow-elevated transition-shadow ${
                    index % 2 === 0 ? "md:mr-auto" : "md:ml-auto"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Building2 className="text-primary" size={24} />
                    </div>
                    <div>
                      <span className="inline-block px-3 py-1 bg-secondary/10 text-secondary text-xs font-semibold rounded-full mb-2">
                        {exp.period}
                      </span>
                      <h3 className="font-semibold text-foreground text-lg mb-1">
                        {exp.school}
                      </h3>
                      <p className="text-muted-foreground">{exp.location}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
