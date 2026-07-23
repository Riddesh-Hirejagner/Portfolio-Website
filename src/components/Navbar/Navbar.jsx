import { useEffect, useState } from "react";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    "Home",
    "About",
    "Projects",
    "Skills",
    "Certifications",
    "Experience",
  ];

  return (
    <header
      className={`sticky top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#090B18]/80 backdrop-blur-xl border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      {/* Container - padding untouched to keep the left side exactly where you want it */}
      <div className="max-w-[1500px] mx-auto h-24 pl-20 pr-10 flex items-center justify-between">

        {/* Logo - Completely untouched per your instruction */}
        <div className="w-[320px] flex-shrink-0 relative left-12 flex flex-col">
          <h1 className="text-[22px] font-extrabold tracking-tight text-white whitespace-nowrap">
            RIDDESH
            <span className="text-violet-500">.</span>
            HIREJAGNER
          </h1>
        </div>

        {/* Right Side - Adjusted spacing and colors to match the reference image */}
        <div className="flex items-center gap-10">

          <nav>
            <ul className="flex items-center gap-9 text-[17px]">
              {navItems.map((item, index) => (
                <li
                  key={item}
                  className={`cursor-pointer transition duration-300 ${
                    index === 0
                      ? "text-[#a78bfa] font-medium" /* Lighter violet to match image active state */
                      : "text-[#e2e8f0] hover:text-[#a78bfa]"
                  }`}
                >
                  {item}
                </li>
              ))}
            </ul>
          </nav>

          <button
            className="
              px-7
              py-2.5
              rounded-full
              bg-gradient-to-r
              from-violet-600
              to-indigo-500
              text-white
              font-semibold
              shadow-[0_0_20px_rgba(124,58,237,.3)]
              hover:scale-105
              transition
            "
          >
            Contact Me
          </button>

        </div>

      </div>
    </header>
  );
}

export default Navbar;