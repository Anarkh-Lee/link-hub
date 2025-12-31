import { motion } from "framer-motion";
import { Suspense, lazy } from "react";
import { 
  BookOpen, Database, Sparkles, Compass, ArrowUpRight,
  PenTool, Brain, Bot, Map
} from "lucide-react";

// Lazy load 3D scenes for better performance
const BlogScene = lazy(() => import("./3d/BlogScene"));
const WikiScene = lazy(() => import("./3d/WikiScene"));
const AIScene = lazy(() => import("./3d/AIScene"));
const NavScene = lazy(() => import("./3d/NavScene"));

interface NavCardProps {
  icon: React.ReactNode;
  iconColor: string;
  title: string;
  subtitle: string;
  watermarkIcon: React.ReactNode;
  href: string;
  isAI?: boolean;
  cardClass: string;
  scene?: React.ReactNode;
}

const NavCard = ({ icon, iconColor, title, subtitle, watermarkIcon, href, isAI, cardClass, scene }: NavCardProps) => {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`action-card ${cardClass} h-full p-4 flex flex-col justify-between group ${isAI ? 'ai-pulse' : ''} relative overflow-hidden`}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
    >
      {/* 3D Scene Background */}
      <Suspense fallback={null}>
        {scene}
      </Suspense>

      {/* Watermark Icon (fallback) */}
      <div className="absolute -bottom-2 -right-2 opacity-[0.03] pointer-events-none transform -rotate-12 z-0">
        {watermarkIcon}
      </div>

      {/* Top: Icon */}
      <div className="flex items-start justify-between relative z-10">
        <div className={`p-2 rounded-lg ${iconColor} backdrop-blur-sm`}>
          {icon}
        </div>
        <div className="p-1.5 rounded-md bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
          <ArrowUpRight className="w-3.5 h-3.5 text-foreground/50" />
        </div>
      </div>

      {/* Middle & Bottom: Title + Subtitle */}
      <div className="mt-auto relative z-10">
        <h3 className="text-lg md:text-xl font-semibold text-foreground flex items-center gap-1.5 drop-shadow-lg">
          {title}
          {isAI && <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />}
        </h3>
        <p className="text-xs md:text-sm text-muted-foreground/80 mt-0.5 drop-shadow-md">{subtitle}</p>
      </div>
    </motion.a>
  );
};

const NavigationHub = () => {
  const cards: NavCardProps[] = [
    {
      icon: <BookOpen className="w-5 h-5 text-blue-400" />,
      iconColor: "bg-blue-500/15",
      title: "我的博客",
      subtitle: "技术与思考",
      watermarkIcon: <PenTool className="w-24 h-24 text-foreground" />,
      href: "https://anarkh.site/",
      cardClass: "action-card-blue",
      scene: <BlogScene />,
    },
    {
      icon: <Database className="w-5 h-5 text-indigo-400" />,
      iconColor: "bg-indigo-500/15",
      title: "个人知识库",
      subtitle: "第二大脑",
      watermarkIcon: <Brain className="w-28 h-28 text-foreground" />,
      href: "https://wiki.anarkh.site/",
      cardClass: "action-card-indigo",
      scene: <WikiScene />,
    },
    {
      icon: <Sparkles className="w-5 h-5 text-cyan-400" />,
      iconColor: "bg-cyan-500/20",
      title: "知识库 AI",
      subtitle: "智能问答助手",
      watermarkIcon: <Bot className="w-28 h-28 text-cyan-400" />,
      href: "https://chat.anarkh.site/",
      isAI: true,
      cardClass: "action-card-cyan",
      scene: <AIScene />,
    },
    {
      icon: <Compass className="w-5 h-5 text-sky-400" />,
      iconColor: "bg-sky-500/15",
      title: "导航站",
      subtitle: "常用工具收藏",
      watermarkIcon: <Map className="w-24 h-24 text-foreground" />,
      href: "https://nav.anarkh.site/",
      cardClass: "action-card-sky",
      scene: <NavScene />,
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 md:gap-4 h-full">
      {cards.map((card, index) => (
        <NavCard key={index} {...card} />
      ))}
    </div>
  );
};

export default NavigationHub;
