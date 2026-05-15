import { motion } from 'motion/react';

export default function Process() {
  const steps = [
    {
      title: "Know",
      copy: "What evidence do we already have?"
    },
    {
      title: "Think",
      copy: "What are we assuming but still need to validate?"
    },
    {
      title: "Connect",
      copy: "What else is affected if we start, stop, or change this activity?"
    }
  ];

  return (
    <section className="bg-navy section-padding text-white">
      <div className="max-w-screen-2xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-20">
          <div className="space-y-6 max-w-3xl">
            <span className="caps-label text-gold">Executive Clarity Mechanism</span>
            <h2 className="title-lg text-white">Before we spend, we clarify.</h2>
            <p className="text-xl text-white/70 font-sans leading-relaxed">
              Luxbury uses a simple <span className="text-gold italic">Know / Think / Connect</span> review to establish what is proven, what is assumed, and what is connected across your marketing system.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="p-10 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors group"
            >
              <h3 className="text-3xl font-serif mb-6 text-gold italic group-hover:translate-x-2 transition-transform">
                {step.title}
              </h3>
              <p className="text-lg text-white/60 group-hover:text-white transition-colors font-sans">
                {step.copy}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 flex justify-center border-t border-white/5 pt-12">
          <p className="text-center text-white/40 font-sans max-w-lg italic">
            This gives owners, CEOs, CFOs, and marketing teams a clearer basis for action before money is wasted.
          </p>
        </div>
      </div>
    </section>
  );
}
