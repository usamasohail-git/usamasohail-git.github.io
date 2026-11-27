"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";

const experiences = [
  {
    company: "DnD Soul",
    role: "AI Engineer",
    duration: "Oct 2024 - Present",
    location: "UAE (Remote from Lahore)",
    highlights: ["Python", "FastAPI", "AWS Bedrock", "OpenAI GPT", "SentenceTransformers", "PostgreSQL", "DynamoDB", "Redis", "Celery", "YOLO", "AWS ECS / Lambda", "Express.js"],
    description: [
      "Architected and built an AI-powered matchmaking and reciprocity platform using Python, FastAPI, AWS Bedrock foundation models, OpenAI GPT, and SentenceTransformers to generate user personas and perform semantic matching.",
      "Designed a scalable backend on PostgreSQL, DynamoDB, Redis, and Celery to run asynchronous AI workflows reliably at scale.",
      "Developed a bidirectional matching engine with reciprocal updates and AI-generated explanations, improving match relevance and transparency for end users.",
      "Implemented a feedback-driven learning loop using sentiment analysis to continuously refine vector embeddings and improve match quality over time.",
      "Owned deployment and cloud infrastructure on AWS (EC2, ECS, Lambda, IAM, networking), defining deployment strategies for GPU- and LLM-heavy workloads.",
      "Designed a scalable computer vision data pipeline that ingests, normalizes, and unifies diverse aerial datasets (VisDrone, xView) into a standardized YOLO-compatible format, significantly reducing data preparation time and enabling multi-source model training.",
      "Shipped the unified aerial object detection model as a scalable AI microservice, automating threat identification and providing real-time situational awareness across diverse ISR feeds.",
      "Engineered a search-and-analysis subsystem where users query battlefield data by location and time, triggering an AWS Bedrock LLM workflow for semantic scene labeling and natural-language intelligence summaries.",
      "Led backend development in Express.js for a psychology-based assessment platform, and drove technical design reviews and code quality standards across AI projects."
    ]
  },
  {
    company: "Machine Learners",
    role: "Full Stack Engineer (Remote)",
    duration: "Jun 2024 - Oct 2024",
    location: "Estonia",
    highlights: ["Django", "React.js", "PostgreSQL", "AWS S3", "Revolut API", "Twilio WhatsApp", "Workflow Automation"],
    description: [
      "Developed and maintained an insurance platform using Django and React.js, modelling complex domain data for policies, quotes, and subscriptions.",
      "Designed a service-oriented architecture integrating AWS S3 for document storage, Revolut for payments, and Twilio WhatsApp for real-time customer communication.",
      "Implemented a custom Kanban-style workflow system to streamline lead management and policy processing for the operations team."
    ]
  },
  {
    company: "SocialB.Digital",
    role: "Senior Software Engineer",
    duration: "Sep 2022 - May 2024",
    location: "Lahore, Pakistan",
    highlights: ["Python", "FastAPI", "Nest.js", "Node.js", "Ruby on Rails", "SocketCluster", "React.js", "AWS Migration", "Crypto Payments"],
    description: [
      "Led backend development in Python and FastAPI for BCW.CLUB, a real-money gaming platform supporting crypto and fiat bets across Crash, Limbo, Keno, Mines, Dice, and Plinko games.",
      "Integrated microservices with the Nest.js backend for real-time chat, crypto wallet management, and secure handling of fiat currency transactions.",
      "Managed integrations across Nest.js, PHP, Node.js, SocketCluster WebSockets, and React.js to deliver a low-latency, real-time user experience.",
      "Partnered with DevOps engineers to plan and execute the migration of backend infrastructure from Heroku to AWS.",
      "Built an interactive ERP system using Ruby on Rails, and mentored junior engineers through code reviews and pairing sessions."
    ]
  },
  {
    company: "Wonder Women Pvt. Ltd",
    role: "Full Stack Developer",
    duration: "Jan 2021 - Aug 2022",
    location: "Lahore, Pakistan",
    highlights: ["React Native", "Django", "MQTT", "WebSockets", "IoT", "HealthTech"],
    description: [
      "Developed the React Native mobile app for the ASANI project, enabling IoT vending machines to dispense hygiene products digitally.",
      "Implemented the Django backend for user management and the admin portal, and contributed to the Asani Health Care platform.",
      "Integrated MQTT, WebSockets, and socket-based connections for secure, real-time payment processing, item dispensing, and remote locking/unlocking of machines for maintenance."
    ]
  },
  {
    company: "Evolve Machine Learners",
    role: "Python Developer",
    duration: "Apr 2018 - Dec 2020",
    location: "Lahore, Pakistan",
    highlights: ["Python", "Django", "TensorFlow", "CNN", "REST APIs", "Machine Learning"],
    description: [
      "Built an AI-developers-only freelancing marketplace using Django.",
      "Developed and maintained AI applications using Python and ML libraries.",
      "Implemented RESTful APIs for seamless integration with third-party services.",
      "Implemented an X-ray image classification tool using CNNs and TensorFlow."
    ]
  }
];

export function ExperienceSection() {
  return (
    <section className="py-24 relative" id="experience">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="Experience" 
          subtitle="8+ years shipping production systems across AI, gaming, fintech, IoT, healthcare, and marketplace products." 
        />

        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-glass-border transform md:-translate-x-1/2" />

          {experiences.map((exp, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className={`relative flex flex-col md:flex-row mb-12 ${isEven ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-blue-500 transform -translate-x-1/2 shadow-[0_0_15px_rgba(59,130,246,0.5)] z-10" />

                {/* Content Box */}
                <div className={`ml-12 md:ml-0 md:w-1/2 ${isEven ? 'md:pl-12' : 'md:pr-12'}`}>
                  <div className="glass-card p-6 md:p-8 hover:bg-white/5 transition-colors relative group overflow-hidden">
                    {/* Subtle hover gradient */}
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <div className="flex flex-col gap-1 mb-4 relative z-10">
                      <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 font-mono">
                        {exp.duration} • {exp.location}
                      </span>
                      <h3 className="text-2xl font-bold text-white leading-tight">{exp.company}</h3>
                      <h4 className="text-gray-300 font-medium text-sm">{exp.role}</h4>
                    </div>
                    
                    <ul className="list-disc list-outside pl-4 space-y-2 mb-6 text-gray-400 text-sm relative z-10 leading-relaxed">
                      {exp.description.map((bullet, bIdx) => (
                        <li key={bIdx}>{bullet}</li>
                      ))}
                    </ul>
                    
                    <div className="flex flex-wrap gap-1.5 relative z-10">
                      {exp.highlights.map((highlight, hIdx) => (
                        <span 
                          key={hIdx}
                          className="px-2.5 py-0.5 text-[11px] font-medium bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-300"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
