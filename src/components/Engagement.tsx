import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface EngagementProps {
  onContactClick: () => void;
}

export default function Engagement({ onContactClick }: EngagementProps) {
  const steps = [
    {
      title: "Review",
      copy: "We assess brand, customer, creative, media, data, and current marketing activity."
    },
    {
      title: "Clarify",
      copy: "We separate what is known, what is assumed, and what is connected."
    },
    {
      title: "Build",
      copy: "We define the operating plan across differentiation, operations, demand, and measurement."
    },
    {
      title: "Steward",
      copy: "We help execute, coordinate, measure, and improve the system over time."
    }
  ];

  return (
    <section className="bg-white section-padding">
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 items-end">
          <div className="lg:col-span-12 space-y-6">
            <span className="caps-label text-gold">The Engagement Path</span>
            <h2 className="title-lg">How engagement starts.</h2>
            <p className="text-xl text-navy/60 font-sans max-w-2xl">
              Luxbury begins by clarifying what is working, what is assumed, what is connected, and where the greatest leverage exists.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative p-8 rounded-xl border border-navy/5 hover:border-gold/30 transition-all group"
            >
              <div className="absolute top-8 right-8 text-gold/20 font-serif italic text-4xl">0{idx + 1}</div>
              <div className="space-y-6 pt-8">
                <h3 className="title-md">{step.title}</h3>
                <p className="text-navy/60 font-sans text-sm leading-relaxed">{step.copy}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <button onClick={onContactClick} className="btn-primary group">
            <span>REQUEST INTRODUCTION</span>
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
