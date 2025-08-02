import { useState } from 'react';
import { Calendar, Clock, MapPin, Car, CreditCard, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const BookingSection = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedPackage, setSelectedPackage] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    vehicleType: '',
    date: '',
    time: '',
    addOns: [] as string[],
  });

  const steps = [
    { number: 1, title: 'Choose Package', icon: Car },
    { number: 2, title: 'Select Date & Time', icon: Calendar },
    { number: 3, title: 'Your Details', icon: MapPin },
    { number: 4, title: 'Payment', icon: CreditCard },
  ];

  const packages = [
    { id: 'quick', name: 'Quick Splash', price: 12, duration: '10 min' },
    { id: 'premium', name: 'Premium Shine', price: 28, duration: '25 min' },
    { id: 'royal', name: 'Royal Treatment', price: 55, duration: '45 min' },
  ];

  const addOns = [
    { id: 'ceramic', name: 'Ceramic Coating', price: 15 },
    { id: 'tire', name: 'Tire Polish', price: 8 },
    { id: 'fragrance', name: 'Premium Fragrance', price: 5 },
    { id: 'underbody', name: 'Underbody Wash', price: 10 },
  ];

  const timeSlots = [
    '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM',
    '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM',
    '4:00 PM', '5:00 PM', '6:00 PM'
  ];

  const toggleAddOn = (addOnId: string) => {
    setFormData(prev => ({
      ...prev,
      addOns: prev.addOns.includes(addOnId)
        ? prev.addOns.filter(id => id !== addOnId)
        : [...prev.addOns, addOnId]
    }));
  };

  const calculateTotal = () => {
    const packagePrice = packages.find(p => p.id === selectedPackage)?.price || 0;
    const addOnPrice = formData.addOns.reduce((total, addOnId) => {
      const addOn = addOns.find(a => a.id === addOnId);
      return total + (addOn?.price || 0);
    }, 0);
    return packagePrice + addOnPrice;
  };

  return (
    <section id="book" className="py-20 bg-gradient-to-br from-background to-navy/5 relative overflow-hidden">
      {/* Animated water droplets */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={`booking-drip-${i}`}
            className="absolute w-1 h-6 bg-sky-blue/30 rounded-full animate-drip"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-navy mb-4">
            Book Your Wash
          </h2>
          <p className="text-xl text-muted-foreground">
            Schedule your car wash in just a few simple steps
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between items-center">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center">
                <div className={`relative flex items-center justify-center w-12 h-12 rounded-full transition-all duration-300 ${
                  currentStep >= step.number 
                    ? 'bg-sky-blue text-white' 
                    : 'bg-gray-200 text-gray-500'
                }`}>
                  {currentStep > step.number ? (
                    <CheckCircle className="w-6 h-6" />
                  ) : (
                    <step.icon className="w-6 h-6" />
                  )}
                  
                  {/* Ripple effect for active step */}
                  {currentStep === step.number && (
                    <div className="absolute inset-0 bg-sky-blue rounded-full animate-ping opacity-30" />
                  )}
                </div>
                
                <div className="ml-3 hidden sm:block">
                  <p className="text-sm font-medium text-navy">{step.title}</p>
                </div>
                
                {index < steps.length - 1 && (
                  <div className={`hidden sm:block w-16 h-1 mx-4 rounded ${
                    currentStep > step.number ? 'bg-sky-blue' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Booking Form */}
        <Card className="glass border-sky-blue/20 shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl text-navy">
              {steps[currentStep - 1].title}
            </CardTitle>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Step 1: Choose Package */}
            {currentStep === 1 && (
              <div className="space-y-4">
                {packages.map((pkg) => (
                  <div
                    key={pkg.id}
                    className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-300 ripple ${
                      selectedPackage === pkg.id
                        ? 'border-sky-blue bg-sky-blue/10'
                        : 'border-gray-200 hover:border-sky-blue/50'
                    }`}
                    onClick={() => setSelectedPackage(pkg.id)}
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="font-semibold text-navy">{pkg.name}</h3>
                        <p className="text-sm text-muted-foreground">Duration: {pkg.duration}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-navy">${pkg.price}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Step 2: Date & Time */}
            {currentStep === 2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="date">Select Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                    className="mt-2"
                  />
                </div>
                
                <div>
                  <Label>Select Time</Label>
                  <Select value={formData.time} onValueChange={(value) => setFormData(prev => ({ ...prev, time: value }))}>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Choose time slot" />
                    </SelectTrigger>
                    <SelectContent>
                      {timeSlots.map((time) => (
                        <SelectItem key={time} value={time}>{time}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="md:col-span-2">
                  <Label>Add-ons</Label>
                  <div className="grid grid-cols-2 gap-3 mt-2">
                    {addOns.map((addOn) => (
                      <div
                        key={addOn.id}
                        className={`p-3 border rounded-lg cursor-pointer transition-all duration-300 ${
                          formData.addOns.includes(addOn.id)
                            ? 'border-yellow-accent bg-yellow-accent/10'
                            : 'border-gray-200 hover:border-yellow-accent/50'
                        }`}
                        onClick={() => toggleAddOn(addOn.id)}
                      >
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">{addOn.name}</span>
                          <span className="text-sm text-navy">+${addOn.price}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Customer Details */}
            {currentStep === 3 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="mt-2"
                    placeholder="John Doe"
                  />
                </div>
                
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    className="mt-2"
                    placeholder="john@example.com"
                  />
                </div>
                
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                    className="mt-2"
                    placeholder="(555) 123-4567"
                  />
                </div>
                
                <div>
                  <Label>Vehicle Type</Label>
                  <Select value={formData.vehicleType} onValueChange={(value) => setFormData(prev => ({ ...prev, vehicleType: value }))}>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Select vehicle type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sedan">Sedan</SelectItem>
                      <SelectItem value="suv">SUV</SelectItem>
                      <SelectItem value="truck">Truck</SelectItem>
                      <SelectItem value="coupe">Coupe</SelectItem>
                      <SelectItem value="van">Van</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}

            {/* Step 4: Payment Summary */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div className="bg-sky-blue/5 p-6 rounded-lg">
                  <h3 className="font-semibold text-navy mb-4">Booking Summary</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Package:</span>
                      <span className="font-medium">{packages.find(p => p.id === selectedPackage)?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Date & Time:</span>
                      <span className="font-medium">{formData.date} at {formData.time}</span>
                    </div>
                    {formData.addOns.length > 0 && (
                      <div className="border-t pt-2 mt-2">
                        <p className="font-medium mb-2">Add-ons:</p>
                        {formData.addOns.map(addOnId => {
                          const addOn = addOns.find(a => a.id === addOnId);
                          return (
                            <div key={addOnId} className="flex justify-between text-sm">
                              <span>{addOn?.name}</span>
                              <span>+${addOn?.price}</span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                    <div className="border-t pt-2 mt-4">
                      <div className="flex justify-between text-lg font-bold">
                        <span>Total:</span>
                        <span className="text-navy">${calculateTotal()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-6">
              {currentStep > 1 && (
                <Button
                  variant="outline"
                  onClick={() => setCurrentStep(prev => prev - 1)}
                  className="ripple"
                >
                  Previous
                </Button>
              )}
              
              <div className="ml-auto">
                {currentStep < 4 ? (
                  <Button
                    onClick={() => setCurrentStep(prev => prev + 1)}
                    disabled={currentStep === 1 && !selectedPackage}
                    className="btn-wash"
                  >
                    Next Step
                  </Button>
                ) : (
                  <Button className="btn-wash text-lg px-8">
                    Complete Booking
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default BookingSection;