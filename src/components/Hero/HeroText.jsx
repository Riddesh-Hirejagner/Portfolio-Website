import { motion, AnimatePresence } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { useEffect, useState } from "react";
import Stats from "./Stats";

const titles = [
  "CAD Modelling",
  "FEA Simulation",
  "BIM Modelling",
  "HVAC Design",
  "Engineering Drawings",
];

function HeroText() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % titles.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-[820px]">
      <div className="flex flex-col">

        {/* Subtitle */}
        <div className="w-[350px] flex-shrink-0 relative left-12 flex flex-col gap-0">
          
          <p className="uppercase tracking-[5px] text-violet-400 text-[14px] font-medium">
            DESIGN & PLANNING ENGINEER @ Fablab India Pvt Ltd
          </p>

        </div>

        {/* Heading */}
        <div className="w-[1000px] flex-shrink-0 relative left-5 flex flex-col mt-6">

          <h1 className="text-white text-[40px] md:text-[50px] lg:text-[60px] font-black leading-[1.08] tracking-[-3px]">
            Product Design &
          </h1>

          <div className="relative mt-2 min-h-[120px] lg:min-h-[130px]">

            <AnimatePresence mode="wait">

              <motion.h1
                key={titles[index]}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{
                  duration: 0.45,
                  ease: "easeInOut",
                }}
                className="absolute inset-0 text-[64px] md:text-[72px] lg:text-[80px] font-black leading-[1.08] tracking-[-3px] bg-gradient-to-r from-violet-500 via-indigo-500 to-blue-500 bg-clip-text text-transparent"
              >
                {titles[index]}
              </motion.h1>

            </AnimatePresence>

          </div>

        </div>

        {/* Description */}
        <div className="mt-10 max-w-[600px] min-h-[90px]">

          <TypeAnimation
            sequence={[
              "Hands-on experience in Revit MEP, AutoCAD, Carrier HAP, SolidWorks and Siemens NX.",
              3000,
              "Mechanical Design focused on Product Development and CAD Modelling.",
              3000,
              "Experienced in HVAC Design, BIM Modelling and Revit MEP workflows.",
              3000,
              "Finite Element Analysis using ANSYS Workbench.",
              3000,
            ]}
            wrapper="p"
            speed={55}
            repeat={Infinity}
            cursor={false}
            className="text-[18px] leading-8 text-gray-400"
          />

        </div>

        {/* Buttons */}
        <div className="mt-12 flex items-center gap-6">

          <button className="rounded-full bg-gradient-to-r from-violet-600 to-indigo-500 px-10 py-4 text-lg font-semibold shadow-[0_0_35px_rgba(124,58,237,.35)] transition duration-300 hover:scale-105">
            View Projects
          </button>

          <button className="rounded-full border border-gray-600 px-10 py-4 text-lg font-semibold text-white transition duration-300 hover:border-violet-500 hover:text-violet-400">
            Download Resume
          </button>

        </div>

        {/* Stats */}
        <div className="mt-16">
          <Stats />
        </div>

      </div>
    </div>
  );
}

export default HeroText;