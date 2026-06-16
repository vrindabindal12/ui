import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { InfoSection } from './components/InfoSection';
import { BackedBySection } from './components/BackedBySection';
import { UseCasesSection } from './components/UseCasesSection';

function App() {
  return (
    <div className="flex flex-col bg-[#F5F5F5] min-h-screen">
      {/* 1. Navbar + Hero Wrapper */}
      <div className="h-screen flex flex-col overflow-hidden container mx-auto relative w-full max-w-[88rem] px-6">
        <Navbar />
        <HeroSection />
      </div>

      {/* 2. Info Section */}
      <InfoSection />

      {/* 3. Backed By Section */}
      <BackedBySection />

      {/* 4. Use Cases Section */}
      <UseCasesSection />
    </div>
  );
}

export default App;
