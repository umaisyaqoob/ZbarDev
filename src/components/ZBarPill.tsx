// components/ZBarPill.tsx
"use client";

import React from "react";

type PillProps = {
  label: string;
  icon?: string;
  onClick?: () => void;
};

export default function ZBarPill({ label, icon, onClick }: PillProps) {
  return (
    <button
      onClick={onClick}
      className="px-4 py-2 rounded-full bg-gray-200 text-gray-900 text-sm font-medium hover:bg-gray-300 transition hover:cursor-pointer flex items-center"
    >
      {icon && <span className="mr-1">{icon}</span>}
      {label}
    </button>
  );
}
