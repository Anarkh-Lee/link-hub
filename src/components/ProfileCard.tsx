import { Github, Mail } from "lucide-react";
import { Suspense, lazy } from "react";

// Lazy load 3D scene
const ProfileScene = lazy(() => import("./3d/ProfileScene"));

// 掘金图标
const JuejinIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 36 28" fill="currentColor" className={className}>
    <path d="M17.5865 17.3955H17.5902L28.5163 8.77432L25.5528 6.39453L17.5902 12.6808H17.5865L17.5828 12.6845L9.62018 6.39453L6.65674 8.77432L17.5828 17.3955H17.5865Z"/>
    <path d="M17.5865 23.9536L6.65674 15.3287L3.69336 17.7085L17.5865 28L31.4796 17.7085L28.5765 15.3287L17.5865 23.9536Z"/>
    <path d="M17.5865 2.26058L9.62018 8.54687L6.65674 6.16708L17.5865 0L28.5163 6.16708L25.5528 8.54687L17.5865 2.26058Z"/>
  </svg>
);

// CSDN图标 - 使用官方红色C标志简化版
const CsdnIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.5 15c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.16.67 4.24 1.76l-1.72 1.72A3.946 3.946 0 0010.5 7.5c-2.21 0-4 1.79-4 4s1.79 4 4 4c1.73 0 3.2-1.1 3.75-2.64h-3.75v-2.36h6.25c.07.41.1.83.1 1.25 0 3.31-2.69 6-6 6z"/>
  </svg>
);

const ProfileCard = () => {
  const socialLinks = [{
    icon: Github,
    href: "https://github.com/Anarkh-Lee",
    label: "GitHub"
  }, {
    icon: Mail,
    href: "mailto:anarkhlee@gmail.com",
    label: "Email"
  }, {
    icon: JuejinIcon,
    href: "https://juejin.cn/user/3500474563297544",
    label: "掘金"
  }, {
    icon: CsdnIcon,
    href: "https://blog.csdn.net/Anarkh_Lee?type=blog",
    label: "CSDN"
  }];
  return <div className="glass-card p-4 md:p-5 h-full flex items-center relative overflow-hidden">
      {/* 3D Scene Background */}
      <Suspense fallback={null}>
        <ProfileScene />
      </Suspense>

      <div className="flex flex-col sm:flex-row items-center justify-between w-full gap-4 relative z-10">
        {/* Left: Avatar + Info */}
        <div className="flex items-center gap-4">
          {/* Avatar */}
          <div className="avatar-glow flex-shrink-0">
            <div className="w-14 h-14 md:w-16 md:h-16 rounded-full overflow-hidden ring-2 ring-primary/50">
              <img alt="Alex.Dev" className="w-full h-full object-cover" src="/lovable-uploads/4f95a968-8888-4f04-ac10-e8ed326d432c.png" />
            </div>
          </div>

          {/* Text Info - Stacked: Name -> Role -> Bio */}
          <div className="text-center sm:text-left">
            <h1 className="text-2xl md:text-3xl font-bold gradient-text leading-tight drop-shadow-lg">Anarkh-Lee</h1>
            <p className="text-sm md:text-base font-medium text-blue-300 mt-1 drop-shadow-md">
              全栈开发者 & 数字游民
            </p>
            <p className="text-xs md:text-sm text-muted-foreground/80 mt-1.5 max-w-md leading-relaxed drop-shadow-sm">热衷于用代码构建未来。探索AI、Web3与设计的无限可能。每天都在创造一个全新的自己。</p>
          </div>
        </div>

        {/* Right: Social Icons */}
        <div className="flex items-center gap-2">
          {socialLinks.map(social => {
          const Icon = social.icon;
          return <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="p-2.5 md:p-3 rounded-xl bg-muted/50 dark:bg-white/5 border border-border/50 dark:border-white/10 hover:bg-primary/15 hover:border-primary/30 transition-all duration-300 hover:scale-105 group backdrop-blur-sm" aria-label={social.label}>
                <Icon className="w-4 h-4 md:w-5 md:h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </a>;
        })}
        </div>
      </div>
    </div>;
};
export default ProfileCard;