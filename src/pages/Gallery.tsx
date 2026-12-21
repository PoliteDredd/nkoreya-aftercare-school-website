import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useState } from "react";
import { cn } from "@/lib/utils";
import tourVideo from "@/assets/tour.mp4";

// Images
import classroomImg from "@/assets/classroom.jpeg";
import musicClassImg from "@/assets/music-class.jpeg";
import sportsImg from "@/assets/sports-day.jpeg";
import libraryImg from "@/assets/library.jpeg";
import heroImg from "@/assets/hero-children.jpeg";
import event01 from "@/assets/event01.jpeg";
import event03 from "@/assets/event03.jpeg";
import event04 from "@/assets/event04.jpeg";
import event05 from "@/assets/event05.jpeg";
import event06 from "@/assets/event06.jpeg";
import event07 from "@/assets/event07.jpeg";
import event08 from "@/assets/event08.jpeg";

import Act2 from "@/assets/Act2.jpeg";
import Act3 from "@/assets/Act3.jpeg";
import Act4 from "@/assets/Act4.jpeg";
import Act5 from "@/assets/Act5.jpeg";
import Act6 from "@/assets/Act6.jpeg";

import class1 from "@/assets/class1.jpeg";
import class2 from "@/assets/class2.jpeg";
import class3 from "@/assets/class3.jpeg";

// Videos
import Act7 from "@/assets/Act7.mp4";
import Act8 from "@/assets/Act8.mp4";
import Act9 from "@/assets/Act9.mp4";
import Act10 from "@/assets/Act10.mp4";
import Act11 from "@/assets/Act11.mp4";
import Act12 from "@/assets/Act12.mp4";

import class4 from "@/assets/class4.mp4";
import class5 from "@/assets/class5.mp4";

const categories = ["All", "Classrooms", "Activities", "Events"];

type GalleryItem = {
  src: string;
  title: string;
  category: string;
  type: "image" | "video";
  alt: string;
};

const galleryImages: GalleryItem[] = [
  {
    src: classroomImg,
    title: "Internal Learning",
    category: "Classrooms",
    type: "image",
    alt: "Classroom",
  },
  {
    src: class1,
    title: "Internal Learning",
    category: "Classrooms",
    type: "image",
    alt: "Classroom",
  },
  {
    src: class2,
    title: "Internal Learning",
    category: "Classrooms",
    type: "image",
    alt: "Classroom",
  },
  {
    src: class3,
    title: "Internal Learning",
    category: "Classrooms",
    type: "image",
    alt: "Classroom",
  },
  {
    src: class4,
    title: "Classroom Session",
    category: "Classrooms",
    type: "video",
    alt: "Classroom video",
  },
  {
    src: class5,
    title: "Learning Session",
    category: "Classrooms",
    type: "video",
    alt: "Learning video",
  },

  {
    src: libraryImg,
    title: "School Library",
    category: "Activities",
    type: "image",
    alt: "Library",
  },
  {
    src: musicClassImg,
    title: "Music Session",
    category: "Activities",
    type: "image",
    alt: "Music session",
  },

  {
    src: Act2,
    title: "Agriculture Session",
    category: "Activities",
    type: "image",
    alt: "Agriculture",
  },
  {
    src: Act3,
    title: "Agriculture Session",
    category: "Activities",
    type: "image",
    alt: "Agriculture",
  },
  {
    src: Act4,
    title: "Agriculture Session",
    category: "Activities",
    type: "image",
    alt: "Agriculture",
  },
  {
    src: Act5,
    title: "Agriculture Session",
    category: "Activities",
    type: "image",
    alt: "Agriculture",
  },
  {
    src: Act6,
    title: "Agriculture Session",
    category: "Activities",
    type: "image",
    alt: "Agriculture",
  },

  {
    src: Act7,
    title: "Outing Video",
    category: "Activities",
    type: "video",
    alt: "Agriculture video",
  },
  {
    src: Act8,
    title: "Outing Video",
    category: "Activities",
    type: "video",
    alt: "Agriculture video",
  },
  {
    src: Act9,
    title: "Outing Video",
    category: "Activities",
    type: "video",
    alt: "Agriculture video",
  },
  {
    src: Act10,
    title: "Outing Video",
    category: "Activities",
    type: "video",
    alt: "Agriculture video",
  },
  {
    src: Act11,
    title: "Outing Video",
    category: "Activities",
    type: "video",
    alt: "Agriculture video",
  },
  {
    src: Act12,
    title: "Agriculture Video",
    category: "Activities",
    type: "video",
    alt: "Agriculture video",
  },

  {
    src: sportsImg,
    title: "Sports Day",
    category: "Events",
    type: "image",
    alt: "Sports day",
  },
  {
    src: heroImg,
    title: "Happy Students",
    category: "Events",
    type: "image",
    alt: "Students",
  },
  {
    src: event01,
    title: "School Event",
    category: "Events",
    type: "image",
    alt: "Event",
  },
  {
    src: event03,
    title: "Community Gathering",
    category: "Events",
    type: "image",
    alt: "Event",
  },
  {
    src: event04,
    title: "School Celebration",
    category: "Events",
    type: "image",
    alt: "Event",
  },
  {
    src: event05,
    title: "Annual Event",
    category: "Events",
    type: "image",
    alt: "Event",
  },
  {
    src: event06,
    title: "School Activity",
    category: "Events",
    type: "image",
    alt: "Event",
  },
  {
    src: event07,
    title: "Special Program",
    category: "Events",
    type: "image",
    alt: "Event",
  },
  {
    src: event08,
    title: "School Function",
    category: "Events",
    type: "image",
    alt: "Event",
  },
];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [showVideo, setShowVideo] = useState(false);

  const filteredImages =
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter(
          (img) => img.category === activeCategory
        );

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="pt-20">
        {/* Hero */}
        <section className="py-20 bg-gradient-to-br from-coral-light via-background to-sunshine-light">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
                Gallery
              </span>

              <h1 className="text-4xl md:text-5xl font-display text-foreground mb-6">
                Moments of{" "}
                <span className="text-gradient">
                  Joy & Learning
                </span>
              </h1>

              <p className="text-lg text-muted-foreground leading-relaxed">
                Take a visual tour of life at Nkoreya
                After-care Tutoring Services.
              </p>
            </div>
          </div>
        </section>

        {/* Filters */}
        <section className="py-8 bg-background sticky top-20 z-30 border-b border-border">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() =>
                    setActiveCategory(category)
                  }
                  className={cn(
                    "px-6 py-2 rounded-full font-medium transition-all duration-300",
                    activeCategory === category
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  )}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-12 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredImages.map((item, index) => (
                <div
                  key={index}
                  onClick={() => setSelectedItem(item)}
                  className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer shadow-soft hover:shadow-card transition-all duration-300"
                >
                  {item.type === "video" ? (
                    <video
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      muted
                      playsInline
                    >
                      <source
                        src={item.src}
                        type="video/mp4"
                      />
                    </video>
                  ) : (
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <span className="inline-block text-xs font-semibold text-primary bg-white px-2 py-1 rounded-full mb-2">
                      {item.category}
                    </span>

                    <h3 className="font-display text-lg text-white">
                      {item.title}
                    </h3>
                  </div>

                  {item.type === "video" && (
                    <div className="absolute top-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded-full">
                      ▶ Video
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Lightbox */}
        {selectedItem && (
          <div
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedItem(null)}
          >
            <div
              className="relative max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {selectedItem.type === "video" ? (
                <video
                  className="w-full rounded-3xl shadow-2xl max-h-[85vh]"
                  controls
                  autoPlay
                >
                  <source
                    src={selectedItem.src}
                    type="video/mp4"
                  />
                </video>
              ) : (
                <img
                  src={selectedItem.src}
                  alt={selectedItem.alt}
                  className="w-full rounded-3xl shadow-2xl max-h-[85vh] object-contain"
                />
              )}

              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent rounded-b-3xl">
                <span className="inline-block text-xs font-semibold text-primary bg-white px-2 py-1 rounded-full mb-2">
                  {selectedItem.category}
                </span>

                <h3 className="font-display text-2xl text-white">
                  {selectedItem.title}
                </h3>
              </div>

              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center text-black hover:bg-white transition-colors"
              >
                ✕
              </button>
            </div>
          </div>
        )}

        {/* Virtual Tour */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <span className="inline-block bg-lavender/20 text-lavender px-4 py-2 rounded-full text-sm font-semibold mb-4">
                Virtual Tour
              </span>

              <p className="text-muted-foreground max-w-2xl mx-auto">
                Can't visit in person? Take a virtual tour.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="aspect-video bg-card rounded-3xl shadow-card overflow-hidden">
                {!showVideo ? (
                  <div
                    className="relative w-full h-full cursor-pointer group"
                    onClick={() => setShowVideo(true)}
                  >
                    {/* Cover image */}
                    <img
                      src="/TOUR.png"
                      alt="Virtual Tour Cover"
                      className="w-full h-full object-cover"
                    />
                    {/* Dark overlay */}
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-300" />
                    {/* Play button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-20 h-20 rounded-full gradient-hero flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                        <svg
                          className="w-8 h-8 text-primary-foreground ml-1"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                    {/* Label */}
                    <div className="absolute bottom-6 left-0 right-0 text-center">
                      <p className="text-white font-display text-lg drop-shadow">Click to watch our Tour Video</p>
                    </div>
                  </div>

                ) : (
                  <video
                    className="w-full h-full"
                    controls
                    autoPlay
                  >
                    <source
                      src={tourVideo}
                      type="video/mp4"
                    />
                  </video>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Gallery;
