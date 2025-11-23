import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import work1 from "@/assets/work-1.jpg";
import work2 from "@/assets/work-2.jpg";
import work3 from "@/assets/work-3.jpg";

const Work = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects = [
    {
      image: work1,
      title: "Digital Innovation",
      category: "Technology",
    },
    {
      image: work2,
      title: "Creative Workspace",
      category: "Design",
    },
    {
      image: work3,
      title: "Future Systems",
      category: "Development",
    },
  ];

  return (
    <section id="work" ref={ref} className="min-h-screen bg-muted py-24 md:py-32">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h2 className="font-display text-5xl md:text-7xl lg:text-8xl text-foreground mb-8 leading-tight">
            SELECTED WORK
          </h2>
          <p className="text-foreground/70 text-lg md:text-xl max-w-2xl">
            A showcase of our latest projects and collaborations
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-square overflow-hidden mb-4">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-300" />
              </div>
              <div className="space-y-2">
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
