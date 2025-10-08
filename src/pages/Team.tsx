import { motion } from "framer-motion";
import { Users, Github, Linkedin, Twitter } from "lucide-react";
import { Navigation } from "@/components/Navigation";

const Team = () => {
  const teamMembers = [
    {
      name: "Alex Kumar",
      role: "President",
      image: "AK",
      bio: "Full-stack developer passionate about building innovative solutions",
    },
    {
      name: "Sarah Chen",
      role: "Vice President",
      image: "SC",
      bio: "UI/UX enthusiast with a love for creating beautiful experiences",
    },
    {
      name: "Raj Patel",
      role: "Technical Lead",
      image: "RP",
      bio: "Backend wizard specializing in scalable architectures",
    },
    {
      name: "Maya Iyer",
      role: "Events Head",
      image: "MI",
      bio: "Organizing amazing events and bringing the community together",
    },
    {
      name: "David Lee",
      role: "Design Lead",
      image: "DL",
      bio: "Crafting pixel-perfect designs and brand experiences",
    },
    {
      name: "Priya Singh",
      role: "Marketing Head",
      image: "PS",
      bio: "Spreading the word about Appex and building our community",
    },
    {
      name: "Kevin D'Souza",
      role: "Developer",
      image: "KD",
      bio: "Mobile app developer working on cross-platform solutions",
    },
    {
      name: "Ananya Reddy",
      role: "Developer",
      image: "AR",
      bio: "Frontend developer creating responsive and accessible interfaces",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0B1120] via-[#0f1829] to-[#1a2332]">
      <Navigation activeSection="team" onNavigate={() => {}} />
      
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed top-8 left-8 z-40"
      >
        <a href="/" className="block w-20 h-20 relative">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle
              cx="50"
              cy="50"
              r="48"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-primary"
            />
            <path
              d="M 50 20 L 70 50 L 50 45 L 30 50 Z"
              fill="currentColor"
              className="text-foreground"
            />
            <text
              x="50"
              y="72"
              textAnchor="middle"
              className="text-xs font-bold fill-current"
              style={{ fontSize: '12px' }}
            >
              APPEX
            </text>
          </svg>
        </a>
      </motion.div>

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex flex-col items-center justify-center px-4 pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          <Users size={96} className="mx-auto mb-8 text-primary" />
          <h1 className="text-6xl md:text-8xl font-black mb-8 text-foreground">
            Meet The <span className="text-primary">Team</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
            The passionate innovators behind APPEX, dedicated to turning ideas into reality 
            and building the future of app development.
          </p>
        </motion.div>
      </section>

      {/* Team Grid */}
      <section className="px-4 py-20 bg-gradient-to-br from-[#0f1829] via-[#1a2332] to-[#0B1120]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, transition: { duration: 0.2 } }}
                className="group relative bg-card border border-border rounded-2xl p-6 hover:border-primary/50 transition-all duration-300"
              >
                {/* Avatar */}
                <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary to-primary/50 flex items-center justify-center text-4xl font-bold text-primary-foreground group-hover:scale-110 transition-transform duration-300">
                  {member.image}
                </div>

                {/* Info */}
                <h3 className="text-xl font-bold mb-2 text-center text-foreground group-hover:text-primary transition-colors">
                  {member.name}
                </h3>
                <p className="text-primary text-sm font-medium mb-4 text-center">
                  {member.role}
                </p>
                <p className="text-muted-foreground text-sm text-center mb-6">
                  {member.bio}
                </p>

                {/* Social Links */}
                <div className="flex justify-center gap-3">
                  <button className="p-2 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors">
                    <Github size={18} />
                  </button>
                  <button className="p-2 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors">
                    <Linkedin size={18} />
                  </button>
                  <button className="p-2 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors">
                    <Twitter size={18} />
                  </button>
                </div>

                <div className="absolute inset-0 rounded-2xl bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Join CTA */}
      <section className="px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Want to <span className="text-primary">Join Us?</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            We're always looking for passionate developers, designers, and innovators 
            to join the APPEX family. Be part of something amazing!
          </p>
          <button className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium text-lg hover:bg-primary/90 transition-colors">
            Get in Touch
          </button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-muted-foreground">
            © 2025 APPEX - PES University App Development Club
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Team;
