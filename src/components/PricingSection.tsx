import { useState } from 'react';
import { Check, Star, Zap, Crown, Heart } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const PricingSection = () => {
  const [hoveredPlan, setHoveredPlan] = useState<number | null>(null);

  const pricingPlans = [
    {
      name: 'Quick Splash',
      price: 12,
      description: 'Perfect for regular maintenance',
      icon: Zap,
      popular: false,
      features: [
        'Exterior wash & rinse',
        'Wheel cleaning',
        'Machine dry',
        'Basic interior vacuum',
        '10-minute service',
      ],
      color: 'sky-blue',
    },
    {
      name: 'Premium Shine',
      price: 28,
      description: 'Our most popular package',
      icon: Star,
      popular: true,
      features: [
        'Premium foam pre-wash',
        'Hand wash & dry',
        'Tire shine application',
        'Interior vacuum & wipe',
        'Window cleaning inside & out',
        'Dashboard conditioning',
        'Air freshener',
      ],
      color: 'yellow-accent',
    },
    {
      name: 'Royal Treatment',
      price: 55,
      description: 'The ultimate car care experience',
      icon: Crown,
      popular: false,
      features: [
        'Everything in Premium Shine',
        'Hot wax application',
        'Leather seat conditioning',
        'Engine bay cleaning',
        'Trunk cleaning',
        'Floor mat shampooing',
        'Paint protection spray',
        'Chrome polishing',
      ],
      color: 'navy',
    },
  ];

  return (
    <section id="pricing" className="py-20 bg-gradient-to-br from-sky-blue/5 to-background relative overflow-hidden">
      {/* Floating bubble background */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={`pricing-bubble-${i}`}
            className={`absolute bubble ${
              i % 3 === 0 ? 'bubble-large' : i % 2 === 0 ? 'bubble-medium' : 'bubble-small'
            } animate-float`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${4 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-navy mb-4">
            Choose Your Package
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Transparent pricing with no hidden fees. Every wash comes with our satisfaction guarantee.
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {pricingPlans.map((plan, index) => (
            <Card
              key={plan.name}
              className={`relative group cursor-pointer transition-all duration-500 ${
                plan.popular 
                  ? 'scale-105 ring-2 ring-yellow-accent shadow-2xl' 
                  : 'hover:scale-102'
              } ${hoveredPlan === index ? 'animate-pulse' : ''}`}
              onMouseEnter={() => setHoveredPlan(index)}
              onMouseLeave={() => setHoveredPlan(null)}
            >
              {/* Popular badge with animation */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20">
                  <div className="bg-yellow-accent text-yellow-accent-foreground px-6 py-2 rounded-full text-sm font-bold shadow-lg animate-bounce">
                    <Star className="w-4 h-4 inline mr-2" />
                    Most Popular
                  </div>
                </div>
              )}

              {/* Bubble float effect on hover */}
              {hoveredPlan === index && (
                <div className="absolute inset-0 pointer-events-none">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div
                      key={i}
                      className="absolute bubble bubble-small animate-float"
                      style={{
                        left: `${15 + i * 12}%`,
                        top: `${20 + i * 10}%`,
                        animationDelay: `${i * 0.15}s`,
                      }}
                    />
                  ))}
                </div>
              )}

              <CardHeader className="text-center relative z-10">
                {/* Icon with glow effect */}
                <div className={`mx-auto w-16 h-16 rounded-full bg-${plan.color}/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <plan.icon className={`w-8 h-8 text-${plan.color}`} />
                </div>

                <CardTitle className="text-2xl font-bold text-navy mb-2">
                  {plan.name}
                </CardTitle>
                
                <p className="text-muted-foreground mb-4">{plan.description}</p>

                {/* Price with animation */}
                <div className="relative">
                  <span className="text-5xl font-bold text-navy">
                    ${plan.price}
                  </span>
                  <span className="text-lg text-muted-foreground ml-2">
                    per wash
                  </span>
                  
                  {/* Sparkle effect on price */}
                  {hoveredPlan === index && (
                    <div className="absolute -top-2 -right-2">
                      <div className="w-6 h-6 text-yellow-accent animate-sparkle">
                        ✨
                      </div>
                    </div>
                  )}
                </div>
              </CardHeader>

              <CardContent className="relative z-10">
                {/* Features list */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li
                      key={feature}
                      className="flex items-start"
                      style={{ 
                        opacity: hoveredPlan === index ? 1 : 0.8,
                        transform: hoveredPlan === index ? 'translateX(4px)' : 'translateX(0)',
                        transition: `all 0.3s ease ${featureIndex * 0.05}s`
                      }}
                    >
                      <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button 
                  className={`w-full ripple transition-all duration-300 ${
                    plan.popular 
                      ? 'btn-wash text-lg py-6' 
                      : 'hover:scale-105'
                  }`}
                  variant={plan.popular ? "default" : "outline"}
                  size={plan.popular ? "lg" : "default"}
                >
                  {plan.popular ? (
                    <>
                      <Heart className="w-4 h-4 mr-2" />
                      Choose This Plan
                    </>
                  ) : (
                    'Select Package'
                  )}
                </Button>
              </CardContent>

              {/* Animated border effect */}
              <div 
                className={`absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
                style={{
                  background: `linear-gradient(45deg, transparent, hsl(var(--${plan.color}) / 0.1), transparent)`,
                  backgroundSize: '200% 200%',
                  animation: hoveredPlan === index ? 'gradient-shift 2s ease infinite' : 'none',
                }}
              />
            </Card>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className="text-center mt-16 p-8 glass rounded-2xl">
          <h3 className="text-2xl font-bold text-navy mb-4">
            Need a custom package?
          </h3>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            We offer fleet services, monthly memberships, and custom detailing packages for special needs.
          </p>
          <Button variant="outline" size="lg" className="ripple">
            Contact Our Team
          </Button>
        </div>
      </div>

    </section>
  );
};

export default PricingSection;