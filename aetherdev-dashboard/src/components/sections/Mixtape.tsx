import { motion } from 'framer-motion';
import mixtapeBg from '../../assets/mixtape-bg.png';

const albums = [
  {
    title: "Vol. 1: Full Disclosure",
    tracks: [
      "01 Swordfish", "02 Mic Check", "03 Shakur", "04 Last One Left", 
      "05 Full Disclosure", "06 Lifted", "07 Fuck Society", "08 Ashes", 
      "09 Haunted", "10 Monumental", "11 Trafficked", "12 Hocus Pocus", 
      "13 Syntax", "14 Stay Real", "15 The Story of Our Former Glory"
    ]
  },
  {
    title: "Vol. 2: Behold A Pale Horse",
    tracks: [
      "[ CLASSIFIED ]", "[ CLASSIFIED ]", "[ CLASSIFIED ]",
      "Tracks TBA", "Awaiting clearance..."
    ]
  },
  {
    title: "Vol. 3: Milabs",
    tracks: [
      "[ REDACTED ]", "[ REDACTED ]", "[ REDACTED ]",
      "Tracks TBA", "Awaiting clearance..."
    ]
  }
];

export function Mixtape() {
  return (
    <section id="mixtapes" className="py-32 relative overflow-hidden bg-black">
      {/* Background */}
      <div className="absolute inset-0 z-0 opacity-20">
        <img src={mixtapeBg} alt="Texture" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row gap-16">
        
        {/* Left: Title */}
        <div className="lg:w-1/3">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="sticky top-32"
          >
            <div className="font-mono text-sm tracking-widest text-orange-500 mb-4 uppercase">
              The Archive
            </div>
            <h2 className="font-heading text-5xl md:text-6xl text-white mb-6 leading-none">
              Mixtape<br/>Sessions
            </h2>
            <p className="font-sans text-white/50 text-lg leading-relaxed max-w-sm">
              Sonic transmissions from the underground. Raw, unfiltered, and recorded in the shadows.
            </p>
          </motion.div>
        </div>

        {/* Right: Albums list */}
        <div className="lg:w-2/3 flex flex-col gap-16">
          {albums.map((album, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group"
            >
              <h3 className="font-heading text-3xl text-white/90 mb-6 pb-4 border-b border-white/10 group-hover:border-orange-500/50 transition-colors">
                {album.title}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 font-mono text-sm text-white/60">
                {album.tracks.map((track, j) => (
                  <div 
                    key={j} 
                    className={`flex items-baseline gap-4 ${track.includes('[') ? 'text-white/20' : 'hover:text-orange-400'} transition-colors duration-300`}
                  >
                    <span>{track}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
