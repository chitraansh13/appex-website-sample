import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { VelocityScroll } from "@/components/VelocityScroll";
import { EventCard } from "@/components/EventCard";
import { Code2, Zap, Lightbulb, Calendar, Rocket, Trophy } from "lucide-react";

const Index = () => {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "events", "horcrux"];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0B1120] via-[#0f1829] to-[#1a2332]">
      <Navigation activeSection={activeSection} onNavigate={scrollToSection} />

      {/* Logo - Fixed Top Left */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed top-8 left-8 z-40"
      >
        <div className="w-20 h-20 relative">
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
        </div>
      </motion.div>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center z-10 px-4"
        >
          <h1 className="text-[12rem] md:text-[18rem] lg:text-[22rem] font-black text-foreground mb-4 tracking-tighter leading-none">
            APPEX
          </h1>
          <p className="text-2xl md:text-3xl text-muted-foreground font-light tracking-wide">
            Lorem ipsum
          </p>
        </motion.div>

        {/* Velocity Scroll Bands */}
        <div className="absolute bottom-0 left-0 right-0 space-y-4 pb-12">
          <VelocityScroll
            text="APPEX"
            direction="left"
            className="text-6xl font-black text-primary rotate-[-2deg] py-4 bg-primary/10"
          />
          <VelocityScroll
            text="APPEX"
            direction="right"
            className="text-6xl font-black text-primary rotate-[2deg] py-4 bg-primary/10"
          />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex items-center justify-center px-4 py-20 bg-gradient-to-br from-[#0f1829] via-[#1a2332] to-[#0B1120]">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-12 text-center">
            About <span className="text-primary">The Club</span>
          </h2>
          <div className="space-y-6 text-lg md:text-xl leading-relaxed text-muted-foreground">
            <p>
              It's the official app-development club of PES, run by a bunch of innovators who love 
              turning ideas into real, functional apps. From brainstorming wild concepts to polishing 
              sleek interfaces, Appex is all about experimenting, collaborating, and pushing the limits 
              of what tech can do.
            </p>
            <p>
              Think of it as a playground for developers who want to build, break, and reimagine apps — together.
            </p>
            <p className="text-foreground font-medium">
              It's a space where students turn ideas into impactful apps, experiment with new tech, 
              and grow as developers while working together in a creative, hands-on environment.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Events Section */}
      <section id="events" className="min-h-screen px-4 py-20 bg-gradient-to-br from-[#0B1120] via-[#0f1829] to-[#1a2332]">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-16 text-center">
            Previous <span className="text-primary">Events</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <EventCard
              title="Cloner's Quarter"
              description="A twisty challenge where participants clone an existing app in both design and functionality. Teams duplicate an existing app, showing off their technical accuracy, creativity, and ability to reimagine existing platforms with precision and strong coding skills."
              icon={<Code2 size={32} />}
              delay={0}
            />
            <EventCard
              title="Line Of Code"
              description="A 24-hour coding marathon fueled by creativity and caffeine. Students teamed up to solve real problems under tight deadlines, proving that innovation doesn't need sleep. A test of endurance, collaboration, and quick thinking."
              icon={<Zap size={32} />}
              delay={0.1}
            />
            <EventCard
              title="Solve it, App it"
              description="Where creativity meets practicality. Participants tackled everyday problems by designing clever app-based solutions, showing that tech doesn't have to be fancy to make a difference. Highlighting the power of small ideas with big impact."
              icon={<Lightbulb size={32} />}
              delay={0.2}
            />
            <EventCard
              title="CS-DAY"
              description="The annual techno-cultural extravaganza of PES University's CSE department. Two days of workshops, coding competitions, demos, and celebrations of computer science. A chance to learn, network, and showcase talents in a vibrant, collaborative atmosphere."
              icon={<Calendar size={32} />}
              delay={0.3}
            />
            <EventCard
              title="APP GENESIS"
              description="Appex's flagship ideathon that takes participants through the entire app-building journey — from idea to wireframe to final pitch. A comprehensive experience that challenges teams to think, design, and present their vision."
              icon={<Rocket size={32} />}
              delay={0.4}
            />
          </div>
        </motion.div>
      </section>

      {/* Horcrux Section */}
      <section id="horcrux" className="min-h-screen flex items-center justify-center px-4 py-20 bg-gradient-to-br from-[#1a2332] via-[#0f1829] to-[#0B1120]">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <Trophy size={64} className="mx-auto mb-8 text-primary" />
          <h2 className="text-5xl md:text-7xl font-bold mb-8">
            <span className="text-primary">HORCRUX</span>
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
            The ultimate showcase of innovation and excellence. Where the best projects, 
            ideas, and talents come together to define the future of app development at PES.
          </p>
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

export default Index;
