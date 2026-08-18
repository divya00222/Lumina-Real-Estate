import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';
import Container from '../ui/Container';
import Section from '../ui/Section';
import Reveal from '../ui/Reveal';

const faqs = [
  {
    question: "How does Lumina curate its property portfolio?",
    answer: "Our curation process is exceptionally rigorous. We evaluate properties based on architectural integrity, historical or modern design significance, quality of materials, and long-term investment potential. Only 5% of reviewed properties meet our Lumina Standard."
  },
  {
    question: "Do you offer bespoke architectural services?",
    answer: "Yes, through our Lumina Design Studio, we offer high-end architectural refinement and interior curation for clients looking to personalize their acquired residences or develop new landmarks."
  },
  {
    question: "What geographical markets do you specialize in?",
    answer: "We focus on prime global coordinates including London, New York, Malibu, Kyoto, and major European hubs. Our network extends to any market where exceptional architecture and luxury living intersect."
  },
  {
    question: "How do you ensure discretion for high-profile clients?",
    answer: "Privacy and discretion are foundational to our service. We operate with a strict confidentiality protocol, offering off-market viewing opportunities and secure transaction management for all our distinguished clients."
  }
];

function FAQItem({ question, answer, isOpen, onToggle }: { question: string, answer: string, isOpen: boolean, onToggle: () => void }) {
  return (
    <div className="border-b border-brand-accent/30 last:border-0">
      <button 
        onClick={onToggle}
        className="w-full py-8 flex justify-between items-center text-left group"
      >
        <span className={`text-xl md:text-2xl font-display transition-all duration-500 ${isOpen ? 'italic translate-x-2' : ''}`}>
          {question}
        </span>
        <div className={`w-10 h-10 rounded-full border border-brand-accent flex items-center justify-center transition-all duration-500 ${isOpen ? 'bg-brand-navy text-white' : 'group-hover:bg-brand-soft-gray'}`}>
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {isOpen ? <Minus size={18} /> : <Plus size={18} />}
          </motion.div>
        </div>
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-10 pt-2 pr-12">
              <p className="text-brand-navy/60 font-light leading-relaxed max-w-3xl">
                {answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section variant="gray" id="faq">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          <div className="lg:col-span-4">
            <Reveal direction="right">
              <span className="inline-block text-xs uppercase tracking-[0.4em] text-brand-navy/40 mb-6 font-bold">
                Inquiries
              </span>
            </Reveal>
            <Reveal delay={0.2}>
              <h2 className="text-4xl md:text-5xl lg:text-6xl mb-8 leading-tight">
                Frequently <br />
                <span className="italic">Asked</span>.
              </h2>
            </Reveal>
            <Reveal delay={0.4}>
              <p className="text-brand-navy/60 font-light leading-relaxed">
                If you have further questions regarding our architectural portfolio or services, our advisory team is available for a private consultation.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-8 border-t border-brand-accent/30">
            {faqs.map((faq, i) => (
              <Reveal key={i} delay={0.2 + i * 0.1}>
                <FAQItem 
                  {...faq} 
                  isOpen={openIndex === i} 
                  onToggle={() => setOpenIndex(openIndex === i ? null : i)}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
