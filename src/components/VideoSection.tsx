import React from 'react';
import videoSrc from '@/assets/Untitled design (4).mp4';
import ScrollReveal from './ScrollReveal';

const VideoSection = () => {
  return (
    <section className="relative w-full h-screen sticky top-0 overflow-hidden">
      <video
        className="absolute top-0 left-0 w-full h-full object-cover"
        src={videoSrc}
        autoPlay
        muted
        loop
        playsInline
        controls={false}
      />
      <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-center text-center px-4">
        <ScrollReveal containerClassName="mb-4" textClassName="text-white text-5xl font-bold font-oswald">
          Because First Impressions Start with a Clean Car
        </ScrollReveal>
        <ScrollReveal textClassName="text-white text-xl max-w-2xl font-bebas-neue">
          Shine Up Today!
        </ScrollReveal>
      </div>
    </section>
  );
};

export default VideoSection;
