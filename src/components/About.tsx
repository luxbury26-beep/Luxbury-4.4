import { motion } from 'motion/react';

export default function About() {
  const points = [
    "Built for businesses that need more than tactics.",
    "Designed to connect brand, creative, media, and measurement.",
    "Experienced human oversight remains central.",
    "AI-enabled workflows support research, monitoring, and faster learning.",
    "Client goals, budgets, and approvals remain controlled by the business."
  ];

  return (
    <section className="bg-ivory section-padding border-y border-navy/5">
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-32 items-center">
          <div className="lg:col-span-6 space-y-8">
            <span className="caps-label text-gold">Stewardship Architecture</span>
            <h2 className="title-lg">
              Senior marketing stewardship for a more fragmented world.
            </h2>
            <p className="text-xl text-navy/70 font-sans leading-relaxed">
              Luxbury combines experienced human judgment, creative direction, media accountability, and AI-enabled workflows to help businesses manage brand and demand as one system.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-white p-10 md:p-12 rounded-xl shadow-lux-ivory border border-navy/5 space-y-10">
                <div className="space-y-6">
                    {points.map((point, idx) => (
                        <motion.div 
                            key={idx}
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="flex items-start gap-4 pb-4 border-b border-navy/5 last:border-0"
                        >
                            <div className="w-1.5 h-1.5 rounded-full bg-gold mt-2 flex-shrink-0" />
                            <p className="text-navy/70 font-sans text-sm md:text-base leading-relaxed">{point}</p>
                        </motion.div>
                    ))}
                </div>

                <div className="pt-6">
                   <p className="caps-label text-[10px] text-navy/30 mb-2">Industry Focus</p>
                   <p className="text-xs font-sans text-navy/40 leading-relaxed">
                      Relevant across premium consumer, hospitality, lifestyle, wellness, retail, real estate, food and beverage, and growth-stage B2B brands.
                   </p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
