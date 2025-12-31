import { motion } from "framer-motion";
import { Terminal, ExternalLink, Code2 } from "lucide-react";
import { Suspense, lazy } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

// Lazy load 3D scene
const OpenSourceScene = lazy(() => import("./3d/OpenSourceScene"));

const projects = [
  {
    name: "visual-docker-compose",
    tech: "Docker",
    desc: "现代化 Docker Compose 可视化生成器",
    href: "https://compose.anarkh.site",
  },
  {
    name: "resume-polish",
    tech: "AI",
    desc: "程序员简历亮点润色神器",
    href: "https://refine.qzz.io",
  },
  {
    name: "nous",
    tech: "Glassmorphism",
    desc: "极简毛玻璃风格纪念日计时器",
    href: "https://nous.de5.net/",
  },
  {
    name: "love-footprint",
    tech: "WebGL/3D",
    desc: "3D地球纪念网站，记录足迹",
    href: "https://20130506.xyz/",
  },
  {
    name: "vitepress-starter",
    tech: "VitePress",
    desc: "个人知识库脚手架",
    href: "https://github.com/Anarkh-Lee/vitepress-starter",
  },
  {
    name: "vuepress-docs-starter",
    tech: "VuePress",
    desc: "基于VuePress的文档脚手架",
    href: "https://github.com/Anarkh-Lee/vuepress-docs-starter",
  },
  {
    name: "anarkh-faq-py3",
    tech: "Python",
    desc: "FAQ智能检索服务",
    href: "https://github.com/Anarkh-Lee/anarkh-faq-py3",
  },
  {
    name: "anarkh-qzz-io",
    tech: "Single-Page",
    desc: "极简主义个人作品集网站",
    href: "https://anarkh.qzz.io",
  },
];

const codeSnippet = [
  { keyword: "const", name: " DockerCompose", equals: " = ", value: "visualBuild", bracket: "()" },
  { keyword: "const", name: " ResumePolish", equals: " = ", value: "aiRefine", bracket: "()" },
  { keyword: "const", name: " LoveFootprint", equals: " = ", value: "webglRender", bracket: "()" },
];

const OpenSourceCard = () => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <motion.div
          className="glass-card p-4 md:p-5 h-full cursor-pointer group flex flex-col dark:bg-black/30 bg-slate-50/80 relative overflow-hidden"
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
        >
          {/* 3D Scene Background */}
          <Suspense fallback={null}>
            <OpenSourceScene />
          </Suspense>

          {/* Header */}
          <div className="flex items-center justify-between mb-3 relative z-10">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-green-400" />
              <span className="text-sm font-medium text-foreground drop-shadow-sm">我的开源项目</span>
              <span className="text-xs text-muted-foreground drop-shadow-sm">/ Open Source</span>
            </div>
          <span className="text-xs text-green-400/60 font-mono bg-green-500/10 px-2 py-0.5 rounded backdrop-blur-sm">
              8 repos
            </span>
          </div>

          {/* Simulated Code Snippet */}
          <div className="flex-1 bg-slate-100/80 dark:bg-black/50 rounded-lg p-3 font-mono text-xs md:text-sm overflow-hidden border border-slate-200 dark:border-transparent relative z-10 backdrop-blur-sm">
            {codeSnippet.map((line, i) => (
              <div key={i} className="flex items-center whitespace-nowrap mb-1 last:mb-0">
                <span className="text-purple-600 dark:text-purple-400">{line.keyword}</span>
                <span className="text-blue-600 dark:text-blue-300">{line.name}</span>
                <span className="text-slate-400 dark:text-foreground/40">{line.equals}</span>
                <span className="text-amber-600 dark:text-yellow-300">{line.value}</span>
                <span className="text-slate-400 dark:text-foreground/40">{line.bracket}</span>
              </div>
            ))}
          </div>

          {/* Footer hint */}
          <div className="flex items-center justify-between mt-3 relative z-10">
            <span className="text-xs text-muted-foreground/60 drop-shadow-sm">点击查看详情</span>
            <div className="p-1 rounded bg-black/5 dark:bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
              <ExternalLink className="w-3 h-3 text-green-400/60" />
            </div>
          </div>
        </motion.div>
      </DialogTrigger>

      <DialogContent className="bg-background/95 backdrop-blur-xl border-border max-w-md max-h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold gradient-text flex items-center gap-2">
            <Code2 className="w-5 h-5" />
            开源项目精选
          </DialogTitle>
        </DialogHeader>

        <ScrollArea className="h-[50vh] mt-4 pr-3">
          <div className="space-y-3">
            {projects.map((project) => (
              <a
                key={project.name}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-xl bg-secondary/30 border border-border hover:border-green-500/30 hover:bg-secondary/50 transition-all group/item"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-foreground font-mono">{project.name}</span>
                    <span className="text-xs text-green-400 bg-green-500/10 px-2 py-0.5 rounded-full">
                      {project.tech}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{project.desc}</p>
                </div>
                <ExternalLink className="w-4 h-4 text-muted-foreground group-hover/item:text-green-400 transition-colors flex-shrink-0" />
              </a>
            ))}
          </div>
        </ScrollArea>

        <DialogClose asChild>
          <Button variant="outline" className="w-full mt-4 font-mono">
            关闭
          </Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
};

export default OpenSourceCard;
