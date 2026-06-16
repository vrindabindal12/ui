import { ArrowRight } from 'lucide-react';
import { LogoIcon } from './components/LogoIcon';

const marqueeStyles = `
@keyframes marquee {
  0% { transform: translate3d(0, 0, 0); }
  100% { transform: translate3d(-50%, 0, 0); }
}
@keyframes backers-marquee {
  0% { transform: translate3d(0, 0, 0); }
  100% { transform: translate3d(-50%, 0, 0); }
}
.marquee-track {
  display: flex;
  width: max-content;
  animation: marquee 22s linear infinite;
}
.backers-track {
  display: flex;
  width: max-content;
  animation: backers-marquee 30s linear infinite;
}
`;

const heroBrands = [
  { name: 'Stripe', style: { fontFamily: 'Georgia, serif', fontWeight: 700, letterSpacing: '-0.02em', fontSize: '15px' } },
  { name: 'Coinbase', style: { fontFamily: 'Arial, sans-serif', fontWeight: 900, letterSpacing: '0.08em', fontSize: '13px', textTransform: 'uppercase' as const } },
  { name: 'Uniswap', style: { fontFamily: '"Trebuchet MS", sans-serif', fontWeight: 600, letterSpacing: '0.01em', fontSize: '15px', fontStyle: 'italic' } },
  { name: 'Aave', style: { fontFamily: '"Courier New", monospace', fontWeight: 700, letterSpacing: '0.12em', fontSize: '13px', textTransform: 'uppercase' as const } },
  { name: 'Compound', style: { fontFamily: 'Palatino, "Book Antiqua", serif', fontWeight: 400, letterSpacing: '-0.01em', fontSize: '16px' } },
  { name: 'MakerDAO', style: { fontFamily: 'Impact, "Arial Narrow", sans-serif', fontWeight: 400, letterSpacing: '0.04em', fontSize: '14px' } },
  { name: 'Chainlink', style: { fontFamily: 'Verdana, sans-serif', fontWeight: 700, letterSpacing: '-0.03em', fontSize: '13px' } },
];

const backersBrands = [
  { name: 'Fundamental Labs', style: { fontFamily: '"Times New Roman", Times, serif', fontWeight: 400, letterSpacing: '0.02em', fontSize: '14px' } },
  { name: 'KUCOIN', style: { fontFamily: '"Arial Black", Gadget, sans-serif', fontWeight: 900, letterSpacing: '0.08em', fontSize: '16px' } },
  { name: 'NGC', style: { fontFamily: 'Impact, Charcoal, sans-serif', fontWeight: 700, letterSpacing: '0.05em', fontSize: '18px' } },
  { name: 'NxGen', style: { fontFamily: 'Georgia, serif', fontWeight: 600, letterSpacing: '-0.02em', fontSize: '17px' } },
  { name: 'Matter Labs', style: { fontFamily: 'Helvetica, Arial, sans-serif', fontWeight: 700, letterSpacing: '-0.01em', fontSize: '15px' } },
  { name: 'DEXTools', style: { fontFamily: 'Verdana, Geneva, sans-serif', fontWeight: 700, letterSpacing: '0.06em', fontSize: '14px', textTransform: 'uppercase' as const } },
  { name: 'NGRAVE', style: { fontFamily: '"Courier New", Courier, monospace', fontWeight: 700, letterSpacing: '0.18em', fontSize: '14px' } },
  { name: 'Polychain', style: { fontFamily: 'Palatino, "Book Antiqua", Palatino Linotype, serif', fontWeight: 500, letterSpacing: '0.03em', fontSize: '15px' } },
];

function App() {
  return (
    <div className="flex flex-col bg-[#F5F5F5] min-h-screen">
      {/* Injecting CSS Keyframes Scoped Styles */}
      <style dangerouslySetInnerHTML={{ __html: marqueeStyles }} />

      {/* 1. Navbar + Hero Wrapper */}
      <div className="h-screen flex flex-col overflow-hidden container mx-auto relative w-full max-w-[88rem] px-6">
        
        {/* Navbar */}
        <nav className="absolute top-0 left-0 right-0 z-20 px-6 py-5">
          <div className="flex items-center justify-between">
            {/* Left Logo */}
            <div className="flex items-center gap-2">
              <LogoIcon className="w-7 h-7 text-black" />
              <span className="text-2xl font-medium tracking-tight text-black">Halo</span>
            </div>

            {/* Center Navigation Links */}
            <div className="hidden md:flex items-center gap-8">
              {['Network', 'Ecosystem', 'Rewards', 'Help', 'News'].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-base text-gray-700 hover:text-black font-medium transition-colors duration-200"
                >
                  {link}
                </a>
              ))}
            </div>

            {/* Right Button */}
            <button className="bg-black text-white text-base font-medium px-7 py-2.5 rounded-full hover:bg-gray-800 transition-colors duration-200">
              Open Wallet
            </button>
          </div>
        </nav>

        {/* 2. Hero Section */}
        <section className="flex-1 px-6 pt-20 pb-6 flex items-end">
          <div 
            className="relative w-full rounded-2xl overflow-hidden" 
            style={{ height: 'calc(100vh - 96px)' }}
          >
            {/* Background Video */}
            <video
              autoPlay
              muted
              loop
              playsInline
              className="object-cover absolute inset-0 w-full h-full"
              src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260423_161253_c72b1869-400f-45ed-ac0c-52f68c2ed5bd.mp4"
            />

            {/* Content Overlay */}
            <div className="relative z-10 flex flex-col items-start justify-start h-full p-12 pt-36">
              <h1 
                className="text-black text-5xl md:text-6xl font-medium leading-tight max-w-xl mb-4 tracking-tight"
                style={{ letterSpacing: '-0.04em' }}
              >
                Your Wealth<br />Works
              </h1>
              
              <p 
                className="text-black/70 text-base md:text-lg max-w-md mb-8 leading-relaxed font-sans"
                style={{ fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif" }}
              >
                An automated, reward-powered digital dollar built for native passive earnings and effortless connection into DeFi.
              </p>

              <button className="inline-flex items-center gap-3 bg-black text-white text-base md:text-lg font-medium pl-8 pr-2 py-2 rounded-full hover:bg-gray-800 transition-colors duration-200">
                <span>Join us</span>
                <span className="bg-white rounded-full p-2 flex items-center justify-center">
                  <ArrowRight className="w-5 h-5 text-black" />
                </span>
              </button>

              {/* Brand Marquee */}
              <div className="mt-24 w-full max-w-md overflow-hidden">
                <div className="marquee-track">
                  {/* First iteration */}
                  {heroBrands.map((brand, idx) => (
                    <span
                      key={`hero-brand-1-${idx}`}
                      className="mx-7 shrink-0 text-black/60 whitespace-nowrap"
                      style={brand.style}
                    >
                      {brand.name}
                    </span>
                  ))}
                  {/* Second iteration */}
                  {heroBrands.map((brand, idx) => (
                    <span
                      key={`hero-brand-2-${idx}`}
                      className="mx-7 shrink-0 text-black/60 whitespace-nowrap"
                      style={brand.style}
                    >
                      {brand.name}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </section>
      </div>

      {/* 3. Info Section */}
      <section className="bg-[#F5F5F5] px-6 py-24">
        <div className="max-w-[88rem] mx-auto">
          {/* Row 1: Intro Text */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16 items-start">
            <div>
              <h2 
                className="text-black text-4xl md:text-5xl font-medium leading-tight mb-8 tracking-tight"
                style={{ letterSpacing: '-0.03em' }}
              >
                Meet USD Halo.
              </h2>
              <button className="inline-flex items-center gap-3 bg-black text-white text-base font-medium pl-6 pr-1.5 py-1.5 rounded-full hover:bg-gray-800 transition-colors duration-200">
                <span>Discover it</span>
                <span className="bg-white rounded-full p-1.5 flex items-center justify-center">
                  <ArrowRight className="w-4 h-4 text-black" />
                </span>
              </button>
            </div>
            <div>
              <p className="text-black/70 text-2xl md:text-3xl leading-relaxed">
                USD Halo is a reward-earning dollar coin that lets your savings grow while remaining tied to the U.S. dollar.
              </p>
            </div>
          </div>

          {/* Row 2: 4-Column Card Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Card 1: Savings that bloom (Spans 2 columns on lg) */}
            <div 
              className="rounded-2xl p-7 min-h-80 flex flex-col justify-between lg:col-span-2 relative overflow-hidden"
              style={{
                backgroundImage: `url('https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260423_164207_f243351d-ed59-48ec-83a0-a5e996bdbe3c.png&w=1280&q=85')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              <h3 
                className="text-black text-2xl font-medium leading-snug tracking-tight"
                style={{ letterSpacing: '-0.02em' }}
              >
                Savings that bloom
              </h3>
              <p className="text-black/70 text-base max-w-xs">
                Gain steady returns as your dollar tokens are routed into top-performing DeFi strategies.
              </p>
            </div>

            {/* Card 2: Always fluid, always pegged */}
            <div className="bg-[#2B2644] rounded-2xl p-7 min-h-80 flex flex-col justify-between">
              <h3 className="text-white text-2xl font-medium leading-snug whitespace-pre-line tracking-tight">
                Always fluid,{"\n"}always pegged.
              </h3>
              <p className="text-white/60 text-base">
                Keep fully dollar-anchored with on-demand access to funds — no lockups or waits.
              </p>
            </div>

            {/* Card 3: Fully automated */}
            <div className="bg-[#2B2644] rounded-2xl p-7 min-h-80 flex flex-col justify-between">
              <h3 className="text-white text-2xl font-medium leading-snug whitespace-pre-line tracking-tight">
                Fully{"\n"}automated
              </h3>
              <p className="text-white/60 text-base">
                Skip the task of tuning positions yourself. USD Halo runs in the background for you.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Backed By Section */}
      <section className="bg-[#F5F5F5] px-6 py-12">
        <div className="max-w-[88rem] mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 items-center border-t border-b border-black/5 py-12">
          {/* Left Description (1/4) */}
          <div className="md:col-span-1">
            <p className="text-black/70 text-base leading-relaxed whitespace-pre-line">
              Funded by premier partners{"\n"}and forward-thinking leaders.
            </p>
          </div>

          {/* Right Sponsor Marquee (3/4) */}
          <div className="md:col-span-3 overflow-hidden">
            <div className="backers-track">
              {/* First iteration */}
              {backersBrands.map((brand, idx) => (
                <span
                  key={`backer-brand-1-${idx}`}
                  className="mx-10 shrink-0 text-black/50 whitespace-nowrap"
                  style={brand.style}
                >
                  {brand.name}
                </span>
              ))}
              {/* Second iteration */}
              {backersBrands.map((brand, idx) => (
                <span
                  key={`backer-brand-2-${idx}`}
                  className="mx-10 shrink-0 text-black/50 whitespace-nowrap"
                  style={brand.style}
                >
                  {brand.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Use Cases Section */}
      <section className="bg-[#F5F5F5] px-6 py-24">
        <div className="max-w-[88rem] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Left Column */}
          <div className="md:pr-12 md:pt-2">
            <p className="text-black/60 text-sm mb-2 font-medium tracking-wide uppercase">
              USD Halo in Practice
            </p>
            <h2 
              className="text-5xl md:text-6xl font-medium leading-none mb-6 tracking-tight text-black"
              style={{ letterSpacing: '-0.04em' }}
            >
              Use modes
            </h2>
            <p className="text-black/60 text-base leading-relaxed max-w-sm">
              USD Halo powers a wide range of modes for builders, companies and treasuries wanting safe and rewarding stablecoin integrations plus more.
            </p>
          </div>

          {/* Right Column Video Card */}
          <div className="large relative rounded-3xl overflow-hidden min-h-[720px] w-full flex flex-col justify-end">
            {/* Background Video */}
            <video
              autoPlay
              muted
              loop
              playsInline
              className="object-cover absolute inset-0 w-full h-full"
              src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260423_183428_ab5e672a-f608-4dcb-b319-f3e040f02e2d.mp4"
            />

            {/* Content Overlay */}
            <div className="relative z-10 p-10 md:p-12 bg-gradient-to-t from-black/20 via-black/0 to-transparent">
              <h3 
                className="text-4xl md:text-5xl font-medium leading-tight mb-5 text-black tracking-tight"
                style={{ letterSpacing: '-0.03em' }}
              >
                Commerce
              </h3>
              
              <p className="text-black/70 text-base max-w-md mb-8 leading-relaxed">
                Lift customer retention by offering USD Halo, a trusted dollar-backed stablecoin with strong yields, letting your patrons earn with zero effort on your platform.
              </p>

              <a 
                href="#know-more" 
                className="group inline-flex items-center gap-3 text-black font-medium text-base hover:text-gray-800 transition-colors duration-200"
              >
                <span className="w-9 h-9 rounded-full bg-white/80 backdrop-blur flex items-center justify-center group-hover:bg-white transition-colors duration-200 shadow-sm">
                  <ArrowRight className="w-4 h-4 text-black" />
                </span>
                <span>Know more</span>
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

export default App;
