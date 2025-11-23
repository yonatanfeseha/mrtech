import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const services = [
    {
      number: "01",
      title: "Software Solutions",
      description: "Custom software development tailored to your business needs with cutting-edge technology",
    },
    {
      number: "02",
      title: "NFC Cards",
      description: "Smart NFC card solutions through our dedicated platform - MR Card",
      link: "https://mrcard.com"
    },
    {
      number: "03",
      title: "Digital Innovation",
      description: "Transforming ideas into powerful digital experiences that drive growth",
    },
  ];

  return (
    <section id="about" ref={ref} className="min-h-screen bg-background py-24 md:py-32">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto mb-20"
        >
          <h2 className="font-display text-5xl md:text-7xl lg:text-8xl text-foreground mb-8 leading-tight">
            WHAT WE DO
          </h2>
          <p className="text-foreground/70 text-lg md:text-xl leading-relaxed max-w-3xl">
            At MR TECH, we deliver innovative software solutions and NFC technology 
            to empower businesses in the digital age.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group"
            >
              <div className="mb-4">
                <span className="font-display text-6xl text-accent/20 group-hover:text-accent/40 transition-colors">
                  {service.number}
                </span>
              </div>
              <h3 className="font-display text-3xl text-foreground mb-4 tracking-wide">
                {service.title}
              </h3>
              <p className="text-foreground/60 leading-relaxed mb-4">
                {service.description}
              </p>
              {service.link && (
                <a 
                  href={service.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/80 transition-colors inline-flex items-center gap-2 text-sm font-medium"
                >
                  Visit MR Card →
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
