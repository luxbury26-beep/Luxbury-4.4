import { motion } from 'motion/react';

export default function Problem() {
  const cards = [
    {
      title: "Brand is unclear",
      copy: "The market does not know why you are different or why you should be chosen."
    },
    {
      title: "Creative is inconsistent",
      copy: "Assets may look good, but they do not compound into memory, trust, or demand."
    },
    {
      title: "Media works in isolation",
      copy: "Campaigns chase clicks without enough connection to brand value, customer intent, or margin."
    },
    {
      title: "Results do not improve",
      copy: "Reports show activity, but leadership still cannot see what to keep, cut, or scale."
    }
  ];

  return (
    <section className="bg-ivory section-padding border-y border-navy/5">
      <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
        <div className="lg:col-span-12 space-y-8 mb-12">
          <span className="caps-label text-gold">The Fragmentation Problem</span>
          <h2 className="title-lg max-w-4xl">
            Marketing is not failing because businesses lack tactics. It fails because the system is fragmented.
          </h2>
          <p className="text-xl text-navy/60 font-sans max-w-2xl">
            Brand, creative, media, and measurement are often managed separately. The result is unclear positioning, inconsistent creative, isolated media spend, and reports that do not improve the next decision.
          </p>
        </div>

        <div className="lg:col-span-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {cards.map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className={`p-10 rounded-xl ${idx % 2 === 0 ? 'bg-navy text-white' : 'bg-white text-navy shadow-lux-ivory'} border border-gold/10 flex flex-col justify-between min-h-[320px] transition-transform hover:-translate-y-2 group`}
              >
                <div>
                  <span className={`caps-label block mb-8 ${idx % 2 === 0 ? 'text-gold' : 'text-gold'}`}>0{idx + 1}</span>
                  <h3 className={`text-2xl font-serif mb-6 leading-tight ${idx % 2 === 0 ? 'text-white' : 'text-navy'}`}>
                    {card.title}
                  </h3>
                  <p className={`font-sans leading-relaxed ${idx % 2 === 0 ? 'text-white/60' : 'text-navy/60'}`}>
                    {card.copy}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-12 pt-12 border-t border-navy/5">
          <p className="title-md italic text-navy/40">
            "The cost is <span className="text-navy">wasted spend</span>, diluted brand equity, slower decisions, and weak accountability."
          </p>
        </div>
      </div>
    </section>
  );
}
