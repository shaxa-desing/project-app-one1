import { Authenticated, Unauthenticated, useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { SignInForm } from "./SignInForm";
import { SignOutButton } from "./SignOutButton";
import { Toaster } from "sonner";
import { useState, useEffect } from "react";
import { SplashScreen } from "./components/SplashScreen";
import { OnboardingFlow } from "./components/OnboardingFlow";
import { ChildDashboard } from "./components/ChildDashboard";
import { ParentDashboard } from "./components/ParentDashboard";
import { ChatScreen } from "./components/ChatScreen";
import { ChildProfile } from "./components/ChildProfile";
import { Settings } from "./components/Settings";
import { FloatingHelper } from "./components/FloatingHelper";

type Screen = 
  | "splash"
  | "onboarding" 
  | "child-dashboard"
  | "parent-dashboard"
  | "chat"
  | "child-profile"
  | "settings";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("splash");
  const [selectedChildId, setSelectedChildId] = useState<string | null>(null);
  const [chatSessionId, setChatSessionId] = useState<string | null>(null);
  const [showSplash, setShowSplash] = useState(true);

  const loggedInUser = useQuery(api.auth.loggedInUser);
  const children = useQuery(api.children.getChildren);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
      if (loggedInUser && children && children.length > 0) {
        setCurrentScreen("child-dashboard");
        setSelectedChildId(children[0]._id);
      } else if (loggedInUser) {
        setCurrentScreen("onboarding");
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [loggedInUser, children]);

  if (showSplash) {
    return <SplashScreen />;
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case "onboarding":
        return (
          <OnboardingFlow 
            onComplete={() => {
              setCurrentScreen("child-dashboard");
            }}
          />
        );
      case "child-dashboard":
        return (
          <ChildDashboard
            childId={selectedChildId}
            onNavigate={(screen: Screen, data) => {
              setCurrentScreen(screen);
              if (data?.sessionId) setChatSessionId(data.sessionId);
            }}
            onSwitchToParent={() => setCurrentScreen("parent-dashboard")}
          />
        );
      case "parent-dashboard":
        return (
          <ParentDashboard
            onNavigate={(screen: Screen) => setCurrentScreen(screen)}
            onSwitchToChild={() => setCurrentScreen("child-dashboard")}
          />
        );
      case "chat":
        return (
          <ChatScreen
            childId={selectedChildId}
            sessionId={chatSessionId}
            onBack={() => setCurrentScreen("child-dashboard")}
          />
        );
      case "child-profile":
        return (
          <ChildProfile
            childId={selectedChildId}
            onBack={() => setCurrentScreen("child-dashboard")}
          />
        );
      case "settings":
        return (
          <Settings
            onBack={() => setCurrentScreen("parent-dashboard")}
          />
        );
      default:
        return <div>Screen not found</div>;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Unauthenticated>
        <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-yellow-50">
          <header className="sticky top-0 z-10 bg-white/90 backdrop-blur-sm h-16 flex justify-between items-center border-b shadow-sm px-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">K</span>
              </div>
              <h2 className="text-xl font-semibold text-primary">KidsAi</h2>
            </div>
          </header>
          <main className="flex-1 flex items-center justify-center p-4">
            <div className="w-full max-w-md mx-auto">
              <div className="text-center mb-8">
                <h1 className="text-4xl font-bold text-primary mb-2">Welcome to KidsAi</h1>
                <p className="text-gray-600">Your child's gentle AI tutor</p>
              </div>
              <SignInForm />
            </div>
          </main>
        </div>
      </Unauthenticated>

      <Authenticated>
        {renderScreen()}
        <FloatingHelper 
          onQuickAction={(action) => {
            if (action === "chat") {
              setCurrentScreen("chat");
            }
          }}
        />
      </Authenticated>

      <Toaster />
    </div>
  );
}
