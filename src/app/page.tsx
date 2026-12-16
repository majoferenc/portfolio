"use client";

import Image from "next/image";
import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ScrollParallax } from "react-just-parallax";
import { Parallax } from "react-parallax";

import { InfiniteTechTicker } from "@/components/ui/infinite-ticker";
import { useAppSelector } from "../app/hooks";
import { selecSidebarOpened } from "../components/Sidebar/SidebarSlice";
import { Scroll } from "../components/Scroll/Scroll";
import { ExpertiseCard } from "../components/ExpertiseCard/ExpertiseCard";
import { ByTheNumbersCard } from "../components/ByTheNumbersCard/ByTheNumbersCard";
import { ScrollToTop } from "../components/ScrollToTop/ScrollToTop";
import { HorizontalScrollCarousel } from "../components/HorizontalScrollCards/HorizontalScrollCards";

const opacitySetter = (component: HTMLDivElement | null, duration: number) =>
  window.setTimeout(() => {
    component?.classList.remove("opacity-0");
    component?.classList.add("opacity-100");
  }, duration);

const CAREER_START = {
  year: 2017,
  month: 6,
  day: 1,
} as const;

function getYearsOfExperience(today = new Date()) {
  let years = today.getFullYear() - CAREER_START.year;
  const anniversaryHasPassed =
    today.getMonth() > CAREER_START.month ||
    (today.getMonth() === CAREER_START.month &&
      today.getDate() >= CAREER_START.day);

  if (!anniversaryHasPassed) years -= 1;
  return Math.max(0, years);
}

const TECH_ITEMS = [
  { id: "react", name: "React", image: "/React.png" },
  { id: "spring", name: "Spring Boot", image: "/Spring.png" },
  { id: "terraform", name: "Terraform", image: "/Terraform.png" },
  { id: "aws", name: "AWS", image: "/AWS.png" },
  { id: "azure", name: "Azure", image: "/Azure.png" },
  { id: "vue.js", name: "Vue.js", image: "/Vue.png" },
  { id: "docker", name: "Docker", image: "/Docker.png" },
  { id: "kubernetes", name: "Kubernetes", image: "/Kubernetes.png" },
  { id: "argocd", name: "ArgoCD", image: "/ArgoCD.png" },
  { id: "jenkins", name: "Jenkins", image: "/Jenkins.png" },
  { id: "gitlabci", name: "Gitlab CI", image: "/GitLab.png" },
] as const;

const BY_THE_NUMBERS_CARDS = [
  { number: 4, text: "Spoken Languages" },
  { number: 8, text: "Customer facing Projects" },
  { number: getYearsOfExperience(), text: "Years of Experience" },
  { number: 59, text: "Certifications/Badges" },
] as const;

const EXPERTISE_CARDS = [
  {
    description: "Vue.js, Next.js, Angular",
    title: "Frontend Development",
    experience: "3 years of experience",
  },
  {
    description: "Spring Boot, Java EE, Node.js / LangChain, ChromaDB",
    title: "Backend development & GenAI solutions (RAG / Agentic AI)",
    experience: "7 years of experience",
  },
  {
    description:
      "Kubernetes / Cloudification / Pipelining - GitLab CI & GitOps - ArgoCD",
    title: "DevSecOps Engineer",
    experience: "5 years of experience",
  },
  {
    description: "Cloud Architecture - IBM Cloud, Azure, AWS",
    title: "Application Architect",
    experience: "2 years of experience",
  },
] as const;

const FULL_NAME = "Ing. Marián Ferenc";
const DESCRIPTION =
  "Full Stack Developer, DevSecOps & Cloud Architecture Engineer from Košice, Slovakia.";

export default function Page() {
  const durationClass = "duration-300";
  const animationClasses = `transform transition-all opacity-0 ${durationClass}`;
  const hoverEffectClasses = `hover:-translate-y-1 motion-safe:hover:scale-110 ${durationClass}`;
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const nameRef = useRef<HTMLDivElement | null>(null);
  const descriptionRef = useRef<HTMLDivElement | null>(null);
  const iconsRef = useRef<HTMLDivElement | null>(null);
  const parallaxRef = useRef(null);
  const sidebarOpened = useAppSelector(selecSidebarOpened);

  useEffect(() => {
    bodyRef.current?.classList.toggle("filter", sidebarOpened);
    bodyRef.current?.classList.toggle("blur-sm", sidebarOpened);
  }, [sidebarOpened]);

  useEffect(() => {
    const timers = [
      opacitySetter(nameRef.current, 150),
      opacitySetter(descriptionRef.current, 300),
      opacitySetter(iconsRef.current, 450),
    ];

    return () => timers.forEach(window.clearTimeout);
  }, []);

  return (
    <>
      <div className="relative pt-[35px] sm:pt-[100px]" id="hero">
        <div className="flex items-center justify-center">
          <motion.div
            className="w-full"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.45, ease: "easeOut" }}
          >
            <ScrollParallax strength={0.05}>
              <span className="block text-center">
                <p className="mt-4 bg-gradient-to-br from-slate-300 to-slate-500 bg-clip-text py-4 text-center text-4xl font-medium tracking-tight text-transparent sm:mt-0 lg:text-6xl dark:drop-shadow-[4px_4px_6px_rgba(0,0,0,1)]">
                  {FULL_NAME}
                </p>
              </span>
            </ScrollParallax>
            <div className="mt-2 flex w-full flex-col items-center justify-center gap-8 sm:mt-8 md:flex-row">
              <div className="flex w-full flex-col items-center px-4 md:max-w-md">
                <h2
                  ref={descriptionRef}
                  className={`m-4 text-center font-mono text-base break-words drop-shadow-2xl sm:text-lg md:text-2xl ${animationClasses}`}
                >
                  {DESCRIPTION}
                </h2>
                <div className="flex items-center justify-center p-5">
                  <button
                    className={`${hoverEffectClasses} "relative m-4" inline-flex h-12 overflow-hidden rounded-full p-[1px] focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50 focus:outline-none`}
                  >
                    <span className="mx-2 inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-slate-950 px-3 py-1 text-sm font-medium text-white backdrop-blur-3xl">
                      <a
                        href="https://www.credly.com/users/marian-ferenc/badges"
                        target="_blank"
                        type="submit"
                        className={`m-4 mx-auto rounded px-4 py-2 text-sm font-bold text-white`}
                      >
                        Credly
                      </a>
                    </span>
                  </button>
                  <button
                    className={`${hoverEffectClasses} "relative m-4" inline-flex h-12 overflow-hidden rounded-full p-[1px] focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50 focus:outline-none`}
                  >
                    <span className="mx-2 inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-slate-950 px-3 py-1 text-sm font-medium text-white backdrop-blur-3xl">
                      <a
                        href="/Resume-Marian-Ferenc-05-2026.pdf"
                        download="Marian_Ferenc_2026-CV.pdf"
                        target="_blank"
                        type="submit"
                        className={`m-4 mx-auto rounded px-4 py-2 text-sm font-bold text-white`}
                      >
                        Download CV
                      </a>
                    </span>
                  </button>
                </div>
                <div
                  ref={iconsRef}
                  className={`mt-4 flex justify-center space-x-4 ${animationClasses}`}
                >
                  <a
                    href="https://www.linkedin.com/in/ing-marian-ferenc-slovakia/"
                    target="_blank"
                    className="h-16 w-16"
                  >
                    <Image
                      src="/linkedin-icon.png"
                      width={100}
                      height={100}
                      className={`h-16 w-16 ${hoverEffectClasses}`}
                      alt="LinkedIn link"
                    />
                  </a>
                  <a
                    href="https://medium.com/@marianferenc59"
                    target="_blank"
                    className="h-16 w-16"
                  >
                    <Image
                      src="/medium-logo-icon.png"
                      width={100}
                      height={100}
                      className={`h-16 w-16 bg-white ${hoverEffectClasses}`}
                      alt="Medium link"
                    />
                  </a>
                  <a
                    href="https://github.com/majoferenc"
                    target="_blank"
                    className="h-16 w-16"
                  >
                    <Image
                      src="/github-icon.png"
                      width={100}
                      height={100}
                      className={`h-16 w-16 ${hoverEffectClasses} rounded-full bg-black`}
                      alt="GitHub link"
                    />
                  </a>
                  <a
                    href="https://x.com/MarinFerenc"
                    target="_blank"
                    className="h-16 w-16"
                  >
                    <Image
                      src="/twitter-x-logo.png"
                      width={100}
                      height={100}
                      className={`h-16 w-16 ${hoverEffectClasses} rounded-full bg-black`}
                      alt="X link"
                    />
                  </a>
                </div>
                <div></div>
              </div>
              {/* Photo container */}
              <div className="flex items-center justify-center">
                <div className="relative h-44 w-44 overflow-hidden rounded-full border border-white/15 bg-black/20 shadow-[0_12px_40px_rgba(0,0,0,0.35)] md:h-[32rem] md:w-64 md:rounded-3xl md:border-white/10">
                  <picture className="block h-full w-full">
                    <source
                      media="(max-width: 767px)"
                      srcSet="/me-full-body-shot.jpeg"
                      type="image/jpeg"
                    />
                    {}
                    <img
                      src="/me-face-shot.jpeg"
                      alt="Portrait of Marián Ferenc"
                      width={646}
                      height={1260}
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                      className="h-full w-full object-cover object-center md:object-contain"
                    />
                  </picture>
                </div>
              </div>
            </div>
            {/* Tech Stack Section */}
            <motion.section
              id="tech-stack"
              className="py-2"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div title="Tech Stack" />

              <InfiniteTechTicker items={TECH_ITEMS} speed={30} />
            </motion.section>
            <div className="mt-2 pb-20 text-center">
              <Scroll />
            </div>
          </motion.div>
        </div>
        <div ref={bodyRef} className="render-lazy h-1/4 overflow-visible">
          <div>
            <div>
              <div className="pb-40">
                <div ref={parallaxRef}>
                  <div className="mx-auto h-60">
                    <div className="container mx-auto flex w-full flex-col items-center justify-center">
                      <div className="flex flex-col items-center justify-center">
                        <div
                          className="mt-10 transition-all duration-300 hover:outline-white"
                          id="by-the-numbers"
                        >
                          <motion.h2
                            initial={{ opacity: 0, y: 100 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{
                              delay: 0.3,
                              duration: 0.8,
                              ease: "easeInOut",
                            }}
                            className={`bg-gradient-to-br from-slate-300 to-slate-500 bg-clip-text py-4 text-center text-4xl font-medium tracking-tight text-transparent lg:text-6xl ${hoverEffectClasses}`}
                          >
                            By the numbers
                          </motion.h2>
                        </div>
                      </div>
                    </div>
                  </div>
                  <ByTheNumbersCard cards={BY_THE_NUMBERS_CARDS} />
                </div>
              </div>
            </div>
          </div>

          <HorizontalScrollCarousel />
          <div>
            <div className="bg-primary-600 min-h-[400px] rounded-tl-[10rem] rounded-br-[10rem]">
              <div className="py-8 pb-20">
                <div>
                  <div className="mx-auto bg-gradient-to-l">
                    <div className="container mx-auto flex w-full flex-col items-center justify-center">
                      <div className="flex flex-col items-center justify-center">
                        <div className="mt-10" id="experience">
                          <motion.h2
                            initial={{ opacity: 0, y: 100 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{
                              delay: 0.3,
                              duration: 0.8,
                              ease: "easeInOut",
                            }}
                            className="bg-gradient-to-br from-slate-300 to-slate-500 bg-clip-text py-4 text-center text-4xl font-medium tracking-tight text-transparent lg:text-6xl"
                          >
                            Expertise
                          </motion.h2>
                        </div>
                      </div>
                    </div>
                  </div>
                  <ExpertiseCard cards={EXPERTISE_CARDS} />
                </div>
              </div>
            </div>
          </div>
          <div>
            <div>
              <div className="container mx-auto pt-16">
                <div className="mx-auto">
                  <div className="container mx-auto flex w-full flex-col items-center justify-center">
                    <div className="flex flex-col items-center justify-center">
                      <div className="mt-10" id="certifications">
                        <motion.h2
                          initial={{ opacity: 0, y: 100 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          transition={{
                            delay: 0.3,
                            duration: 0.8,
                            ease: "easeInOut",
                          }}
                          className="bg-gradient-to-br from-slate-300 to-slate-500 bg-clip-text py-4 text-center text-4xl font-medium tracking-tight text-transparent lg:text-6xl"
                        >
                          Certifications
                        </motion.h2>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-center px-15 sm:py-16 md:py-16 lg:py-16 xl:py-8">
                  <div
                    className={`flex w-6/12 items-center justify-center pb-16 md:w-1/4 lg:w-1/4 xl:w-[10rem] xl:pb-10 ${hoverEffectClasses}`}
                  >
                    <Image
                      src="/aws_certified_sol_arch_pro.png"
                      alt="AWS Certified Solutions Architect Professional"
                      width={150}
                      height={100}
                    />
                  </div>
                  <div
                    className={`flex w-6/12 items-center justify-center pb-16 md:w-1/4 lg:w-1/4 xl:w-[10rem] xl:pb-10 ${hoverEffectClasses}`}
                  >
                    <Image
                      src="/aws_certified_ml_engineer_associate.png"
                      alt="AWS Certified Machine Learning Engineer Associate"
                      width={150}
                      height={100}
                    />
                  </div>
                  <div
                    className={`flex w-6/12 items-center justify-center pb-16 md:w-1/4 lg:w-1/4 xl:w-[10rem] xl:pb-10 ${hoverEffectClasses}`}
                  >
                    <Image
                      src="/terraform_cert.png"
                      alt="Terraform certificate"
                      width={150}
                      height={100}
                    />
                  </div>
                  <div
                    className={`flex w-6/12 items-center justify-center pb-16 md:w-1/4 lg:w-1/4 xl:w-[10rem] xl:pb-10 ${hoverEffectClasses}`}
                  >
                    <Image
                      src="/redhat_openshift_administration.png"
                      width={150}
                      height={100}
                      alt="RedHat OpenShift Administrator"
                    />
                  </div>
                  <div
                    className={`flex w-6/12 items-center justify-center pb-16 md:w-1/4 lg:w-1/4 xl:w-[10rem] xl:pb-10 ${hoverEffectClasses}`}
                  >
                    <Image
                      src="/ckad_cert.png"
                      alt="Certified Kubernetes Application Developer"
                      width={150}
                      height={100}
                    />
                  </div>
                  <div
                    className={`flex w-6/12 items-center justify-center pb-16 md:w-1/4 lg:w-1/4 xl:w-[10rem] xl:pb-10 ${hoverEffectClasses}`}
                  >
                    <Image
                      src="/oracle_java_8_prof_cert.png"
                      alt="Certified Java Professional"
                      width={150}
                      height={100}
                    />
                  </div>
                </div>
                <Parallax
                  blur={{ min: -15, max: 15 }}
                  bgImageAlt="University Degree"
                  strength={400}
                >
                  <div
                    className="mb-48 flex min-h-[300px] flex-col items-center justify-center"
                    id="education"
                  >
                    <div className="rounded-lg p-8">
                      <motion.h2
                        initial={{ opacity: 0, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: 0.4,
                          duration: 0.8,
                          ease: "easeInOut",
                        }}
                        className="bg-gradient-to-br from-slate-300 to-slate-500 bg-clip-text py-4 text-center text-4xl font-medium tracking-tight text-transparent lg:text-6xl"
                      >
                        Education
                      </motion.h2>
                      <motion.p
                        initial={{ opacity: 0, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: 0.5,
                          duration: 0.8,
                          ease: "easeInOut",
                        }}
                        className="text-shadow text-glow-white mt-20 text-center text-4xl font-medium tracking-tight"
                      >
                        Engineer&apos;s degree in Informatics from Technical
                        University of Kosice
                      </motion.p>
                    </div>
                  </div>
                </Parallax>
              </div>
            </div>
          </div>
        </div>
        <ScrollToTop />
      </div>
    </>
  );
}
