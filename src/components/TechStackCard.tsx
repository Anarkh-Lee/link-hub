import { useState, Suspense, lazy } from "react";

// Lazy load 3D scene
const TechStackScene = lazy(() => import("./3d/TechStackScene"));

const techStack = [
  { name: "Java", icon: "☕" },
  { name: "Python", icon: "🐍" },
  { name: "JavaScript", icon: "🟨" },
  { name: "TypeScript", icon: "🔷" },
  { name: "React", icon: "⚛️" },
  { name: "Vue", icon: "💚" },
  { name: "Angular", icon: "🅰️" },
  { name: "Node", icon: "💚" },
  { name: "Docker", icon: "🐳" },
  { name: "K8s", icon: "☸️" },
  { name: "AWS", icon: "☁️" },
  { name: "Linux", icon: "🐧" },
  { name: "Git", icon: "🔀" },
  { name: "Redis", icon: "🔴" },
  { name: "MongoDB", icon: "🍃" },
];

const TechStackCard = () => {
  const [isPaused, setIsPaused] = useState(false);

  // Duplicate the list for seamless loop
  const duplicatedStack = [...techStack, ...techStack];

  return (
    <div className="glass-card p-4 md:p-5 h-auto md:h-full flex flex-col relative overflow-hidden">
      {/* 3D Scene Background */}
      <Suspense fallback={null}>
        <TechStackScene />
      </Suspense>

      {/* Header */}
      <div className="flex items-center justify-between mb-3 flex-shrink-0 relative z-10">
        <span className="text-sm font-medium text-foreground drop-shadow-sm">技术栈</span>
        <span className="text-xs text-muted-foreground drop-shadow-sm">/ Tech Stack</span>
      </div>

      {/* Vertical Marquee Container - smaller on mobile */}
      <div 
        className="relative min-h-0 h-[120px] md:h-[180px] md:flex-1 overflow-hidden z-10"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div 
          className={`animate-marquee-vertical ${isPaused ? 'paused' : ''}`}
        >
          <div className="grid grid-cols-3 gap-2 content-start">
            {duplicatedStack.map((tech, index) => (
              <div
                key={`${tech.name}-${index}`}
                className="flex flex-col items-center justify-center p-2 md:p-2.5 rounded-lg bg-white/3 border border-white/5 hover:bg-white/8 hover:border-primary/20 transition-all cursor-default group"
              >
                <span className="text-lg md:text-xl mb-0.5 transition-transform group-hover:scale-110">
                  {tech.icon}
                </span>
                <span className="text-[9px] md:text-[10px] text-muted-foreground group-hover:text-foreground transition-colors truncate w-full text-center">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Top & Bottom Fade Gradient */}
        <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-card/90 to-transparent pointer-events-none z-10" />
        <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-card/90 to-transparent pointer-events-none z-10" />
      </div>
    </div>
  );
};

export default TechStackCard;
