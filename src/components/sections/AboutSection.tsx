"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Code2, Database, BrainCircuit, Rocket } from "lucide-react";

const stats = [
  { label: "Years Experience", value: "8+" },
  { label: "Products Shipped", value: "40+" },
  { label: "Technologies", value: "30+" },
  { label: "Industries Served", value: "8" },
];

const interests = [
  { icon: <BrainCircuit className="w-6 h-6" />, title: "AI & LLM Systems", desc: "Production LLM applications, semantic matching, embeddings, and computer vision pipelines on AWS Bedrock and OpenAI." },
  { icon: <Rocket className="w-6 h-6" />, title: "Distributed Backends", desc: "Async, event-driven services with FastAPI, Django, Nest.js, Celery, and Redis that stay reliable under load." },
  { icon: <Code2 className="w-6 h-6" />, title: "Full Stack Product", desc: "End-to-end delivery from React and React Native frontends to payments, admin portals, and integrations." },
  { icon: <Database className="w-6 h-6" />, title: "Cloud & Real-Time", desc: "AWS infrastructure (EC2, ECS, Lambda), Docker, WebSockets, and MQTT for real-time and IoT workloads." },
];

export function AboutSection() {
  return (
    <section className="py-24 relative" id="about">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="About Me" 
          subtitle="8+ years turning complex product ideas into reliable, scalable software."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6 text-gray-300 text-lg leading-relaxed"
          >
            <p>
              I&apos;m a Full Stack &amp; AI Engineer with 8+ years of experience designing, building, and running production systems, from scalable web platforms and distributed backends to LLM-powered applications. I&apos;ve shipped products across Web, Mobile, EdTech, IoT, Healthcare, Crypto, Gaming, and Marketplace domains.
            </p>
            <p>
              My core stack is Python (FastAPI, Django), TypeScript (Node.js, Nest.js, React, React Native), PostgreSQL, Redis, and AWS. Lately my focus has been AI systems: semantic matching engines built on embeddings and foundation models, computer vision pipelines for aerial object detection, and LLM workflows that turn raw data into natural-language insight. I also handle the infrastructure underneath, including async task queues, containerized deployments on ECS and Lambda, and real-time messaging over WebSockets and MQTT.
            </p>
            <p>
              I care about owning problems end to end: making architecture decisions, writing clean and maintainable code, mentoring other engineers, and delivering systems that stay reliable long after launch. I hold a BS in Computer Science from the University of Central Punjab, Lahore.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card p-6 flex flex-col items-center justify-center text-center"
              >
                <div className="text-4xl font-bold text-gradient mb-2">{stat.value}</div>
                <div className="text-sm text-gray-400 font-medium uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Interests Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {interests.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 + 0.3 }}
              className="glass-card p-6 hover:bg-white/5 transition-colors group"
            >
              <div className="w-12 h-12 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
