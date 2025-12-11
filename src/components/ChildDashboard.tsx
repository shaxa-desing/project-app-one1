import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";

type Screen = 
  | "splash"
  | "onboarding" 
  | "child-dashboard"
  | "parent-dashboard"
  | "chat"
  | "child-profile"
  | "settings";

interface ChildDashboardProps {
  childId: string | null;
  onNavigate: (screen: Screen, data?: any) => void;
  onSwitchToParent: () => void;
}

export function ChildDashboard({ childId, onNavigate, onSwitchToParent }: ChildDashboardProps) {
  const child = useQuery(api.children.getChild, childId ? { childId: childId as Id<"children"> } : "skip");

  if (!child) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-yellow-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  const progressPercentage = Math.min((child.progress.todayMinutes / child.screenTimeLimit) * 100, 100);

  const categories = [
    { name: "Math", icon: "🔢", color: "bg-blue-100 text-blue-600" },
    { name: "Reading", icon: "📚", color: "bg-green-100 text-green-600" },
    { name: "Manners", icon: "🤝", color: "bg-purple-100 text-purple-600" },
    { name: "Games", icon: "🎮", color: "bg-orange-100 text-orange-600" },
    { name: "Story", icon: "📖", color: "bg-pink-100 text-pink-600" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-yellow-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <span className="text-white font-bold">👶</span>
            </div>
            <div>
              <h1 className="font-bold text-gray-800">Hi, {child.name}!</h1>
              <p className="text-sm text-gray-600">Ready to learn?</p>
            </div>
          </div>
          <button
            onClick={onSwitchToParent}
            className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Switch to Parent Dashboard"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </button>
        </div>
      </header>

      <div className="p-4 space-y-6">
        {/* Progress Card */}
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-800">Today's Progress</h2>
            <span className="text-sm text-gray-600">{child.progress.todayMinutes} min</span>
          </div>
          
          <div className="relative w-24 h-24 mx-auto mb-4">
            <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="40"
                stroke="#E5E7EB"
                strokeWidth="8"
                fill="none"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                stroke="#2B8CFF"
                strokeWidth="8"
                fill="none"
                strokeDasharray={`${progressPercentage * 2.51} 251`}
                className="transition-all duration-500"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xl font-bold text-primary">{Math.round(progressPercentage)}%</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-primary">{child.progress.lessonsCompleted}</div>
              <div className="text-sm text-gray-600">Lessons</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-accent">{child.progress.offlineTasksCompleted}</div>
              <div className="text-sm text-gray-600">Tasks</div>
            </div>
          </div>
        </div>

        {/* Hero Card */}
        <div className="bg-gradient-to-r from-primary to-blue-400 rounded-2xl p-6 text-white shadow-lg">
          <h2 className="text-2xl font-bold mb-2">Hello {child.name}!</h2>
          <p className="text-blue-100 mb-4">What do you want to learn today?</p>
          <button
            onClick={() => onNavigate("child-profile")}
            className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-xl text-sm font-medium hover:bg-white/30 transition-colors"
          >
            View Profile
          </button>
        </div>

        {/* Category Buttons */}
        <div className="grid grid-cols-2 gap-4">
          {categories.map((category) => (
            <button
              key={category.name}
              onClick={() => onNavigate("chat", { category: category.name })}
              className={`${category.color} p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105 active:scale-95`}
            >
              <div className="text-3xl mb-2">{category.icon}</div>
              <div className="font-bold text-lg">{category.name}</div>
            </button>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h3 className="font-bold text-gray-800 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
              <span className="text-2xl">📖</span>
              <span className="font-medium text-gray-700">Storytime</span>
            </button>
            <button className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
              <span className="text-2xl">🎯</span>
              <span className="font-medium text-gray-700">Play Game</span>
            </button>
            <button className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
              <span className="text-2xl">📝</span>
              <span className="font-medium text-gray-700">Offline Task</span>
            </button>
            <button
              onClick={() => onNavigate("chat")}
              className="flex items-center gap-3 p-3 bg-primary/10 rounded-xl hover:bg-primary/20 transition-colors"
            >
              <span className="text-2xl">💬</span>
              <span className="font-medium text-primary">Free Chat</span>
            </button>
          </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <button
        onClick={() => onNavigate("chat")}
        className="fixed bottom-6 right-6 w-18 h-18 bg-primary rounded-full shadow-lg flex items-center justify-center hover:bg-primary/90 transition-all transform hover:scale-110 active:scale-95"
        style={{ width: '72px', height: '72px' }}
        aria-label="Talk to KidsAi button"
      >
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
        </svg>
      </button>
    </div>
  );
}
