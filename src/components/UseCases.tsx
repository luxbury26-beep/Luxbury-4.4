import { motion } from 'motion/react';

export default function UseCases() {
  const cases = [
    {
      title: "Small Business Below $2M",
      subtitle: "Owner-Led Premium Local Business",
      persona: "Founder-owner, 52. Operationally excellent, time-poor, skeptical of agencies.",
      reality: ["Lean team", "Limited data", "Local competition", "Instinctive decisions"],
      angle: "You do not need a marketing department. You need a clear brand, a simple demand system, and someone senior enough to make sure every dollar and customer touchpoint works harder.",
      helps: [
        "Clarifies the customer and local point of difference.",
        "Improves website, GMB, and email capture.",
        "Builds simple local demand campaigns.",
        "Tracks traffic, basket size, and repeat activity."
      ]
    },
    {
      title: "Medium Business Up to $20M",
      subtitle: "Scaling Consumer Goods Brand",
      persona: "CEO/founder, 44. Growth-focused and commercially sharp.",
      reality: ["Multiple channels (DTC/Amazon/Retail)", "Small stretched internal team", "Disconnected vendors costing money"],
      angle: "You have enough marketing complexity that instinct and disconnected vendors are now costing you money. Luxbury gives your team senior brand leadership and execution discipline.",
      helps: [
        "Defines positioning and customer segments.",
        "Builds campaign and creative systems.",
        "Improves ecommerce and sales enablement assets.",
        "Coordinates media, email, and social activity."
      ]
    },
    {
      title: "Large Business Over $20M",
      subtitle: "Multi-Channel Hospitality Group",
      persona: "CEO, CFO, or VP Marketing, 48. Commercially disciplined.",
      reality: ["Multiple agencies and vendors", "Larger media budgets", "Reporting exists but does not guide decisions"],
      angle: "You do not need another agency. You need a senior brand steward above the agencies — someone to align brand, media, and measurement into one accountable growth system.",
      helps: [
        "Audits current agency and marketing activity.",
        "Clarifies brand architecture and guest experience.",
        "Aligns campaigns across PR, CRM, and OOH.",
        "Gives leadership a clearer view of spend accountability."
      ]
    }
  ];

  return (
    <section id="case-studies" className="bg-white section-padding">
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 items-end">
          <div className="lg:col-span-8 space-y-6">
            <span className="caps-label text-gold">Representative Reality</span>
            <h2 className="title-lg">Realistic Use Cases</h2>
            <p className="text-xl text-navy/60 font-sans max-w-2xl">
              Luxbury adapts to the complexity of the business — from owner-led companies to larger organizations managing multiple agencies and channels.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {cases.map((useCase, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className="group flex flex-col bg-ivory/50 border border-navy/5 rounded-xl overflow-hidden shadow-lux-ivory hover:shadow-lux-navy/5 transition-all"
            >
              <div className="p-8 md:p-10 flex flex-col flex-grow">
                <div className="mb-10 h-24">
                  <span className="caps-label text-gold mb-2 block">{useCase.title}</span>
                  <h3 className="title-md">{useCase.subtitle}</h3>
                </div>

                <div className="space-y-8 flex-grow">
                  <div className="space-y-2">
                    <span className="caps-label text-[9px] text-navy/40">The Business Reality</span>
                    <div className="flex flex-wrap gap-2">
                      {useCase.reality.map((item, i) => (
                        <span key={i} className="text-[10px] bg-white border border-navy/5 px-2 py-1 rounded text-navy/60 font-sans">{item}</span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <span className="caps-label text-[9px] text-navy/40">Luxbury Angle</span>
                    <p className="text-sm font-sans italic text-navy/80 leading-relaxed border-l-2 border-gold pl-4">
                      "{useCase.angle}"
                    </p>
                  </div>

                  <div className="space-y-4">
                    <span className="caps-label text-[9px] text-navy/40">How Luxbury Helps</span>
                    <ul className="space-y-3">
                      {useCase.helps.map((item, i) => (
                        <li key={i} className="text-sm text-navy/70 font-sans flex items-start">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5 mr-3 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
