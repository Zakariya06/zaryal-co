'use client';

import React, { useState } from 'react';
// Form validation utilizes simple React state and standard HTML5 features for robust offline-first validation
import { 
  Mail, Phone, MapPin, Send, MessageSquare, 
  ChevronDown, ChevronUp, Clock, HelpCircle 
} from 'lucide-react';
import ScrollReveal from '@/components/shared/ScrollReveal';

interface ChatMessage {
  sender: 'user' | 'bot';
  text: string;
  time: string;
}

export default function Contact() {
  // Form State
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  // FAQs State
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  // Chat Widget State
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { sender: 'bot', text: 'Welcome to Zaryal_Co Client Relations. How may we assist your shopping experience today?', time: 'Just Now' }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!formData.name || !formData.email || !formData.message) {
      setFormError('Please fill out all required fields.');
      return;
    }
    setFormSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput;
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    setChatMessages(prev => [...prev, { sender: 'user', text: userMsg, time }]);
    setChatInput('');
    setIsTyping(true);

    // Simulated support agent response
    setTimeout(() => {
      setIsTyping(false);
      let botReply = '';
      const lowercaseMsg = userMsg.toLowerCase();

      if (lowercaseMsg.includes('shipping') || lowercaseMsg.includes('delivery')) {
        botReply = 'Complementary standard shipping is applied to all orders over $500. Processing takes 1-2 business days.';
      } else if (lowercaseMsg.includes('return') || lowercaseMsg.includes('refund')) {
        botReply = 'We offer a 30-day return policy for unused, fully wrapped items. Returns can be initiated through your account dashboard.';
      } else if (lowercaseMsg.includes('discount') || lowercaseMsg.includes('coupon') || lowercaseMsg.includes('promo')) {
        botReply = 'You can apply "LUXURY10" inside the shopping bag to receive 10% off your initial order.';
      } else if (lowercaseMsg.includes('watch') || lowercaseMsg.includes('atemporal')) {
        botReply = 'The Atemporal watch series operates on Swiss mechanical automatic calibers. It is hand-assembled in Geneva.';
      } else {
        botReply = 'Thank you for reaching out. A Client Relations advisor will contact you at your email address shortly.';
      }

      setChatMessages(prev => [...prev, { sender: 'bot', text: botReply, time }]);
    }, 1500);
  };

  const faqs = [
    {
      q: "Where do you ship from and what are the rates?",
      a: "All luxury orders are packed and shipped directly from our primary atelier in Florence, Italy. We offer complementary standard shipping worldwide for orders over $500. Under $500, a flat rate of $50 is applied."
    },
    {
      q: "Are the watches mechanical or quartz?",
      a: "Zaryal_Co strictly crafts mechanical self-winding automatic timepieces featuring Swiss calibers. We do not manufacture quartz (battery-powered) watches, preserving traditional watchmaking."
    },
    {
      q: "How can I return an item?",
      a: "Returns are complementary within 30 days of delivery. Log into your User Dashboard, locate the order, and click 'Initiate Return' to generate a pre-paid DHL label. Items must remain fully sealed."
    },
    {
      q: "What leather tanneries do you work with?",
      a: "We procure our calfskin boxes exclusively from Gold-certified tanneries in Tuscany, Italy. These tanneries are certified by the Leather Working Group, ensuring sustainable water filtration and emissions."
    }
  ];

  return (
    <div className="bg-white dark:bg-neutral-900 transition-colors duration-500 text-primary pb-20">
      
      {/* Page Header */}
      <section className="py-20 md:py-28 border-b border-[var(--luxury-border)]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <ScrollReveal>
            <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-[var(--gold)]">
              Client Relations
            </span>
            <h1 className="text-4xl md:text-6xl font-light text-serif tracking-wide mt-4">
              Get in Touch
            </h1>
            <p className="mt-6 text-xs md:text-sm font-light tracking-[0.15em] text-neutral-400 uppercase">
              Our customer advisors are ready to assist you.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Grid: Contact Info + Contact Form */}
      <section className="py-20 max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Column 1: Channels */}
          <div className="flex flex-col gap-10">
            <ScrollReveal direction="left">
              <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-neutral-400 mb-3 block">
                Direct Channels
              </span>
              <h2 className="text-2xl font-light text-serif tracking-wide leading-tight mb-8">
                Inquiries & Appointments
              </h2>
              
              <div className="flex flex-col gap-8 text-sm font-light text-neutral-600 dark:text-neutral-300">
                <div className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-[var(--gold)] stroke-[1.2] mt-1" />
                  <div>
                    <h4 className="font-semibold text-primary uppercase tracking-wider text-xs">Email Correspondence</h4>
                    <p className="mt-1">concierge@zaryal.co</p>
                    <p className="text-[10px] text-neutral-400 mt-0.5">Average response time: 2 hours</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-[var(--gold)] stroke-[1.2] mt-1" />
                  <div>
                    <h4 className="font-semibold text-primary uppercase tracking-wider text-xs">Telephone Support</h4>
                    <p className="mt-1">+1 (800) 927-9252</p>
                    <p className="text-[10px] text-neutral-400 mt-0.5">Monday – Friday, 9:00 AM – 6:00 PM EST</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-[var(--gold)] stroke-[1.2] mt-1" />
                  <div>
                    <h4 className="font-semibold text-primary uppercase tracking-wider text-xs">Atelier Address</h4>
                    <p className="mt-1">Piazza della Signoria, 12</p>
                    <p className="mt-0.5">50122 Firenze, FI, Italy</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Simulated Google Map (Luxury Styling) */}
            <ScrollReveal direction="left" className="h-64 bg-neutral-100 dark:bg-neutral-950 relative overflow-hidden border border-[var(--luxury-border)] flex items-center justify-center">
              <div className="absolute inset-0 bg-neutral-900 opacity-20 filter grayscale" />
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center flex-col">
                <MapPin className="w-8 h-8 text-[var(--gold)] animate-bounce mb-2" />
                <span className="text-[10px] uppercase font-bold tracking-widest text-neutral-500">Zaryal_Co Atelier (Firenze)</span>
                <span className="text-[9px] text-neutral-400 mt-0.5">Click map to open directions</span>
              </div>
            </ScrollReveal>
          </div>

          {/* Column 2: Form */}
          <ScrollReveal direction="right" className="bg-neutral-50 dark:bg-neutral-950 border border-[var(--luxury-border)] p-8 md:p-10">
            <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-neutral-400 mb-2 block">
              Inquiry Form
            </span>
            <h3 className="text-xl font-light text-serif tracking-wider mb-6">Write to Concierge</h3>
            
            <form onSubmit={handleFormSubmit} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-[9px] uppercase tracking-widest font-bold text-neutral-400">Full Name *</label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="bg-white dark:bg-neutral-900 border border-[var(--luxury-border)] px-4 py-3 text-xs focus:outline-none focus:border-[var(--gold)] text-primary transition-colors placeholder:text-neutral-400"
                    placeholder="Enter name"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-[9px] uppercase tracking-widest font-bold text-neutral-400">Email Address *</label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-white dark:bg-neutral-900 border border-[var(--luxury-border)] px-4 py-3 text-xs focus:outline-none focus:border-[var(--gold)] text-primary transition-colors placeholder:text-neutral-400"
                    placeholder="Enter email"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="subject" className="text-[9px] uppercase tracking-widest font-bold text-neutral-400">Topic / Subject</label>
                <input
                  id="subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="bg-white dark:bg-neutral-900 border border-[var(--luxury-border)] px-4 py-3 text-xs focus:outline-none focus:border-[var(--gold)] text-primary transition-colors placeholder:text-neutral-400"
                  placeholder="Order inquiry, craftsmanship details, etc."
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-[9px] uppercase tracking-widest font-bold text-neutral-400">Your Message *</label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-white dark:bg-neutral-900 border border-[var(--luxury-border)] px-4 py-3 text-xs focus:outline-none focus:border-[var(--gold)] text-primary transition-colors placeholder:text-neutral-400 resize-none"
                  placeholder="How can we assist you?"
                />
              </div>

              {formError && <p className="text-[10px] text-red-500 uppercase tracking-widest font-semibold">{formError}</p>}

              <button
                type="submit"
                className="bg-black text-white dark:bg-white dark:text-black hover:bg-[var(--gold)] dark:hover:bg-[var(--gold)] dark:hover:text-white text-xs font-semibold tracking-widest uppercase py-4 flex items-center justify-center gap-2 transition-all duration-300 shadow-sm"
              >
                Send Message <Send className="w-3.5 h-3.5 stroke-[1.2]" />
              </button>

              {formSubmitted && (
                <p className="text-[10px] text-[var(--gold)] uppercase tracking-[0.2em] font-semibold text-center mt-2 animate-fade-in">
                  Thank you. Your inquiry has been submitted to the Concierge.
                </p>
              )}
            </form>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-neutral-50 dark:bg-neutral-950 border-t border-[var(--luxury-border)] transition-colors">
        <div className="max-w-4xl mx-auto px-6">
          
          <ScrollReveal className="text-center mb-12">
            <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-[var(--gold)]">
              Support Center
            </span>
            <h2 className="text-3xl font-light text-serif tracking-wide mt-2">
              Frequently Asked Questions
            </h2>
          </ScrollReveal>

          <div className="flex flex-col gap-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <ScrollReveal
                  key={idx}
                  direction="none"
                  className="bg-white dark:bg-neutral-900 border border-[var(--luxury-border)]"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left focus:outline-none"
                  >
                    <span className="text-xs font-semibold tracking-wide uppercase flex items-center gap-2.5">
                      <HelpCircle className="w-4 h-4 text-[var(--gold)] stroke-[1.2]" /> {faq.q}
                    </span>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-neutral-400" /> : <ChevronDown className="w-4 h-4 text-neutral-400" />}
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-xs font-light text-neutral-500 dark:text-neutral-400 leading-relaxed border-t border-neutral-50 dark:border-neutral-800/80 pt-4 animate-fade-in">
                      {faq.a}
                    </div>
                  )}
                </ScrollReveal>
              );
            })}
          </div>

        </div>
      </section>

      {/* Simulated Live Support Chat Widget (Bottom Right Floating) */}
      <div className="fixed bottom-6 right-6 z-[90]">
        
        {/* Toggle Trigger */}
        {!chatOpen && (
          <button
            onClick={() => setChatOpen(true)}
            className="bg-black text-white hover:bg-[var(--gold)] dark:bg-white dark:text-black dark:hover:bg-[var(--gold)] dark:hover:text-white p-4 shadow-2xl rounded-full flex items-center justify-center gap-2 border border-neutral-200 dark:border-neutral-800 transition-all duration-300 scale-100 hover:scale-105 active:scale-95"
            aria-label="Open support chat"
          >
            <MessageSquare className="w-5 h-5 stroke-[1.2]" />
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] pr-2 hidden sm:inline">Live Assistant</span>
          </button>
        )}

        {/* Chat Panel Box */}
        {chatOpen && (
          <div className="bg-white dark:bg-neutral-900 w-80 sm:w-96 h-[400px] shadow-2xl border border-[var(--luxury-border)] flex flex-col justify-between text-primary animate-scale-in">
            {/* Box Header */}
            <div className="bg-black text-white p-4 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest">Client Relations</h4>
                  <p className="text-[8px] text-neutral-400 uppercase tracking-wider flex items-center gap-1 mt-0.5">
                    <Clock className="w-2 h-2" /> Live Advisor
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setChatOpen(false)} 
                className="text-neutral-400 hover:text-white transition-colors text-xs font-semibold uppercase tracking-wider"
              >
                Close
              </button>
            </div>

            {/* Messages Body */}
            <div className="flex-grow overflow-y-auto p-4 flex flex-col gap-3.5 bg-neutral-50 dark:bg-neutral-950 no-scrollbar">
              {chatMessages.map((msg, idx) => (
                <div 
                  key={idx} 
                  className={`flex flex-col max-w-[80%] ${
                    msg.sender === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'
                  }`}
                >
                  <div className={`px-4 py-2.5 text-xs font-light rounded-sm ${
                    msg.sender === 'user' 
                      ? 'bg-black text-white dark:bg-white dark:text-black' 
                      : 'bg-white dark:bg-neutral-900 border border-[var(--luxury-border)]'
                  }`}>
                    {msg.text}
                  </div>
                  <span className="text-[8px] text-neutral-400 font-mono mt-1">{msg.time}</span>
                </div>
              ))}
              {isTyping && (
                <div className="mr-auto items-start max-w-[80%] flex flex-col">
                  <div className="px-4 py-2.5 text-xs bg-white dark:bg-neutral-900 border border-[var(--luxury-border)] rounded-sm italic text-neutral-400 animate-pulse">
                    concierge is typing...
                  </div>
                </div>
              )}
            </div>

            {/* Input Form Footer */}
            <form onSubmit={handleChatSubmit} className="p-3 border-t border-[var(--luxury-border)] flex gap-2">
              <input
                type="text"
                placeholder="Ask about shipping, returns, watches..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                className="flex-grow bg-neutral-50 dark:bg-neutral-950 border border-[var(--luxury-border)] px-3 py-2 text-xs focus:outline-none focus:border-[var(--gold)] text-primary placeholder:text-neutral-400 uppercase tracking-widest"
              />
              <button 
                type="submit" 
                className="bg-black text-white dark:bg-white dark:text-black hover:bg-[var(--gold)] p-2.5 transition-colors flex items-center justify-center"
                aria-label="Send support message"
              >
                <Send className="w-4 h-4 stroke-[1.2]" />
              </button>
            </form>
          </div>
        )}

      </div>

    </div>
  );
}
