import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

import work1 from "@/assets/ras1.jpg";
import work2 from "@/assets/ras2.jpg";
import work3 from "@/assets/ras3.jpg";
import work4 from "@/assets/ras4.jpg";

// Other project images
import work5 from "@/assets/work-1.jpg";
import work6 from "@/assets/work-2.jpg";

const Work = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const gymImages = [work1, work2, work3, work4];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % gymImages.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [paused, gymImages.length]);

  // Grid projects with Gym Management System first
  const projects = [
    { title: "Gym Management System", category: "Development", slider: true },
    { title: "Digital Menu", category: "Design", image: work5 },
    { title: "Future Systems", category: "Technology", image: work6 },
  ];

  return (
    <section
      id="work"
      ref={ref}
      className="min-h-screen bg-muted py-24 md:py-32"
    >
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center"
        >
          <h2 className="font-display text-5xl md:text-7xl lg:text-8xl text-foreground mb-8 leading-tight">
            SELECTED WORK
          </h2>
          <p className="text-foreground/70 text-lg md:text-xl max-w-2xl mx-auto">
            A showcase of our latest projects and collaborations
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-square overflow-hidden mb-4 rounded-xl">
                {project.slider ? (
                  <div
                    className="relative w-full h-full"
                    onMouseEnter={() => setPaused(true)}
                    onMouseLeave={() => setPaused(false)}
                  >
                    {gymImages.map((img, idx) => (
                      <motion.img
                        key={idx}
                        src={img}
                        alt={`Gym Slide ${idx + 1}`}
                        className="absolute top-0 left-0 w-full h-full object-contain"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: currentIndex === idx ? 1 : 0 }}
                        transition={{ duration: 0.8 }}
                      />
                    ))}
                  </div>
                ) : (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-300 rounded-xl" />
              </div>
              <div className="space-y-2 text-center">
                <p className="text-accent text-sm tracking-widest uppercase">
                  {project.category}
                </p>
                <h3 className="font-display text-2xl md:text-3xl text-foreground tracking-wide">
                  {project.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
