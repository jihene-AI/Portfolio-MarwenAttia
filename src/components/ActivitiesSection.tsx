import { Camera, Play, Users } from "lucide-react";

import funday1 from "@/assets/funday-1.jpg";
import funday2 from "@/assets/funday-2.jpg";
import classroom from "@/assets/classroom.jpg";

const ActivitiesSection = () => {
  const fundayPhotos = [
    { src: funday1, alt: "Fun Day Event - Team celebration" },
    { src: funday2, alt: "Fun Day Event - Students group photo" },
  ];

  return (
    <section id="activities" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-secondary/20 px-4 py-2 rounded-full mb-6">
            <Camera className="text-secondary" size={20} />
            <span className="text-foreground font-medium">In Action</span>
          </div>
          <h2 className="font-display text-5xl md:text-6xl text-foreground mb-4">
            TEACHING<br />
            <span className="text-secondary">ACTIVITIES</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Moments from school events, fun days with students, and my organized PE classes.
          </p>
        </div>

        {/* Fun Day Event */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <Users className="text-secondary" size={28} />
            <h3 className="font-display text-3xl text-foreground">Fun Day with Students</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {fundayPhotos.map((photo, index) => (
              <div
                key={index}
                className="aspect-video rounded-2xl overflow-hidden group cursor-pointer"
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

        {/* Classroom Organization */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <Camera className="text-secondary" size={28} />
            <h3 className="font-display text-3xl text-foreground">Classroom Setup</h3>
          </div>
          <div className="rounded-2xl overflow-hidden group cursor-pointer max-w-4xl mx-auto">
            <img
              src={classroom}
              alt="PE Classroom organization with equipment"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </div>

        {/* Class Video */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <Play className="text-secondary fill-secondary" size={28} />
            <h3 className="font-display text-3xl text-foreground">Class in Action</h3>
          </div>
          <div className="rounded-2xl overflow-hidden max-w-4xl mx-auto bg-primary/10">
            <video
              controls
              className="w-full aspect-video"
              poster={classroom}
            >
              <source src="/videos/class-video.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ActivitiesSection;
