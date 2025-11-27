import svgPaths from "./imports/svg-za6h7z0r2x";
import imgImage10 from "figma:asset/7206f6eeba84f8a55d1d5658b1de6cdb6a49b79f.png";
import imgImage12 from "figma:asset/14e0566715a7724c2adfeb1a424fac35bf6b4745.png";
import imgImage13 from "figma:asset/097018c8acafb83baf215bb5a4c007ee4720851d.png";
import imgImage14 from "figma:asset/05ee12ea5fe5b78ba95291a7fe816a9a0d7dd880.png";

function Header() {
  return (
    <header className="bg-[#0c0c0c] w-full py-4 px-4 md:px-8 lg:px-16">
      <div className="max-w-[1920px] mx-auto flex items-center justify-between flex-wrap gap-4">
        <div className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-white text-lg md:text-[22px]">
          Fit Tracker Pro
        </div>
        
        <nav className="hidden lg:flex items-center gap-6 xl:gap-12 order-3 lg:order-2 w-full lg:w-auto justify-center">
          <a href="#" className="bg-[#ff4b00] rounded-[5px] px-4 py-1 font-['Inter:Semi_Bold',sans-serif] font-semibold text-white text-[15px]">
            Home
          </a>
          <a href="#" className="font-['Poppins:SemiBold',sans-serif] text-white text-[15px] hover:text-[#ff4b00] transition-colors">
            Workouts
          </a>
          <a href="#" className="font-['Poppins:SemiBold',sans-serif] text-white text-[15px] hover:text-[#ff4b00] transition-colors">
            Progress
          </a>
          <a href="#" className="font-['Poppins:SemiBold',sans-serif] text-white text-[15px] hover:text-[#ff4b00] transition-colors">
            Programs
          </a>
          <a href="#" className="bg-[#ff4b00] rounded-[5px] px-4 py-1 font-['Poppins:SemiBold',sans-serif] text-white text-[15px]">
            Profile
          </a>
        </nav>

        <div className="flex items-center gap-3 order-2 lg:order-3">
          <button className="bg-white rounded-[5px] px-5 py-1 font-['Inter:Semi_Bold',sans-serif] font-semibold text-[rgba(0,0,0,0.92)] text-[12px]">
            Sign In
          </button>
          <button className="bg-[#ff4b00] rounded-[5px] px-5 py-1 font-['Inter:Semi_Bold',sans-serif] font-semibold text-white text-[12px]">
            Get Started
          </button>
        </div>

        {/* Mobile navigation */}
        <nav className="flex lg:hidden items-center gap-4 order-3 w-full justify-center flex-wrap">
          <a href="#" className="bg-[#ff4b00] rounded-[5px] px-3 py-1 font-['Inter:Semi_Bold',sans-serif] font-semibold text-white text-[13px]">
            Home
          </a>
          <a href="#" className="font-['Poppins:SemiBold',sans-serif] text-white text-[13px]">
            Workouts
          </a>
          <a href="#" className="font-['Poppins:SemiBold',sans-serif] text-white text-[13px]">
            Progress
          </a>
          <a href="#" className="font-['Poppins:SemiBold',sans-serif] text-white text-[13px]">
            Programs
          </a>
          <a href="#" className="bg-[#ff4b00] rounded-[5px] px-3 py-1 font-['Poppins:SemiBold',sans-serif] text-white text-[13px]">
            Profile
          </a>
        </nav>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="bg-[#0c0c0c] w-full py-12 md:py-16 lg:py-24 px-4 md:px-8 lg:px-16 relative overflow-hidden">
      <div className="max-w-[1920px] mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex-1 max-w-2xl">
          <h1 className="font-['Poppins:Bold',sans-serif] text-white text-3xl md:text-4xl lg:text-[44px] mb-6">
            Sign In
          </h1>
          <p className="font-['Poppins:SemiBold',sans-serif] text-white text-base md:text-lg lg:text-[20px] leading-relaxed">
            Check your workout history, edit your personal information, and set the goals you want to achieve.
          </p>
        </div>
        
        <div className="flex-shrink-0">
          <div className="w-40 h-40 md:w-56 md:h-56 lg:w-[291px] lg:h-[283px]">
            <svg className="w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 291 283">
              <ellipse cx="145.5" cy="141.5" fill="#757575" rx="145.5" ry="141.5" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

function WorkoutHistory() {
  return (
    <div className="flex-1 min-w-0">
      <h2 className="font-['Poppins:Bold',sans-serif] text-black text-3xl md:text-4xl lg:text-[44px] mb-8 md:mb-12">
        Workout History
      </h2>
      <p className="font-['Poppins:Light',sans-serif] text-black text-lg md:text-xl lg:text-[24px]">
        No workout to show, sign in to save your progress
      </p>
    </div>
  );
}

function PersonalInfo() {
  return (
    <div className="flex-1 min-w-0">
      <h2 className="font-['Poppins:Bold',sans-serif] text-black text-3xl md:text-4xl lg:text-[44px] mb-8 md:mb-12">
        Personal Info
      </h2>
      
      <div className="space-y-6 md:space-y-8">
        <div className="font-['Poppins:Light',sans-serif] text-black text-lg md:text-xl lg:text-[20px]">
          FULL NAME:
        </div>
        <div className="font-['Poppins:Light',sans-serif] text-black text-lg md:text-xl lg:text-[20px]">
          AGE:
        </div>
        <div className="font-['Poppins:Light',sans-serif] text-black text-lg md:text-xl lg:text-[20px]">
          GENDER:
        </div>
        <div className="font-['Poppins:Light',sans-serif] text-black text-lg md:text-xl lg:text-[20px]">
          HEIGHT:
        </div>
        <div className="font-['Poppins:Light',sans-serif] text-black text-lg md:text-xl lg:text-[20px]">
          CURRENT WEIGHT:
        </div>
        <div className="font-['Poppins:Light',sans-serif] text-black text-lg md:text-xl lg:text-[20px]">
          GOALS:
        </div>
      </div>

      <div className="flex flex-col items-center mt-8 md:mt-12 gap-3">
        <div className="w-16 h-16 md:w-20 md:h-20 lg:w-[93px] lg:h-[93px] relative overflow-clip">
          <div className="absolute inset-[12.5%]">
            <div className="absolute inset-[-1.43%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 72 72">
                <g>
                  <path d="M1 70.75H70.75" stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  <path d={svgPaths.p7de1200} stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  <path d="M43.625 12.625L59.125 28.125" stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </g>
              </svg>
            </div>
          </div>
        </div>
        <p className="font-['Poppins:ExtraLight',sans-serif] text-black text-lg md:text-xl lg:text-[20px] text-center">
          Update Info
        </p>
      </div>
    </div>
  );
}

function MainContent() {
  return (
    <section className="bg-[#fcf5f3] w-full py-12 md:py-16 lg:py-20 px-4 md:px-8 lg:px-16">
      <div className="max-w-[1920px] mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16 xl:gap-24">
        <WorkoutHistory />
        <PersonalInfo />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0080FF]/92 w-full py-12 md:py-16 lg:py-20 px-4 md:px-8 lg:px-16">
      <div className="max-w-[1920px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <h3 className="font-['Poppins:Bold',sans-serif] text-white text-2xl md:text-3xl lg:text-[37px] mb-4 md:mb-6">
              Fit Tracker Pro
            </h3>
            <p className="font-['Poppins:Regular',sans-serif] text-white text-sm md:text-base lg:text-[16px] mb-6 md:mb-8 leading-relaxed">
              Transform your fitness journey with intelligent workout tracking, personalized programs, and comprehensive progress analytics.
            </p>
            <div className="flex items-center gap-3 md:gap-4">
              <div className="w-8 h-8 md:w-10 md:h-10 lg:w-[41px] lg:h-[35px] rounded-[13px] overflow-hidden flex-shrink-0">
                <img alt="Social media icon" className="w-full h-full object-cover" src={imgImage12} />
              </div>
              <div className="w-8 h-8 md:w-10 md:h-10 lg:w-[40px] lg:h-[37px] rounded-[18px] overflow-hidden flex-shrink-0">
                <img alt="Social media icon" className="w-full h-full object-cover" src={imgImage10} />
              </div>
              <div className="w-8 h-8 md:w-10 md:h-10 lg:w-[37px] lg:h-[35px] rounded-[12px] overflow-hidden flex-shrink-0">
                <img alt="Social media icon" className="w-full h-full object-cover" src={imgImage13} />
              </div>
              <div className="w-8 h-8 md:w-10 md:h-10 lg:w-[40px] lg:h-[36px] rounded-[12px] overflow-hidden flex-shrink-0">
                <img alt="Social media icon" className="w-full h-full object-cover" src={imgImage14} />
              </div>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="font-['Poppins:Medium',sans-serif] text-white text-base lg:text-[16px] mb-4 md:mb-6">
              Product
            </h4>
            <ul className="space-y-2 md:space-y-3">
              <li>
                <a href="#" className="font-['Poppins:Regular',sans-serif] text-white text-sm lg:text-[14px] hover:underline">
                  Features
                </a>
              </li>
              <li>
                <a href="#" className="font-['Poppins:Regular',sans-serif] text-white text-sm lg:text-[14px] hover:underline">
                  Workouts
                </a>
              </li>
              <li>
                <a href="#" className="font-['Poppins:Regular',sans-serif] text-white text-sm lg:text-[14px] hover:underline">
                  Programs
                </a>
              </li>
              <li>
                <a href="#" className="font-['Poppins:Regular',sans-serif] text-white text-sm lg:text-[14px] hover:underline">
                  Progress Tracking
                </a>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-['Poppins:Medium',sans-serif] text-white text-base lg:text-[16px] mb-4 md:mb-6">
              Company
            </h4>
            <ul className="space-y-2 md:space-y-3">
              <li>
                <a href="#" className="font-['Poppins:Regular',sans-serif] text-white text-sm lg:text-[14px] hover:underline">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="font-['Poppins:Regular',sans-serif] text-white text-sm lg:text-[14px] hover:underline">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="font-['Poppins:Regular',sans-serif] text-white text-sm lg:text-[14px] hover:underline">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="font-['Poppins:Regular',sans-serif] text-white text-sm lg:text-[14px] hover:underline">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-['Poppins:Medium',sans-serif] text-white text-base lg:text-[16px] mb-4 md:mb-6">
              Support
            </h4>
            <ul className="space-y-2 md:space-y-3">
              <li>
                <a href="#" className="font-['Poppins:Regular',sans-serif] text-white text-sm lg:text-[14px] hover:underline">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="font-['Poppins:Regular',sans-serif] text-white text-sm lg:text-[14px] hover:underline">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="font-['Poppins:Regular',sans-serif] text-white text-sm lg:text-[14px] hover:underline">
                  Term of Service
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Profile() {
  return (
    <div className="bg-[#fcf5f3] min-h-screen">
      <Header />
      <HeroSection />
      <MainContent />
      <Footer />
    </div>
  );
}
