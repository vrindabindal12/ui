import { LogoIcon } from './LogoIcon';

export const Navbar = () => {
  return (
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
  );
};
