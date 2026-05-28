"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import confetti from "canvas-confetti";
import { Send, Loader2, Sparkles } from "lucide-react";

// Form validation schema
const leadFormSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters."),
  companyName: z.string().optional(),
  email: z.string().email("Please specify a valid email address."),
  phone: z.string().min(8, "Please specify a valid phone number."),
  service: z.string().min(2, "Please select an interest service category."),
  budget: z.string().min(2, "Please select a budget range."),
  details: z.string().min(5, "Project details must be at least 5 characters."),
});

type LeadFormInputs = z.infer<typeof leadFormSchema>;

export default function LeadForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LeadFormInputs>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      fullName: "",
      companyName: "",
      email: "",
      phone: "",
      service: "",
      budget: "",
      details: "",
    },
  });

  const onSubmit = async (data: LeadFormInputs) => {
    setIsSubmitting(true);
    const loadingToast = toast.loading("Encrypting and transmitting lead...");

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok || result.status !== "success") {
        throw new Error(result.message || "Submission failed.");
      }

      // Success sequence
      toast.dismiss(loadingToast);
      toast.success("Lead captured! An agency manager will reach out within 24 hours.");
      
      // Fire confetti shower
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#06b6d4", "#3b82f6", "#a855f7", "#10b981"],
      });

      reset();

    } catch (error) {
      toast.dismiss(loadingToast);
      const errorMessage = error instanceof Error ? error.message : String(error);
      toast.error(errorMessage || "Transmitting error. Please contact directly on hello@hhmatrics.com");
      console.error("Lead submission client-side error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-white/5 relative overflow-hidden max-w-2xl mx-auto shadow-2xl">
      {/* Top outline cyan glow flare */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent" />

      <div className="flex items-center gap-2.5 mb-6 justify-center">
        <Sparkles className="w-5 h-5 text-cyan-400 animate-pulse" />
        <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Digital Briefing Form</span>
      </div>

      <h3 className="font-heading text-2xl font-bold tracking-tight text-slate-100 text-center mb-8">
        Start Your Project Collaboration
      </h3>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 text-left">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Full Name */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Full Name *
            </label>
            <input
              type="text"
              placeholder="Elon Musk"
              disabled={isSubmitting}
              className={`w-full px-4 py-3.5 rounded-xl bg-cyber-950/80 border text-xs font-medium text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 focus:shadow-cyan-glow transition-all duration-300 ${
                errors.fullName ? "border-red-500/50 focus:border-red-500" : "border-white/5"
              }`}
              {...register("fullName")}
            />
            {errors.fullName && (
              <span className="text-[10px] text-red-400 font-semibold">{errors.fullName.message}</span>
            )}
          </div>

          {/* Company Name */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Company Name (Optional)
            </label>
            <input
              type="text"
              placeholder="SpaceX Inc."
              disabled={isSubmitting}
              className="w-full px-4 py-3.5 rounded-xl bg-cyber-950/80 border border-white/5 text-xs font-medium text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 focus:shadow-cyan-glow transition-all duration-300"
              {...register("companyName")}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Email Address */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Email Address *
            </label>
            <input
              type="email"
              placeholder="elon@spacex.com"
              disabled={isSubmitting}
              className={`w-full px-4 py-3.5 rounded-xl bg-cyber-950/80 border text-xs font-medium text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 focus:shadow-cyan-glow transition-all duration-300 ${
                errors.email ? "border-red-500/50 focus:border-red-500" : "border-white/5"
              }`}
              {...register("email")}
            />
            {errors.email && (
              <span className="text-[10px] text-red-400 font-semibold">{errors.email.message}</span>
            )}
          </div>

          {/* Phone Number */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Phone Number *
            </label>
            <input
              type="tel"
              placeholder="+91 99999 99999"
              disabled={isSubmitting}
              className={`w-full px-4 py-3.5 rounded-xl bg-cyber-950/80 border text-xs font-medium text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 focus:shadow-cyan-glow transition-all duration-300 ${
                errors.phone ? "border-red-500/50 focus:border-red-500" : "border-white/5"
              }`}
              {...register("phone")}
            />
            {errors.phone && (
              <span className="text-[10px] text-red-400 font-semibold">{errors.phone.message}</span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Service interested in */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Interested Service *
            </label>
            <div className="relative">
              <select
                id="service-select"
                disabled={isSubmitting}
                className={`w-full px-4 py-3.5 rounded-xl bg-cyber-950/80 border text-xs font-medium text-slate-300 placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 focus:shadow-cyan-glow transition-all duration-300 appearance-none ${
                  errors.service ? "border-red-500/50 focus:border-red-500" : "border-white/5"
                }`}
                {...register("service")}
              >
                <option value="">Choose service category...</option>
                <option value="Web Development">Web Development</option>
                <option value="App Development">App Development</option>
                <option value="3D Digital Experiences">3D Experiences (WebGL)</option>
                <option value="Custom Software">Custom Software Automation</option>
                <option value="UI / UX Design">UI / UX Design Layouts</option>
                <option value="Tech Consulting">Tech Strategy & Consultation</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500 text-xs font-bold font-heading">
                ▼
              </div>
            </div>
            {errors.service && (
              <span className="text-[10px] text-red-400 font-semibold">{errors.service.message}</span>
            )}
          </div>

          {/* Budget Range */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Project Budget *
            </label>
            <div className="relative">
              <select
                disabled={isSubmitting}
                className={`w-full px-4 py-3.5 rounded-xl bg-cyber-950/80 border text-xs font-medium text-slate-300 placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 focus:shadow-cyan-glow transition-all duration-300 appearance-none ${
                  errors.budget ? "border-red-500/50 focus:border-red-500" : "border-white/5"
                }`}
                {...register("budget")}
              >
                <option value="">Select budget tier...</option>
                <option value="₹5,000 - ₹20,000">₹5,000 - ₹20,000</option>
                <option value="₹20,000 - ₹50,000">₹20,000 - ₹50,000</option>
                <option value="₹50,000 - ₹1,00,000">₹50,000 - ₹1,00,000</option>
                <option value="₹1,00,000+">₹1,00,000+ (Premium Custom)</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500 text-xs font-bold font-heading">
                ▼
              </div>
            </div>
            {errors.budget && (
              <span className="text-[10px] text-red-400 font-semibold">{errors.budget.message}</span>
            )}
          </div>
        </div>

        {/* Project Details */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Project Details & Description *
          </label>
          <textarea
            id="details-textarea"
            rows={4}
            disabled={isSubmitting}
            placeholder="Tell us about your business goals, required pages, third-party APIs, timeline targets, etc."
            className={`w-full px-4 py-3.5 rounded-xl bg-cyber-950/80 border text-xs font-medium text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 focus:shadow-cyan-glow transition-all duration-300 resize-none ${
              errors.details ? "border-red-500/50 focus:border-red-500" : "border-white/5"
            }`}
            {...register("details")}
          />
          {errors.details && (
            <span className="text-[10px] text-red-400 font-semibold">{errors.details.message}</span>
          )}
        </div>

        {/* Actions Layout */}
        <div className="flex flex-col sm:flex-row gap-4 mt-6 w-full">
          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex-[2] py-4 rounded-2xl font-bold tracking-widest uppercase btn-cyber-primary flex items-center justify-center gap-2 group transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none text-xs"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Transmitting...
              </>
            ) : (
              <>
                Send Project Briefing
                <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </>
            )}
          </button>

          {/* Reset Button */}
          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => {
              reset();
              toast.success("Briefing form cleared.");
            }}
            className="flex-1 py-4 rounded-2xl font-bold tracking-widest uppercase bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 text-slate-300 hover:text-slate-100 flex items-center justify-center gap-2 transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none text-xs"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}
