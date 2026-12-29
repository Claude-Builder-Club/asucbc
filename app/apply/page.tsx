"use client";

import { useState, useRef, Suspense, lazy } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, Upload, X, Briefcase, Cpu, Building2, Settings, Rocket, Sparkles, Mail, RotateCcw } from "lucide-react";
import { HoldButton } from "../components/ui/hold-button";
import { RippleButton } from "../components/ui/ripple-button";

import type { Dithering as DitheringShader } from "@paper-design/shaders-react";
import PageShell from "../components/ui/PageShell";
import {
  Heading,
  Text,
  Label,
  Input,
  Container,
} from "../components/ui";

// Decoration only: if the shader can't load, render nothing so the form still works
const Dithering = lazy(() =>
  import("@paper-design/shaders-react")
    .then((mod) => ({ default: mod.Dithering }))
    .catch(() => ({ default: (() => null) as unknown as typeof DitheringShader }))
);

//Constants

const TOTAL_STEPS = 3;

const POSITIONS = [
  { id: "business",   label: "Business",   description: "Partnerships & growth strategy", icon: Briefcase },
  { id: "technology", label: "Technology", description: "Engineering & technical projects", icon: Cpu },
  { id: "industry",   label: "Industry",   description: "Industry relations & professional dev", icon: Building2 },
  { id: "operations", label: "Operations", description: "Logistics, events & coordination", icon: Settings },
  { id: "hackathon",  label: "Hackathon",  description: "Technical & non-technical roles", icon: Rocket },
] as const;

const STEPS = [
  { number: 1, label: "Personal Info" },
  { number: 2, label: "Links" },
  { number: 3, label: "Position & Resume" },
];

//Types
interface FormData {
  fullName: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  website: string;
  positions: string[];
  resume: File | null;
}

interface Errors {
  fullName?: string;
  email?: string;
  phone?: string;
  linkedin?: string;
  github?: string;
  website?: string;
  positions?: string;
  resume?: string;
}

const initial: FormData = {
  fullName: "", email: "", phone: "",
  linkedin: "", github: "", website: "",
  positions: [], resume: null,
};

//Step content variants

const slideVariants = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 60 : -60 }),
  center: { opacity: 1, x: 0 },
  exit:  (dir: number) => ({ opacity: 0, x: dir > 0 ? -60 : 60 }),
};

//Main Component

export default function ApplyPage() {
  const [isHovered, setIsHovered] = useState(false);
  const [step, setStep] = useState(1);
  const [dir, setDir] = useState(1);
  const [formData, setFormData] = useState<FormData>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const progress = ((step - 1) / TOTAL_STEPS) * 100;

  //Field helpers
  const field = (name: keyof FormData) => ({
    name,
    value: formData[name] as string,
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormData(p => ({ ...p, [name]: e.target.value }));
      setErrors(p => ({ ...p, [name]: undefined }));
    },
  });

  // Phone auto-formatter — produces (XXX) XXX-XXXX
  const phoneField = {
    name: "phone" as const,
    value: formData.phone,
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
      // Phone autofill often adds the +1 country code; drop it so it isn't read as the area code
      const digits = e.target.value.replace(/\D/g, "").replace(/^1(?=\d{10})/, "").slice(0, 10);
      let formatted = digits;
      if (digits.length > 6)       formatted = `(${digits.slice(0,3)}) ${digits.slice(3,6)}-${digits.slice(6)}`;
      else if (digits.length > 3)  formatted = `(${digits.slice(0,3)}) ${digits.slice(3)}`;
      else if (digits.length > 0)  formatted = `(${digits}`;
      setFormData(p => ({ ...p, phone: formatted }));
      setErrors(p => ({ ...p, phone: undefined }));
    },
  };

  //Validation per step
  const validateStep = (s: number): boolean => {
    const e: Errors = {};

    // Strict regex constants
    const emailRx   = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;
    const urlRx     = /^(https?:\/\/)[^\s/$.?#].[^\s]*$/i;
    const phoneDigits = formData.phone.replace(/\D/g, "");

    if (s === 1) {
      // Full name: must contain at least two words (first + last)
      const nameParts = formData.fullName.trim().split(/\s+/);
      if (nameParts.length < 2 || nameParts.some(p => p.length < 1))
        e.fullName = "Please enter your first and last name";

      // Email
      if (!formData.email.trim())                     e.email = "Required";
      else if (!emailRx.test(formData.email.trim()))  e.email = "Enter a valid email address";

      // Phone: exactly 10 digits
      if (!formData.phone.trim())     e.phone = "Required";
      else if (phoneDigits.length !== 10) e.phone = "Enter a valid 10-digit phone number";
    }

    if (s === 2) {
      // LinkedIn — required, must be a valid URL
      if (!formData.linkedin.trim())                     e.linkedin = "LinkedIn URL is required";
      else if (!urlRx.test(formData.linkedin.trim()))    e.linkedin = "Enter a valid URL (include https://)";

      // GitHub — optional, but if provided must be valid URL  
      if (formData.github.trim() && !urlRx.test(formData.github.trim()))
        e.github = "Enter a valid URL (include https://)";

      // Website — optional, but if provided must be valid URL
      if (formData.website.trim() && !urlRx.test(formData.website.trim()))
        e.website = "Enter a valid URL (include https://)";
    }

    if (s === 3) {
      if (formData.positions.length === 0) e.positions = "Select at least one position";
      if (!formData.resume) e.resume = "Resume is required";
      else if (formData.resume.size > 10 * 1024 * 1024) e.resume = "Max 10 MB";
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const goNext = () => {
    if (!validateStep(step)) return;
    if (step < TOTAL_STEPS) {
      setDir(1);
      setStep(s => s + 1);
    } else {
      handleSubmit();
    }
  };

  const goBack = () => {
    setDir(-1);
    setStep(s => s - 1);
  };

  const togglePos = (id: string) => {
    setFormData(p => {
      const cur = p.positions;
      if (cur.includes(id)) return { ...p, positions: cur.filter(x => x !== id) };
      if (cur.length >= 2) return p;
      return { ...p, positions: [...cur, id] };
    });
    setErrors(p => ({ ...p, positions: undefined }));
  };

  //Submit
  const handleSubmit = async () => {
    if (!validateStep(3)) return;
    setIsSubmitting(true);

    try {
      const body = new FormData();
      body.append("fullName", formData.fullName.trim());
      body.append("email", formData.email.trim());
      body.append("phone", formData.phone.trim());
      body.append("website", formData.website.trim());
      body.append("github", formData.github.trim());
      body.append("linkedin", formData.linkedin.trim());
      body.append("positions", JSON.stringify(formData.positions));
      if (formData.resume) body.append("resume", formData.resume);

      const res = await fetch("/api/apply", { method: "POST", body });
      if (res.ok) {
        setSubmitStatus("success");
      } else {
        const d = await res.json().catch(() => ({}));
        setErrorMsg(d.error || "Submission failed. Please try again.");
        setSubmitStatus("error");
      }
    } catch {
      setErrorMsg("Network error. Check your connection and try again.");
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const reset = () => {
    setFormData(initial);
    setErrors({});
    setSubmitStatus("idle");
    setErrorMsg("");
    setStep(1);
    setDir(1);
    if (fileRef.current) fileRef.current.value = "";
  };

  //Success screen
  if (submitStatus === "success") {
    // Confetti particle configs
    const particles = Array.from({ length: 14 }, (_, i) => ({
      id: i,
      tx: `${(Math.random() - 0.5) * 200}px`,
      ty: `${-(Math.random() * 160 + 60)}px`,
      rot: `${(Math.random() - 0.5) * 720}deg`,
      color: i % 3 === 0 ? "var(--theme-text-accent)" : i % 3 === 1 ? "#f59e0b" : "#10b981",
      size: Math.random() * 8 + 6,
      delay: Math.random() * 0.3,
    }));

    return (
      <PageShell className="justify-center">
          <div role="status" className="relative text-center max-w-lg w-full mx-auto">

            {/* Confetti burst */}
            <div className="absolute left-1/2 top-16 -translate-x-1/2 pointer-events-none">
              {particles.map((p) => (
                <motion.span
                  key={p.id}
                  className="absolute rounded-sm"
                  style={{
                    width: p.size,
                    height: p.size,
                    background: p.color,
                    left: "50%",
                    top: "50%",
                  }}
                  initial={{ x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }}
                  animate={{
                    x: p.tx,
                    y: p.ty,
                    rotate: p.rot,
                    scale: 0,
                    opacity: 0,
                  }}
                  transition={{
                    duration: 1.0,
                    delay: 0.3 + p.delay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              ))}
            </div>

            {/* Icon ring */}
            <motion.div
              initial={{ scale: 0, rotate: -15 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.1, type: "spring", stiffness: 280, damping: 18 }}
              className="relative w-24 h-24 mx-auto mb-7 short:mb-5"
            >
              {/* Pulsing outer ring */}
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{ background: "var(--theme-gradient-accent)", border: "2px solid var(--theme-text-accent)" }}
                initial={{ scale: 1, opacity: 0.6 }}
                animate={{ scale: [1, 1.25, 1], opacity: [0.6, 0, 0.6] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              />
              {/* Main circle */}
              <div
                className="relative w-full h-full rounded-full flex items-center justify-center"
                style={{ background: "var(--theme-gradient-accent)", border: "2px solid var(--theme-text-accent)" }}
              >
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.35, type: "spring", stiffness: 350, damping: 16 }}
                >
                  <CheckCircle2 className="w-11 h-11" style={{ color: "var(--theme-text-accent)" }} />
                </motion.div>
              </div>
              {/* Sparkle accents */}
              {[
                { top: "-8px", right: "-4px", delay: 0.55 },
                { bottom: "-4px", left: "-8px", delay: 0.65 },
                { top: "4px", left: "-12px", delay: 0.75 },
              ].map((s, i) => (
                <motion.div
                  key={i}
                  className="absolute"
                  style={s}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: [0, 1.2, 1], opacity: [0, 1, 0.7] }}
                  transition={{ delay: s.delay, duration: 0.5, ease: "backOut" }}
                >
                  <Sparkles className="w-4 h-4" style={{ color: "var(--theme-text-accent)" }} />
                </motion.div>
              ))}
            </motion.div>

            {/* Text content */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5, ease: "easeOut" }}
            >
              <Heading level="h2" animate={false} className="mb-3 md:!text-4xl">
                Application Submitted!
              </Heading>
              <Text variant="secondary" className="mb-2">
                Thank you for applying to join the Claude Builder Club team.
              </Text>
              <Text variant="secondary" className="mb-8 short:mb-5 text-balance">
                Applications aren&apos;t open right now, but we&apos;ll consider yours and reach out if there&apos;s a fit.
              </Text>
            </motion.div>

            {/* Info pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.45, ease: "easeOut" }}
              className="flex items-center justify-center gap-3 mb-10 short:mb-6 flex-wrap"
            >
              <div
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border"
                style={{
                  borderColor: "var(--theme-card-border)",
                  background: "var(--theme-card-bg)",
                  color: "var(--theme-text-primary)",
                  opacity: 0.75,
                }}
              >
                <Mail className="w-3 h-3" style={{ color: "var(--theme-text-accent)" }} />
                Check your email for confirmation
              </div>
            </motion.div>

            {/* Hold-to-confirm reset button */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.4, ease: "easeOut" }}
              className="flex justify-center"
            >
              <HoldButton
                onConfirm={reset}
                holdDuration={1800}
                className="min-h-[44px]"
                idleLabel={
                  <>
                    <RotateCcw className="w-4 h-4" />
                    Hold to submit another application
                  </>
                }
              />
            </motion.div>

          </div>
      </PageShell>
    );
  }

  //Main form
  return (
    <PageShell>
        <Container size="md" animate className="!px-0">

          {/*Page title with Dithering background*/}
          <div
            className="text-center mb-5 short:mb-3 xshort:mb-2 relative rounded-3xl overflow-hidden py-8 lg:py-5 short:py-3 xshort:py-2 px-4"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/*Dithering shader background*/}
            <Suspense fallback={null}>
              <div className="absolute inset-0 z-0 pointer-events-none opacity-30 dark:opacity-25 mix-blend-multiply dark:mix-blend-screen">
                <Dithering
                  colorBack="#00000000"
                  colorFront="#ff9b7a"
                  shape="warp"
                  type="4x4"
                  speed={isHovered ? 0.8 : 0.15}
                  className="size-full"
                  minPixelRatio={1}
                />
              </div>
            </Suspense>

            {/*Content*/}
            <div className="relative z-10">
              <div
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold border mb-3 short:mb-1.5 short:py-1 xshort:mb-1 xshort:py-0.5"
                style={{ borderColor: "var(--theme-text-accent)", color: "var(--theme-text-accent)", background: "var(--theme-gradient-accent)" }}
              >
                Submit anytime
              </div>
              <Heading level="h1" animate={false} className="md:!text-5xl short:!text-4xl xshort:!text-3xl">Join the Team</Heading>
              <Text variant="secondary" className="max-w-3xl mx-auto mt-2 short:mt-1 xshort:mt-0 text-balance lg:text-lg short:text-base">
                Applications aren&apos;t open right now, but you can still submit one and we&apos;ll consider you.
              </Text>
            </div>
          </div>

          <div>

            {/*Card*/}
            <div
              className="rounded-2xl border overflow-hidden"
              style={{ background: "var(--theme-card-bg)", borderColor: "var(--theme-card-border)" }}
            >
              {/*Progress header*/}
              <div className="px-4 sm:px-6 py-5 short:py-3 border-b" style={{ borderColor: "var(--theme-card-border)" }}>
                {/*Step pills*/}
                <div className="flex items-center gap-2 mb-4 short:mb-2.5">
                  {STEPS.map((s, i) => (
                    <div key={s.number} className="flex items-center gap-2 flex-1 last:flex-none">
                      <div className="flex items-center gap-2 shrink-0">
                        <div
                          className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300"
                          style={{
                            background: s.number < step ? "var(--theme-text-accent)" : s.number === step ? "var(--theme-gradient-accent)" : "transparent",
                            border: `2px solid ${s.number <= step ? "var(--theme-text-accent)" : "var(--theme-card-border)"}`,
                            color: s.number < step ? "var(--theme-card-bg)" : s.number === step ? "var(--theme-text-accent)" : "var(--theme-text-primary)",
                          }}
                        >
                          {s.number < step ? <CheckCircle2 className="w-4 h-4" /> : s.number}
                        </div>
                        <span
                          className="text-xs font-medium hidden sm:block"
                          style={{ color: s.number === step ? "var(--theme-text-accent)" : "var(--theme-text-primary)", opacity: s.number === step ? 1 : 0.5 }}
                        >
                          {s.label}
                        </span>
                      </div>
                      {i < STEPS.length - 1 && (
                        <div className="flex-1 h-px transition-all duration-500" style={{ background: step > s.number ? "var(--theme-text-accent)" : "var(--theme-card-border)" }} />
                      )}
                    </div>
                  ))}
                </div>

                {/*Progress bar*/}
                <div className="relative h-1.5 rounded-full overflow-hidden" style={{ background: "var(--theme-card-border)" }}>
                  <motion.div
                    className="absolute inset-y-0 left-0 rounded-full"
                    style={{ background: "var(--theme-text-accent)" }}
                    animate={{ width: `${progress + (100 / TOTAL_STEPS)}%` }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                  />
                </div>
                {/*The step names are hidden on phones, so spell them out here*/}
                <div className="flex justify-between mt-2 sm:hidden">
                  <Text size="xs" variant="secondary" className="font-medium">
                    Step {step} of {TOTAL_STEPS}: {STEPS[step - 1].label}
                  </Text>
                  <Text size="xs" variant="secondary">{Math.round(progress + 100 / TOTAL_STEPS)}% complete</Text>
                </div>
              </div>

              {/*Step content*/}
              <div className="px-4 sm:px-6 py-5 short:py-4 xshort:py-3 lg:min-h-[270px] short:min-h-0">
                <AnimatePresence mode="wait" custom={dir}>
                  <motion.div
                    key={step}
                    custom={dir}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  >

                    {/*Step 1: Personal Info*/}
                    {step === 1 && (
                      <div>
                        <div>
                          <Text size="sm" className="font-semibold mb-4 short:mb-2" style={{ color: "var(--theme-text-accent)" }}>
                            Tell us about yourself
                          </Text>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 xshort:gap-3">
                          <div>
                            <Label htmlFor="fullName" required>Full Name</Label>
                            <Input id="fullName" autoComplete="name" placeholder="Jane Doe" error={errors.fullName} fullWidth {...field("fullName")} />
                          </div>
                          <div>
                            <Label htmlFor="email" required>Email</Label>
                            <Input id="email" type="email" autoComplete="email" placeholder="jane@asu.edu" error={errors.email} fullWidth {...field("email")} />
                          </div>
                          <div className="sm:col-span-2">
                            <Label htmlFor="phone" required>Phone Number</Label>
                            <Input id="phone" type="tel" autoComplete="tel" placeholder="(555) 555-5555" error={errors.phone} fullWidth {...phoneField} />
                          </div>
                        </div>
                      </div>
                    )}

                    {/*Step 2: Links*/}
                    {step === 2 && (
                      <div>
                        <div>
                          <Text size="sm" className="font-semibold mb-4 short:mb-2" style={{ color: "var(--theme-text-accent)" }}>
                            Your online presence
                          </Text>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 xshort:gap-3">
                          <div className="lg:col-span-2">
                            <Label htmlFor="linkedin" required>LinkedIn Profile</Label>
                            <Input id="linkedin" type="url" placeholder="https://linkedin.com/in/janedoe" error={errors.linkedin} fullWidth {...field("linkedin")} />
                          </div>
                          <div>
                            <Label htmlFor="github">
                              GitHub <span className="text-xs opacity-60 font-normal">(optional)</span>
                            </Label>
                            <Input id="github" type="url" placeholder="https://github.com/janedoe" error={errors.github} fullWidth {...field("github")} />
                          </div>
                          <div>
                            <Label htmlFor="website">
                              Personal Website <span className="text-xs opacity-60 font-normal">(optional)</span>
                            </Label>
                            <Input id="website" type="url" autoComplete="url" placeholder="https://janedoe.dev" error={errors.website} fullWidth {...field("website")} />
                          </div>
                        </div>
                      </div>
                    )}

                    {/*Step 3: Position + Resume*/}
                    {step === 3 && (
                      <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-6 short:gap-5">

                        {/*Positions*/}
                        <div>
                          <div className="flex items-center justify-between mb-3 short:mb-2">
                            <Text size="sm" className="font-semibold" style={{ color: "var(--theme-text-accent)" }}>
                              Select position(s)
                            </Text>
                            <Text size="xs" variant="secondary">{formData.positions.length}/2 selected</Text>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {POSITIONS.map(pos => {
                              const Icon = pos.icon;
                              const selected = formData.positions.includes(pos.id);
                              const disabled = !selected && formData.positions.length >= 2;
                              return (
                                <button
                                  key={pos.id}
                                  type="button"
                                  aria-pressed={selected}
                                  disabled={disabled}
                                  onClick={() => togglePos(pos.id)}
                                  className={[
                                    "relative flex items-center gap-3 p-3 xshort:py-2 rounded-xl border text-left transition-all duration-200",
                                    selected ? "shadow-sm" : disabled ? "opacity-40 cursor-not-allowed" : "hover:scale-[1.02]",
                                  ].join(" ")}
                                  style={{
                                    borderColor: selected ? "var(--theme-text-accent)" : "var(--theme-card-border)",
                                    background: selected ? "var(--theme-gradient-accent)" : "transparent",
                                  }}
                                >
                                  <div
                                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                                    style={{ background: selected ? "var(--theme-text-accent)" : "var(--theme-card-border)" }}
                                  >
                                    <Icon className="w-4 h-4" style={{ color: selected ? "var(--theme-card-bg)" : "var(--theme-text-primary)" }} />
                                  </div>
                                  <div className="min-w-0">
                                    <p className="text-sm font-semibold" style={{ color: "var(--theme-text-primary)" }}>{pos.label}</p>
                                    <p className="text-xs" style={{ color: "var(--theme-text-primary)", opacity: 0.7 }}>{pos.description}</p>
                                  </div>
                                  {selected && (
                                    <CheckCircle2 className="absolute top-2 right-2 w-4 h-4" style={{ color: "var(--theme-text-accent)" }} />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                          {errors.positions && (
                            <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="mt-2 text-xs text-red-600 dark:text-red-400">
                              {errors.positions}
                            </motion.p>
                          )}
                        </div>

                        {/*Resume upload*/}
                        <div className="flex flex-col">
                          <Label htmlFor="resume" required>Resume</Label>
                          <input ref={fileRef} type="file" accept=".pdf,.doc,.docx" onChange={e => {
                            const f = e.target.files?.[0] ?? null;
                            setFormData(p => ({ ...p, resume: f }));
                            setErrors(p => ({ ...p, resume: undefined }));
                          }} className="hidden" id="resume" />
                          <div className="relative mt-1 lg:flex-1 flex">
                            <button
                              type="button"
                              onClick={() => fileRef.current?.click()}
                              className={[
                                "w-full min-w-0 flex items-center justify-center gap-3 rounded-xl border-2 border-dashed cursor-pointer transition-all duration-200",
                                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-text-accent)]",
                                formData.resume ? "p-4 pr-14 text-left hover:opacity-80" : "p-6 short:p-4 flex-col text-center hover:scale-[1.01]",
                              ].join(" ")}
                              style={{
                                borderColor: formData.resume ? "var(--theme-text-accent)" : errors.resume ? "rgb(239 68 68 / 0.5)" : "var(--theme-card-border)",
                                background: formData.resume ? "var(--theme-gradient-accent)" : "transparent",
                              }}
                            >
                              {formData.resume ? (
                                <>
                                  <span className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ background: "var(--theme-text-accent)" }}>
                                    <Upload className="w-5 h-5" style={{ color: "var(--theme-card-bg)" }} />
                                  </span>
                                  <span className="flex-1 min-w-0">
                                    <span className="block text-sm font-semibold break-words line-clamp-2" style={{ color: "var(--theme-text-accent)" }}>{formData.resume.name}</span>
                                    <span className="block text-xs" style={{ color: "var(--theme-text-primary)", opacity: 0.7 }}>{(formData.resume.size / (1024 * 1024)).toFixed(2)} MB · Change file</span>
                                  </span>
                                </>
                              ) : (
                                <>
                                  <span className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "var(--theme-card-border)" }}>
                                    <Upload className="w-5 h-5" style={{ color: "var(--theme-text-primary)", opacity: 0.5 }} />
                                  </span>
                                  <span>
                                    <span className="block text-sm font-medium" style={{ color: "var(--theme-text-primary)" }}>Upload your resume</span>
                                    <span className="block text-xs mt-0.5" style={{ color: "var(--theme-text-primary)", opacity: 0.7 }}>PDF or DOCX · max 10 MB</span>
                                  </span>
                                </>
                              )}
                            </button>
                            {formData.resume && (
                              <button
                                type="button"
                                aria-label={`Remove ${formData.resume.name}`}
                                onClick={() => { setFormData(p => ({ ...p, resume: null })); if (fileRef.current) fileRef.current.value = ""; }}
                                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-full hover:opacity-70"
                              >
                                <span className="p-1.5 rounded-full" style={{ background: "var(--theme-text-accent)" }}>
                                  <X className="w-3.5 h-3.5" style={{ color: "var(--theme-card-bg)" }} />
                                </span>
                              </button>
                            )}
                          </div>
                          {errors.resume && (
                            <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                              {errors.resume}
                            </motion.p>
                          )}
                        </div>
                      </div>
                    )}

                  </motion.div>
                </AnimatePresence>
              </div>

              {/*Footer / Navigation*/}
              <div
                className="px-4 sm:px-6 py-3 xshort:py-2 border-t flex flex-wrap items-center justify-between gap-3"
                style={{ borderColor: "var(--theme-card-border)", background: "var(--theme-card-gradient-end)" }}
              >
                {submitStatus === "error" && (
                  <p role="alert" className="w-full text-sm text-red-600 dark:text-red-400">{errorMsg}</p>
                )}
                <div className="min-w-0">
                  {step > 1 && (
                    <RippleButton variant="ghost" onClick={goBack} className="min-h-[44px] hover:!text-[var(--theme-text-primary)]">
                      <ArrowLeft className="w-4 h-4" /> Back
                    </RippleButton>
                  )}
                </div>

                <div className="ml-auto">
                  {/*Solid hover colour so the white hover label stays readable when the ripple doesn't run*/}
                  <RippleButton
                    onClick={goNext}
                    disabled={isSubmitting}
                    className="min-h-[44px] hover:bg-[var(--theme-text-accent)] dark:hover:!text-[var(--theme-button-text)]"
                  >
                    {step < TOTAL_STEPS ? (
                      <>{STEPS[step].label}<ArrowRight className="w-4 h-4" /></>
                    ) : isSubmitting ? (
                      <motion.span
                        animate={{ opacity: [1, 0.5, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                      >
                        Submitting…
                      </motion.span>
                    ) : (
                      "Submit Application"
                    )}
                  </RippleButton>
                </div>
              </div>
            </div>

          </div>
        </Container>
    </PageShell>
  );
}
