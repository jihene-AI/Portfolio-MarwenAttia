import { Star, Award } from "lucide-react";

import certificate1 from "@/assets/certificate-1.jpg";
import certificate2 from "@/assets/certificate-2.jpg";
import certificate3 from "@/assets/certificate-3.jpg";
import certificate4 from "@/assets/certificate-4.jpg";
import noujoom1 from "@/assets/noujoom-1.jpg";
import noujoom2 from "@/assets/noujoom-2.jpg";
import noujoom3 from "@/assets/noujoom-3.jpg";
import noujoom4 from "@/assets/noujoom-4.jpg";

const NoujoomSection = () => {
  const certificates = [
    { src: certificate1, alt: "Appreciation Certificate 1" },
    { src: certificate2, alt: "Appreciation Certificate 2" },
    { src: certificate3, alt: "Appreciation Certificate 3" },
    { src: certificate4, alt: "Appreciation Certificate 4" },
  ];

  const noujoomPhotos = [
    { src: noujoom1, alt: "Nujoom Awards Ceremony" },
    { src: noujoom2, alt: "Nujoom Awards - Students Star Winner" },
    { src: noujoom3, alt: "Nujoom Awards Stage" },
    { src: noujoom4, alt: "Nujoom Students Star Trophy" },
  ];

  return (
    <section id="noujoom" className="py-24 bg-primary">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-secondary/20 px-4 py-2 rounded-full mb-6">
            <Star className="text-secondary fill-secondary" size={20} />
            <span className="text-primary-foreground font-medium">Star Achievement</span>
          </div>
          <h2 className="font-display text-5xl md:text-6xl text-primary-foreground mb-4">
            NUJOOM<br />
            <span className="text-secondary">AWARDS</span>
          </h2>
          <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto">
            Proud winner of the <strong className="text-secondary">Students Star</strong> award at The Nujoom Awards, organized by Bukhatir Education Advancement.
          </p>
        </div>

        {/* Certificates of Appreciation */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <Award className="text-secondary" size={28} />
            <h3 className="font-display text-3xl text-primary-foreground">Certificates of Appreciation</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {certificates.map((cert, index) => (
              <div
                key={index}
                className="aspect-square rounded-2xl overflow-hidden group cursor-pointer"
              >
                <img
                  src={cert.src}
                  alt={cert.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Nujoom Awards Gallery */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <Star className="text-secondary fill-secondary" size={28} />
            <h3 className="font-display text-3xl text-primary-foreground">Nujoom Awards Gallery</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {noujoomPhotos.map((photo, index) => (
              <div
                key={index}
                className="aspect-[3/4] rounded-2xl overflow-hidden group cursor-pointer"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default NoujoomSection;
