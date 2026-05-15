import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, ArrowRight } from 'lucide-react';

interface FAQItemProps {
  key?: number | string;
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

function FAQItem({ question, answer, isOpen, onClick }: FAQItemProps) {
  return (
    <div className="border-t border-gold/30">
      <button
        onClick={onClick}
        className="w-full py-8 flex items-center justify-between text-left group transition-all"
        aria-expanded={isOpen}
      >
        <span className="text-navy font-sans font-bold uppercase tracking-[0.2em] text-[11px] md:text-xs leading-snug group-hover:text-gold transition-colors pr-8">
          {question}
        </span>
        <div className="flex-shrink-0 text-gold transition-transform duration-300">
          {isOpen ? <Minus size={18} /> : <Plus size={18} />}
        </div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
            className="overflow-hidden"
          >
            <div className="pb-8 pr-8 lg:pr-32">
              <p className="text-navy/80 font-sans leading-relaxed text-sm md:text-base max-w-4xl">
                {answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface FAQProps {
  onContactClick: () => void;
}

export default function FAQ({ onContactClick }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "We already have marketing structures in place. Do we have to start over?",
      answer: "No. Luxbury is not designed to wipe out existing structures. We begin by reviewing what you already have — brand assets, agencies, campaigns, media, internal workflows, data, and customer touchpoints. The first decision is not what to replace. It is what to keep, what to improve, what to connect, and what no longer earns its place."
    },
    {
      question: "We have spent time and money building our current system. How do you avoid disrupting it?",
      answer: "Luxbury works as a stewardship layer above the current system. We can operate alongside your team, agencies, vendors, and tools. The goal is to reduce fragmentation and improve accountability without creating unnecessary operational shock. Change is phased, controlled, and tied to clear business priorities."
    },
    {
      question: "What if implementation becomes complicated or fails?",
      answer: "Luxbury starts with a focused Brand & Demand Review before recommending major changes. This helps identify dependencies, risks, gaps, and quick wins before execution begins. We use a Know / Think / Connect review to clarify what is proven, what is assumed, and what is connected, so decisions are made with more visibility and less risk."
    },
    {
      question: "You are a new business. How can we trust Luxbury to deliver?",
      answer: "Trust should be earned through a clear process, not claimed through presentation. Luxbury may be a new business, but it is not an inexperienced one. The team brings decades of marketing, brand, commercial, and leadership experience across entrepreneurial startups, growth-stage companies, and large multinational corporations. The marketing environment has also changed dramatically — especially with the rapid onset of AI. Legacy agency experience alone does not guarantee modern capability. Many established firms are still trying to retrofit old models into a new marketing reality. Luxbury was built for this environment: senior human judgment, core marketing discipline, AI-enabled workflows, and accountable execution working together from the start. We begin with defined scope, visible outputs, approval gates, and practical deliverables. No material spend or major change is made without client approval. Senior human judgment remains central throughout. The value should be visible early: clearer priorities, better structure, stronger creative direction, more accountable marketing decisions, and a clearer path from brand health to demand generation."
    },
    {
      question: "Can we test Luxbury before fully committing?",
      answer: "Yes. The recommended starting point is a Brand & Demand Review or a focused 30- to 90-day pilot. This can run alongside your current marketing activity. The purpose is to test the operating model, identify value, and show whether Luxbury improves clarity, coordination, execution, and measurement before a broader commitment is made."
    },
    {
      question: "Can Luxbury run in parallel with our existing agencies or marketing team?",
      answer: "Yes. Luxbury can work with your existing agencies, freelancers, media partners, internal team, and platforms. We do not need to replace everyone to create value. In many cases, the highest-value role is aligning the resources already in place so they work from one brand strategy, one campaign logic, and one measurement discipline."
    },
    {
      question: "Are you an agency, a consultant, or software?",
      answer: "Luxbury is a marketing company built around high-performance brand stewardship. Consultants advise, agencies usually deliver pieces, and software organizes work. Luxbury connects the whole system: brand strategy, creative execution, media, measurement, and learning. The purpose is not more activity. The purpose is better marketing decisions and stronger demand."
    },
    {
      question: "How do we control cost and avoid open-ended spend?",
      answer: "Luxbury uses clear scopes, approval gates, and staged work. Media, production, specialist services, and usage-based costs should be approved before activation. The business remains in control of budget, priorities, and final approvals. Luxbury’s role is to recommend, coordinate, execute where agreed, and improve accountability."
    },
    {
      question: "What will we actually receive at the start?",
      answer: "A starting engagement should produce practical executive outputs: a brand and marketing review, a simplified Know / Think / Connect map, priority issues, quick wins, execution recommendations, and a clear next-step plan across differentiation, operations, demand, and measurement. The first phase should make the current situation easier to understand and easier to act on."
    },
    {
      question: "How quickly should we see value?",
      answer: "Some value should appear quickly through clearer priorities, better messaging, improved coordination, and immediate fixes to obvious friction points. Commercial results depend on the business, customer journey, media spend, sales cycle, and current marketing condition. Luxbury does not promise instant transformation. It is built to create a stronger system that improves with each cycle."
    },
    {
      question: "What if our current agencies are already performing well?",
      answer: "Then Luxbury helps protect and amplify that performance. Strong agencies are more effective when the brand strategy, campaign priorities, creative standards, and measurement expectations are clear. Luxbury can help leadership understand which partners are adding value, where overlap exists, and where coordination can improve results."
    },
    {
      question: "What makes this lower-risk than hiring a marketing manager?",
      answer: "A single hire may add capacity, but may not bring senior-level strategy, creative direction, media judgment, measurement discipline, and vendor governance. Luxbury gives the business access to a broader stewardship function without requiring a long hiring process, fixed overhead, or dependence on one person to solve every marketing problem."
    },
    {
      question: "What makes this lower-risk than hiring another agency?",
      answer: "Another agency often adds another piece to the system. Luxbury is designed to connect the pieces. If the issue is fragmentation, adding another vendor can make the problem worse unless someone is responsible for the whole. Luxbury acts as the accountable steward across brand, creative, media, and measurement."
    },
    {
      question: "Will we lose control of our brand or data?",
      answer: "No. The client remains in control of the brand, goals, budgets, approvals, and business data. Luxbury’s role is to help organize, protect, and activate those assets more effectively. Stewardship means accountability and guidance, not taking control away from the business."
    },
    {
      question: "Who is Luxbury best suited for?",
      answer: "Luxbury is best suited for businesses that have outgrown informal marketing but do not want more fragmented activity. This includes owner-led businesses needing senior guidance, growing consumer brands with stretched teams, and larger companies managing multiple agencies, vendors, channels, or campaigns."
    },
    {
      question: "When is Luxbury not the right fit?",
      answer: "Luxbury is not the right fit for businesses looking only for cheap tasks, isolated design work, one-off media buying, or short-term hacks without brand discipline. It is also not right for teams unwilling to clarify priorities, approve decisions, or participate in a structured marketing process."
    }
  ];

  return (
    <section id="faq" className="bg-ivory section-padding border-b border-gold/20">
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          {/* Header Area */}
          <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-32 h-fit">
            <span className="caps-label text-gold">DECISION CLARITY</span>
            <h2 className="title-lg text-black">
              Questions That Should Be Asked Before Changing Marketing.
            </h2>
            <div className="space-y-6">
              <p className="text-lg text-navy/70 font-sans leading-relaxed">
                Luxbury is designed to reduce marketing risk, not add to it. We do not ask businesses to abandon what already works.
              </p>
              <p className="text-base text-navy/60 font-sans leading-relaxed">
                We clarify the system, protect the brand, improve coordination, and help leadership decide what to keep, fix, test, or scale.
              </p>
            </div>
          </div>

          {/* FAQ Area */}
          <div className="lg:col-span-7">
            <div className="border-b border-gold/30">
              {faqs.map((faq, index) => (
                <FAQItem
                  key={index}
                  question={faq.question}
                  answer={faq.answer}
                  isOpen={openIndex === index}
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                />
              ))}
            </div>

            {/* Section Closing CTA */}
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="mt-20 p-10 md:p-12 bg-white rounded-xl shadow-lux-ivory border border-gold/20"
            >
              <div className="max-w-xl space-y-8">
                <div className="space-y-4">
                  <h3 className="title-md">Start without starting over.</h3>
                  <p className="text-navy/70 font-sans leading-relaxed">
                    Begin with a Brand & Demand Review. We will help you see what is working, what is assumed, what is connected, and where the lowest-risk path forward exists.
                  </p>
                </div>
                <button 
                  onClick={onContactClick} 
                  className="btn-primary group"
                >
                  <span>REQUEST INTRODUCTION</span>
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
