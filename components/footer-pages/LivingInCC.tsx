import React from 'react';
import Image from 'next/image';

interface LivingInCCProps {
  smallHeading?: string;
  mainHeading?: string;
  bodyText?: string;
  imageSrc?: string;
  imageAlt?: string;
}

const LivingInCC: React.FC<LivingInCCProps> = ({
  smallHeading = "LIVING IN CHRISTCHURCH",
  mainHeading = "Discover the Beat of Community Living",
  bodyText = "Exceptional Christchurch New Developments for Sale. Experience the natural beauty of rolling hills, sandy beaches, and lush green parks. Connect with a vibrant community that offers a welcoming atmosphere and a perfect blend of tradition and contemporary style, creating a true sense of belonging.",
  imageSrc,
  imageAlt = "Christchurch landscape"
}) => {
  return (
    <div className="w-full bg-white py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <div className="space-y-6">
            {/* Small heading with yellow underline */}
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-gray-600 uppercase tracking-[0.2em] urw-bold">
                {smallHeading}
              </h3>
              <div className="w-16 h-1 bg-yellow-400"></div>
            </div>
            
            {/* Main heading */}
            <h1 className="text-4xl lg:text-6xl text-zinc-700 leading-tight urw-bold">
              {mainHeading}
            </h1>
            
            {/* Body text */}
            <p className="text-lg md:text-[22px] text-gray-600 leading-relaxed sentient-light">
              {bodyText}
            </p>
          </div>
          
          {/* Right side - Image or Google Maps */}
          <div className="relative">
            {imageSrc ? (
              <div className="relative w-full h-[300px] md:h-[500px] rounded-lg overflow-hidden shadow-lg">
                <Image
                  src={imageSrc}
                  alt={imageAlt}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            ) : (
              <div className="relative w-full h-[300px] md:h-[500px] rounded-lg overflow-hidden shadow-lg">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2895.5!2d172.6362!3d-43.5321!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6d318a8c8c8c8c8c%3A0x8c8c8c8c8c8c8c8c!2sChristchurch%2C%20New%20Zealand!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Christchurch, New Zealand Map"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LivingInCC;
