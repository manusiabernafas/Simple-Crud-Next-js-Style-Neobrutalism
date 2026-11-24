import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, ArrowRight } from 'lucide-react';
import newsletterService from '../services/newsletterService';
import toast from 'react-hot-toast';

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      toast.error('Please enter your email address');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await newsletterService.subscribe(email);
      toast.success(response.message);
      setEmail('');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to subscribe');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="bg-[#121212] text-white border-t-4 border-black">
      {/* Neo Marquee Ribbon */}
      <div className="bg-[#FFE600] text-black py-2.5 border-b-4 border-black overflow-hidden font-black text-sm tracking-wider uppercase">
        <div className="flex space-x-8 whitespace-nowrap animate-pulse justify-around">
          <span>★ 100% QUALITY COTTON ★</span>
          <span>⚡ FREE SHIPPING OVER $50 ⚡</span>
          <span>★ OPEN SOURCE & OPREK FRIENDLY ★</span>
          <span>⚡ NEOBRUTALISM EDITION ⚡</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="inline-block bg-[#FFE600] text-black font-black text-2xl px-3 py-1 border-2 border-black shadow-[3px_3px_0px_#FFF] rounded mb-4">
              NOVATHREADS
            </div>
            <p className="text-gray-300 font-medium text-sm leading-relaxed">
              Streetwear and premium fashion redefined with a bold Neobrutalist soul. Stand out, be loud, stay comfortable.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-black text-lg mb-4 text-[#FFE600] uppercase tracking-wide">
              Quick Links
            </h4>
            <ul className="space-y-2.5 font-bold text-sm">
              <li>
                <Link to="/products" className="text-gray-300 hover:text-[#FFE600] transition">
                  → Shop All
                </Link>
              </li>
              <li>
                <Link to="/products?category=Men" className="text-gray-300 hover:text-[#38D9A9] transition">
                  → Men's Collection
                </Link>
              </li>
              <li>
                <Link to="/products?category=Women" className="text-gray-300 hover:text-[#FF6EA7] transition">
                  → Women's Collection
                </Link>
              </li>
              <li>
                <Link to="/products?category=Sale" className="text-gray-300 hover:text-[#FF9F1C] transition">
                  → Special Sale
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-black text-lg mb-4 text-[#38D9A9] uppercase tracking-wide">
              Help & Support
            </h4>
            <ul className="space-y-2.5 font-bold text-sm">
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition">
                  → Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition">
                  → Shipping Rates
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition">
                  → Easy Returns
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition">
                  → FAQ & Guides
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-black text-lg mb-4 text-[#FF6EA7] uppercase tracking-wide">
              Stay in the Loop
            </h4>
            <p className="text-gray-300 font-medium text-sm mb-4">
              Get secret drops, discount codes, and style updates directly to your inbox.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col space-y-2.5">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="px-4 py-2.5 rounded-lg bg-white text-black font-semibold border-2 border-black shadow-[3px_3px_0px_#FFE600] focus:outline-none"
                disabled={isSubmitting}
              />
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-4 py-2.5 bg-[#FFE600] hover:bg-[#FFDE59] text-black font-black rounded-lg border-2 border-black shadow-[3px_3px_0px_#FFF] hover:translate-x-[1px] hover:translate-y-[1px] transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                <span>{isSubmitting ? 'Joining...' : 'Subscribe'}</span>
                <ArrowRight size={18} />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t-2 border-gray-800 mt-10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 font-bold text-sm">
            © 2025-2026 NovaThreads. Open Source Permissive License.
          </p>
          <div className="flex space-x-3 mt-4 md:mt-0">
            <a href="#" className="p-2 bg-white text-black border-2 border-black rounded-lg shadow-[2px_2px_0px_#FFE600] hover:bg-[#FFE600] transition-all">
              <Facebook size={18} />
            </a>
            <a href="#" className="p-2 bg-white text-black border-2 border-black rounded-lg shadow-[2px_2px_0px_#FF6EA7] hover:bg-[#FF6EA7] transition-all">
              <Instagram size={18} />
            </a>
            <a href="#" className="p-2 bg-white text-black border-2 border-black rounded-lg shadow-[2px_2px_0px_#38D9A9] hover:bg-[#38D9A9] transition-all">
              <Twitter size={18} />
            </a>
            <a href="#" className="p-2 bg-white text-black border-2 border-black rounded-lg shadow-[2px_2px_0px_#A78BFA] hover:bg-[#A78BFA] transition-all">
              <Mail size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
