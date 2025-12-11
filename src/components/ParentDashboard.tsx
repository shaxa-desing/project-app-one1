import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useState } from "react";

type Screen = 
  | "splash"
  | "onboarding" 
  | "child-dashboard"
  | "parent-dashboard"
  | "chat"
  | "child-profile"
  | "settings";

interface ParentDashboardProps {
  onNavigate: (screen: Screen) => void;
  onSwitchToChild: () => void;
}

export function ParentDashboard({ onNavigate, onSwitchToChild }: ParentDashboardProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const children = useQuery(api.children.getChildren);
  const loggedInUser = useQuery(api.auth.loggedInUser);

  const tabs = [
    { id: "overview", name: "Overview", icon: "📊" },
    { id: "activity", name: "Activity", icon: "📈" },
    { id: "controls", name: "Controls", icon: "⚙️" },
    { id: "settings", name: "Settings", icon: "🔧" },
  ];

  const mockActivities = [
    { time: "2:30 PM", activity: "Completed Math lesson", child: "Emma", icon: "🔢" },
    { time: "1:45 PM", activity: "Asked for help with reading", child: "Emma", icon: "📚" },
    { time: "12:15 PM", activity: "Finished offline task", child: "Emma", icon: "✅" },
    { time: "11:30 AM", activity: "Started story time", child: "Emma", icon: "📖" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onSwitchToChild}
              className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Switch to Child Dashboard"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div>
              <h1 className="text-xl font-bold text-gray-800">Parent Dashboard</h1>
              <p className="text-sm text-gray-600">Welcome back, {loggedInUser?.email}</p>
            </div>
          </div>
          <button
            onClick={() => onNavigate("settings")}
            className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
        </div>
      </header>

      {/* Tab Navigation */}
      <div className="bg-white border-b">
        <div className="flex overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                activeTab === tab.id
                  ? "border-primary text-primary bg-primary/5"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              <span>{tab.icon}</span>
              {tab.name}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4">
        {activeTab === "overview" && (
          <div className="space-y-6">
            {/* Children Cards */}
            <div className="grid gap-4">
              {children?.map((child) => (
                <div key={child._id} className="bg-white rounded-2xl p-6 shadow-sm">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-white text-xl">👶</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800">{child.name}</h3>
                      <p className="text-sm text-gray-600">{child.age} years old</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center p-3 bg-blue-50 rounded-xl">
                      <div className="text-lg font-bold text-primary">{child.progress.todayMinutes}m</div>
                      <div className="text-xs text-gray-600">Screen Time</div>
                    </div>
                    <div className="text-center p-3 bg-green-50 rounded-xl">
                      <div className="text-lg font-bold text-green-600">{child.progress.lessonsCompleted}</div>
                      <div className="text-xs text-gray-600">Lessons</div>
                    </div>
                    <div className="text-center p-3 bg-yellow-50 rounded-xl">
                      <div className="text-lg font-bold text-yellow-600">{child.progress.offlineTasksCompleted}</div>
                      <div className="text-xs text-gray-600">Tasks</div>
                    </div>
                  </div>

                  <div className="mt-4 bg-gray-100 rounded-full h-2">
                    <div
                      className="bg-primary rounded-full h-2 transition-all duration-500"
                      style={{
                        width: `${Math.min((child.progress.todayMinutes / child.screenTimeLimit) * 100, 100)}%`
                      }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-gray-600 mt-1">
                    <span>{child.progress.todayMinutes} min used</span>
                    <span>{child.screenTimeLimit} min limit</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">🎯</span>
                  <h3 className="font-bold text-gray-800">Today's Goals</h3>
                </div>
                <p className="text-2xl font-bold text-primary">3/5</p>
                <p className="text-sm text-gray-600">Goals completed</p>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">🏆</span>
                  <h3 className="font-bold text-gray-800">Achievements</h3>
                </div>
                <p className="text-2xl font-bold text-accent">12</p>
                <p className="text-sm text-gray-600">Badges earned</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "activity" && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-gray-800 mb-4">Recent Activity</h3>
              <div className="space-y-4">
                {mockActivities.map((activity, index) => (
                  <div key={index} className="flex items-center gap-4 p-3 bg-gray-50 rounded-xl">
                    <span className="text-2xl">{activity.icon}</span>
                    <div className="flex-1">
                      <p className="font-medium text-gray-800">{activity.activity}</p>
                      <p className="text-sm text-gray-600">{activity.child} • {activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "controls" && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-gray-800 mb-4">Parental Controls</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div>
                    <h4 className="font-medium text-gray-800">Content Filter</h4>
                    <p className="text-sm text-gray-600">Control what content is accessible</p>
                  </div>
                  <select className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20">
                    <option>Strict</option>
                    <option>Moderate</option>
                    <option>Open</option>
                  </select>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div>
                    <h4 className="font-medium text-gray-800">Approval Required</h4>
                    <p className="text-sm text-gray-600">Require approval for new activities</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div>
                    <h4 className="font-medium text-gray-800">Block Categories</h4>
                    <p className="text-sm text-gray-600">Temporarily disable certain topics</p>
                  </div>
                  <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                    Manage
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-gray-800 mb-4">Schedule Offline Tasks</h3>
              <div className="space-y-3">
                <button className="w-full p-4 bg-blue-50 rounded-xl text-left hover:bg-blue-100 transition-colors">
                  <div className="font-medium text-blue-800">🔍 Find 3 green leaves</div>
                  <div className="text-sm text-blue-600">Nature exploration task</div>
                </button>
                <button className="w-full p-4 bg-green-50 rounded-xl text-left hover:bg-green-100 transition-colors">
                  <div className="font-medium text-green-800">🔢 Count stairs in your house</div>
                  <div className="text-sm text-green-600">Math practice task</div>
                </button>
                <button className="w-full p-4 bg-purple-50 rounded-xl text-left hover:bg-purple-100 transition-colors">
                  <div className="font-medium text-purple-800">📖 Read a book to a stuffed animal</div>
                  <div className="text-sm text-purple-600">Reading practice task</div>
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === "settings" && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-gray-800 mb-4">Notifications</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-gray-800">Help Requests</h4>
                    <p className="text-sm text-gray-600">When your child asks for help</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-gray-800">Task Completions</h4>
                    <p className="text-sm text-gray-600">When tasks are completed</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-gray-800">Screen Time Alerts</h4>
                    <p className="text-sm text-gray-600">When approaching daily limit</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-gray-800 mb-4">Privacy & Safety</h3>
              <div className="space-y-3">
                <button className="w-full p-4 bg-gray-50 rounded-xl text-left hover:bg-gray-100 transition-colors">
                  <div className="font-medium text-gray-800">📊 Export Activity Data</div>
                  <div className="text-sm text-gray-600">Download your child's learning data</div>
                </button>
                <button className="w-full p-4 bg-gray-50 rounded-xl text-left hover:bg-gray-100 transition-colors">
                  <div className="font-medium text-gray-800">🔒 Privacy Settings</div>
                  <div className="text-sm text-gray-600">Manage data collection preferences</div>
                </button>
                <button className="w-full p-4 bg-gray-50 rounded-xl text-left hover:bg-gray-100 transition-colors">
                  <div className="font-medium text-gray-800">👨‍👩‍👧‍👦 Family Account</div>
                  <div className="text-sm text-gray-600">Add or remove family members</div>
                </button>
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-xl">
              <div className="flex items-start gap-3">
                <div className="text-blue-500 text-xl">ℹ️</div>
                <div>
                  <h3 className="font-semibold text-blue-800 mb-1">Privacy Compliance</h3>
                  <p className="text-sm text-blue-700 mb-2">
                    We comply with COPPA and GDPR regulations to protect your child's privacy.
                  </p>
                  <button className="text-sm text-blue-600 underline hover:text-blue-800">
                    Learn more about our privacy practices
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
