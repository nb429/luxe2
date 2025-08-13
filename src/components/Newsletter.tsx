import React, { useState } from 'react';
import { Mail, Gift } from 'lucide-react';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <section className="py-20 bg-gradient-to-r from-gray-900 to-blue-900 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-500 rounded-full mb-4">
              <Gift className="h-8 w-8" />
            </div>
            
            <h2 className="text-4xl font-bold">
              Get 15% Off Your First Order
            </h2>
            
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Join our newsletter and be the first to discover new products, exclusive offers, 
              and sustainability updates from our team.
            </p>
          </div>

          <div className="max-w-md mx-auto">
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full pl-12 pr-4 py-4 bg-white text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-blue-500 text-white py-4 rounded-lg hover:bg-blue-600 transition-colors font-semibold"
                >
                  Get My 15% Off Code
                </button>
              </form>
            ) : (
              <div className="bg-green-500 text-white p-6 rounded-lg">
                <div className="font-semibold text-lg mb-2">Welcome to LUXE!</div>
                <div>Check your email for your 15% off discount code</div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400 mb-1">Weekly</div>
              <div className="text-sm text-gray-400">New Arrivals</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400 mb-1">Exclusive</div>
              <div className="text-sm text-gray-400">Member Sales</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400 mb-1">Early</div>
              <div className="text-sm text-gray-400">Access</div>
            </div>
          </div>

          <p className="text-sm text-gray-400 max-w-md mx-auto">
            No spam, ever. Unsubscribe anytime. By signing up, you agree to our 
            <a href="#" className="text-blue-400 hover:text-blue-300 ml-1">Terms of Service</a> and 
            <a href="#" className="text-blue-400 hover:text-blue-300 ml-1">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;