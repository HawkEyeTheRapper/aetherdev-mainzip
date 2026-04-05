import { motion } from 'framer-motion';
import atlasBg from '../../assets/atlas-bg.png';

export function Atlas() {
  return (
    <section id="atlas" className="h-[80vh] min-h-[600px] relative flex items-center justify-center overflow-hidden border-t border-b border-white/5">
      <div className="absolute inset-0 z-0">
        <img 
          src={atlasBg} 
          alt="Ancient glowing map" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-[#0f0f0f]/60 backdrop-blur-[2px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-transparent to-[#0f0f0f]" />
      </div>

      <div className="relative z-10 text-center max-w-2xl px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="inline-block"
        >
          <div className="w-16 h-16 mx-auto border border-orange-500/30 rounded-full flex items-center justify-center mb-8 relative">
            <div className="absolute inset-0 border border-orange-500/20 rounded-full animate-ping" style={{ animationDuration: '3s' }} />
            <div className="w-2 h-2 bg-orange-500 rounded-full glow-text" />
          </div>
          
          <h2 className="font-heading text-4xl md:text-5xl text-white mb-6">
            AetherAtlas
          </h2>
          <p className="font-sans text-xl text-white/50 italic mb-8">
            The topography of the Omniverse is shifting.
          </p>
          
          <div className="font-mono text-sm tracking-widest text-orange-500 uppercase px-6 py-3 border border-orange-500/20 bg-orange-500/5 inline-block rounded-sm">
            Charting in Progress
          </div>
        </motion.div>
      </div>
    </section>
  );
}
