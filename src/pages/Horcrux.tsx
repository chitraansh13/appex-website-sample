import { motion } from "framer-motion";
import { Trophy, Award, Star, Target, Sparkles, Crown } from "lucide-react";
import { Navigation } from "@/components/Navigation";

const Horcrux = () => {
  const achievements = [
    {
      icon: <Trophy size={48} />,
      title: "Innovation Excellence",
      description: "Recognizing groundbreaking ideas that push the boundaries of app development"
    },
    {
      icon: <Award size={48} />,
      title: "Technical Mastery",
      description: "Celebrating exceptional coding skills and technical implementation"
    },
    {
      icon: <Star size={48} />,
      title: "Best Design",
      description: "Honoring outstanding UI/UX design and user experience"
    },
    {
      icon: <Target size={48} />,
      title: "Problem Solver",
      description: "Rewarding creative solutions to real-world challenges"
    },
    {
      icon: <Sparkles size={48} />,
      title: "Most Innovative",
      description: "Highlighting the most unique and creative project concepts"
    },
    {
      icon: <Crown size={48} />,
      title: "People's Choice",
      description: "Community favorite project selected by popular vote"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0B1120] via-[#0f1829] to-[#1a2332]">
      <Navigation activeSection="horcrux" onNavigate={() => {}} />
      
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
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-5xl mx-auto"
        >
          <Trophy size={96} className="mx-auto mb-8 text-primary" />
          <h1 className="text-6xl md:text-8xl font-black mb-8 text-foreground">
            <span className="text-primary">HORCRUX</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed mb-12">
            The ultimate showcase of innovation and excellence. Where the best projects, 
            ideas, and talents come together to define the future of app development at PES.
          </p>
          <div className="w-32 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>
      </section>

      {/* Awards Section */}
      <section className="px-4 py-20 bg-gradient-to-br from-[#1a2332] via-[#0f1829] to-[#0B1120]">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-16 text-center"
          >
            Award <span className="text-primary">Categories</span>
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
                className="group relative bg-card border border-border rounded-2xl p-8 hover:border-primary/50 transition-all duration-300"
              >
                <div className="text-primary mb-4 group-hover:scale-110 transition-transform duration-300">
                  {achievement.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                  {achievement.title}
                </h3>
                <p className="text-muted-foreground">
                  {achievement.description}
                </p>
                <div className="absolute inset-0 rounded-2xl bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to <span className="text-primary">Compete?</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Join us in the next Horcrux event and showcase your skills, creativity, 
            and innovation to win recognition and exciting prizes.
          </p>
          <button className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium text-lg hover:bg-primary/90 transition-colors">
            Stay Updated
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

export default Horcrux;
