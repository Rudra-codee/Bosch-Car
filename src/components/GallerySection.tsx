import { useState } from 'react';
import { Eye, Maximize2, X } from 'lucide-react';
import { Card } from '@/components/ui/card';
import beforeAfter1 from '@/assets/gallery-before-after-1.jpg';
import washProcess from '@/assets/gallery-wash-process.jpg';
import interior from '@/assets/gallery-interior.jpg';
import wheels from '@/assets/gallery-wheels.jpg';

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryImages = [
    {
      id: 1,
      src: beforeAfter1,
      title: 'Before & After Transformation',
      category: 'Results',
      description: 'See the amazing transformation from dirty to pristine'
    },
    {
      id: 2,
      src: washProcess,
      title: 'Premium Foam Wash',
      category: 'Process',
      description: 'Our signature foam treatment in action'
    },
    {
      id: 3,
      src: interior,
      title: 'Interior Detailing',
      category: 'Interior',
      description: 'Luxury interior cleaning and conditioning'
    },
    {
      id: 4,
      src: wheels,
      title: 'Wheel & Tire Shine',
      category: 'Details',
      description: 'Professional wheel cleaning with tire shine'
    },
    {
      id: 5,
      src: washProcess,
      title: 'Exterior Polish',
      category: 'Exterior',
      description: 'Hand polishing for that perfect shine'
    },
    {
      id: 6,
      src: beforeAfter1,
      title: 'Complete Makeover',
      category: 'Results',
      description: 'Full service transformation results'
    },
  ];

  const categories = ['All', 'Results', 'Process', 'Interior', 'Details', 'Exterior'];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredImages = activeCategory === 'All' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  return (
    <section id="gallery" className="py-20 bg-gradient-to-br from-navy/5 to-background relative overflow-hidden">
      {/* Floating bubbles background */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={`gallery-bubble-${i}`}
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
            Our Work Gallery
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            See the incredible transformations and premium quality of our car wash services
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full transition-all duration-300 ripple ${
                activeCategory === category
                  ? 'bg-sky-blue text-white shadow-lg'
                  : 'bg-white/80 text-navy hover:bg-sky-blue/20 border border-sky-blue/20'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredImages.map((image, index) => (
            <Card
              key={image.id}
              className="group cursor-pointer overflow-hidden bg-white/80 backdrop-blur-sm border-sky-blue/20 transition-all duration-500 hover:scale-105 hover:shadow-2xl"
              onClick={() => setSelectedImage(image.src)}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Foam wipe effect overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-navy/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-center text-white">
                    <Eye className="w-8 h-8 mx-auto mb-2" />
                    <p className="text-sm font-medium">View Full Size</p>
                  </div>
                </div>

                {/* Category badge */}
                <div className="absolute top-4 left-4">
                  <span className="bg-sky-blue/90 text-white px-3 py-1 rounded-full text-xs font-medium">
                    {image.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-semibold text-navy mb-2">{image.title}</h3>
                <p className="text-muted-foreground text-sm">{image.description}</p>
              </div>
            </Card>
          ))}
        </div>

        {/* Load More Button */}
        {/* <div className="text-center mt-12">
          <button className="btn-wash">
            <Maximize2 className="w-4 h-4 mr-2" />
            View More Results
          </button>
        </div> */}
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={() => setSelectedImage(null)}>
          <div className="relative max-w-4xl max-h-full">
            <img
              src={selectedImage}
              alt="Gallery Image"
              className="max-w-full max-h-full object-contain"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 text-white hover:text-yellow-accent transition-colors duration-200"
            >
              <X className="w-8 h-8" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default GallerySection;