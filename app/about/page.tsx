"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import Link from "next/link";
import { Award, Briefcase } from "lucide-react";
import { SocialLinks } from "@/components/social-links";
import { CertificatesGrid } from "@/components/certificates-grid";
import { profileConfig } from "@/lib/profile-config";

const achievements = [
  {
    icon: Award,
    title: "Education & Training",
    items: [
      "BS Information Technology — University of the Punjab (Final Year)",
      "Cybersecurity Certified Support Technician (CCST) — Cisco",
      "Full Stack Web Development (MERN Stack) Specialization",
      "Advanced Networking & SOC Operations Training",
      "Digital Content Strategy & Cinematic Video Production",
    ],
  },
  {
    icon: Briefcase,
    title: "Experience",
    items: [
     "• Full Stack Developer & AI Strategist (2019–Present)\nArchitecting scalable MERN stack applications and integrating Generative AI solutions for custom digital platforms.",
    "• Cybersecurity & SOC Specialist\nFocused on threat analysis, network monitoring, and implementing robust security frameworks to protect digital assets.",
    "• Digital Content & Automation Consultant\nLead strategist for cinematic video production and business process automation for international clients.",
    "• IT Infrastructure & Security Engineer\nExpertise in enterprise-grade CCTV systems, hardware diagnostics, and secure network infrastructure design.",],
  },
];
const skillCategories = [
  {
    title: "Web Development",
    items: [
      "React.js",
      "Next.js",
      "Redux",
      "React Hook Form",
      "React Query",
      "JavaScript",
      "TypeScript",
      "Node.js",
      "Express.js",
      "RESTful API",
      "GraphQL",
    ],
  },
  {
    title: "Databases & Tools",
    items: [
      "MongoDB",
      "Microsoft SQL Server",
      "Python",
      "Git & GitHub",
      "Linux Terminal",
    ],
  },
  {
    title: "UI & Styling",
    items: ["Tailwind CSS", "Material-UI", "ShadCn UI", "Figma (UI/UX)"],
  },
  {
    title: "Cyber Security",
    items: [
      "Cyber Security (CCST)",
      "Network Security",
      "Threat Analysis",
      "SIEM/SOAR",
      "IDS/IPS",
      "XDR",
      "OSINT",
      "Vulnerability Assessment",
      "Reverse Engineering",
      "Wireshark",
      "Metasploit",
    ],
  },
  {
    title: "WordPress & CMS",
    items: [
      "WordPress Development",
      "Theme Customization",
      "Plugin Development",
      "WooCommerce",
      "SEO Optimization",
    ],
  },
  {
    title: "Design & Creative",
    items: [
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Logo Design",
      "Social Media Design",
      "Flyers",
      "Posters",
      "Banners",
    ],
  },
  {
    title: "DevOps & Hosting",
    items: [
      "VPS Hosting",
      "CI/CD Pipelines",
      "Docker",
      "Vercel",
      "Netlify",
      "cPanel Deployment",
    ],
  },
];

export default function AboutPage() {
  return (
    <div className="container px-4 md:px-6 py-8 md:py-12">
      <div className="grid gap-8 md:gap-12 lg:grid-cols-[280px_1fr]">
        {/* Left Column - Profile */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          {/* Profile Image */}
          <div className="relative mx-auto w-32 h-32 sm:w-36 sm:h-36 md:w-44 md:h-44 rounded-full overflow-hidden">
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-primary-foreground/20 animate-pulse" />
            <Image
              src="/images/about-page.jpg"
              alt="Profile"
              width={200}
              height={200}
              className="h-full w-full object-cover rounded-full border-4 border-background relative z-10"
              priority
            />
          </div>

          {/* Social Links */}
          <Card>
            <CardContent className="p-6">
              <SocialLinks />
            </CardContent>
          </Card>

          {/* Skills */}
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold mb-6">Skills & Expertise</h3>

              <div className="space-y-6">
                {skillCategories.map((category, index) => (
                  <div key={index}>
                    {/* Category Title */}
                    <h4 className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold mb-3">
                      {category.title}
                    </h4>

                    {/* Skills Badges */}
                    <div className="flex flex-wrap gap-2">
                      {category.items.map((skill) => (
                        <Badge
                          key={skill}
                          variant="secondary"
                          className="bg-primary/10 text-[11px] py-0.5 px-2"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Right Column - Content */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-8"
        >
          <div className="prose prose-gray dark:prose-invert max-w-none">
            <h1 className="text-4xl font-bold tracking-tight">About Me</h1>
            <p className="text-xl text-muted-foreground text-justify leading-relaxed">
              {profileConfig.aboutBio}
            </p>
            <p className="text-muted-foreground text-justify leading-relaxed">
              My journey in tech is driven by a foundation in Full Stack
              Development (MERN) and a deep-rooted expertise in Cybersecurity
              and Infrastructure. From architecting AI-powered 3D web
              applications to configuring complex network infrastructures and
              enterprise-grade security systems, I bridge the gap between robust
              code and secure hardware. Currently a final-year IT student at the
              University of Punjab, I am further specializing in Threat Analysis
              and SOC Operations. With a diverse background in digital content
              strategy and automation, I focus on building scalable, secure, and
              visually compelling digital solutions that solve real-world
              problems.
            </p>
            <p className="text-muted-foreground text-justify leading-relaxed">
              Leveraging my experience in Full Stack Development and Advanced
              Networking, I am cultivating a versatile skill set that bridges
              the gap between software innovation and digital defense. This dual
              expertise allows me to approach complex problems from both a
              developer’s architectural lens and a security professional’s
              tactical perspective, ensuring every solution is as resilient as
              it is functional.
            </p>
          </div>

          {/* Achievements Grid */}
          <div className="grid gap-6 md:grid-cols-2">
            {achievements.map((achievement) => (
              <Card key={achievement.title}>
                <CardContent className="p-6">
                  <achievement.icon className="h-8 w-8 text-primary mb-4" />
                  <h3 className="font-semibold mb-4">{achievement.title}</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {achievement.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Certificates Section */}
      <CertificatesGrid />

      <div className="container px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="space-y-8"
        >
          {/* Call to Action */}
          <Card className="bg-primary/10 border-none">
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h3 className="font-semibold text-lg mb-2">
                    Interested in collaboration?
                  </h3>
                  <p className="text-muted-foreground">
                    Let&apos;s work together on your next software or CS
                    project.
                  </p>
                </div>
                <Button asChild>
                  <Link href={`mailto:${profileConfig.email}`}>
                    Get in Touch
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
