import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, MapPin, Phone, Instagram, Linkedin } from "lucide-react";

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section
      id="contact"
      ref={ref}
      className="bg-primary py-16 flex items-center"
    >
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          {/* Small Title */}
          <h2 className="font-display text-3xl md:text-4xl text-primary-foreground mb-6">
            Contact
          </h2>

          {/* Compact Grid: Email / Phone / Location / Socials */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
            {[
              { icon: Mail, label: "Email", value: "mrtech@gmail.com" },
              { icon: Phone, label: "Phone", value: "+251983007657" },
              {
                icon: MapPin,
                label: "Location",
                value: "Addis Ababa, Ethiopia",
              },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center gap-2"
              >
                <item.icon className="text-accent" size={24} />
                <p className="text-primary-foreground text-sm font-medium">
                  {item.value}
                </p>
              </motion.div>
            ))}

            {/* Social Icons in same row */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex items-center justify-center gap-6"
            >
              <a
                href="#"
                className="text-primary-foreground/70 hover:text-accent transition"
              >
                <Instagram size={24} />
              </a>
              <a
                href="#"
                className="text-primary-foreground/70 hover:text-accent transition"
              >
                <Linkedin size={24} />
              </a>
            </motion.div>
          </div>

          {/* Compact Contact Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-3xl mx-auto grid grid-cols-1 gap-4 text-left"
          >
            {/* Inputs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                placeholder="Name"
                className="w-full px-4 py-3 bg-primary-foreground/5 border border-primary-foreground/10 text-sm text-primary-foreground focus:outline-none focus:border-accent"
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email"
                className="w-full px-4 py-3 bg-primary-foreground/5 border border-primary-foreground/10 text-sm text-primary-foreground focus:outline-none focus:border-accent"
                required
              />
            </div>

            <textarea
              name="message"
              rows={4}
              placeholder="Message"
              className="w-full px-4 py-3 bg-primary-foreground/5 border border-primary-foreground/10 text-sm text-primary-foreground focus:outline-none focus:border-accent"
              required
            ></textarea>

            <button
              type="submit"
              className="px-10 py-3 bg-secondary text-secondary-foreground font-display text-sm hover:bg-secondary/80 transition"
            >
              SEND
            </button>
          </motion.form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
