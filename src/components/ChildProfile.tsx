import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";

interface ChildProfileProps {
  childId: string | null;
  onBack: () => void;
}

export function ChildProfile({ childId, onBack }: ChildProfileProps) {
  const child = useQuery(api.children.getChild, childId ? { childId: childId as Id<"children"> } : "skip");

  if (!child) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-yellow-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  const progressPercentage = Math.min((child.progress.todayMinutes / child.screenTimeLimit) * 100, 100);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-yellow-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Go back"
          >
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-xl font-bold text-gray-800">{child.name}'s Profile</h1>
        </div>
      </header>

      <div className="p-4 space-y-6">
        {/* Profile Card */}
        <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
          <div className="w-24 h-24 bg-gradient-to-br from-primary to-blue-400 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-white text-4xl">👶</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">{child.name}</h2>
          <div className="inline-flex items-center gap-2 bg-primary/10 px-3 py-1 rounded-full">
            <span className="text-primary font-medium">{child.age} years old</span>
          </div>
        </div>

        {/* Progress Ring */}
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h3 className="text-lg font-bold text-gray-800 mb-4 text-center">Today's Learning</h3>
          
          <div className="relative w-32 h-32 mx-auto mb-6">
            <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="40"
                stroke="#E5E7EB"
                strokeWidth="6"
                fill="none"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                stroke="#2B8CFF"
                strokeWidth="6"
                fill="none"
                strokeDasharray={`${progressPercentage * 2.51} 251`}
                className="transition-all duration-1000"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold text-primary">{child.progress.todayMinutes}</span>
              <span className="text-xs text-gray-600">minutes</span>
            </div>
          </div>

          <div className="text-center text-sm text-gray-600 mb-4">
            {child.screenTimeLimit - child.progress.todayMinutes} minutes left today
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-blue-50 rounded-xl">
              <div className="text-2xl font-bold text-primary">{child.progress.lessonsCompleted}</div>
              <div className="text-sm text-gray-600">Lessons Completed</div>
            </div>
            <div className="text-center p-3 bg-yellow-50 rounded-xl">
              <div className="text-2xl font-bold text-accent">{child.progress.offlineTasksCompleted}</div>
              <div className="text-sm text-gray-600">Tasks Done</div>
            </div>
          </div>
        </div>

        {/* Interests */}
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h3 className="text-lg font-bold text-gray-800 mb-4">My Interests</h3>
          <div className="grid grid-cols-2 gap-3">
            {child.interests.map((interest) => (
              <div
                key={interest}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl"
              >
                <span className="text-2xl">
                  {interest === 'Math' && '🔢'}
                  {interest === 'Stories' && '📚'}
                  {interest === 'Games' && '🎮'}
                  {interest === 'Language' && '🗣️'}
                  {interest === 'Science' && '🔬'}
                  {interest === 'Art' && '🎨'}
                </span>
                <span className="font-medium text-gray-700">{interest}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Quick Start</h3>
          <div className="grid grid-cols-2 gap-3">
            <button className="flex flex-col items-center gap-2 p-4 bg-primary/10 rounded-xl hover:bg-primary/20 transition-colors">
              <span className="text-3xl">💬</span>
              <span className="font-medium text-primary">Chat</span>
            </button>
            <button className="flex flex-col items-center gap-2 p-4 bg-green-100 rounded-xl hover:bg-green-200 transition-colors">
              <span className="text-3xl">📖</span>
              <span className="font-medium text-green-600">Storytime</span>
            </button>
            <button className="flex flex-col items-center gap-2 p-4 bg-purple-100 rounded-xl hover:bg-purple-200 transition-colors">
              <span className="text-3xl">🎮</span>
              <span className="font-medium text-purple-600">Play Game</span>
            </button>
            <button className="flex flex-col items-center gap-2 p-4 bg-orange-100 rounded-xl hover:bg-orange-200 transition-colors">
              <span className="text-3xl">📝</span>
              <span className="font-medium text-orange-600">Offline Task</span>
            </button>
          </div>
        </div>

        {/* Achievement Badges */}
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Achievements</h3>
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center p-3 bg-yellow-50 rounded-xl">
              <div className="text-2xl mb-1">🏆</div>
              <div className="text-xs font-medium text-yellow-600">First Chat</div>
            </div>
            <div className="text-center p-3 bg-blue-50 rounded-xl">
              <div className="text-2xl mb-1">📚</div>
              <div className="text-xs font-medium text-blue-600">Story Lover</div>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-xl">
              <div className="text-2xl mb-1">🎯</div>
              <div className="text-xs font-medium text-green-600">Task Master</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
