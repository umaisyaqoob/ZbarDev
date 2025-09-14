// components/ZBarWorkoutDisplay.jsx
"use client";

import React from 'react';

export default function ZBarWorkoutDisplay({ 
  workoutTitle = "ZBar Beginner Push Planche Workout!",
  sourceTag = "ZBar",
  knightsText = "Knights of Tri-donia",
  warmUpTitle = "Warm Up"
}) {
  
  // Warm up exercises array
  const warmUpExercises = [
    { emoji: "🏃", text: "Arm, Wrist & Shoulder Circles - 30 sec" },
    { emoji: "🤸", text: "Wrist Rolls + Flexion/Extension Stretch - 30 sec" },
    { emoji: "🔥", text: "Active Bar Hang (Scapula Engaged) - 30 sec" },
    { emoji: "💪", text: "Dip Hold - 30 sec on dip bars or parallettes" },
    { emoji: "🤲", text: "Wall/Free Handstand Hold - 30 sec" }
  ];

  // Main exercises array
  const mainExercises = [
    { emoji: "🤸", text: "Wall Planche Lean - 3 sets of 10-15 sec", description: "Builds shoulder strength by getting used to the lean." },
    { emoji: "🐸", text: "Frog Stand - 3 sets, hold up to 30 sec", description: "Great for wrist, shoulder & core balance." },
    { emoji: "🦆", text: "Tuck Planche Push-Ups - 3 sets of 5-8 reps", description: "Builds triceps & shoulder strength in a tucked planche." },
    { emoji: "💪", text: "Pseudo Planche Push-Ups - 3 sets of 6-10 reps", description: "Activates front delts, essential for planche control." },
    { emoji: "🏋️", text: "Planche Leans on Parallettes - 3 sets of 10-15 sec", description: "Enhances shoulder & forearm strength with greater lean." }
  ];

  // Refresh pills
  const refreshPills = [
    { label: "Start", icon: "🚀" },
    { label: "Refresh", icon: "🔄" },
    { label: "Custom", icon: "⚙️" },
    { label: "Too Easy", icon: "😎" },
    { label: "Too Hard", icon: "😰" }
  ];

  return (
    <div className="bg-white p-6 w-full mx-auto">
      {/* Header with source tag */}
      <div className="flex items-center gap-2 mb-4">
        <span className="bg-black text-white px-3 py-1 rounded-full text-sm font-medium">
          🏋️ {sourceTag}
        </span>
      </div>

      {/* Main title */}
      <div className="mb-4">
        <p className="text-lg text-gray-600 mb-1">
          🔥 Here's a <span className="font-semibold">{workoutTitle}</span>
        </p>
        <p className="text-lg text-gray-500">
          ⚔️ {knightsText}
        </p>
      </div>

      {/* Warm Up Section */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-700 mb-3 flex items-center gap-1">
          🔥 {warmUpTitle}
        </h1>
        <ol className="space-y-2">
          {warmUpExercises.map((exercise, index) => (
            <li key={index} className="text-lg text-gray-600 flex items-start gap-2">
              <span className="font-semibold text-gray-800">{index + 1}.</span>
              <span>{exercise.emoji} {exercise.text}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* Exercises Section */}
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-gray-700 mb-3 flex items-center gap-1">
          💪 Exercises
        </h2>
        <ol className="space-y-3">
          {mainExercises.map((exercise, index) => (
            <li key={index} className="text-xs text-gray-600">
              <div className="text-lg flex items-start gap-2">
                <span className="font-semibold text-gray-800">{index + 1}.</span>
                <div>
                  <p className="text-gray font-semibold">
                    {exercise.emoji} {exercise.text}
                  </p>
                  <p className="text-gray-500 mt-1 ml-4">
                    {exercise.description}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* Action Pills */}
      <div className="flex flex-wrap gap-2 justify-center">
        {refreshPills.map((pill, index) => (
          <button
            key={index}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              pill.label === 'Start' 
                ? 'bg-red-500 text-white hover:bg-red-600' 
                : pill.label === 'Refresh'
                ? 'bg-blue-400 text-white hover:bg-blue-500'
                : 'bg-orange-400 text-white hover:bg-orange-500'
            }`}
          >
            {pill.icon} {pill.label}
          </button>
        ))}
      </div>
    </div>
  );
}