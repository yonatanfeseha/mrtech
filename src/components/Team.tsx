import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Linkedin } from "lucide-react";

const Team = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const team = [
    {
      name: "Team Member 1",
      role: "CEO & Founder",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop",
      email: "member1@mrtech.com",
      linkedin: "https://linkedin.com",
    },
    {
      name: "Team Member 2",
      role: "CTO",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
      email: "member2@mrtech.com",
      linkedin: "https://linkedin.com",
    },
    {
      name: "Team Member 3",
      role: "Lead Developer",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop",
      email: "member3@mrtech.com",
      linkedin: "https://linkedin.com",
    },
    {
      name: "Team Member 4",
      role: "UI/UX Designer",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
      email: "member4@mrtech.com",
      linkedin: "https://linkedin.com",
    },
    {
      name: "Team Member 5",
      role: "Product Manager",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
      email: "member5@mrtech.com",
      linkedin: "https://linkedin.com",
    },
    {
      name: "Team Member 6",
      role: "Marketing Director",
      image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=400&fit=crop",
      email: "member6@mrtech.com",
      linkedin: "https://linkedin.com",
    },
  ];

  return (
    <section id="team" ref={ref} className="min-h-screen bg-background py-24 md:py-32">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto mb-20"
        >
          <h2 className="font-display text-5xl md:text-7xl lg:text-8xl text-foreground mb-8 leading-tight">
            OUR TEAM
          </h2>
          <p className="text-foreground/70 text-lg md:text-xl leading-relaxed max-w-3xl">
            Meet the talented individuals behind MR TECH who make innovation happen.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl text-foreground mb-2">
                  {member.name}
                </h3>
                <p className="text-primary font-medium mb-4">
                  {member.role}
                </p>
                <div className="flex items-center gap-4">
                  <a
                    href={`mailto:${member.email}`}
                    className="text-foreground/60 hover:text-primary transition-colors"
                    aria-label={`Email ${member.name}`}
                  >
                    <Mail size={20} />
                  </a>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground/60 hover:text-primary transition-colors"
                    aria-label={`${member.name}'s LinkedIn`}
                  >
                    <Linkedin size={20} />
                  </a>
                </div>
                <p className="text-foreground/60 text-sm mt-2">
                  {member.email}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
