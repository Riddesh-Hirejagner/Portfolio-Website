import HeroText from "./HeroText";
import HeroImage from "./HeroImage";

function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#090B18]">

      {/* Left Glow */}
      <div className="absolute -left-40 top-48 h-[500px] w-[500px] rounded-full bg-violet-600/10 blur-[180px]" />

      {/* Right Glow */}
      <div className="absolute right-0 top-20 h-[550px] w-[550px] rounded-full bg-blue-600/10 blur-[180px]" />

      <div className="relative z-10 max-w-[1500px] mx-auto px-20">

        {/* Hero Content */}
        <div className="grid lg:grid-cols-[35%_45%] items-start gap-10 pt-20 pb-20">

          {/* Left Side */}
          <div className="lg:pl-12">
            <HeroText />
          </div>

          {/* Right Side */}
          <div className="flex justify-center lg:justify-end">
            <HeroImage />
          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;