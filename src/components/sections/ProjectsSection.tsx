"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const projects: {
  title: string;
  slug: string;
  link?: string;
  description: string;
  image: string;
  tags: string[];
}[] = [
  {
    title: "AI Matching Platform",
    slug: "ai-matching-platform",
    description: "A bidirectional, AI-driven matchmaking engine using AWS Bedrock, OpenAI GPT, and SentenceTransformers, with explainable matches and a sentiment-driven feedback loop that improves over time.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
    tags: ["Python", "FastAPI", "AWS Bedrock", "Embeddings", "Celery"]
  },
  {
    title: "Aerial Object Detection & AI Search",
    slug: "dnd-soul-ai-system",
    description: "A high-performance AI computer vision pipeline and microservice that automates aerial image dataset conversions and enables tactical battlefield semantic search via AWS Bedrock LLMs.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
    tags: ["Python", "YOLO", "AWS Bedrock", "FastAPI"]
  },
  {
    title: "BCW.CLUB Gaming Platform",
    slug: "gaming-platform",
    link: "https://www.bcw.club",
    description: "Real-money gaming platform with crypto and fiat betting across Crash, Limbo, Keno, Mines, Dice, and Plinko, plus real-time chat and wallet microservices.",
    image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&q=80&w=800",
    tags: ["FastAPI", "Nest.js", "SocketCluster", "Crypto", "AWS"]
  },
  {
    title: "Wonder Women - Asani IoT Platform",
    slug: "asani-iot-platform",
    link: "https://wonderwomen.pk",
    description: "React Native app and Django backend that let IoT vending machines dispense hygiene products digitally, with real-time payments and remote control over MQTT.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
    tags: ["React Native", "Django", "MQTT", "WebSockets"]
  }
];

export function ProjectsSection() {
  return (
    <section className="py-24 relative bg-black/50" id="projects">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="Featured Projects" 
          subtitle="Production platforms and AI systems I have architected, built, and scaled." 
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative glass-card overflow-hidden flex flex-col h-full"
            >
              <div className="relative h-64 w-full overflow-hidden">
                <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors z-10" />
                {/* We use standard img to avoid Next.js unoptimized warnings for external images without config */}
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-6 flex-1">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="px-3 py-1 text-xs font-medium bg-blue-500/10 text-blue-300 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-6">
                  <Link 
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center text-sm font-semibold text-white hover:text-blue-400 transition-colors"
                  >
                    View Case Study <ArrowUpRight className="ml-1 w-4 h-4" />
                  </Link>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-sm font-semibold text-gray-400 hover:text-blue-400 transition-colors"
                    >
                      Live Site <ArrowUpRight className="ml-1 w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
