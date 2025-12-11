import { useState } from "react";

interface FloatingHelperProps {
  onQuickAction: (action: string) => void;
}

export function FloatingHelper({ onQuickAction }: FloatingHelperProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const quickActions = [
    { id: "chat", label: "Ask", icon: "💬" },
    { id: "math", label: "Quick Math", icon: "🔢" },
    { id: "story", label: "Story 3min", icon: "📖" },
  ];

  return (
    <div className="fixed bottom-4 left-4 z-50">
      {isExpanded && (
        <div className="mb-3 space-y-2 animate-fade-in">
          {quickActions.map((action) => (
            <button
              key={action.id}
              onClick={() => {
                onQuickAction(action.id);
                setIsExpanded(false);
              }}
              className="flex items-center gap-2 bg-white shadow-lg rounded-full px-4 py-2 hover:shadow-xl transition-all transform hover:scale-105"
            >
              <span className="text-lg">{action.icon}</span>
              <span className="text-sm font-medium text-gray-700">{action.label}</span>
            </button>
          ))}
        </div>
      )}

      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`w-12 h-12 bg-primary rounded-full shadow-lg flex items-center justify-center transition-all transform hover:scale-110 ${
          isExpanded ? 'rotate-45' : 'hover:rotate-12'
        }`}
        style={{ width: '48px', height: '48px' }}
        aria-label="Open quick helper menu"
      >
        {isExpanded ? (
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
            <span className="text-primary font-bold text-sm">K</span>
          </div>
        )}
      </button>
    </div>
  );
}
