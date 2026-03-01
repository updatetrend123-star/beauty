import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Instagram, Facebook, Phone, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useState, useEffect, useCallback } from "react";

const REVIEWS = [
  {
    name: "Sophia Laurent",
    role: "Loyal Client",
    text: "Lumina is not just a salon, it's an experience. The attention to detail and the serene atmosphere make every visit feel like a retreat. My skin has never looked better.",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    name: "Isabella Chen",
    role: "Fashion Designer",
    text: "The hair artistry here is unparalleled. They understood exactly what I wanted for my runway show and delivered beyond expectations. Truly masters of their craft.",
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    name: "Elena Rodriguez",
    role: "Wellness Advocate",
    text: "I've tried many spas in the city, but the Ritual Spa at Lumina is on another level. The therapists are so intuitive and the products are divine.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    name: "Marcus Thorne",
    role: "Creative Director",
    text: "A sanctuary for grooming. The precision in their services is what keeps me coming back. The aesthetic of the atelier itself is inspiring.",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    name: "Amara Okoro",
    role: "Model",
    text: "The facials here are transformative. I always leave Lumina feeling refreshed and glowing. It's my essential stop before any major shoot.",
    img: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=150&h=150"
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [currentReview, setCurrentReview] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const nextReview = useCallback(() => {
    setCurrentReview((prev) => (prev + 1) % REVIEWS.length);
  }, []);

  const prevReview = useCallback(() => {
    setCurrentReview((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextReview, 5000);
    return () => clearInterval(timer);
  }, [nextReview]);

  return (
    <div className="min-h-screen selection:bg-gold/30">
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-[2px] z-[100] pointer-events-none">
        <motion.div 
          className="h-full bg-gold"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {scrolled && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-10 right-10 z-50 w-12 h-12 bg-gold text-ink rounded-full flex items-center justify-center shadow-xl hover:bg-ink hover:text-gold transition-all duration-500 group"
          >
            <ChevronRight size={24} className="-rotate-90 group-hover:-translate-y-1 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-700 ${scrolled ? "py-4 glass shadow-sm" : "py-8 bg-transparent"}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-serif tracking-widest uppercase cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Lumina
          </motion.div>
          
          <div className="hidden md:flex space-x-10 items-center">
            {["Services", "About", "Gallery", "Reviews", "Contact"].map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                whileHover={{ y: -2 }}
                className="text-[10px] uppercase tracking-[0.3em] font-semibold hover:text-gold transition-colors"
              >
                {item}
              </motion.a>
            ))}
            <button className="bg-ink text-cream px-8 py-2.5 text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-gold hover:text-ink transition-all duration-500">
              Book Now
            </button>
          </div>

          <button className="md:hidden text-ink" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-cream flex flex-col items-center justify-center space-y-10"
          >
            <button className="absolute top-8 right-6" onClick={() => setIsMenuOpen(false)}>
              <X size={32} />
            </button>
            {["Services", "About", "Gallery", "Reviews", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setIsMenuOpen(false)}
                className="text-4xl font-serif tracking-tight"
              >
                {item}
              </a>
            ))}
            <button className="bg-ink text-cream px-12 py-5 text-xs uppercase tracking-widest font-bold">
              Book Appointment
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&q=80&w=2000" 
            alt="Beauty Salon Interior" 
            className="w-full h-full object-cover brightness-[0.7]"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        
        <div className="relative z-10 text-center text-cream px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            <span className="block text-[10px] uppercase tracking-[0.5em] mb-6 font-medium">
              The Art of Refinement
            </span>
            <h1 className="text-6xl md:text-[10rem] font-serif mb-10 leading-[0.9] tracking-tighter">
              Radiance <br /> <span className="italic font-light text-gold/80">Redefined</span>
            </h1>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 mt-12">
              <button className="bg-gold text-ink px-12 py-5 text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-cream transition-all duration-500 min-w-[240px]">
                Explore Services
              </button>
              <button className="border border-cream/30 px-12 py-5 text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-cream hover:text-ink transition-all duration-500 min-w-[240px] backdrop-blur-sm">
                Our Story
              </button>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[8px] uppercase tracking-[0.4em] text-cream/50">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-gold to-transparent" />
        </motion.div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col md:flex-row justify-between items-end mb-24"
          >
            <div className="max-w-2xl">
              <span className="text-gold text-[10px] uppercase tracking-[0.4em] mb-6 block font-bold">Our Expertise</span>
              <h2 className="text-5xl md:text-7xl font-serif leading-[1.1] tracking-tight">Curated treatments for the modern soul.</h2>
            </div>
            <p className="text-[11px] text-ink/50 mt-10 md:mt-0 max-w-xs uppercase tracking-[0.2em] leading-relaxed font-medium">
              Experience the pinnacle of aesthetic care through our specialized beauty rituals and master techniques.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              { title: "Skin Therapy", desc: "Advanced facials and rejuvenation treatments tailored to your unique skin profile using organic essences.", img: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=800" },
              { title: "Hair Artistry", desc: "Precision cutting, bespoke coloring, and luxury styling for every occasion by our master stylists.", img: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800" },
              { title: "Ritual Spa", desc: "Immersive body treatments designed to restore balance and inner peace in a serene environment.", img: "https://images.unsplash.com/photo-1544161515-4af6b1d462c2?auto=format&fit=crop&q=80&w=800" }
            ].map((service, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[4/5] overflow-hidden mb-8 rounded-sm shadow-2xl shadow-ink/5">
                  <img 
                    src={service.img} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-ink/10 group-hover:bg-ink/0 transition-colors duration-700" />
                  <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 bg-gradient-to-t from-ink/60 to-transparent">
                    <span className="text-cream text-[10px] uppercase tracking-widest">Learn More</span>
                  </div>
                </div>
                <h3 className="text-3xl font-serif mb-3 tracking-tight">{service.title}</h3>
                <p className="text-sm text-ink/60 leading-relaxed mb-6 font-light">{service.desc}</p>
                <div className="h-[1px] w-16 bg-gold group-hover:w-full transition-all duration-700 ease-in-out" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 bg-cream overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-32 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-t-[200px] shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=800" 
                alt="Our Founder" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-10 -right-10 w-72 h-72 bg-soft-pink -z-10 rounded-full blur-3xl opacity-60" 
            />
            <div className="absolute -top-10 -left-10 w-40 h-40 border border-gold/20 rounded-full -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold text-[10px] uppercase tracking-[0.4em] mb-6 block font-bold">Our Philosophy</span>
            <h2 className="text-5xl md:text-7xl font-serif mb-10 leading-[1.1] tracking-tight">Where art meets <span className="italic text-gold/80">aesthetic</span>.</h2>
            <p className="text-xl text-ink/70 leading-relaxed mb-12 font-light">
              Founded on the belief that beauty is an intimate expression of self, Lumina Atelier provides a sanctuary for transformation. Our master artisans combine traditional techniques with modern innovation to reveal your most radiant self.
            </p>
            <div className="grid grid-cols-2 gap-12">
              <div className="border-l border-gold/30 pl-6">
                <span className="text-4xl font-serif block mb-2">12+</span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-ink/40 font-bold">Years of Mastery</span>
              </div>
              <div className="border-l border-gold/30 pl-6">
                <span className="text-4xl font-serif block mb-2">5k+</span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-ink/40 font-bold">Radiant Clients</span>
              </div>
            </div>
            <button className="mt-16 text-[10px] uppercase tracking-[0.4em] font-bold border-b border-gold pb-2 hover:text-gold transition-colors">
              Read Our Full Story
            </button>
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl font-serif mb-6 tracking-tight"
            >
              The Atelier Gallery
            </motion.h2>
            <p className="text-[10px] uppercase tracking-[0.4em] text-ink/40 font-bold">A glimpse into our world of beauty</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=600",
              "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=600",
              "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&q=80&w=600",
              "https://images.unsplash.com/photo-1526045612212-70caf35c14df?auto=format&fit=crop&q=80&w=600",
              "https://images.unsplash.com/photo-1596462502278-27bfad450216?auto=format&fit=crop&q=80&w=600",
              "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=600",
              "https://images.unsplash.com/photo-1527799822340-304bc6475a6c?auto=format&fit=crop&q=80&w=600",
              "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=600"
            ].map((img, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="aspect-square overflow-hidden group cursor-pointer rounded-sm relative"
              >
                <img 
                  src={img} 
                  alt={`Gallery ${idx}`} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gold/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <span className="text-white text-[10px] uppercase tracking-widest font-bold">View</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Carousel */}
      <section id="reviews" className="py-32 bg-soft-pink/20 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
          <div className="absolute top-1/2 left-10 w-96 h-96 bg-gold rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-10 w-64 h-64 bg-soft-pink rounded-full blur-[100px]" />
        </div>

        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <span className="text-gold text-[10px] uppercase tracking-[0.4em] mb-4 block font-bold">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-serif tracking-tight">Kind Words from Our Clients</h2>
          </div>

          <div className="relative min-h-[400px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentReview}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="text-center max-w-3xl"
              >
                <div className="flex justify-center gap-1 mb-8">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-2xl md:text-4xl font-serif italic mb-12 leading-relaxed text-ink/80">
                  “{REVIEWS[currentReview].text}”
                </p>
                <div className="flex flex-col items-center">
                  <div className="w-20 h-20 rounded-full overflow-hidden mb-6 border-2 border-gold/20 p-1">
                    <img 
                      src={REVIEWS[currentReview].img} 
                      alt={REVIEWS[currentReview].name} 
                      className="w-full h-full object-cover rounded-full"
                      referrerPolicy="no-referrer" 
                    />
                  </div>
                  <span className="text-xs uppercase tracking-[0.2em] font-bold text-ink">{REVIEWS[currentReview].name}</span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-ink/40 mt-2 font-medium">{REVIEWS[currentReview].role}</span>
                </div>
              </motion.div>
            </AnimatePresence>

            <button 
              onClick={prevReview}
              className="absolute left-0 top-1/2 -translate-y-1/2 p-4 text-ink/30 hover:text-gold transition-colors hidden md:block"
            >
              <ChevronLeft size={40} strokeWidth={1} />
            </button>
            <button 
              onClick={nextReview}
              className="absolute right-0 top-1/2 -translate-y-1/2 p-4 text-ink/30 hover:text-gold transition-colors hidden md:block"
            >
              <ChevronRight size={40} strokeWidth={1} />
            </button>
          </div>

          <div className="flex justify-center gap-3 mt-12">
            {REVIEWS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentReview(idx)}
                className={`w-2 h-2 rounded-full transition-all duration-500 ${currentReview === idx ? "bg-gold w-8" : "bg-gold/20"}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 bg-ink text-cream relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-32 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-6xl md:text-8xl font-serif mb-16 tracking-tight leading-[1.1]">Visit the <br /> <span className="italic text-gold/80">Atelier</span></h2>
            <div className="space-y-12">
              <div className="group cursor-pointer">
                <span className="text-[10px] uppercase tracking-[0.3em] text-cream/30 block mb-4 font-bold group-hover:text-gold transition-colors">Location</span>
                <p className="text-xl font-light leading-relaxed">124 Beauty Lane, Suite 400<br />New York, NY 10012</p>
              </div>
              <div className="group cursor-pointer">
                <span className="text-[10px] uppercase tracking-[0.3em] text-cream/30 block mb-4 font-bold group-hover:text-gold transition-colors">Hours</span>
                <p className="text-xl font-light leading-relaxed">Mon - Sat: 9am - 8pm<br />Sun: 10am - 6pm</p>
              </div>
              <div className="group cursor-pointer">
                <span className="text-[10px] uppercase tracking-[0.3em] text-cream/30 block mb-4 font-bold group-hover:text-gold transition-colors">Contact</span>
                <p className="text-xl font-light leading-relaxed">+1 (212) 555-0198<br />hello@luminaatelier.com</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white/5 p-16 rounded-sm backdrop-blur-sm border border-white/10"
          >
            <h3 className="text-3xl font-serif mb-10 tracking-tight">Inquire or Book</h3>
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[8px] uppercase tracking-widest text-cream/40">Full Name</label>
                  <input type="text" className="bg-transparent border-b border-cream/20 py-3 text-sm focus:border-gold outline-none transition-all w-full" />
                </div>
                <div className="space-y-2">
                  <label className="text-[8px] uppercase tracking-widest text-cream/40">Email Address</label>
                  <input type="email" className="bg-transparent border-b border-cream/20 py-3 text-sm focus:border-gold outline-none transition-all w-full" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[8px] uppercase tracking-widest text-cream/40">Service Interested In</label>
                <select className="bg-transparent border-b border-cream/20 py-3 text-sm focus:border-gold outline-none transition-all w-full appearance-none cursor-pointer">
                  <option className="bg-ink">Select Service</option>
                  <option className="bg-ink">Skin Therapy</option>
                  <option className="bg-ink">Hair Artistry</option>
                  <option className="bg-ink">Ritual Spa</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[8px] uppercase tracking-widest text-cream/40">Message</label>
                <textarea rows={4} className="bg-transparent border-b border-cream/20 py-3 text-sm focus:border-gold outline-none transition-all w-full resize-none"></textarea>
              </div>
              <button className="w-full bg-gold text-ink py-5 text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-cream transition-all duration-700 mt-8">
                Send Inquiry
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-ink text-cream/20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center mb-16">
            <div className="text-3xl font-serif tracking-[0.2em] uppercase mb-10 md:mb-0 text-cream/80">Lumina</div>
            <div className="flex space-x-12">
              {["Instagram", "Facebook", "Pinterest", "Twitter"].map((social) => (
                <a key={social} href="#" className="text-[10px] uppercase tracking-widest hover:text-gold transition-colors font-bold">
                  {social}
                </a>
              ))}
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5">
            <div className="text-[9px] uppercase tracking-[0.3em] mb-4 md:mb-0">
              &copy; 2024 Lumina Atelier. Crafted for Excellence.
            </div>
            <div className="flex space-x-8 text-[9px] uppercase tracking-[0.3em]">
              <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

