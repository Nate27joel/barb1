import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  ChevronRight, 
  Clock, 
  MapPin, 
  Store, 
  Calendar as CalendarIcon, 
  CreditCard,
  Scissors,
  CheckCircle2,
  ShieldCheck,
  ChevronLeft
} from 'lucide-react';
import { Professional, User, ServiceCategory } from '../../types';

interface BookingFlowProps {
  pro: (Professional & { user: User });
  isOpen: boolean;
  onClose: () => void;
}

const mockServices = [
  { id: 's1', name: 'Standard Fade', price: '₦5,500', duration: '45 mins' },
  { id: 's2', name: 'Beard Grooming', price: '₦2,500', duration: '30 mins' },
  { id: 's3', name: 'Hair Coloring', price: '₦8,000', duration: '60 mins' },
];

export const BookingFlow = ({ pro, isOpen, onClose }: BookingFlowProps) => {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [mode, setMode] = useState<'shop' | 'home_visit'>('shop');
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const dates = useMemo(() => Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return d;
  }), []);

  const availableSlots = useMemo(() => {
    if (!pro.availability) return ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];
    
    const dayName = selectedDate.toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
    const dayConfig = pro.availability[dayName];
    
    if (!dayConfig || !dayConfig.isOpen) return [];
    
    // Simple slot generation for demo
    const slots: string[] = [];
    dayConfig.slots.forEach(slot => {
      let current = parseInt(slot.start.split(':')[0]);
      const end = parseInt(slot.end.split(':')[0]);
      while (current < end) {
        slots.push(`${current.toString().padStart(2, '0')}:00`);
        current++;
      }
    });
    return slots;
  }, [selectedDate, pro.availability]);

  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const handleNext = async () => {
    if (step === 4) {
      setIsProcessing(true);
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      setIsProcessing(false);
    }
    setStep(prev => prev + 1);
  };
  const handleBack = () => setStep(prev => prev - 1);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm" 
      />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-xl bg-bg-deep rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden border border-border-muted"
      >
        {/* Header */}
        <div className="bg-bg-sidebar px-8 py-6 border-b border-border-muted flex items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 rounded-lg overflow-hidden shadow-sm border border-border-muted">
                <img src={pro.user.avatarUrl} className="w-full h-full object-cover grayscale-[0.2]" />
             </div>
             <div>
                <h2 className="font-bold text-white tracking-tight">{pro.user.fullName}</h2>
                <p className="text-[10px] font-black text-[#555] uppercase tracking-widest leading-none mt-1">Booking Appointment</p>
             </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-bg-surface rounded-lg transition-colors">
            <X className="w-5 h-5 text-[#555]" />
          </button>
        </div>

        {/* Content */}
        <div className="p-8 max-h-[70vh] overflow-y-auto">
          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.div key="step1" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}>
                <h3 className="text-xl font-light text-white mb-6 tracking-tight">Select a <span className="text-brand italic font-serif">Service</span></h3>
                <div className="space-y-3">
                    {mockServices.map(s => (
                        <motion.button 
                            key={s.id}
                            onClick={() => setSelectedService(s.id)}
                            whileHover={{ scale: 1.01 }}
                            whileActive={{ scale: 0.99 }}
                            className={`w-full p-6 rounded-xl border transition-all flex items-center justify-between ${selectedService === s.id ? 'border-brand bg-brand/5 shadow-inner' : 'border-border-muted bg-bg-surface hover:border-border-highlight'}`}
                        >
                            <div className="flex items-center gap-4">
                                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${selectedService === s.id ? 'bg-brand/10' : 'bg-bg-deep'}`}>
                                    <Scissors className={`w-5 h-5 ${selectedService === s.id ? 'text-brand' : 'text-[#444]'}`} />
                                </div>
                                <div className="text-left">
                                    <p className="font-bold text-white text-sm">{s.name}</p>
                                    <p className="text-[10px] uppercase font-bold text-[#555] tracking-widest">{s.duration}</p>
                                </div>
                            </div>
                            <span className="font-black text-white font-mono italic text-sm">{s.price}</span>
                        </motion.button>
                    ))}
                </div>
              </motion.div>
            ) : step === 2 ? (
                <motion.div key="step2" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}>
                    <h3 className="text-xl font-light text-white mb-6 tracking-tight">How do you <span className="text-brand italic font-serif">prefer</span> it?</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <button 
                            onClick={() => setMode('shop')}
                            className={`p-10 rounded-2xl border transition-all flex flex-col items-center gap-4 ${mode === 'shop' ? 'border-brand bg-brand/5 text-brand' : 'border-border-muted bg-bg-surface text-[#444] hover:border-border-highlight'}`}
                        >
                            <Store className="w-10 h-10" />
                            <span className="font-black uppercase text-[10px] tracking-widest">In-Shop</span>
                        </button>
                        <button 
                            onClick={() => setMode('home_visit')}
                            className={`p-10 rounded-2xl border transition-all flex flex-col items-center gap-4 ${mode === 'home_visit' ? 'border-brand bg-brand/5 text-brand' : 'border-border-muted bg-bg-surface text-[#444] hover:border-border-highlight'}`}
                        >
                            <MapPin className="w-10 h-10" />
                            <span className="font-black uppercase text-[10px] tracking-widest">Home Visit</span>
                        </button>
                    </div>
                </motion.div>
            ) : step === 3 ? (
              <motion.div key="step3" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}>
                <h3 className="text-xl font-light text-white mb-6 tracking-tight">Pick <span className="text-brand italic font-serif">Date & Time</span></h3>
                
                <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-none mb-6">
                  {dates.map((date, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedDate(date)}
                      className={`flex-shrink-0 w-16 h-20 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all ${selectedDate.toDateString() === date.toDateString() ? 'border-brand bg-brand/10 text-brand' : 'border-border-muted bg-bg-surface text-[#555]'}`}
                    >
                      <span className="text-[10px] uppercase font-black tracking-widest">{date.toLocaleDateString('en-US', { weekday: 'short' })}</span>
                      <span className="text-lg font-bold">{date.getDate()}</span>
                    </button>
                  ))}
                </div>

                {availableSlots.length > 0 ? (
                  <div className="grid grid-cols-3 gap-3">
                    {availableSlots.map(time => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`p-4 rounded-xl border text-[10px] font-black uppercase tracking-widest transition-all ${selectedTime === time ? 'border-brand bg-brand/5 text-brand' : 'border-border-muted bg-bg-surface text-white'}`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 bg-bg-surface rounded-2xl border border-border-muted">
                    <Clock className="w-10 h-10 text-[#222] mx-auto mb-4" />
                    <p className="text-[10px] font-black text-[#555] uppercase tracking-widest">No slots available for this date</p>
                  </div>
                )}
              </motion.div>
            ) : step === 4 ? (
                <motion.div key="step4" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} className="text-center py-6">
                    <div className="w-20 h-20 bg-brand/5 rounded-full flex items-center justify-center mx-auto mb-6 border border-brand/10">
                        <CreditCard className="w-10 h-10 text-brand" />
                    </div>
                    <h3 className="text-2xl font-light text-white mb-2 tracking-tight">Payment & <span className="text-brand italic font-serif">Escrow</span></h3>
                    <p className="text-[#888] text-sm max-w-xs mx-auto mb-8 leading-relaxed font-medium">
                        Funds will be held in escrow via <span className="text-white font-bold tracking-tight">Paystack</span> and only released when you mark the service as complete.
                    </p>
                    <div className="bg-bg-surface p-6 rounded-2xl border border-border-muted mb-8 text-left">
                        <div className="flex justify-between text-xs font-bold uppercase tracking-widest mb-2">
                            <span className="text-[#555] italic font-serif lowercase normal-case text-sm">Service Fee</span>
                            <span className="text-white">₦5,500</span>
                        </div>
                        <div className="flex justify-between text-[10px] font-black uppercase tracking-widest mb-4">
                            <span className="text-[#555]">Appointment</span>
                            <span className="text-white">{selectedDate.toLocaleDateString()} @ {selectedTime}</span>
                        </div>
                        <div className="flex justify-between text-sm border-t border-border-muted pt-4 font-black">
                            <span className="text-white tracking-tight italic font-serif">Total Amount</span>
                            <span className="text-brand">₦5,500</span>
                        </div>
                    </div>
                    
                    <div className="bg-brand/5 border border-brand/20 rounded-xl p-4 flex gap-3 text-left">
                        <ShieldCheck className="w-5 h-5 text-brand shrink-0" />
                        <div>
                            <p className="text-[10px] font-black uppercase tracking-widest text-brand mb-1">Cancellation Policy</p>
                            <p className="text-[9px] text-brand/70 font-medium leading-relaxed">
                                Free cancellation up to 2 hours before the appointment. After that, a 50% fee applies.
                            </p>
                        </div>
                    </div>
                </motion.div>
            ) : (
                <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
                   <div className="w-24 h-24 bg-brand/5 rounded-full flex items-center justify-center mx-auto mb-8 border border-brand/10">
                       <CheckCircle2 className="w-12 h-12 text-brand" />
                   </div>
                   <h2 className="text-3xl font-light text-white mb-4 tracking-tighter italic font-serif">Booking Received!</h2>
                   <p className="text-[#888] text-sm mb-12 max-w-xs mx-auto leading-relaxed font-medium">
                        The professional has <span className="text-white font-bold">15 minutes</span> to confirm your request. You'll be notified via app and SMS.
                   </p>
                   <button onClick={onClose} className="w-full py-5 bg-brand text-bg-deep rounded-xl font-bold uppercase tracking-widest text-sm shadow-2xl">
                     Confirm & Close
                   </button>
                </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Actions */}
        {step < 5 && (
            <div className="px-8 py-6 bg-bg-sidebar border-t border-border-muted flex items-center justify-between">
                <div>
                  {step > 1 ? (
                    <button onClick={handleBack} className="p-3 text-[#555] hover:text-white transition-colors">
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                  ) : (
                    <p className="text-[10px] font-black text-[#555] uppercase tracking-widest">
                        Step {step} of 4
                    </p>
                  )}
                </div>
                <button 
                    disabled={(step === 1 && !selectedService) || (step === 3 && !selectedTime) || isProcessing}
                    onClick={handleNext}
                    className="flex items-center gap-2 px-8 py-3 bg-brand text-bg-deep rounded-xl font-bold uppercase tracking-widest text-[10px] hover:opacity-90 transition-all shadow-lg shadow-brand/10 disabled:opacity-50 disabled:cursor-not-allowed group active:scale-95"
                >
                    {isProcessing ? (
                      <motion.div 
                        animate={{ rotate: 360 }} 
                        transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                      >
                        <Clock className="w-4 h-4" />
                      </motion.div>
                    ) : (
                      <>{step === 4 ? 'Pay Now' : 'Continue'} <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></>
                    )}
                </button>
            </div>
        )}
      </motion.div>
    </div>
  );
};
