import React from 'react';
import { Leaf, Shield, Truck, Award } from 'lucide-react';

const StorySection = () => {
  const features = [
    {
      icon: Leaf,
      title: "100% Sustainable",
      description: "Every product is crafted with eco-friendly materials and sustainable practices."
    },
    {
      icon: Shield,
      title: "Quality Guaranteed",
      description: "Premium materials and craftsmanship backed by our lifetime quality guarantee."
    },
    {
      icon: Truck,
      title: "Free Shipping",
      description: "Complimentary shipping on all orders over $75 with carbon-neutral delivery."
    },
    {
      icon: Award,
      title: "Award Winning",
      description: "Recognized globally for innovation in sustainable luxury products."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="text-blue-600 font-semibold tracking-wide uppercase">Our Story</span>
              <h2 className="text-4xl font-bold text-gray-900 leading-tight">
                Crafting Tomorrow's
                <span className="text-blue-600 block">Sustainable Future</span>
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                Born from a vision to revolutionize the way we think about premium products, 
                we've spent over a decade perfecting the art of sustainable luxury.
              </p>
            </div>

            <div className="prose prose-lg text-gray-600">
              <p>
                Every item in our collection tells a story of innovation, craftsmanship, and 
                environmental responsibility. We work directly with artisans and sustainable 
                suppliers to ensure that beauty and sustainability go hand in hand.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <feature.icon className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <button className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors">
                Learn More About Us
              </button>
            </div>
          </div>

          {/* Visual Elements */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-6">
                <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-8 text-white">
                  <div className="text-3xl font-bold mb-2">1M+</div>
                  <div className="text-blue-100">Trees Planted</div>
                </div>
                <div className="aspect-square bg-gradient-to-br from-green-400 to-blue-500 rounded-2xl"></div>
              </div>
              <div className="space-y-6 pt-12">
                <div className="aspect-square bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl"></div>
                <div className="bg-gradient-to-br from-gray-800 to-gray-600 rounded-2xl p-8 text-white">
                  <div className="text-3xl font-bold mb-2">50K+</div>
                  <div className="text-gray-300">Happy Customers</div>
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-yellow-400 rounded-full opacity-60 animate-pulse"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-pink-400 rounded-full opacity-60 animate-pulse delay-1000"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StorySection;