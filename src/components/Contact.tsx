import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, MapPin, Phone } from "lucide-react";

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" ref={ref} className="min-h-screen bg-primary py-24 md:py-32 flex items-center">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="font-display text-6xl md:text-8xl lg:text-9xl text-primary-foreground mb-12 leading-tight">
            LET'S TALK
          </h2>
          
          <p className="text-primary-foreground/80 text-lg md:text-xl mb-16 max-w-2xl mx-auto">
            Ready to start your next project? Get in touch and let's create something extraordinary together.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              { icon: Mail, label: "Email", value: "hello@company.com" },
              { icon: Phone, label: "Phone", value: "+1 (555) 123-4567" },
              { icon: MapPin, label: "Location", value: "New York, NY" },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex flex-col items-center gap-4"
              >
                <item.icon className="text-accent" size={32} />
                <div>
                  <p className="text-primary-foreground/60 text-sm tracking-widest mb-1">
                    {item.label}
                  </p>
                  <p className="text-primary-foreground font-medium">
                    {item.value}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.a
            href="mailto:hello@company.com"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="inline-flex items-center gap-2 px-12 py-5 bg-secondary text-secondary-foreground font-display text-xl tracking-wider hover:bg-secondary/90 transition-all"
          >
            START A PROJECT
          </motion.a>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="absolute bottom-8 left-0 right-0 text-center text-primary-foreground/40 text-sm"
      >
        © 2024 Your Company. All rights reserved.
      </motion.footer>
    </section>
  );
};

export default Contact;
