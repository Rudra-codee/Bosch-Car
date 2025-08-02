import { Car, Droplets, Facebook, Twitter, Instagram, Youtube, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  const footerLinks = {
    Services: [
      'Basic Wash',
      'Premium Wash',
      'Interior Detailing',
      'Ceramic Coating',
      'Express Wash',
      'Full Service'
    ],
    Company: [
      'About Us',
      'Our Team',
      'Careers',
      'Press',
      'Partners',
      'Franchise'
    ],
    Support: [
      'Help Center',
      'Contact Us',
      'FAQs',
      'Gift Cards',
      'Memberships',
      'Locations'
    ]
  };

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'YouTube' }
  ];

  return (
    <footer className="bg-navy text-white relative overflow-hidden">
      {/* Floating bubbles */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={`footer-bubble-${i}`}
            className="absolute bubble bubble-small animate-float opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${6 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="relative">
                  <Car className="w-10 h-10 text-sky-blue" />
                  <Droplets className="w-5 h-5 text-yellow-accent absolute -top-1 -right-1 animate-bounce" />
                </div>
                <span className="text-3xl font-bold">AquaShine</span>
              </div>
              
              <p className="text-white/80 mb-6 leading-relaxed">
                Premium car wash services that make your vehicle sparkle like new. 
                We use eco-friendly products and state-of-the-art equipment to deliver 
                the ultimate car care experience.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-white/80">
                  <MapPin className="w-5 h-5 text-sky-blue" />
                  <span>123 Wash Avenue, Clean City, CC 12345</span>
                </div>
                <div className="flex items-center space-x-3 text-white/80">
                  <Phone className="w-5 h-5 text-sky-blue" />
                  <span>(555) 123-WASH</span>
                </div>
                <div className="flex items-center space-x-3 text-white/80">
                  <Mail className="w-5 h-5 text-sky-blue" />
                  <span>info@aquashine.com</span>
                </div>
              </div>
            </div>

            {/* Link Sections */}
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h3 className="text-lg font-semibold mb-6 text-yellow-accent">{title}</h3>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-white/80 hover:text-sky-blue transition-colors duration-200 ripple inline-block"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-white/10 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-xl font-semibold mb-2">Stay Clean & Informed</h3>
              <p className="text-white/80">
                Subscribe to get exclusive offers and car care tips delivered to your inbox.
              </p>
            </div>
            <div className="flex space-x-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-sky-blue"
              />
              <button className="btn-wash whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/10 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-white/60 text-sm">
              © 2024 AquaShine Car Wash. All rights reserved.
            </div>

            {/* Social Links */}
            <div className="flex space-x-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="text-white/60 hover:text-sky-blue transition-colors duration-200 ripple"
                  aria-label={social.label}
                >
                  <social.icon className="w-6 h-6" />
                </a>
              ))}
            </div>

            {/* Legal Links */}
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-white/60 hover:text-sky-blue transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="text-white/60 hover:text-sky-blue transition-colors duration-200">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;