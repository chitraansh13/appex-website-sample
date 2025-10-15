import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import horcruxHero from "@/assets/horcrux-hero.png";
import horcruxLogo from "@/assets/horcrux-logo.png";
import skyline1 from "@/assets/skyline-1.png";
import skyline2 from "@/assets/skyline-2.png";
import skyline3 from "@/assets/skyline-3.png";
import skyline4 from "@/assets/skyline-4.png";
import footsteps from "@/assets/footsteps.jpg";
import map from "@/assets/map.jpg";
import horcruxItems from "@/assets/horcrux-items.png";

const Horcrux = () => {
  const timeline = [
    { date: "OCT 21", event: "Registration Opens" },
    { date: "NOV 15", event: "Hackathon Begins" },
    { date: "NOV 16", event: "Final Submissions" },
    { date: "NOV 20", event: "Winners Announced" }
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
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-32 pb-20 overflow-hidden">
        {/* Skyline silhouettes */}
        <div className="absolute inset-0 flex items-end opacity-40">
          <img src={skyline1} alt="" className="absolute bottom-0 left-0 w-full h-48 object-cover object-bottom" />
        </div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center max-w-6xl mx-auto"
        >
          <img 
            src={horcruxLogo} 
            alt="HORCRUX 2.0" 
            className="w-full max-w-4xl mx-auto mb-8"
          />
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            The ultimate showcase of innovation and excellence. Where the best projects, 
            ideas, and talents come together to define the future of app development.
          </p>
        </motion.div>
      </section>

      {/* Why Join Section */}
      <section className="relative px-4 py-20 overflow-hidden">
        <img src={skyline2} alt="" className="absolute top-0 left-0 w-full h-32 object-cover opacity-30" />
        
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-12 text-center"
          >
            WHY YOU SHOULD <span className="text-primary">JOIN?</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6 text-lg text-muted-foreground leading-relaxed"
          >
            <p>
              Join the most anticipated app development competition of the year where innovation meets excellence. 
              HORCRUX 2.0 is your platform to showcase your skills, creativity, and technical prowess.
            </p>
            <p>
              Compete with the brightest minds from PES University, win exciting prizes, and get recognized 
              for your exceptional work. Whether you're into web development, mobile apps, or cutting-edge tech, 
              HORCRUX has something for everyone.
            </p>
            <p>
              Network with industry professionals, learn from peers, and be part of a legacy that celebrates 
              innovation and technical excellence. This is more than just a competition—it's a journey into 
              the future of app development.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tom Marvolo Riddle Section */}
      <section className="relative px-4 py-20 bg-gradient-to-br from-[#1a2332] via-[#0f1829] to-[#0B1120]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-5xl md:text-7xl font-black mb-8">
                <span className="block">TOM</span>
                <span className="block text-primary">MARVOLO</span>
                <span className="block">RIDDLE</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Every great developer leaves a mark on history. Just like the legendary tales of magic and mystery, 
                your code can create something extraordinary. Follow the footsteps of innovation, decode the secrets 
                of great design, and leave your legacy in the world of technology.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <img 
                src={map} 
                alt="Map" 
                className="w-full rounded-2xl shadow-2xl border border-primary/20"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="px-4 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              { number: "21", label: "Days to Register", color: "text-primary" },
              { number: "90", label: "Expected Participants", color: "text-foreground" },
              { number: "460", label: "Lines of Innovation", color: "text-primary" }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-8 bg-card border border-border rounded-2xl"
              >
                <div className={`text-7xl font-black mb-4 ${stat.color}`}>
                  {stat.number}
                </div>
                <p className="text-xl text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="relative px-4 py-20 bg-gradient-to-br from-[#1a2332] via-[#0f1829] to-[#0B1120] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src={footsteps} alt="" className="w-full h-full object-cover" />
        </div>
        
        <div className="max-w-5xl mx-auto relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-16 text-center"
          >
            <span className="text-primary">TIMELINE</span>
          </motion.h2>

          <div className="space-y-8">
            {timeline.map((item, index) => (
              <motion.div
                key={item.date}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex items-center gap-8 p-6 bg-card/50 backdrop-blur-sm border border-border rounded-xl hover:border-primary/50 transition-colors"
              >
                <div className="text-3xl font-black text-primary min-w-[120px]">
                  {item.date}
                </div>
                <div className="text-xl text-foreground">
                  {item.event}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Prizes Section */}
      <section className="relative px-4 py-20 overflow-hidden">
        <img src={skyline3} alt="" className="absolute top-0 left-0 w-full h-32 object-cover opacity-30" />
        
        <div className="max-w-5xl mx-auto relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-12 text-center"
          >
            <span className="text-primary">PRIZES</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-12"
          >
            <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              Win exciting prizes and recognition for your innovative work. The winners will receive exclusive 
              APPEX merchandise, certificates, and the chance to showcase their projects to industry professionals.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >
            <img 
              src={horcruxItems} 
              alt="Prizes" 
              className="max-w-2xl w-full"
            />
          </motion.div>
        </div>
      </section>

      {/* Q&A Section */}
      <section className="relative px-4 py-20 bg-gradient-to-br from-[#1a2332] via-[#0f1829] to-[#0B1120] overflow-hidden">
        <img src={skyline4} alt="" className="absolute bottom-0 left-0 w-full h-40 object-cover opacity-30" />
        
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-12 text-center"
          >
            Q<span className="text-primary">&amp;</span>A
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            {[
              {
                q: "Who can participate?",
                a: "All PES University students interested in app development are welcome to participate. Whether you're a beginner or an experienced developer, HORCRUX has something for everyone."
              },
              {
                q: "What are the submission requirements?",
                a: "Participants must submit a fully functional app with source code, documentation, and a presentation explaining their project's features and innovation."
              },
              {
                q: "How will projects be judged?",
                a: "Projects will be evaluated based on innovation, technical implementation, design quality, user experience, and overall impact. Our panel of judges includes industry experts and faculty members."
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-6 bg-card border border-border rounded-xl hover:border-primary/50 transition-colors"
              >
                <h3 className="text-xl font-bold text-primary mb-3">{item.q}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.a}</p>
              </motion.div>
            ))}
          </motion.div>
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
            Ready to <span className="text-primary">Leave Your Mark?</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Register now for HORCRUX 2.0 and join the most exciting app development 
            competition of the year. Show the world what you're capable of.
          </p>
          <button className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium text-lg hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">
            Register Now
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
