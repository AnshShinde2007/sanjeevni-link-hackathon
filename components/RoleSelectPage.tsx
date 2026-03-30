"use client";

import { useState } from "react";
import { ShieldCheck, HeartPulse, Users, Stethoscope } from "lucide-react";

const roles = [
  {
    icon: HeartPulse,
    title: "Patient",
    description: "Track your recovery, log symptoms & manage medications",
  },
  {
    icon: Users,
    title: "Caregiver",
    description: "Monitor patient progress & receive real-time alerts",
  },
  {
    icon: Stethoscope,
    title: "Doctor",
    description: "Manage recovery plans & monitor multiple patients",
  },
];

export const RoleSelectPage = () => {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: "#f5f5f0" }}
    >
      {/* Top green hero section */}
      <div
        className="flex flex-col items-center justify-center pt-20 pb-32 px-4 text-white text-center"
        style={{
          background: "linear-gradient(135deg, #2bb89a 0%, #1a9e82 100%)",
        }}
      >
        {/* Logo + Title */}
        <div className="flex items-center gap-3 mb-4">
          <ShieldCheck className="size-8" strokeWidth={2} />
          <h1 className="text-3xl font-bold tracking-tight">
            Sanjeevani Recover+
          </h1>
        </div>

        {/* Subtitle */}
        <p className="text-white/85 text-base max-w-sm leading-relaxed">
          Your digital companion for post-hospital recovery — personalized
          plans, smart monitoring & seamless care coordination.
        </p>
      </div>

      {/* Role cards — overlapping the hero */}
      <div className="flex flex-col items-center px-4 -mt-16 pb-12 gap-3 z-10">
        {roles.map(({ icon: Icon, title, description }) => (
          <button
            key={title}
            onClick={() => setSelected(title)}
            className="w-full max-w-md text-left group"
          >
            <div
              className="flex items-center gap-4 bg-white rounded-2xl px-5 py-4 transition-all duration-200 group-hover:scale-[1.02] group-hover:shadow-lg"
              style={{
                boxShadow:
                  selected === title
                    ? "0 0 0 2px #2bb89a, 0 4px 20px rgba(0,0,0,0.08)"
                    : "0 2px 16px rgba(0,0,0,0.07)",
                border:
                  selected === title
                    ? "2px solid #2bb89a"
                    : "2px solid transparent",
              }}
            >
              {/* Icon bubble */}
              <div
                className="flex items-center justify-center rounded-xl size-12 shrink-0 transition-colors duration-200 group-hover:bg-[#2bb89a]"
                style={{ background: "#e6f7f3" }}
              >
                <Icon
                  className="size-5 transition-colors duration-200 group-hover:text-white"
                  style={{ color: "#2bb89a" }}
                  strokeWidth={1.8}
                />
              </div>

              {/* Text */}
              <div>
                <p className="font-semibold text-gray-800 text-base transition-colors duration-200 group-hover:text-[#2bb89a]">
                  {title}
                </p>
                <p className="text-gray-400 text-sm mt-0.5">{description}</p>
              </div>

              {/* Arrow indicator on hover */}
              <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M7 10h6M10 7l3 3-3 3"
                    stroke="#2bb89a"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-auto pb-8 text-center text-sm text-gray-400 flex items-center justify-center gap-1">
        Built for better recovery outcomes
        <HeartPulse className="size-4" style={{ color: "#2bb89a" }} />
      </div>
    </div>
  );
};
