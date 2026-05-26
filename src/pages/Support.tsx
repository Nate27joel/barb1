import { motion } from 'motion/react';
import { Mail, MessageCircle, Phone, HelpCircle, ChevronRight } from 'lucide-react';

export const Support = () => {
  return (
    <div className="pt-24 min-h-screen bg-bg-deep text-white">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <span className="text-brand text-[10px] font-black uppercase tracking-[0.2em] mb-4 block">Help Center</span>
          <h1 className="text-5xl md:text-7xl font-light tracking-tight italic font-serif mb-6">
            We're here to <span className="text-brand">Help</span>
          </h1>
          <p className="text-[#666] text-sm uppercase font-black tracking-widest leading-relaxed max-w-2xl mx-auto">
            Need assistance with a booking or account? Our support team is available 24/7.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {[
            { icon: MessageCircle, label: "Live Chat", value: "Response: 5m", color: "brand" },
            { icon: Mail, label: "Email Support", value: "hello@barbme.app", color: "white" },
            { icon: Phone, label: "Call Us", value: "+234 800 BARBME", color: "white" }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-bg-surface border border-border-muted p-8 rounded-3xl text-center hover:border-brand/30 transition-all cursor-pointer group"
            >
              <div className={`w-12 h-12 bg-${item.color === 'brand' ? 'brand' : 'white'}/5 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform`}>
                <item.icon className={`w-6 h-6 text-${item.color === 'brand' ? 'brand' : 'white'}`} />
              </div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] mb-2 text-[#444]">{item.label}</p>
              <p className="text-sm font-bold text-white">{item.value}</p>
            </motion.div>
          ))}
        </div>

        <div className="bg-bg-surface border border-border-muted rounded-3xl overflow-hidden mb-20">
          <div className="p-10 border-b border-border-muted">
             <h2 className="text-2xl font-light italic font-serif text-white">Frequently Asked Questions</h2>
          </div>
          <div className="divide-y divide-border-muted">
            {[
              "How do I cancel my appointment?",
              "What is the late arrival policy?",
              "Are home visits safe?",
              "How do I become a verified professional?",
              "Is my payment information secure?"
            ].map((q, i) => (
               <button key={i} className="w-full flex items-center justify-between p-8 hover:bg-white/5 transition-colors group">
                 <span className="text-[10px] font-black uppercase tracking-widest text-[#666] group-hover:text-white transition-colors">{q}</span>
                 <ChevronRight className="w-4 h-4 text-[#333] group-hover:text-brand group-hover:translate-x-1 transition-all" />
               </button>
            ))}
          </div>
        </div>

        <div className="text-center p-12 bg-white/5 rounded-3xl border border-white/5">
           <HelpCircle className="w-10 h-10 text-brand mx-auto mb-6" />
           <h3 className="text-xl font-light italic font-serif mb-4 text-white">Still have questions?</h3>
           <p className="text-[10px] font-black text-[#555] uppercase tracking-widest mb-8">Send us a message and we'll get back to you immediately.</p>
           <button className="px-10 py-4 bg-brand text-bg-deep rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-brand/10">
              Submit a Ticket
           </button>
        </div>
      </div>
    </div>
  );
};
