import { useState } from 'react';
import { 
  Droplets, 
  Sparkles, 
  Wind, 
  Shield, 
  Car, 
  Recycle,
  Zap,
  Crown
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const ServicesSection = () => {
  const [hoveredService, setHoveredService] = useState<number | null>(null);

  const services = [
    {
      icon: Droplets,
      title: 'Basic Wash',
      description: 'Essential exterior cleaning with premium soap and rinse',
      features: ['Exterior wash', 'Wheel cleaning', 'Basic dry'],
      price: 'From $15',
      color: 'sky-blue',
    },
    {
      icon: Sparkles,
      title: 'Premium Wash',
      description: 'Complete wash with foam treatment and protective coating',
      features: ['Foam pre-wash', 'Hand drying', 'Tire shine', 'Windows cleaned'],
      price: 'From $25',
      color: 'yellow-accent',
      popular: true,
    },
    {
      icon: Shield,
      title: 'Interior Detailing',
      description: 'Deep cleaning and protection for your vehicle interior',
      features: ['Vacuum seats & carpets', 'Dashboard clean', 'Leather treatment', 'Air freshener'],
      price: 'From $35',
      color: 'navy',
    },
    {
      icon: Crown,
      title: 'Full Service',
      description: 'The ultimate car care experience with premium treatments',
      features: ['Everything included', 'Wax application', 'Interior detailing', 'Engine bay clean'],
      price: 'From $55',
      color: 'chrome',
    },
    {
      icon: Zap,
      title: 'Express Wash',
      description: 'Quick and efficient wash for busy schedules',
      features: ['Fast exterior wash', 'Machine dry', 'Basic rinse'],
      price: 'From $10',
      color: 'sky-blue',
    },
    {
      icon: Wind,
      title: 'Ceramic Coating',
      description: 'Professional ceramic protection for long-lasting shine',
      features: ['Paint correction', 'Ceramic application', '6-month protection', 'Hydrophobic finish'],
      price: 'From $200',
      color: 'yellow-accent',
    },
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-background to-sky-blue/10 relative overflow-hidden">
      {/* Background foam texture */}
      <div className="absolute inset-0 foam-overlay opacity-30" />
      
      {/* Floating service icons */}
      <div className="absolute inset-0 pointer-events-none">
        {[Car, Recycle, Wind, Sparkles].map((Icon, i) => (
          <Icon
            key={i}
            className="absolute text-sky-blue/20 animate-float"
            size={32}
            style={{
              left: `${10 + i * 20}%`,
              top: `${20 + i * 15}%`,
              animationDelay: `${i * 1.5}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-navy mb-4">
            Our Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From quick express washes to premium detailing, we have the perfect service for every need
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={service.title}
              className={`relative group cursor-pointer transition-all duration-500 hover:scale-105 ${
                service.popular ? 'ring-2 ring-yellow-accent shadow-lg' : ''
              }`}
              onMouseEnter={() => setHoveredService(index)}
              onMouseLeave={() => setHoveredService(null)}
            >
              {/* Popular badge */}
              {service.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-20">
                  <span className="bg-yellow-accent text-yellow-accent-foreground px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Animated wash effect overlay */}
              <div
                className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg ${
                  hoveredService === index ? 'animate-wave' : ''
                }`}
                style={{
                  background: `linear-gradient(45deg, transparent, hsl(var(--${service.color}) / 0.1), transparent)`,
                }}
              />

              <CardHeader className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-lg bg-${service.color}/10`}>
                    <service.icon className={`w-8 h-8 text-${service.color}`} />
                  </div>
                  <span className="text-2xl font-bold text-navy">{service.price}</span>
                </div>
                <CardTitle className="text-xl text-navy">{service.title}</CardTitle>
              </CardHeader>

              <CardContent className="relative z-10">
                <p className="text-muted-foreground mb-6">{service.description}</p>
                
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li
                      key={feature}
                      className="flex items-center text-sm"
                      style={{ animationDelay: `${featureIndex * 0.1}s` }}
                    >
                      <div className="w-2 h-2 rounded-full bg-sky-blue mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button 
                  className="w-full ripple"
                  variant={service.popular ? "default" : "outline"}
                >
                  Choose This Service
                </Button>
              </CardContent>

              {/* Floating bubbles on hover */}
              {hoveredService === index && (
                <div className="absolute inset-0 pointer-events-none">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <div
                      key={i}
                      className="absolute bubble bubble-small animate-float"
                      style={{
                        left: `${20 + i * 15}%`,
                        top: `${30 + i * 10}%`,
                        animationDelay: `${i * 0.2}s`,
                      }}
                    />
                  ))}
                </div>
              )}
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-bold text-navy mb-4">
            Can't decide? Let us help you choose!
          </h3>
          <Button size="lg" className="btn-wash">
            Get Personalized Recommendation
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;