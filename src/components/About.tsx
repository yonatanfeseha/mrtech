import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

import webImg from "@/assets/webImg.jpg";
import mobileImg from "@/assets/mobilImg.jpg";
import nfcImg from "@/assets/nfcImg.jpg";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const services = [
    {
      number: "01",
      title: "Web Applications",
      description:
        "We build high-performing, scalable web applications tailored to your business needs.",
      img: webImg,
    },
    {
      number: "02",
      title: "Mobile Applications",
      description:
        "From concept to launch, we craft modern mobile apps with smooth UI and fast performance.",
      img: mobileImg,
    },
    {
      number: "03",
      title: "NFC Card Business",
      description:
        "We design and produce digital NFC business cards with instant share technology.",
      img: nfcImg,
      link: "https://mrcardet.netlify.app/",
      button: true,
    },
  ];

  return (
    <section
      id="about"
      ref={ref}
      className="min-h-screen bg-background py-24 md:py-32"
    >
      <div className="container mx-auto px-6">
        {/* Header */}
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
            We deliver digital products that help businesses grow — combining
            innovation, design, and modern technology to create powerful
            solutions.
          </p>
        </motion.div>

        {/* Services */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group"
            >
              {/* Number */}
              <div className="mb-4">
                <span className="font-display text-6xl text-accent/20 group-hover:text-accent/40 transition-colors">
                  {service.number}
                </span>
              </div>

              {/* Image */}
              <div className="w-full h-48 mb-6 overflow-hidden rounded-xl">
                <img
                  src={service.img}
                  className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition duration-300"
                />
              </div>

              {/* Title */}
              <h3 className="font-display text-3xl text-foreground mb-4 tracking-wide">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-foreground/60 leading-relaxed mb-6">
                {service.description}
              </p>

              {/* GET STARTED button ONLY for NFC */}
              {service.button && (
                <a
                  href={service.link}
                  target="_blank"
                  className="inline-block bg-accent text-white py-3 px-6 rounded-lg font-medium tracking-wide hover:bg-accent/90 transition"
                >
                  Get Started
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
