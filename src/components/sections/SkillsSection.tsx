"use client";

import type { ComponentType } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  Server,
  MonitorSmartphone,
  BrainCircuit,
  Cloud,
  Database,
  Plug,
  Network,
  Braces,
  Radio,
  ScanEye,
  Layers,
  ListChecks,
} from "lucide-react";
import {
  SiPython,
  SiFastapi,
  SiDjango,
  SiNodedotjs,
  SiExpress,
  SiNestjs,
  SiRubyonrails,
  SiPhp,
  SiTypescript,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiHtml5,
  SiCss3,
  SiOpenai,
  SiAmazonwebservices,
  SiHuggingface,
  SiTensorflow,
  SiAmazonec2,
  SiAmazonecs,
  SiAwslambda,
  SiAmazons3,
  SiDocker,
  SiGit,
  SiGithubactions,
  SiCelery,
  SiPostgresql,
  SiRedis,
  SiAmazondynamodb,
  SiMqtt,
  SiStripe,
  SiRevolut,
  SiTwilio,
  SiWhatsapp,
} from "react-icons/si";

type Icon = ComponentType<{ className?: string; style?: React.CSSProperties }>;

interface Skill {
  name: string;
  icon: Icon;
  color: string;
}

interface SkillGroup {
  title: string;
  icon: Icon;
  skills: Skill[];
}

const skillGroups: SkillGroup[] = [
  {
    title: "Backend",
    icon: Server,
    skills: [
      { name: "Python", icon: SiPython, color: "#4B8BBE" },
      { name: "FastAPI", icon: SiFastapi, color: "#05998B" },
      { name: "Django", icon: SiDjango, color: "#44B78B" },
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express.js", icon: SiExpress, color: "#E5E7EB" },
      { name: "Nest.js", icon: SiNestjs, color: "#E0234E" },
      { name: "Ruby on Rails", icon: SiRubyonrails, color: "#D30001" },
      { name: "PHP", icon: SiPhp, color: "#8892BF" },
      { name: "REST APIs", icon: Braces, color: "#60A5FA" },
      { name: "Microservices", icon: Network, color: "#60A5FA" },
    ],
  },
  {
    title: "Frontend & Mobile",
    icon: MonitorSmartphone,
    skills: [
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "React.js", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#E5E7EB" },
      { name: "React Native", icon: SiReact, color: "#61DAFB" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: SiCss3, color: "#2965F1" },
    ],
  },
  {
    title: "AI & Machine Learning",
    icon: BrainCircuit,
    skills: [
      { name: "OpenAI GPT", icon: SiOpenai, color: "#E5E7EB" },
      { name: "AWS Bedrock", icon: SiAmazonwebservices, color: "#FF9900" },
      { name: "LLM Integrations", icon: BrainCircuit, color: "#A78BFA" },
      { name: "SentenceTransformers", icon: SiHuggingface, color: "#FFD21E" },
      { name: "Vector Embeddings", icon: Layers, color: "#A78BFA" },
      { name: "YOLO / Computer Vision", icon: ScanEye, color: "#A78BFA" },
      { name: "TensorFlow", icon: SiTensorflow, color: "#FF6F00" },
      { name: "CNNs", icon: Network, color: "#A78BFA" },
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    skills: [
      { name: "AWS", icon: SiAmazonwebservices, color: "#FF9900" },
      { name: "EC2", icon: SiAmazonec2, color: "#FF9900" },
      { name: "ECS / ECR", icon: SiAmazonecs, color: "#FF9900" },
      { name: "Lambda", icon: SiAwslambda, color: "#FF9900" },
      { name: "S3", icon: SiAmazons3, color: "#569A31" },
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub Actions", icon: SiGithubactions, color: "#2088FF" },
      { name: "Celery", icon: SiCelery, color: "#B6DE64" },
      { name: "Sidekiq", icon: ListChecks, color: "#F87171" },
    ],
  },
  {
    title: "Databases & Real-Time",
    icon: Database,
    skills: [
      { name: "PostgreSQL", icon: SiPostgresql, color: "#5B8FD6" },
      { name: "SQL", icon: Database, color: "#60A5FA" },
      { name: "Redis", icon: SiRedis, color: "#FF4438" },
      { name: "DynamoDB", icon: SiAmazondynamodb, color: "#527FFF" },
      { name: "WebSockets", icon: Radio, color: "#34D399" },
      { name: "MQTT", icon: SiMqtt, color: "#A855F7" },
    ],
  },
  {
    title: "Payments & Integrations",
    icon: Plug,
    skills: [
      { name: "Stripe", icon: SiStripe, color: "#8A85FF" },
      { name: "Revolut", icon: SiRevolut, color: "#E5E7EB" },
      { name: "Twilio", icon: SiTwilio, color: "#F22F46" },
      { name: "WhatsApp API", icon: SiWhatsapp, color: "#25D366" },
      { name: "Crypto Wallets", icon: Layers, color: "#FBBF24" },
    ],
  },
];

export function SkillsSection() {
  return (
    <section className="py-24 relative" id="skills">
      <div className="container mx-auto px-6">
        <SectionHeading
          title="Technical Arsenal"
          subtitle="The stack I've used to ship production systems over 8+ years."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {skillGroups.map((group, idx) => {
            const GroupIcon = group.icon;
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="glass-card p-6 hover:bg-white/5 transition-colors"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center">
                    <GroupIcon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white">{group.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => {
                    const SkillIcon = skill.icon;
                    return (
                      <span
                        key={skill.name}
                        className="inline-flex items-center gap-2 px-3 py-1.5 text-sm text-gray-200 bg-white/5 border border-white/10 rounded-lg hover:border-blue-500/40 hover:bg-blue-500/10 transition-colors"
                      >
                        <SkillIcon className="w-4 h-4 shrink-0" style={{ color: skill.color }} />
                        {skill.name}
                      </span>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
