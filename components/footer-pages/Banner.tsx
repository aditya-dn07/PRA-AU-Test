import Image from "next/image";

interface BannerProps {
  title: string;
  heading: string;
  backgroundImage?: string;
}

const Banner = ({ title, heading, backgroundImage }: BannerProps) => {
  return (
    <div className="relative h-screen w-full">
      {/* Background Image */}
      <Image
        src={backgroundImage || "/footer/banner-bg.webp"}
        alt="Banner Background"
        fill
        className="object-cover"
        priority
      />
      
      {/* Black Overlay */}
      <div className="absolute inset-0 bg-black/50 bg-opacity-50" />
      
      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white z-10">
        <p className="text-lg md:text-3xl max-w-2xl px-4 mb-8 sentient-light">{title}</p>
        <h1 className="text-4xl md:text-6xl font-bold max-w-5xl px-4 urw-bold text-yellow-400">{heading}</h1>
        
      </div>
    </div>
  );
};

export default Banner;
