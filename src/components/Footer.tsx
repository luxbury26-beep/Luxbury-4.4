import { Link } from 'react-router-dom';
import Logo from './Logo';

interface FooterProps {
  onContactClick: () => void;
}

export default function Footer({ onContactClick }: FooterProps) {
  return (
    <footer className="bg-navy text-white py-12 px-8 md:px-16 border-t border-gold/20">
      <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="flex items-center gap-12">
           <div className="flex flex-col">
              <span className="text-[10px] tracking-[0.2em] font-bold uppercase text-gold">Status</span>
              <span className="text-xs uppercase tracking-widest text-white">Active Stewardship</span>
           </div>
           <div className="h-10 w-[1px] bg-white/20 hidden md:block"></div>
           <div className="flex flex-col">
              <span className="text-[10px] tracking-[0.2em] font-bold uppercase text-gold">Market Focus</span>
              <span className="text-xs uppercase tracking-widest text-white">High-Growth B2B / Premium DTC</span>
           </div>
           <div className="h-10 w-[1px] bg-white/20 hidden md:block"></div>
           <div className="flex flex-col">
              <span className="text-[10px] tracking-[0.2em] font-bold uppercase text-gold">Investment</span>
              <Link to="/pricing" className="text-xs uppercase tracking-widest text-white hover:text-gold transition-colors">Pricing</Link>
           </div>
        </div>

        <div className="text-[11px] tracking-[0.15em] text-white/40 italic font-serif hidden lg:block">
          "Before we spend, we clarify."
        </div>

        <div className="flex items-center gap-10">
           <div className="flex items-center gap-4">
              <span className="text-[10px] tracking-widest text-white/60">K / T / C ENGINE v4.4</span>
           </div>
           <button 
            onClick={onContactClick}
            className="caps-label text-gold hover:text-white transition-colors"
           >
              BOOK REVIEW
           </button>
        </div>
      </div>
      
      <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between gap-4 grayscale opacity-50">
          <Logo light />
          <p className="caps-label text-[9px] text-white/40">© {new Date().getFullYear()} LUXBURY. All rights reserved.</p>
      </div>
    </footer>
  );
}
