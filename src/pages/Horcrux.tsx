import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import horcruxHero from "@/assets/horcrux-hero.png";
import skyline1 from "@/assets/skyline-1.png";
import skyline2 from "@/assets/skyline-2.png";
import footsteps from "@/assets/footsteps.jpg";
import horcruxItems from "@/assets/horcrux-items.png";
import horcruxRing from "@/assets/horcrux-ring.jpg";
import horcruxBook from "@/assets/horcrux-book.jpg";
import horcruxLocket from "@/assets/horcrux-locket.jpg";
import horcruxSnake from "@/assets/horcrux-snake.jpg";
import horcruxCup from "@/assets/horcrux-cup.jpg";
import horcruxDiadem from "@/assets/horcrux-diadem.jpg";
import horcruxGlasses from "@/assets/horcrux-glasses.jpg";

const Horcrux = () => {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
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
      <section 
        className="relative min-h-screen overflow-hidden"
        style={{
          backgroundImage: `url(${horcruxHero})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />


      {/* Hero Text Section */}
      <section className="relative py-32 px-8 md:px-20 bg-black">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-8" style={{ color: '#C5A572' }}>
              Horcrux 2.0
            </h2>
            <div className="space-y-6 text-lg leading-relaxed text-white">
              <p>
                Horcrux 2.0 is a state-level offline hackathon hosted at PES University, RR Campus, a 24-hour chaos-filled creativity fest where developers, designers, and innovators come together to build real solutions that matter. It's all about coding, designing, brainstorming, breaking things, fixing them, and turning wild ideas into reality.
              </p>
              <p>
                This year's theme, <span style={{ color: '#C5A572' }}>Societal Impact</span>, challenges you to use tech for good; tackling issues like sustainability, education, mental health, accessibility, and women's safety. Whether you're here to learn, experiment, or just vibe with brilliant minds, Horcrux is where you grow, create, and maybe even win big prize pool. So grab your team, bring your caffeine, and let the magic begin! 🪄
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Join Section */}
      <section className="relative py-32 px-8 md:px-20">
        <div className="absolute inset-0 opacity-20">
          <img src={skyline2} alt="" className="absolute top-0 w-full h-48 object-cover" />
        </div>
        
        <div className="max-w-6xl mx-auto relative">
          {/* Decorative Border */}
          <div className="relative border-2 rounded-3xl p-16 md:p-20"
            style={{ 
              borderColor: '#C5A572',
              background: 'rgba(0,0,0,0.6)'
            }}
          >
            {/* Corner ornaments */}
            <div className="absolute top-0 left-0 w-16 h-16 border-l-2 border-t-2 rounded-tl-3xl" style={{ borderColor: '#C5A572' }} />
            <div className="absolute top-0 right-0 w-16 h-16 border-r-2 border-t-2 rounded-tr-3xl" style={{ borderColor: '#C5A572' }} />
            <div className="absolute bottom-0 left-0 w-16 h-16 border-l-2 border-b-2 rounded-bl-3xl" style={{ borderColor: '#C5A572' }} />
            <div className="absolute bottom-0 right-0 w-16 h-16 border-r-2 border-b-2 rounded-br-3xl" style={{ borderColor: '#C5A572' }} />
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 flex items-center justify-center gap-4"
                style={{ color: '#C5A572' }}
              >
                <span className="text-2xl">◇ ✦</span>
                <span>WHY JOIN?</span>
                <span className="text-2xl">✦ ◇</span>
              </h2>

              <div className="space-y-4 text-xl leading-relaxed text-white text-center">
                <p>✨ Meet brilliant coders & creators</p>
                <p>📚 Learn, experiment, and grow</p>
                <p>🏆 Win from a prize pool</p>
                <p>💡 Build something that actually helps people</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tom Marvolo Riddle Section with Hover */}
      <section className="relative py-32 px-8">
        <div className="absolute inset-0 opacity-10">
          <img src={skyline1} alt="" className="absolute top-0 w-full h-64 object-cover" />
        </div>
        
        <div className="max-w-7xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="relative inline-block group">
              <img 
                src={horcruxItems} 
                alt="Tom Marvolo Riddle Horcruxes" 
                className="w-full max-w-4xl mx-auto"
              />
              
              {/* Hover areas for each horcrux with book-opening effect */}
              {/* Ring - Top Left */}
              <div className="absolute top-[2%] left-[5%] w-[20%] h-[35%] cursor-pointer group/ring">
                <div className="absolute inset-0 hover:bg-white/10 transition-all duration-500 rounded-full" />
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-6 opacity-0 scale-50 group-hover/ring:opacity-100 group-hover/ring:scale-100 transition-all duration-500 ease-out pointer-events-none z-10 perspective-1000">
                  <div className="relative p-8 rounded-3xl border-2 border-[#C5A572] w-96 shadow-2xl backdrop-blur-sm"
                    style={{ 
                      background: 'linear-gradient(135deg, rgba(139, 115, 85, 0.95) 0%, rgba(107, 86, 68, 0.95) 100%)',
                      transformStyle: 'preserve-3d',
                      animation: 'bookOpen 0.5s ease-out'
                    }}
                  >
                    <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 border-l-2 border-t-2 border-[#C5A572]" style={{ background: 'linear-gradient(135deg, rgba(139, 115, 85, 0.95) 0%, rgba(107, 86, 68, 0.95) 100%)' }} />
                    <p className="text-white leading-relaxed text-base font-light">
                      <span className="font-bold text-[#C5A572] block mb-2">Track 1: Innovation & Technology</span>
                      Build cutting-edge solutions using emerging technologies to solve real-world problems.
                    </p>
                  </div>
                </div>
              </div>

              {/* Book - Top Center */}
              <div className="absolute top-[2%] left-[40%] w-[20%] h-[35%] cursor-pointer group/book">
                <div className="absolute inset-0 hover:bg-white/10 transition-all duration-500 rounded-lg" />
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-6 opacity-0 scale-50 group-hover/book:opacity-100 group-hover/book:scale-100 transition-all duration-500 ease-out pointer-events-none z-10">
                  <div className="relative p-8 rounded-3xl border-2 border-[#C5A572] w-96 shadow-2xl backdrop-blur-sm"
                    style={{ 
                      background: 'linear-gradient(135deg, rgba(139, 115, 85, 0.95) 0%, rgba(107, 86, 68, 0.95) 100%)',
                      transformStyle: 'preserve-3d',
                      animation: 'bookOpen 0.5s ease-out'
                    }}
                  >
                    <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 border-l-2 border-t-2 border-[#C5A572]" style={{ background: 'linear-gradient(135deg, rgba(139, 115, 85, 0.95) 0%, rgba(107, 86, 68, 0.95) 100%)' }} />
                    <p className="text-white leading-relaxed text-base font-light">
                      <span className="font-bold text-[#C5A572] block mb-2">Track 2: Education & Learning</span>
                      Create platforms and tools that make education accessible and engaging for everyone.
                    </p>
                  </div>
                </div>
              </div>

              {/* Locket - Top Right */}
              <div className="absolute top-[2%] right-[5%] w-[20%] h-[35%] cursor-pointer group/locket">
                <div className="absolute inset-0 hover:bg-white/10 transition-all duration-500 rounded-full" />
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-6 opacity-0 scale-50 group-hover/locket:opacity-100 group-hover/locket:scale-100 transition-all duration-500 ease-out pointer-events-none z-10">
                  <div className="relative p-8 rounded-3xl border-2 border-[#C5A572] w-96 shadow-2xl backdrop-blur-sm"
                    style={{ 
                      background: 'linear-gradient(135deg, rgba(139, 115, 85, 0.95) 0%, rgba(107, 86, 68, 0.95) 100%)',
                      transformStyle: 'preserve-3d',
                      animation: 'bookOpen 0.5s ease-out'
                    }}
                  >
                    <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 border-l-2 border-t-2 border-[#C5A572]" style={{ background: 'linear-gradient(135deg, rgba(139, 115, 85, 0.95) 0%, rgba(107, 86, 68, 0.95) 100%)' }} />
                    <p className="text-white leading-relaxed text-base font-light">
                      <span className="font-bold text-[#C5A572] block mb-2">Track 3: Health & Wellness</span>
                      Develop solutions for mental health, accessibility, and healthcare delivery.
                    </p>
                  </div>
                </div>
              </div>

              {/* Snake - Bottom Left */}
              <div className="absolute bottom-[10%] left-[2%] w-[20%] h-[38%] cursor-pointer group/snake">
                <div className="absolute inset-0 hover:bg-white/10 transition-all duration-500 rounded-full" />
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-6 opacity-0 scale-50 group-hover/snake:opacity-100 group-hover/snake:scale-100 transition-all duration-500 ease-out pointer-events-none z-10">
                  <div className="relative p-8 rounded-3xl border-2 border-[#C5A572] w-96 shadow-2xl backdrop-blur-sm"
                    style={{ 
                      background: 'linear-gradient(135deg, rgba(139, 115, 85, 0.95) 0%, rgba(107, 86, 68, 0.95) 100%)',
                      transformStyle: 'preserve-3d',
                      animation: 'bookOpen 0.5s ease-out'
                    }}
                  >
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 border-r-2 border-b-2 border-[#C5A572]" style={{ background: 'linear-gradient(135deg, rgba(139, 115, 85, 0.95) 0%, rgba(107, 86, 68, 0.95) 100%)' }} />
                    <p className="text-white leading-relaxed text-base font-light">
                      <span className="font-bold text-[#C5A572] block mb-2">Track 4: Sustainability</span>
                      Build eco-friendly solutions addressing climate change and environmental conservation.
                    </p>
                  </div>
                </div>
              </div>

              {/* Diadem - Bottom Center */}
              <div className="absolute bottom-[18%] left-[40%] w-[20%] h-[30%] cursor-pointer group/diadem">
                <div className="absolute inset-0 hover:bg-white/10 transition-all duration-500" />
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-6 opacity-0 scale-50 group-hover/diadem:opacity-100 group-hover/diadem:scale-100 transition-all duration-500 ease-out pointer-events-none z-10">
                  <div className="relative p-8 rounded-3xl border-2 border-[#C5A572] w-96 shadow-2xl backdrop-blur-sm"
                    style={{ 
                      background: 'linear-gradient(135deg, rgba(139, 115, 85, 0.95) 0%, rgba(107, 86, 68, 0.95) 100%)',
                      transformStyle: 'preserve-3d',
                      animation: 'bookOpen 0.5s ease-out'
                    }}
                  >
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 border-r-2 border-b-2 border-[#C5A572]" style={{ background: 'linear-gradient(135deg, rgba(139, 115, 85, 0.95) 0%, rgba(107, 86, 68, 0.95) 100%)' }} />
                    <p className="text-white leading-relaxed text-base font-light">
                      <span className="font-bold text-[#C5A572] block mb-2">Track 5: Social Impact</span>
                      Create solutions for women's safety, community development, and social equality.
                    </p>
                  </div>
                </div>
              </div>

              {/* Cup - Bottom Right */}
              <div className="absolute bottom-[10%] right-[2%] w-[20%] h-[38%] cursor-pointer group/cup">
                <div className="absolute inset-0 hover:bg-white/10 transition-all duration-500 rounded-lg" />
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-6 opacity-0 scale-50 group-hover/cup:opacity-100 group-hover/cup:scale-100 transition-all duration-500 ease-out pointer-events-none z-10">
                  <div className="relative p-8 rounded-3xl border-2 border-[#C5A572] w-96 shadow-2xl backdrop-blur-sm"
                    style={{ 
                      background: 'linear-gradient(135deg, rgba(139, 115, 85, 0.95) 0%, rgba(107, 86, 68, 0.95) 100%)',
                      transformStyle: 'preserve-3d',
                      animation: 'bookOpen 0.5s ease-out'
                    }}
                  >
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 border-r-2 border-b-2 border-[#C5A572]" style={{ background: 'linear-gradient(135deg, rgba(139, 115, 85, 0.95) 0%, rgba(107, 86, 68, 0.95) 100%)' }} />
                    <p className="text-white leading-relaxed text-base font-light">
                      <span className="font-bold text-[#C5A572] block mb-2">Track 6: Open Innovation</span>
                      Surprise us with your creativity! Build anything that makes a positive societal impact.
                    </p>
                  </div>
                </div>
              </div>

              {/* Glasses - Center Bottom */}
              <div className="absolute bottom-[2%] left-[42%] w-[16%] h-[20%] cursor-pointer group/glasses">
                <div className="absolute inset-0 hover:bg-white/10 transition-all duration-500 rounded-full" />
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-6 opacity-0 scale-50 group-hover/glasses:opacity-100 group-hover/glasses:scale-100 transition-all duration-500 ease-out pointer-events-none z-10">
                  <div className="relative p-8 rounded-3xl border-2 border-[#C5A572] w-96 shadow-2xl backdrop-blur-sm"
                    style={{ 
                      background: 'linear-gradient(135deg, rgba(139, 115, 85, 0.95) 0%, rgba(107, 86, 68, 0.95) 100%)',
                      transformStyle: 'preserve-3d',
                      animation: 'bookOpen 0.5s ease-out'
                    }}
                  >
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 border-r-2 border-b-2 border-[#C5A572]" style={{ background: 'linear-gradient(135deg, rgba(139, 115, 85, 0.95) 0%, rgba(107, 86, 68, 0.95) 100%)' }} />
                    <p className="text-white leading-relaxed text-base font-light">
                      <span className="font-bold text-[#C5A572] block mb-2">Track 7: Accessibility</span>
                      Design inclusive solutions that make technology accessible to people with disabilities.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section 
        className="relative py-32 px-8"
        style={{
          backgroundImage: `url(${footsteps})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundBlendMode: 'overlay',
          backgroundColor: 'rgba(0,0,0,0.8)'
        }}
      >
        <div className="max-w-5xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-6xl font-bold flex items-center justify-center gap-8"
              style={{ color: '#C5A572' }}
            >
              <span className="flex-1 h-0.5" style={{ background: '#C5A572' }} />
              <span>TIMELINE</span>
              <span className="flex-1 h-0.5" style={{ background: '#C5A572' }} />
            </h2>
          </motion.div>

          <div className="relative">
            {/* Vertical timeline line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5" style={{ background: '#C5A572', transform: 'translateX(-50%)' }} />
            
            <div className="space-y-24">
              {[
                { date: 'OCT 21', event: 'Registration Opens' },
                { date: 'NOV 15', event: 'Hackathon Begins' },
                { date: 'NOV 16', event: 'Final Submissions' },
                { date: 'NOV 20', event: 'Winners Announced' }
              ].map((item, index) => (
                <motion.div
                  key={item.date}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="relative"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-1/2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full z-10"
                    style={{ background: '#C5A572', transform: 'translate(-50%, -50%)' }}
                  />
                  
                  <div className="grid grid-cols-2 gap-16 items-center">
                    {index % 2 === 0 ? (
                      <>
                        <div className="text-right pr-12">
                          <span className="text-4xl font-bold" style={{ color: '#C5A572' }}>
                            {item.date}
                          </span>
                        </div>
                        <div className="pl-12">
                          <span className="text-2xl text-white">
                            {item.event}
                          </span>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="text-right pr-12">
                          <span className="text-2xl text-white">
                            {item.event}
                          </span>
                        </div>
                        <div className="pl-12">
                          <span className="text-4xl font-bold" style={{ color: '#C5A572' }}>
                            {item.date}
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Prizes Section */}
      <section className="relative py-32 px-8 md:px-20">
        <div className="absolute inset-0 opacity-20">
          <img src={skyline1} alt="" className="absolute top-0 w-full h-48 object-cover" />
          <img src={skyline2} alt="" className="absolute bottom-0 w-full h-48 object-cover" />
        </div>
        
        <div className="max-w-6xl mx-auto relative">
          <div className="relative border-2 rounded-3xl p-16 md:p-20"
            style={{ 
              borderColor: '#C5A572',
              background: 'rgba(0,0,0,0.6)'
            }}
          >
            {/* Corner ornaments */}
            <div className="absolute top-0 left-0 w-16 h-16 border-l-2 border-t-2 rounded-tl-3xl" style={{ borderColor: '#C5A572' }} />
            <div className="absolute top-0 right-0 w-16 h-16 border-r-2 border-t-2 rounded-tr-3xl" style={{ borderColor: '#C5A572' }} />
            <div className="absolute bottom-0 left-0 w-16 h-16 border-l-2 border-b-2 rounded-bl-3xl" style={{ borderColor: '#C5A572' }} />
            <div className="absolute bottom-0 right-0 w-16 h-16 border-r-2 border-b-2 rounded-br-3xl" style={{ borderColor: '#C5A572' }} />
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 flex items-center justify-center gap-4"
                style={{ color: '#C5A572' }}
              >
                <span className="text-2xl">◇ ✦</span>
                <span>PRIZES</span>
                <span className="text-2xl">✦ ◇</span>
              </h2>

              <p className="text-lg leading-relaxed text-white">
                Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat. Duis autem vel eum iriure dolor in hendrerit in vulputate velit esse molestie consequat, vel illum dolore eu feugiat nulla facilisis at vero eros et accumsan et iusto odio dignissim qui blandit praesent luptatum zzril delenit augue duis dolore te feugait nulla facilisi.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Q&A Section */}
      <section className="relative py-32 px-8 md:px-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-6xl mx-auto">
          <div className="relative border-2 rounded-3xl p-16 md:p-20"
            style={{ 
              borderColor: '#C5A572',
              background: 'rgba(0,0,0,0.6)'
            }}
          >
            {/* Corner ornaments */}
            <div className="absolute top-0 left-0 w-16 h-16 border-l-2 border-t-2 rounded-tl-3xl" style={{ borderColor: '#C5A572' }} />
            <div className="absolute top-0 right-0 w-16 h-16 border-r-2 border-t-2 rounded-tr-3xl" style={{ borderColor: '#C5A572' }} />
            <div className="absolute bottom-0 left-0 w-16 h-16 border-l-2 border-b-2 rounded-bl-3xl" style={{ borderColor: '#C5A572' }} />
            <div className="absolute bottom-0 right-0 w-16 h-16 border-r-2 border-b-2 rounded-br-3xl" style={{ borderColor: '#C5A572' }} />
            
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-5xl font-bold text-center mb-12"
            >
              <span className="text-white">Q</span>
              <span style={{ color: '#C5A572' }}>&amp;</span>
              <span className="text-white">A</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6 text-lg leading-relaxed text-white"
            >
              <p>
                Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat. Duis autem vel eum iriure dolor in hendrerit in vulputate velit esse molestie consequat, vel illum dolore eu feugiat nulla facilisis at vero eros et accumsan et iusto odio dignissim qui blandit praesent luptatum zzril delenit augue duis dolore te feugait nulla facilisi.
              </p>
              <p>
                Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat.
              </p>
              <p>
                Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat. Duis autem vel eum iriure dolor in hendrerit in vulputate velit esse molestie consequat, vel illum dolore eu feugiat nulla facilisis at vero eros et accumsan et iusto odio dignissim qui blandit praesent luptatum zzril delenit augue duis dolore te feugait.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 px-4" style={{ borderColor: '#C5A572' }}>
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">
            © 2025 APPEX - PES University App Development Club
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Horcrux;
