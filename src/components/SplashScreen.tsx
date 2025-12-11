import { useEffect, useState } from "react";

export function SplashScreen() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimate(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-accent flex items-center justify-center">
      <div className="text-center">
        <div 
          className={`transition-all duration-600 ${
            animate ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
          }`}
          style={{ 
            transform: animate ? 'translateY(0)' : 'translateY(20px)',
            animation: animate ? 'bounce 0.6s ease-out' : 'none'
          }}
        >
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-2xl">K</span>
            </div>
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">KidsAi</h1>
          <p className="text-white/80 text-sm">Your child's gentle AI tutor</p>
        </div>
      </div>
    </div>
  );
}
