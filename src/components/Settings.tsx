interface SettingsProps {
  onBack: () => void;
}

export function Settings({ onBack }: SettingsProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm p-4">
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
          <h1 className="text-xl font-bold text-gray-800">Settings & Safety</h1>
        </div>
      </header>

      <div className="p-4 space-y-6">
        {/* Privacy Controls */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-4">Privacy Controls</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div>
                <h4 className="font-medium text-gray-800">High Contrast Mode</h4>
                <p className="text-sm text-gray-600">Improve visibility for better accessibility</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div>
                <h4 className="font-medium text-gray-800">Text-to-Speech</h4>
                <p className="text-sm text-gray-600">Read all chat responses aloud</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          </div>
        </div>

        {/* Content Filter */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-4">Content Filter</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Filter Level
              </label>
              <div className="space-y-2">
                <label className="flex items-center gap-3">
                  <input type="radio" name="filter" value="strict" className="text-primary" defaultChecked />
                  <div>
                    <div className="font-medium text-gray-800">Strict</div>
                    <div className="text-sm text-gray-600">Maximum safety, limited content</div>
                  </div>
                </label>
                <label className="flex items-center gap-3">
                  <input type="radio" name="filter" value="moderate" className="text-primary" />
                  <div>
                    <div className="font-medium text-gray-800">Moderate</div>
                    <div className="text-sm text-gray-600">Balanced safety and learning</div>
                  </div>
                </label>
                <label className="flex items-center gap-3">
                  <input type="radio" name="filter" value="open" className="text-primary" />
                  <div>
                    <div className="font-medium text-gray-800">Open</div>
                    <div className="text-sm text-gray-600">More content, parental supervision recommended</div>
                  </div>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Voice Settings */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-4">Voice Settings</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Voice Type
              </label>
              <select className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20">
                <option>Friendly (Recommended)</option>
                <option>Neutral</option>
                <option>Cheerful</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Speech Speed
              </label>
              <input
                type="range"
                min="0.5"
                max="2"
                step="0.1"
                defaultValue="1"
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Slow</span>
                <span>Normal</span>
                <span>Fast</span>
              </div>
            </div>
          </div>
        </div>

        {/* Data Management */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-4">Data Management</h3>
          <div className="space-y-3">
            <button className="w-full p-4 bg-blue-50 rounded-xl text-left hover:bg-blue-100 transition-colors">
              <div className="font-medium text-blue-800">📊 Export Activity Data</div>
              <div className="text-sm text-blue-600">Download all learning activity data</div>
            </button>
            <button className="w-full p-4 bg-yellow-50 rounded-xl text-left hover:bg-yellow-100 transition-colors">
              <div className="font-medium text-yellow-800">🗑️ Clear Chat History</div>
              <div className="text-sm text-yellow-600">Remove all conversation history</div>
            </button>
            <button className="w-full p-4 bg-red-50 rounded-xl text-left hover:bg-red-100 transition-colors">
              <div className="font-medium text-red-800">❌ Delete Account</div>
              <div className="text-sm text-red-600">Permanently remove all data</div>
            </button>
          </div>
        </div>

        {/* Compliance Information */}
        <div className="bg-blue-50 p-6 rounded-2xl">
          <div className="flex items-start gap-3">
            <div className="text-blue-500 text-2xl">🛡️</div>
            <div>
              <h3 className="font-bold text-blue-800 mb-2">Privacy & Compliance</h3>
              <p className="text-sm text-blue-700 mb-3">
                KidsAi is fully compliant with COPPA (Children's Online Privacy Protection Act) and GDPR regulations. 
                We prioritize your child's safety and privacy above all else.
              </p>
              <div className="space-y-2">
                <button className="block text-sm text-blue-600 underline hover:text-blue-800">
                  Read our Privacy Policy
                </button>
                <button className="block text-sm text-blue-600 underline hover:text-blue-800">
                  View COPPA Compliance Details
                </button>
                <button className="block text-sm text-blue-600 underline hover:text-blue-800">
                  Contact Privacy Officer
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Emergency Contacts */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-4">Emergency & Support</h3>
          <div className="space-y-3">
            <button className="w-full p-4 bg-green-50 rounded-xl text-left hover:bg-green-100 transition-colors">
              <div className="font-medium text-green-800">📞 Contact Support</div>
              <div className="text-sm text-green-600">Get help with technical issues</div>
            </button>
            <button className="w-full p-4 bg-purple-50 rounded-xl text-left hover:bg-purple-100 transition-colors">
              <div className="font-medium text-purple-800">📚 Help Center</div>
              <div className="text-sm text-purple-600">Browse frequently asked questions</div>
            </button>
            <button className="w-full p-4 bg-orange-50 rounded-xl text-left hover:bg-orange-100 transition-colors">
              <div className="font-medium text-orange-800">🚨 Report Issue</div>
              <div className="text-sm text-orange-600">Report inappropriate content or behavior</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
