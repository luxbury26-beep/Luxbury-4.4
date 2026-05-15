import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Operations() {
  const navigate = useNavigate();
  const layers = [
    {
      title: "Differentiation",
      label: "Phase I",
      copy: "Clarify the customer, category, positioning, message, and brand value.",
      isClickable: true,
      href: "/differentiation"
    },
    {
      title: "Operations",
      label: "Phase II",
      copy: "Build the creative, campaigns, assets, workflows, and customer touchpoints needed to execute properly.",
      isClickable: true,
      href: "/operations"
    },
    {
      title: "Demand",
      label: "Phase III",
      copy: "Activate media, advertising, PR, social, search, OOH, email, events, and partnerships.",
      isClickable: true,
      href: "/demand"
    },
    {
      title: "Multiplier",
      label: "Phase IV",
      copy: "Measure what happened, learn what matters, and make the next campaign stronger.",
      isClickable: true,
      href: "/multiplier"
    }
  ];

  return (
    <section id="process" className="bg-white section-padding">
      <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
        <div className="lg:col-span-5 space-y-8 sticky top-32 h-fit">
          <span className="caps-label text-gold">The Luxbury Model</span>
          <h2 className="title-lg">
            One steward.<br />
            One system.<br />
            Better marketing decisions.
          </h2>
          <p className="text-xl text-navy/60 font-sans">
            Luxbury gives leadership a structured marketing engine that connects why the brand matters, how it shows up, where demand is created, and what the business learns.
          </p>
          <div className="pt-8 border-t border-navy/5">
             <p className="font-serif italic text-navy/40 leading-relaxed text-lg">
               Luxbury does not add another disconnected vendor. It becomes the steward of the whole marketing system.
             </p>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-12">
          {layers.map((layer, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.15 }}
              onClick={() => layer.isClickable && layer.href && navigate(layer.href)}
              className={`group relative pl-12 border-l border-navy/5 pb-12 last:pb-0 transition-all duration-500 ${layer.isClickable ? 'cursor-pointer hover:-translate-y-1' : 'cursor-default'}`}
              aria-label={layer.isClickable ? `Explore Luxbury ${layer.title}` : undefined}
            >
              {/* Vertical line connector */}
              <div className="absolute left-[-1px] top-0 h-full w-[2px] bg-gradient-to-b from-gold to-navy/5 origin-top transition-transform duration-1000 scale-y-0 group-hover:scale-y-100" />
              
              {/* Glow Effect for clickable cards */}
              {layer.isClickable && (
                <div className="absolute inset-0 -z-10 bg-gold/5 opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500 rounded-xl" />
              )}
              
              <div className={`absolute left-[-5px] top-0 w-2 h-2 rounded-full ${layer.isClickable ? 'bg-gold ring-4 ring-gold/10' : 'bg-gold'}`} />
              
              <div className={`space-y-4 transition-all duration-500 ${layer.isClickable ? 'group-hover:translate-x-2' : ''}`}>
                <div className="flex items-center justify-between">
                  <span className="caps-label text-gold/60">{layer.label}</span>
                  {layer.isClickable && (
                    <span className="caps-label text-gold opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2">
                      Explore {layer.title} <ArrowRight size={12} />
                    </span>
                  )}
                  {!layer.isClickable && idx !== 0 && (
                     <span className="caps-label text-navy/20 opacity-0 group-hover:opacity-100 transition-opacity">
                      Coming soon
                    </span>
                  )}
                </div>
                <h3 className="title-md group-hover:text-gold transition-colors">{layer.title}</h3>
                <p className="text-lg text-navy/70 leading-relaxed group-hover:text-navy transition-colors font-sans">
                  {layer.copy}
                </p>
                
                {layer.isClickable && (
                   <div className="pt-4 overflow-hidden">
                      <div className="h-[1px] w-0 bg-gold group-hover:w-24 transition-all duration-700" />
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
