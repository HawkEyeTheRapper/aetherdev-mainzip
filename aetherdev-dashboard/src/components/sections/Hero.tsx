import { motion } from 'framer-motion';
import heroBg from '../../assets/hero-bg.png';

export function Hero() {
  return (
    <section id="hero" className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image & Overlays */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Dark mystical glowing background" 
          className="w-full h-full object-cover opacity-40 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f0f0f] via-transparent to-[#0f0f0f]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f0f0f] via-transparent to-[#0f0f0f]" />
        <div className="absolute inset-0 vignette" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 font-mono text-sm md:text-base tracking-[0.3em] text-orange-500/80 uppercase"
        >
          Hawk Eye the Rapper
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-heading text-5xl md:text-7xl lg:text-9xl font-medium tracking-tight text-white mb-8 glow-text"
        >
          AETHERDEV
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="w-px h-24 bg-gradient-to-b from-orange-500/50 to-transparent mb-8"
        />

        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1, ease: "easeOut" }}
          className="text-xl md:text-3xl font-heading text-white/70 italic max-w-2xl leading-relaxed"
        >
          "I reincarnated to resist."
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mt-16 font-sans text-white/50 max-w-xl mx-auto text-sm md:text-base leading-loose"
        >
          A mystical creative universe where music, philosophy, resistance, and community converge. This is the threshold of the Omniversal Tree.
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-10"
      >
        <span className="font-mono text-xs tracking-[0.2em] text-white/30 uppercase">Descend</span>
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-px h-12 bg-white/20"
        />
      </motion.div>
    </section>
  );
}
