import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";

interface OnboardingFlowProps {
  onComplete: () => void;
}

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [step, setStep] = useState(1);
  const [childData, setChildData] = useState({
    name: "",
    age: "",
    interests: [] as string[],
    screenTimeLimit: 60, // minutes
  });

  const createChild = useMutation(api.children.createChild);

  const interests = ["Math", "Stories", "Games", "Language", "Science", "Art"];
  const ageGroups = ["3-4", "5-7", "8-10", "11+"];

  const handleInterestToggle = (interest: string) => {
    setChildData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleComplete = async () => {
    try {
      await createChild(childData);
      toast.success("Profile created successfully!");
      onComplete();
    } catch (error) {
      toast.error("Failed to create profile");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-yellow-50 p-4">
      <div className="max-w-md mx-auto">
        {/* Progress indicator */}
        <div className="flex justify-center mb-8 pt-8">
          <div className="flex gap-2">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-full transition-colors ${
                  i <= step ? 'bg-primary' : 'bg-gray-200'
                }`}
              />
            ))}
          </div>
        </div>

        {step === 1 && (
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">👶</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Add Your Child</h2>
              <p className="text-gray-600">Let's create a profile for your little learner</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Child's Name
                </label>
                <input
                  type="text"
                  value={childData.name}
                  onChange={(e) => setChildData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  placeholder="Enter your child's name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Age Group
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {ageGroups.map((age) => (
                    <button
                      key={age}
                      onClick={() => setChildData(prev => ({ ...prev, age }))}
                      className={`p-3 rounded-xl border-2 transition-all ${
                        childData.age === age
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-gray-200 text-gray-600 hover:border-gray-300'
                      }`}
                    >
                      {age} years
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setStep(2)}
                disabled={!childData.name || !childData.age}
                className="w-full bg-primary text-white py-3 rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/90 transition-colors"
              >
                Next
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">🎯</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Interests</h2>
              <p className="text-gray-600">What does {childData.name} like to learn about?</p>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-6">
              {interests.map((interest) => (
                <button
                  key={interest}
                  onClick={() => handleInterestToggle(interest)}
                  className={`p-4 rounded-xl border-2 transition-all text-left ${
                    childData.interests.includes(interest)
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-gray-200 text-gray-600 hover:border-gray-300'
                  }`}
                >
                  <div className="text-2xl mb-1">
                    {interest === 'Math' && '🔢'}
                    {interest === 'Stories' && '📚'}
                    {interest === 'Games' && '🎮'}
                    {interest === 'Language' && '🗣️'}
                    {interest === 'Science' && '🔬'}
                    {interest === 'Art' && '🎨'}
                  </div>
                  <div className="font-medium">{interest}</div>
                </button>
              ))}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep(1)}
                className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
              >
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                disabled={childData.interests.length === 0}
                className="flex-1 bg-primary text-white py-3 rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/90 transition-colors"
              >
                Next
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">⏰</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Screen Time</h2>
              <p className="text-gray-600">Set a daily limit for learning time</p>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-4">
                Daily limit: {childData.screenTimeLimit} minutes
              </label>
              <input
                type="range"
                min="15"
                max="120"
                step="15"
                value={childData.screenTimeLimit}
                onChange={(e) => setChildData(prev => ({ ...prev, screenTimeLimit: parseInt(e.target.value) }))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>15 min</span>
                <span>2 hours</span>
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-xl mb-6">
              <div className="flex items-start gap-3">
                <div className="text-blue-500 text-xl">ℹ️</div>
                <div>
                  <h3 className="font-semibold text-blue-800 mb-1">COPPA Compliance</h3>
                  <p className="text-sm text-blue-700">
                    We protect your child's privacy and follow all safety guidelines for children under 13.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep(2)}
                className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
              >
                Back
              </button>
              <button
                onClick={handleComplete}
                className="flex-1 bg-primary text-white py-3 rounded-xl font-semibold hover:bg-primary/90 transition-colors"
              >
                Create Profile
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
