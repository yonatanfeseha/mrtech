import { motion } from "framer-motion";
import { Mail, Linkedin } from "lucide-react";
import yw from "../assets/yw.jpg";
import yt from "../assets/yt.jpg";
import dt from "../assets/dt.jpg";

// Example member data
const teamMembers = [
  {
    name: "Fiker Behailu",
    profession: "Project Manager",
    email: "alice@company.com",
    linkedin: "https://www.linkedin.com/in/alicejohnson",
    image: "/assets/team1.jpg",
  },
  {
    name: "Dawit Tesfaye",
    profession: "FullStack Developer",
    email: "bob@company.com",
    linkedin: "https://www.linkedin.com/in/dawit-tesfaye-9ab23429b/",
    image: dt,
  },
  {
    name: "Yonatan Feseha",
    profession: "Fullstack Developer",
    email: "yonatanfeseha@gmail.com",
    linkedin: "https://www.linkedin.com/in/yonatan-feseha-987229259/",
    image: yt,
  },
  {
    name: "Yonatan Worku",
    profession: "Graphics Designer And Editor",
    email: "david@company.com",
    linkedin: "https://www.linkedin.com/in/davidkim",
    image: yw,
  },
  {
    name: "Abebe Mekonnen",
    profession: "Graphics Designer",
    email: "emily@company.com",
    linkedin: "https://www.linkedin.com/in/emilydavis",
    image: "/assets/team5.jpg",
  },
  {
    name: "Kebede Alemu",
    profession: "Project Coordinator",
    email: "franklin@company.com",
    linkedin: "https://www.linkedin.com/in/franklintaylor",
    image: "/assets/team6.jpg",
  },
];

const Team = () => {
  return (
    <section id="team" className="min-h-screen bg-background py-24 md:py-32">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="font-display text-5xl md:text-7xl lg:text-8xl text-foreground mb-6">
            OUR TEAM
          </h2>
          <p className="text-foreground/70 text-lg md:text-xl max-w-2xl mx-auto">
            Meet the talented individuals behind our success. Together, we bring
            ideas to life.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-muted rounded-xl overflow-hidden shadow-lg flex flex-col items-center text-center p-6"
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-32 h-32 rounded-full object-cover mb-4"
              />
              <h3 className="font-display text-2xl text-foreground mb-1">
                {member.name}
              </h3>
              <p className="text-foreground/60 mb-3">{member.profession}</p>

              <div className="flex items-center gap-4">
                <a
                  href={`mailto:${member.email}`}
                  className="text-accent hover:text-accent/80 transition-colors"
                >
                  <Mail size={20} />
                </a>
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:text-accent/80 transition-colors"
                >
                  <Linkedin size={20} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
