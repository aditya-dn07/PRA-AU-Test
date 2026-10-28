import { getRichField } from "@/lib/rich-text";
import RichContent from "@/components/RichContent";
interface QuickAnswerSectionProps {
  smallHeading: string;
  heading: string;
  text: string;
  textRich?: import("sanity").PortableTextBlock[];
}

const QuickAnswerSection = ({
  smallHeading,
  heading,
  text, textRich,
}: QuickAnswerSectionProps) => {
  return (
    <div className="bg-[#303030] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Side - Small label (e.g. QUICK ANSWER) */}
          <div className="lg:col-span-3">
            <div className="text-white">
              <p className="text-[12px] tracking-[0.2em] uppercase font-medium urw-bold">
                {smallHeading}
              </p>
              <div className="w-16 h-1 bg-[#ffcb05] mt-4"></div>
            </div>
          </div>

          {/* Right Side - Dynamic Content */}
          <div className="lg:col-span-9">
            <div className="text-white">
              {/* Main Heading */}
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-8 urw-bold">
                {heading}
              </h2>

              {/* Separator Line */}
              <div className="w-full h-px bg-white mb-8"></div>

              {/* Body Text */}
              <p className="text-lg md:text-[22px] leading-relaxed text-white sentient-light">
                {<RichContent value={textRich} fallback={text} />}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickAnswerSection;
