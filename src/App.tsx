import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Utensils, 
  Calendar, 
  ShoppingBag, 
  Star, 
  MapPin, 
  Phone, 
  Clock, 
  Instagram, 
  Facebook, 
  Twitter, 
  ChevronRight, 
  Menu as MenuIcon, 
  X,
  Music,
  GlassWater,
  Users,
  Heart
} from 'lucide-react';

// --- Types ---
interface MenuItem {
  name: string;
  description: string;
  price: string;
  category: string;
  image: string;
}

// --- Constants & Mock Data ---
const MENU_CATEGORIES = [
  "Starters & Appetizers",
  "African Main Dishes",
  "Grills & Suya",
  "Rice & Swallow",
  "Drinks & Cocktails",
  "Desserts"
];

const MENU_ITEMS: MenuItem[] = [
  {
    name: "Spicy Suya Skewers",
    description: "Thinly sliced beef marinated in traditional West African spices and peanut rub.",
    price: "$18",
    category: "Grills & Suya",
    image: "https://picsum.photos/seed/suya/400/300"
  },
  {
    name: "Jollof Rice Supreme",
    description: "Smoky, long-grain rice cooked in a rich tomato and bell pepper base, served with fried plantains.",
    price: "$24",
    category: "Rice & Swallow",
    image: "https://picsum.photos/seed/jollof/400/300"
  },
  {
    name: "Egusi Soup with Pounded Yam",
    description: "Melon seed soup with spinach, dried fish, and assorted meats. Served with smooth pounded yam.",
    price: "$28",
    category: "African Main Dishes",
    image: "https://picsum.photos/seed/egusi/400/300"
  },
  {
    name: "Kilimanjaro Signature Wings",
    description: "Crispy wings tossed in our secret house-made peri-peri honey glaze.",
    price: "$16",
    category: "Starters & Appetizers",
    image: "https://picsum.photos/seed/wings/400/300"
  },
  {
    name: "Grilled Whole Tilapia",
    description: "Fresh tilapia marinated in ginger, garlic, and scotch bonnet, grilled to perfection.",
    price: "$32",
    category: "Grills & Suya",
    image: "https://picsum.photos/seed/tilapia/400/300"
  },
  {
    name: "Hibiscus Zest Mocktail",
    description: "Refreshing Zobo-inspired drink with fresh mint, lime, and a hint of ginger.",
    price: "$12",
    category: "Drinks & Cocktails",
    image: "https://picsum.photos/seed/cocktail/400/300"
  }
];

const REVIEWS = [
  {
    name: "Sarah J.",
    rating: 5,
    text: "The best Jollof rice I've had in the states! The atmosphere is electric and the service is top-notch.",
    date: "2 weeks ago"
  },
  {
    name: "Michael O.",
    rating: 5,
    text: "Kilimanjaro is the perfect spot for a night out. The Suya is authentic and the music is always on point.",
    date: "1 month ago"
  },
  {
    name: "Elena R.",
    rating: 5,
    text: "Elegant dining experience. The decor is stunning and the food presentation is a work of art.",
    date: "3 weeks ago"
  }
];

const GALLERY_IMAGES = [
  "https://picsum.photos/seed/lounge1/800/600",
  "https://picsum.photos/seed/food1/800/600",
  "https://picsum.photos/seed/party1/800/600",
  "https://picsum.photos/seed/interior1/800/600",
  "https://picsum.photos/seed/cocktail1/800/600",
  "https://picsum.photos/seed/event1/800/600"
];

// --- Components ---

const Navbar = ({ onReserve }: { onReserve: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 glass-morphism border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="text-2xl font-display font-bold tracking-widest text-gold uppercase">
          Kilimanjaro USA
        </div>
        
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium uppercase tracking-wider">
          <a href="#home" className="hover:text-brand-gold transition-colors">Home</a>
          <a href="#menu" className="hover:text-brand-gold transition-colors">Menu</a>
          <a href="#gallery" className="hover:text-brand-gold transition-colors">Gallery</a>
          <a href="#lounge" className="hover:text-brand-gold transition-colors">Lounge</a>
          <a href="#contact" className="hover:text-brand-gold transition-colors">Contact</a>
        </div>

        <div className="hidden md:flex items-center space-x-4">
          <button 
            onClick={onReserve}
            className="px-6 py-2 border border-brand-gold text-brand-gold rounded-full text-xs font-bold uppercase tracking-widest hover:bg-brand-gold hover:text-black transition-all"
          >
            Reserve
          </button>
        </div>

        <button className="md:hidden text-brand-cream" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <MenuIcon />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-20 left-0 w-full bg-black/95 border-b border-white/10 p-6 flex flex-col space-y-6"
          >
            <a href="#home" onClick={() => setIsOpen(false)} className="text-lg font-display">Home</a>
            <a href="#menu" onClick={() => setIsOpen(false)} className="text-lg font-display">Menu</a>
            <a href="#gallery" onClick={() => setIsOpen(false)} className="text-lg font-display">Gallery</a>
            <a href="#lounge" onClick={() => setIsOpen(false)} className="text-lg font-display">Lounge</a>
            <a href="#contact" onClick={() => setIsOpen(false)} className="text-lg font-display">Contact</a>
            <button 
              onClick={() => { onReserve(); setIsOpen(false); }}
              className="w-full py-4 bg-brand-gold text-black font-bold uppercase tracking-widest rounded-xl"
            >
              Reserve Table
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({ onReserve }: { onReserve: () => void }) => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/kilimanjaro-hero/1920/1080?brightness=0.3" 
          alt="Lounge Atmosphere" 
          className="w-full h-full object-cover opacity-60"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-8xl font-display font-bold mb-6 leading-tight">
            KILIMANJARO <span className="text-gold">USA</span>
          </h1>
          <p className="text-lg md:text-2xl font-sans text-brand-cream/80 mb-10 tracking-wide max-w-2xl mx-auto">
            Experience Premium African Cuisine & Vibrant Lounge Culture in the heart of the city.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <a href="#menu" className="w-full md:w-auto px-10 py-4 bg-brand-gold text-black font-bold text-center uppercase tracking-widest rounded-full hover:scale-105 transition-transform shadow-lg shadow-brand-gold/20">
              View Menu
            </a>
            <button 
              onClick={onReserve}
              className="w-full md:w-auto px-10 py-4 border border-white/30 hover:border-brand-gold transition-colors font-bold uppercase tracking-widest rounded-full"
            >
              Reserve Table
            </button>
            <button className="w-full md:w-auto px-10 py-4 bg-brand-emerald text-white font-bold uppercase tracking-widest rounded-full hover:bg-emerald-700 transition-colors">
              Order Online
            </button>
          </div>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-brand-gold/50"
      >
        <div className="w-px h-12 bg-gradient-to-b from-brand-gold to-transparent mx-auto"></div>
      </motion.div>
    </section>
  );
};

const Highlights = () => {
  const highlights = [
    { icon: <Star className="text-brand-gold" />, title: "5.0 Rating", desc: "3 Verified Reviews" },
    { icon: <Heart className="text-brand-emerald" />, title: "LGBTQ+ Friendly", desc: "Inclusive Environment" },
    { icon: <Clock className="text-brand-gold" />, title: "Open Daily", desc: "From 3:00 PM" },
    { icon: <Users className="text-brand-gold" />, title: "Premium Ambience", desc: "Luxury Lounge Feel" },
    { icon: <Utensils className="text-brand-gold" />, title: "Authentic Cuisine", desc: "West African Flavors" },
  ];

  return (
    <section className="section-padding bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {highlights.map((h, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="p-6 rounded-2xl glass-morphism border border-white/5 text-center flex flex-col items-center justify-center"
            >
              <div className="mb-4 p-3 bg-white/5 rounded-full">{h.icon}</div>
              <h3 className="text-lg font-bold mb-1">{h.title}</h3>
              <p className="text-xs text-brand-cream/50 uppercase tracking-tighter">{h.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState(MENU_CATEGORIES[1]);

  return (
    <section id="menu" className="section-padding bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">Our <span className="text-gold">Menu</span></h2>
          <p className="text-brand-cream/60 max-w-xl mx-auto">A curated selection of authentic West African delicacies and premium signature cocktails.</p>
        </div>

        <div className="flex overflow-x-auto pb-8 mb-12 no-scrollbar gap-4 justify-start md:justify-center">
          {MENU_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap px-6 py-2 rounded-full text-sm font-bold uppercase tracking-widest transition-all ${
                activeCategory === cat 
                ? "bg-brand-gold text-black" 
                : "border border-white/10 text-brand-cream/60 hover:border-brand-gold"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="wait">
            {MENU_ITEMS.filter(item => item.category === activeCategory || activeCategory === "All").map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-3xl glass-morphism border border-white/5"
              >
                <div className="h-64 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold">{item.name}</h3>
                    <span className="text-brand-gold font-bold">{item.price}</span>
                  </div>
                  <p className="text-sm text-brand-cream/60 leading-relaxed mb-6">
                    {item.description}
                  </p>
                  <button className="flex items-center text-xs font-bold uppercase tracking-widest text-brand-gold group-hover:gap-2 transition-all">
                    Order Now <ChevronRight size={14} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-16 text-center">
          <button className="px-12 py-4 bg-brand-emerald text-white font-bold uppercase tracking-widest rounded-full hover:bg-emerald-700 transition-all">
            Full Menu (PDF)
          </button>
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  return (
    <section id="gallery" className="section-padding bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">The <span className="text-gold">Experience</span></h2>
          <p className="text-brand-cream/60">Step into the world of Kilimanjaro USA.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {GALLERY_IMAGES.map((img, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.02 }}
              className={`relative overflow-hidden rounded-2xl ${i === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
            >
              <img 
                src={img} 
                alt={`Gallery ${i}`} 
                className="w-full h-full object-cover aspect-square md:aspect-auto"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                <Instagram className="text-white" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const LoungeExperience = () => {
  const features = [
    { icon: <Music />, title: "Live DJ Nights", desc: "The best of Afrobeat, Amapiano, and Dancehall." },
    { icon: <GlassWater />, title: "VIP Lounge", desc: "Exclusive table service and premium bottle selection." },
    { icon: <Users />, title: "Private Events", desc: "Celebrate birthdays and special occasions in style." },
  ];

  return (
    <section id="lounge" className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/nightlife/1920/1080?brightness=0.2" 
          alt="Nightlife" 
          className="w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl md:text-7xl font-bold mb-8 leading-tight">
            Vibrant <span className="text-gold">Nightlife</span> & Lounge Culture
          </h2>
          <p className="text-lg text-brand-cream/70 mb-12 max-w-lg">
            When the sun goes down, Kilimanjaro transforms into the city's premier destination for Afro-fusion nightlife.
          </p>
          
          <div className="space-y-8">
            {features.map((f, i) => (
              <div key={i} className="flex gap-6">
                <div className="text-brand-gold p-4 bg-white/5 rounded-2xl h-fit">{f.icon}</div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{f.title}</h3>
                  <p className="text-sm text-brand-cream/50">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="hidden lg:block">
          <div className="relative">
            <div className="absolute -inset-4 border border-brand-gold/30 rounded-3xl animate-pulse"></div>
            <img 
              src="https://picsum.photos/seed/dj/600/800" 
              alt="DJ at Kilimanjaro" 
              className="rounded-3xl shadow-2xl relative z-10"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const Reviews = () => {
  return (
    <section className="section-padding bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Guest <span className="text-gold">Voices</span></h2>
          <div className="flex items-center justify-center gap-1 text-brand-gold mb-2">
            {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
          </div>
          <p className="text-sm text-brand-cream/50 uppercase tracking-widest">5.0 Average Rating</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {REVIEWS.map((r, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl glass-morphism border border-white/5 relative"
            >
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-brand-gold rounded-full flex items-center justify-center text-black font-bold text-2xl">
                "
              </div>
              <p className="text-brand-cream/80 italic mb-8 leading-relaxed">
                {r.text}
              </p>
              <div className="flex justify-between items-end">
                <div>
                  <h4 className="font-bold text-lg">{r.name}</h4>
                  <p className="text-xs text-brand-gold uppercase tracking-widest">{r.date}</p>
                </div>
                <div className="flex gap-0.5 text-brand-gold">
                  {[...Array(r.rating)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="section-padding bg-zinc-950">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-4xl md:text-6xl font-bold mb-8">Find <span className="text-gold">Us</span></h2>
          
          <div className="space-y-8 mb-12">
            <div className="flex gap-6">
              <MapPin className="text-brand-gold shrink-0" />
              <div>
                <h4 className="font-bold mb-1">Address</h4>
                <p className="text-brand-cream/60">123 Premium Way, Suite 100<br />Houston, TX 77001</p>
              </div>
            </div>
            
            <div className="flex gap-6">
              <Clock className="text-brand-gold shrink-0" />
              <div>
                <h4 className="font-bold mb-1">Hours</h4>
                <p className="text-brand-cream/60">Daily: 3:00 PM — 2:00 AM</p>
              </div>
            </div>

            <div className="flex gap-6">
              <Phone className="text-brand-gold shrink-0" />
              <div>
                <h4 className="font-bold mb-1">Contact</h4>
                <p className="text-brand-cream/60">Call: (555) 123-4567<br />WhatsApp: +1 (555) 987-6543</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-3 bg-brand-gold text-black font-bold uppercase tracking-widest rounded-xl hover:scale-105 transition-transform">
              Call Now
            </button>
            <button className="px-8 py-3 bg-emerald-600 text-white font-bold uppercase tracking-widest rounded-xl hover:scale-105 transition-transform flex items-center gap-2">
              WhatsApp
            </button>
            <button className="px-8 py-3 border border-white/20 text-white font-bold uppercase tracking-widest rounded-xl hover:border-brand-gold transition-colors">
              Get Directions
            </button>
          </div>
        </div>

        <div className="h-[400px] lg:h-auto rounded-3xl overflow-hidden grayscale contrast-125 opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3463.504285223456!2d-95.3698!3d29.7604!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjnCsDQ1JzM3LjQiTiA5NcKwMjInMTEuMyJX!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy"
            title="Google Maps"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black border-t border-white/5 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="md:col-span-2">
            <h2 className="text-3xl font-display font-bold text-gold uppercase tracking-widest mb-6">Kilimanjaro USA</h2>
            <p className="text-brand-cream/50 max-w-sm mb-8">
              The ultimate destination for premium West African cuisine and vibrant lounge culture. Experience the rhythm of Africa.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-brand-gold hover:text-black transition-all"><Instagram size={20} /></a>
              <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-brand-gold hover:text-black transition-all"><Facebook size={20} /></a>
              <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-brand-gold hover:text-black transition-all"><Twitter size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest mb-6 text-brand-gold">Quick Links</h4>
            <ul className="space-y-4 text-sm text-brand-cream/60">
              <li><a href="#menu" className="hover:text-brand-gold transition-colors">Menu</a></li>
              <li><a href="#gallery" className="hover:text-brand-gold transition-colors">Gallery</a></li>
              <li><a href="#lounge" className="hover:text-brand-gold transition-colors">Lounge</a></li>
              <li><a href="#contact" className="hover:text-brand-gold transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest mb-6 text-brand-gold">Newsletter</h4>
            <p className="text-xs text-brand-cream/50 mb-4">Join our VIP list for event invites and special offers.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email" 
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-brand-gold w-full"
              />
              <button className="bg-brand-gold text-black px-4 py-2 rounded-lg font-bold text-xs uppercase tracking-widest">Join</button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-brand-cream/30 uppercase tracking-widest">
          <p>© 2024 Kilimanjaro USA. All Rights Reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-brand-gold">Privacy Policy</a>
            <a href="#" className="hover:text-brand-gold">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const ReservationModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-lg glass-morphism p-8 rounded-3xl border border-white/10"
          >
            <button onClick={onClose} className="absolute top-6 right-6 text-brand-cream/50 hover:text-white">
              <X size={24} />
            </button>
            <h2 className="text-3xl font-bold mb-2">Reserve a <span className="text-gold">Table</span></h2>
            <p className="text-brand-cream/50 text-sm mb-8">Join us for an unforgettable dining experience.</p>
            
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Reservation request sent!'); onClose(); }}>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-brand-gold">Date</label>
                  <input type="date" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-brand-gold outline-none" required />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-brand-gold">Time</label>
                  <input type="time" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-brand-gold outline-none" required />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] uppercase tracking-widest font-bold text-brand-gold">Guests</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-brand-gold outline-none" required>
                  <option value="2">2 People</option>
                  <option value="4">4 People</option>
                  <option value="6">6 People</option>
                  <option value="8+">8+ People</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] uppercase tracking-widest font-bold text-brand-gold">Full Name</label>
                <input type="text" placeholder="John Doe" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-brand-gold outline-none" required />
              </div>
              <button type="submit" className="w-full py-4 bg-brand-gold text-black font-bold uppercase tracking-widest rounded-xl mt-4 hover:scale-[1.02] transition-transform">
                Confirm Reservation
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default function App() {
  const [isResModalOpen, setIsResModalOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <Navbar onReserve={() => setIsResModalOpen(true)} />
      <Hero onReserve={() => setIsResModalOpen(true)} />
      <Highlights />
      <MenuSection />
      <Gallery />
      <LoungeExperience />
      <Reviews />
      <Contact />
      <Footer />
      <ReservationModal isOpen={isResModalOpen} onClose={() => setIsResModalOpen(false)} />
    </div>
  );
}
