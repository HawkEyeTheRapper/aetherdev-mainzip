import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import imgExpression from '../../assets/branch-expression.png';
import imgResistance from '../../assets/branch-resistance.png';
import imgIntelligence from '../../assets/branch-intelligence.png';
import imgLiberation from '../../assets/branch-liberation.png';
import imgInitiation from '../../assets/branch-initiation.png';
import imgCommunity from '../../assets/branch-community.png';

const branches = [
  {
    id: 'hawk_eye',
    name: 'Expression Branch',
    subtitle: 'Hawk Eye & Reincarnated2Resist — The Two-Tree Trunk',
    description: 'This symbolic branch is actually the Trunk — where Hawk Eye (Expression) and Reincarnated2Resist (Resistance) form the intertwined DNA of our Omniversal Tree.',
    image: imgExpression,
    links: [
      { name: 'hawkeyetherapper.com', url: 'https://hawkeyetherapper.com' },
      { name: 'hawkeyetherapper.app', url: 'https://hawkeyetherapper.app' },
      { name: 'hawkeyetherapper.blog', url: 'https://hawkeyetherapper.blog' },
      { name: 'hawkeyetherapper.net', url: 'https://hawkeyetherapper.net' },
      { name: 'hawkeyetherapper.store', url: 'https://hawkeyetherapper.store' },
      { name: 'returnofthebirdtribes.com', url: 'https://returnofthebirdtribes.com' }
    ]
  },
  {
    id: 'reincarnated2resist',
    name: 'Resistance Branch',
    subtitle: 'The Flame of Reincarnated2Resist',
    description: 'The burning core of resistance. A frequency designed to awaken, disrupt, and anchor the truth against the governing conspiracies.',
    image: imgResistance,
    links: [
      { name: 'reincarnated2resist.com', url: 'https://reincarnated2resist.com' },
      { name: 'all_eyez_on_who.com', url: 'https://all_eyez_on_who.com' },
      { name: 'reincarnated_store', url: '#' },
      { name: 'the_governing_conspiracy.com', url: 'https://the_governing_conspiracy.com' }
    ]
  },
  {
    id: 'omniversal_core',
    name: 'Intelligence Branch',
    subtitle: 'The Omniversal Core',
    description: 'The repository of higher thought, cosmic truth, and the structural architecture of the Aether ecosystem.',
    image: imgIntelligence,
    links: []
  },
  {
    id: 'ascension',
    name: 'Liberation Branch',
    subtitle: 'The Ascension Pathway',
    description: 'Breaking the chains of the material matrix. The pathway designed for sovereign souls returning to their origin.',
    image: imgLiberation,
    links: []
  },
  {
    id: 'sacred_fire',
    name: 'Initiation Branch',
    subtitle: 'The Sacred Fire of Becoming',
    description: 'The crucible where the old self is burned away. Rites of passage, esoteric knowledge, and the forging of the initiate.',
    image: imgInitiation,
    links: []
  },
  {
    id: 'tribe',
    name: 'Community Branch',
    subtitle: 'The Living Pulse of the Tribe',
    description: 'This branch thrives through connection. The Tribe carries memory, music, message, and meaning — a living collective forged through shared purpose and guided by ancestral fire.',
    image: imgCommunity,
    links: []
  }
];

export function Branches() {
  return (
    <section id="branches" className="py-32 px-6 md:px-12 relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-heading text-4xl md:text-5xl text-white mb-4"
          >
            The Five Branches
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: "100px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-px bg-orange-500/50"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {branches.map((branch, i) => (
            <motion.div
              key={branch.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="branch-card group relative bg-[#151515] border border-white/5 rounded-sm overflow-hidden flex flex-col h-full"
            >
              <div className="h-64 overflow-hidden relative">
                <div className="absolute inset-0 bg-black/40 z-10 group-hover:bg-transparent transition-colors duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#151515] to-transparent z-10" />
                <img 
                  src={branch.image} 
                  alt={branch.name}
                  className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                />
              </div>
              
              <div className="p-8 flex-1 flex flex-col z-20 -mt-10 relative">
                <div className="font-mono text-xs text-orange-500 mb-2 tracking-widest uppercase">
                  Branch 0{i + 1}
                </div>
                <h3 className="font-heading text-2xl text-white mb-1 group-hover:text-orange-400 transition-colors">
                  {branch.name}
                </h3>
                <h4 className="font-sans text-sm text-white/50 mb-6 italic">
                  {branch.subtitle}
                </h4>
                
                <p className="font-sans text-white/70 text-sm leading-relaxed mb-8 flex-1">
                  {branch.description}
                </p>

                {branch.links.length > 0 && (
                  <div className="mt-auto border-t border-white/5 pt-6">
                    <div className="font-mono text-xs text-white/30 mb-3 tracking-wider">PROPERTIES</div>
                    <ul className="flex flex-col gap-2">
                      {branch.links.map((link, idx) => (
                        <li key={idx}>
                          <a href={link.url} target={link.url !== '#' ? '_blank' : undefined} rel={link.url !== '#' ? 'noopener noreferrer' : undefined} className="group/link flex items-center justify-between text-sm text-white/60 hover:text-orange-400 transition-colors">
                            <span className="truncate pr-4">{link.name}</span>
                            <ExternalLink size={14} className="opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
