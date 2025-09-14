// app/home.jsx
"use client";

import ZBarChatBar from "@/components/ZBarChatBar";
import ZBarDisclaimer from "@/components/ZBarDisclaimer";
import ZBarPill from "@/components/ZBarPill";
import ZBarWorkoutDisplay from "@/components/ZBarWorkoutDisplay";

export default function Home() {
  // Pills ka array
  const pills = [
    { label: "Custom", icon: "⚙️" },
    { label: "Strength", icon: "💪" },
    { label: "Endurance", icon: "🏃" },
    { label: "Fat Loss", icon: "🔥" },
    { label: "Front Lever", icon: "🪢" },
    { label: "Muscle Up", icon: "🏋️" },
    { label: "Pistol Squat", icon: "🦵" },
    { label: "Back Lever", icon: "🔗" },
    { label: "Handstand Push Up", icon: "🤸" },
    { label: "Planche", icon: "👐" },
    { label: "V Sit", icon: "🪑" },
  ];

  const difficultyLevelPills = [
    { label: "Beginner", icon: "🥉" },
    { label: "Intermediate", icon: "🥈" },
    { label: "Advanced", icon: "🥇" },
  ];

  const workoutTypePills = [
    { label: "Random", icon: "🎲" },
    { label: "Push", icon: "💪" },
    { label: "Pull", icon: "🧲" },
    { label: "Legs", icon: "🚶‍♂️" },
    { label: "Full Body", icon: "🐬" },
  ];

  const sourcePills = [
    { label: "ZBar", icon: "🍓" },
    { label: "Website", icon: "🌐" },
    { label: "YouTube", icon: "▶️" }
  ];

  const actionPills = [
    { label: "Start", icon: "🚀" },
    { label: "Refresh", icon: "🔄" },
    { label: "Custom", icon: "⚙️" },
    { label: "Too Easy", icon: "😎" },
    { label: "Too Hard", icon: "😰" }
  ];

  return (
    <main className="min-h-screen bg-white text-gray-900 flex flex-col items-center px-4 pt-12 pb-35 max-w-3xl mx-auto">
      {/* Heading */}
      {/* <div className="text-center mb-10">
        <h1 className="text-2xl font-bold flex items-center justify-center gap-2">
          🍓 Hi! Welcome to ZBar!
        </h1>
        <p className="text-gray-600 mt-2 text-lg">
          🎯 What's your calisthenics goal today?
        </p>
      </div> */}



      {/* Pills */}
      {/* <div className="flex flex-wrap gap-3 justify-center mb-18 px-8 max-w-3xl fixed bottom-18">
        {pills.map((pill, idx) => (
          <ZBarPill key={idx} label={pill.label} icon={pill.icon} />
        ))}
      </div> */}



      <ZBarWorkoutDisplay />



      {/* Chat bar & Disclaimer */}
      <ZBarChatBar
        onSend={(text: string) => console.log("send", text)}
        onAttach={(file: File) => console.log("attached", file)}
        onOpenSidebar={() => console.log("sidebar opened")}
      />
      <ZBarDisclaimer />
    </main>
  );
}
