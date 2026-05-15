import { motion } from 'motion/react';
import { Check } from 'lucide-react';

export default function Benefits() {
  const benefits = [
    {
      title: "Clearer brand position",
      copy: "Your market understands why you matter."
    },
    {
      title: "Stronger creative consistency",
      copy: "Every asset reinforces the same commercial story."
    },
    {
      title: "Better media accountability",
      copy: "Spend is connected to brand, customer intent, and measurable demand."
    },
    {
      title: "Less vendor fragmentation",
      copy: "Agencies, freelancers, tools, and internal teams work from one plan."
    },
    {
      title: "More useful customer data",
      copy: "Insights become practical decisions, not just reports."
    },
    {
      title: "Faster learning cycles",
      copy: "Every campaign improves the next one."
    },
    {
      title: "Better spend decisions",
      copy: "Leadership can see what is working, what is assumed, and what should change."
    },
    {
      title: "Healthier brand, stronger demand",
      copy: "The brand builds future demand while performance captures demand today."
    }
  ];

  return (
    <section className="bg-ivory section-padding">
      <div className="max-w-screen-2xl mx-auto">
        <div className="space-y-8 mb-20 text-center flex flex-col items-center">
          <span className="caps-label text-gold">Structural Advantage</span>
          <h2 className="title-lg max-w-4xl">
            What changes when Luxbury stewards the system?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="p-8 bg-white border border-navy/5 rounded-xl shadow-lux-ivory transition-all duration-300 hover:shadow-lux-navy/10 hover:border-gold/30 hover:-translate-y-1"
            >
              <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center mb-6 text-gold">
                <Check size={20} />
              </div>
              <h3 className="text-xl font-serif mb-4 leading-tight text-navy">{benefit.title}</h3>
              <p className="text-sm font-sans text-navy/60 leading-relaxed">{benefit.copy}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
