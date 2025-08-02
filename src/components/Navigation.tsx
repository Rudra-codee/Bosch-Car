import { useState, useEffect } from 'react';
import { Menu, X, Droplets, Car } from 'lucide-react';
import { Button } from '@/components/ui/button';
const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const navItems = [{
    label: 'Home',
    href: '#home'
  }, {
    label: 'Services',
    href: '#services'
  }, {
    label: 'Book a Wash',
    href: '#book'
  }, {
    label: 'Gallery',
    href: '#gallery'
  }, {
    label: 'Testimonials',
    href: '#testimonials'
  }, {
    label: 'Contact Us',
    href: '#contact'
  }];
  return <>
      {/* Floating bubbles background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {Array.from({
        length: 8
      }).map((_, i) => <div key={i} className={`bubble bubble-${i % 3 === 0 ? 'large' : i % 2 === 0 ? 'medium' : 'small'} animate-float`} style={{
        left: `${Math.random() * 100}%`,
        animationDelay: `${Math.random() * 3}s`,
        animationDuration: `${3 + Math.random() * 2}s`
      }} />)}
      </div>

      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass shadow-lg backdrop-blur-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Car className="w-8 h-8 text-sky-blue" />
                <Droplets className="w-4 h-4 text-yellow-accent absolute -top-1 -right-1 animate-bounce" />
              </div>
              <span className="text-xl font-bold text-cyan-50">BOSCH</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navItems.map(item => <a key={item.label} href={item.href} className="text-navy hover:text-sky-blue transition-colors duration-200 font-medium ripple px-2 py-1 rounded">
                  {item.label}
                </a>)}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:block">
              <Button className="btn-wash">
                Book Now
              </Button>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden">
              <button onClick={() => setIsOpen(!isOpen)} className="text-navy hover:text-sky-blue transition-colors duration-200 ripple p-2 rounded">
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isOpen && <div className="lg:hidden glass rounded-lg mt-2 p-4 space-y-3">
              {navItems.map(item => <a key={item.label} href={item.href} className="block text-navy hover:text-sky-blue transition-colors duration-200 font-medium ripple px-2 py-2 rounded" onClick={() => setIsOpen(false)}>
                  {item.label}
                </a>)}
              <Button className="btn-wash w-full mt-4">
                Book Now
              </Button>
            </div>}
        </div>
      </nav>
    </>;
};
export default Navigation;