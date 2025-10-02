'use client';

import { useState, useEffect } from 'react';

interface Testimonial {
  id: string;
  name: string;
  location: string;
  title: string;
  company?: string;
  image: string;
  content: string;
  rating: number;
  purchasedWatch: string;
  verified: boolean;
  date: string;
}

const TestimonialsSection = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials: Testimonial[] = [
    {
      id: 'test1',
      name: 'Alexander Morrison',
      location: 'New York, NY',
      title: 'Investment Banker',
      company: 'Goldman Sachs',
      image: '/images/testimonial-1.jpg',
      content: 'The level of expertise and authenticity verification at CHRONOS is unmatched. I\'ve purchased three Patek Philippe pieces through them, and each transaction was seamless. Their knowledge of vintage timepieces helped me find a rare 1960s Nautilus that I\'d been searching for years.',
      rating: 5,
      purchasedWatch: 'Patek Philippe Nautilus 5711/1A',
      verified: true,
      date: '2024-08-15'
    },
    {
      id: 'test2',
      name: 'Victoria Chen',
      location: 'Los Angeles, CA',
      title: 'Tech Entrepreneur',
      company: 'Chen Ventures',
      image: '/images/testimonial-2.jpg',
      content: 'As a collector, I appreciate CHRONOS\' commitment to authenticity and their extensive documentation. Their team\'s expertise in horological history is impressive. The condition reports are incredibly detailed, and I trust their assessments completely.',
      rating: 5,
      purchasedWatch: 'Audemars Piguet Royal Oak Offshore',
      verified: true,
      date: '2024-07-22'
    },
    {
      id: 'test3',
      name: 'James Rothschild',
      location: 'London, UK',
      title: 'Private Equity Partner',
      company: 'Mayfair Capital',
      image: '/images/testimonial-3.jpg',
      content: 'CHRONOS has become my go-to for acquiring investment-grade timepieces. Their market insights and pricing transparency have helped me build a collection that has appreciated significantly. The white-glove service is exceptional.',
      rating: 5,
      purchasedWatch: 'Rolex Daytona Paul Newman',
      verified: true,
      date: '2024-06-30'
    },
    {
      id: 'test4',
      name: 'Maria Gonzalez',
      location: 'Miami, FL',
      title: 'Art Dealer',
      company: 'Gonzalez Fine Arts',
      image: '/images/testimonial-4.jpg',
      content: 'The presentation and packaging of my Cartier purchase was museum-quality. CHRONOS understands that luxury extends beyond the product to the entire experience. Their after-sales service and warranty support is outstanding.',
      rating: 5,
      purchasedWatch: 'Cartier Santos-Dumont',
      verified: true,
      date: '2024-08-01'
    },
    {
      id: 'test5',
      name: 'Robert Kim',
      location: 'Tokyo, Japan',
      title: 'Hedge Fund Manager',
      company: 'Pacific Asset Management',
      image: '/images/testimonial-5.jpg',
      content: 'I\'ve been collecting watches for over 20 years, and CHRONOS has the most knowledgeable team I\'ve worked with. They helped authenticate a vintage Heuer that other dealers couldn\'t verify. Their reputation in the industry speaks for itself.',
      rating: 5,
      purchasedWatch: 'Heuer Monaco Steve McQueen',
      verified: true,
      date: '2024-07-18'
    }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const TestimonialCard = ({ testimonial, isActive }: { testimonial: Testimonial; isActive: boolean }) => (
    <div 
      className={`transition-all duration-500 ${
        isActive ? 'opacity-100 transform translate-x-0' : 'opacity-0 transform translate-x-8'
      }`}
      style={{ display: isActive ? 'block' : 'none' }}
    >
      <div 
        style={{
          backgroundColor: 'none',
          padding: '40px 20px',
          textAlign: 'center'
        }}
      >
        {/* Rating Stars */}
        <div className="flex justify-center mb-6">
          {[...Array(testimonial.rating)].map((_, i) => (
            <svg
              key={i}
              className="w-6 h-6 text-yellow-400"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>

        {/* Testimonial Content */}
        <blockquote 
          style={{
            fontSize: '20px',
            fontFamily: "'Lora', 'Georgia', serif",
            fontWeight: '400',
            color: '#212121',
            lineHeight: '1.6',
            fontStyle: 'italic',
            marginBottom: '32px',
            maxWidth: '800px',
            margin: '0 auto 32px'
          }}
        >
          "{testimonial.content}"
        </blockquote>

        {/* Author Info */}
        <div className="flex flex-col items-center space-y-4">
          {/* Profile Image Placeholder */}
          <div className="w-16 h-16 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full flex items-center justify-center">
            <div className="w-12 h-12 bg-gradient-to-br from-gray-800 to-black rounded-full flex items-center justify-center">
              <div className="w-6 h-6 bg-white rounded-full"></div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-center space-x-2 mb-1">
              <h4 
                style={{
                  fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
                  fontSize: '18px',
                  fontWeight: '600',
                  color: '#212121'
                }}
              >
                {testimonial.name}
              </h4>
              {testimonial.verified && (
                <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                  <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
            </div>
            
            <p 
              style={{
                fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
                fontSize: '14px',
                fontWeight: '500',
                color: '#5F5F5F'
              }}
            >
              {testimonial.title}
              {testimonial.company && ` at ${testimonial.company}`}
            </p>
            
            <p 
              style={{
                fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
                fontSize: '12px',
                fontWeight: '400',
                color: '#888888'
              }}
            >
              {testimonial.location}
            </p>
            
            <p 
              style={{
                fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
                fontSize: '12px',
                fontWeight: '600',
                color: '#212121',
                marginTop: '8px'
              }}
            >
              Purchased: {testimonial.purchasedWatch}
            </p>
            
            <p 
              style={{
                fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
                fontSize: '11px',
                fontWeight: '400',
                color: '#888888'
              }}
            >
              {formatDate(testimonial.date)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <p 
            style={{
              fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
              fontSize: '12px',
              fontWeight: '700',
              color: '#888888',
              letterSpacing: '1.5px',
              textTransform: 'uppercase'
            }}
            className="mb-4"
          >
            Client Testimonials
          </p>
          
          <h2 
            style={{
              fontFamily: "'Lora', 'Georgia', serif",
              fontSize: '48px',
              fontWeight: '400',
              color: '#212121',
              lineHeight: '1.2'
            }}
            className="mb-6"
          >
            What Our Clients Say
          </h2>
          
          <p 
            style={{
              fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
              fontSize: '16px',
              fontWeight: '400',
              color: '#5F5F5F',
              lineHeight: '1.6'
            }}
            className="max-w-2xl mx-auto"
          >
            Trusted by collectors, investors, and enthusiasts worldwide. Read what our clients have to say 
            about their experience with CHRONOS luxury timepieces and service.
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="relative bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="relative min-h-[400px]">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard 
                key={testimonial.id} 
                testimonial={testimonial}
                isActive={index === currentTestimonial}
              />
            ))}
          </div>

          {/* Navigation Controls */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex items-center space-x-4">
            <button
              onClick={() => {
                setCurrentTestimonial((prev) => prev === 0 ? testimonials.length - 1 : prev - 1);
                setIsAutoPlaying(false);
              }}
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E0E0E0',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.3s ease'
              }}
              className="hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
            >
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/>
              </svg>
            </button>

            {/* Dots Indicator */}
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentTestimonial(index);
                    setIsAutoPlaying(false);
                  }}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentTestimonial 
                      ? 'bg-black' 
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => {
                setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
                setIsAutoPlaying(false);
              }}
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E0E0E0',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.3s ease'
              }}
              className="hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
            >
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-16">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <h3 
              style={{
                fontFamily: "'Lora', 'Georgia', serif",
                fontSize: '24px',
                fontWeight: '400',
                color: '#212121',
                lineHeight: '1.3'
              }}
              className="mb-2"
            >
              100% Verified
            </h3>
            <p 
              style={{
                fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
                fontSize: '14px',
                fontWeight: '400',
                color: '#5F5F5F'
              }}
            >
              All testimonials from actual customers with verified purchases
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/>
              </svg>
            </div>
            <h3 
              style={{
                fontFamily: "'Lora', 'Georgia', serif",
                fontSize: '24px',
                fontWeight: '400',
                color: '#212121',
                lineHeight: '1.3'
              }}
              className="mb-2"
            >
              4.9/5 Rating
            </h3>
            <p 
              style={{
                fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
                fontSize: '14px',
                fontWeight: '400',
                color: '#5F5F5F'
              }}
            >
              Average rating from over 1,200 customer reviews
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
              </svg>
            </div>
            <h3 
              style={{
                fontFamily: "'Lora', 'Georgia', serif",
                fontSize: '24px',
                fontWeight: '400',
                color: '#212121',
                lineHeight: '1.3'
              }}
              className="mb-2"
            >
              25,000+
            </h3>
            <p 
              style={{
                fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
                fontSize: '14px',
                fontWeight: '400',
                color: '#5F5F5F'
              }}
            >
              Satisfied customers worldwide since 2010
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-yellow-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
              </svg>
            </div>
            <h3 
              style={{
                fontFamily: "'Lora', 'Georgia', serif",
                fontSize: '24px',
                fontWeight: '400',
                color: '#212121',
                lineHeight: '1.3'
              }}
              className="mb-2"
            >
              Lifetime Warranty
            </h3>
            <p 
              style={{
                fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
                fontSize: '14px',
                fontWeight: '400',
                color: '#5F5F5F'
              }}
            >
              Comprehensive authenticity and service guarantee
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <button
            style={{
              backgroundColor: 'transparent',
              color: '#212121',
              border: '1px solid #212121',
              borderRadius: '4px',
              padding: '12px 32px',
              fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
              fontWeight: '600',
              fontSize: '16px',
              transition: 'all 0.3s ease'
            }}
            className="hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
          >
            Read More Reviews
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;