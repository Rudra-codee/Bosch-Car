import { useState, useEffect } from 'react';
import { ChevronDown, Sparkles, Droplets, Wind } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ShinyText from '@/components/ShinyText';
import heroImage from '@/assets/hero-car-wash.jpg';
const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const heroSlides = [{
    title: "Get That Showroom Shine Again",
    subtitle: "Premium car wash services that make your vehicle sparkle like new",
    cta: "Book Your Wash"
  }, {
    title: "Eco-Friendly & Efficient",
    subtitle: "State-of-the-art equipment with environmentally conscious cleaning",
    cta: "Learn More"
  }, {
    title: "Professional Detailing",
    subtitle: "Expert care for every surface of your beloved vehicle",
    cta: "View Services"
  }];
  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setCurrentSlide(prev => (prev + 1) % heroSlides.length);
  //   }, 5000);
  //   return () => clearInterval(interval);
  // }, []);
  return <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{
      backgroundImage: `url(${heroImage})`
    }}>
        <div className="absolute inset-0 bg-gradient-to-br from-navy/80 via-sky-blue/60 to-primary/70" />
      </div>

      {/* Animated Water Effects */}
      <div className="absolute inset-0">
        {/* Dripping water droplets */}
        {Array.from({
        length: 15
      }).map((_, i) => <div key={`drip-${i}`} className="absolute w-1 h-8 bg-sky-blue/40 rounded-full animate-drip" style={{
        left: `${Math.random() * 100}%`,
        animationDelay: `${Math.random() * 4}s`,
        animationDuration: `${2 + Math.random() * 2}s`
      }} />)}

        {/* Floating foam bubbles */}
        {Array.from({
        length: 20
      }).map((_, i) => <div key={`foam-${i}`} className={`absolute bubble ${i % 3 === 0 ? 'bubble-large' : i % 2 === 0 ? 'bubble-medium' : 'bubble-small'} animate-float`} style={{
        left: `${Math.random() * 100}%`,
        bottom: '-50px',
        animationDelay: `${Math.random() * 5}s`,
        animationDuration: `${4 + Math.random() * 3}s`
      }} />)}

        {/* Sparkling effects */}
        {Array.from({
        length: 10
      }).map((_, i) => <Sparkles key={`sparkle-${i}`} className="absolute text-yellow-accent animate-sparkle" style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animationDelay: `${Math.random() * 2}s`
      }} />)}
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-8">
          {/* Animated Title with ShinyText */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight">
              <ShinyText disabled={true} text={heroSlides[currentSlide].title} speed={3} className="text-white text-4xl sm:text-5xl lg:text-7xl font-bold" />
            </h1>
            
            <div className="relative">
              {/* Bubble burst effect behind text */}
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                {Array.from({
                length: 5
              }).map((_, i) => <div key={i} className="absolute bubble bubble-medium animate-float" style={{
                left: `${(i - 2) * 30}px`,
                animationDelay: `${i * 0.3}s`
              }} />)}
              </div>
              
              <p className="text-xl sm:text-2xl text-white/90 font-light max-w-2xl mx-auto">
                {heroSlides[currentSlide].subtitle}
              </p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="btn-wash text-lg px-8 py-4 transform hover:scale-105 transition-all duration-300">
              <Droplets className="w-5 h-5 mr-2" />
              {heroSlides[currentSlide].cta}
            </Button>
            
            <Button variant="outline" size="lg" className="text-lg px-8 py-4 glass border-white/30 text-white transform hover:scale-105 transition-all duration-300 bg-neutral-950 hover:bg-neutral-800">
              <Wind className="w-5 h-5 mr-2" />
              View Packages
            </Button>
          </div>

          {/* Service Icons */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-12">
            {[{
            icon: Droplets,
            label: 'Foam Wash'
          }, {
            icon: Sparkles,
            label: 'Detail Clean'
          }, {
            icon: Wind,
            label: 'Quick Dry'
          }, {
            icon: Sparkles,
            label: 'Wax Shine'
          }].map((service, index) => <div key={service.label} className="flex flex-col items-center space-y-2 glass p-4 rounded-lg hover:scale-105 transition-transform duration-300" style={{
            animationDelay: `${index * 0.2}s`
          }}>
                <service.icon className="w-8 h-8 text-yellow-accent" />
                <span className="text-white font-medium">{service.label}</span>
              </div>)}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-white/80" />
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-4 right-4 flex space-x-2 z-20">
        {heroSlides.map((_, index) => <button key={index} className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentSlide ? 'bg-yellow-accent' : 'bg-white/50'}`} onClick={() => setCurrentSlide(index)} />)}
      </div>
    </section>;
};
export default HeroSection;