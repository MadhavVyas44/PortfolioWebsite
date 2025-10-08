import { ThemeToggle } from "../components/ThemeToggle";
import { StarsBackground } from "@/components/StarsBackground";
import { Navbar } from "../components/Navbar";
import { HeroSection } from "../components/HeroSection";
import { About } from "../components/About";
export const Home = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <ThemeToggle />
      <StarsBackground />
      <Navbar />
      <HeroSection />
      <About />
    </div>
  );
};
