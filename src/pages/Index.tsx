import { motion } from "framer-motion";
import ProfileCard from "@/components/ProfileCard";
import NavigationHub from "@/components/NavigationHub";
import OpenSourceCard from "@/components/OpenSourceCard";
import TechStackCard from "@/components/TechStackCard";
import ThemeToggle from "@/components/ThemeToggle";

const Index = () => {
  return (
    <main className="relative bg-[var(--page-bg)] min-h-screen md:h-screen w-full flex flex-col items-center md:justify-center overflow-y-auto md:overflow-hidden transition-colors duration-300">
      {/* Theme Toggle */}
      <ThemeToggle />

      {/* Background Effects */}
      <div className="cyber-grid" />
      <div className="mesh-gradient" />
      <div className="noise-overlay" />
      <div className="vignette" />

      {/* Centered Container - subtract padding to keep equal top/bottom gap */}
      <div className="relative z-10 w-full max-w-[1100px] p-4 md:h-[calc(90vh-2rem)] flex flex-col md:justify-center">
        {/* Mobile: Stack with natural flow, Desktop: Grid rows */}
        <div className="flex flex-col gap-4 md:grid md:grid-rows-[minmax(0,22fr)_minmax(0,48fr)_minmax(0,30fr)] md:h-full md:min-h-0">
              
              {/* Row 1: Profile Header (25%) */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0 }}
                className="h-auto md:h-full md:min-h-0"
              >
                <ProfileCard />
              </motion.div>

              {/* Row 2: Navigation Hub (45%) */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="h-auto md:h-full md:min-h-0"
              >
                <NavigationHub />
              </motion.div>

              {/* Row 3: Projects & Tech (30%) */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="h-auto md:h-full md:min-h-0"
              >
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4 h-full min-h-0">
                  {/* Open Source - 60% */}
                  <div className="md:col-span-3 h-full min-h-0">
                    <OpenSourceCard />
                  </div>
                  {/* Tech Stack - 40% */}
                  <div className="md:col-span-2 h-full min-h-0">
                    <TechStackCard />
                  </div>
                </div>
            </motion.div>
          </div>
        </div>
    </main>
  );
};

export default Index;