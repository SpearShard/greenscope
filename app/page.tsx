import Image from "next/image";

export default function Home() {
  return (
    <div className="font-sans min-h-screen bg-white">
      {/* Hero Section */}
      <section className="section flex flex-col items-center justify-center min-h-[90vh] text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-[#4A90E2] to-[#2ACFCF] bg-clip-text text-transparent animate-gradient">
            Smart Glasses for Your Mind & Body
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-700 max-w-2xl mx-auto">
            Continuous health monitoring with AI-powered insights
          </p>
          
          <div className="relative w-full max-w-2xl mx-auto mb-12">
            <div className="aspect-w-16 aspect-h-9 bg-[#F5F7FA] rounded-xl flex items-center justify-center p-8">
              {/* Placeholder for smart glasses illustration */}
              <div className="relative w-full h-64">
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg width="300" height="100" viewBox="0 0 300 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
                    <path d="M50,50 L100,50 L110,40 L190,40 L200,50 L250,50" stroke="#4A90E2" strokeWidth="3" fill="none" />
                    <circle cx="50" cy="50" r="10" fill="#2ACFCF" />
                    <circle cx="250" cy="50" r="10" fill="#2ACFCF" />
                    <rect x="100" y="30" width="20" height="20" rx="2" fill="#FF6F61" opacity="0.8" />
                    <rect x="180" y="30" width="20" height="20" rx="2" fill="#FF6F61" opacity="0.8" />
                  </svg>
                </div>
                {/* Sensor Icons */}
                <div className="absolute top-0 left-1/4 transform -translate-x-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow-md">
                  <div className="w-8 h-8 rounded-full bg-[#4A90E2] flex items-center justify-center text-white text-xs font-bold">PPG</div>
                </div>
                <div className="absolute top-0 right-1/4 transform translate-x-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow-md">
                  <div className="w-8 h-8 rounded-full bg-[#2ACFCF] flex items-center justify-center text-white text-xs font-bold">EDA</div>
                </div>
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 bg-white p-2 rounded-full shadow-md">
                  <div className="w-8 h-8 rounded-full bg-[#FF6F61] flex items-center justify-center text-white text-xs font-bold">IMU</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex gap-4 items-center justify-center flex-col sm:flex-row">
            <a href="#" className="btn-primary">
              Get Early Access
            </a>
            <a href="#features" className="btn-secondary">
              View Features
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="section bg-[#F5F7FA]">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">Advanced Monitoring Features</h2>
          <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto mb-12">Our smart glasses integrate multiple sensors to provide comprehensive health monitoring in a comfortable, wearable form factor.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {/* PPG Sensor */}
            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-[#4A90E2] flex items-center justify-center text-white mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">PPG Sensor</h3>
              <p className="text-gray-600">Monitors heart rate and heart rate variability (HRV) to track cardiovascular health and stress levels.</p>
            </div>
            
            {/* EDA Sensor */}
            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-[#2ACFCF] flex items-center justify-center text-white mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">EDA Sensor</h3>
              <p className="text-gray-600">Measures electrodermal activity to detect emotional arousal and stress responses throughout your day.</p>
            </div>
            
            {/* IMU Sensor */}
            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-[#FF6F61] flex items-center justify-center text-white mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">IMU Sensor</h3>
              <p className="text-gray-600">Tracks movement patterns, posture, and activity levels to provide insights into physical behaviors.</p>
            </div>
            
            {/* Temperature Sensor */}
            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-[#4A90E2] flex items-center justify-center text-white mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Temperature Sensor</h3>
              <p className="text-gray-600">Monitors body temperature fluctuations to detect potential health issues and track circadian rhythms.</p>
            </div>
            
            {/* NoIR Camera */}
            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-[#2ACFCF] flex items-center justify-center text-white mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">NoIR Camera</h3>
              <p className="text-gray-600">Enables eye-tracking and pupillometry to assess cognitive load, attention, and fatigue levels.</p>
            </div>
            
            {/* Connectivity */}
            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-[#FF6F61] flex items-center justify-center text-white mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Bluetooth Connectivity</h3>
              <p className="text-gray-600">Seamlessly syncs with your smartphone to provide real-time data and insights through our mobile app.</p>
            </div>
          </div>
          
          <div className="mt-16 text-center">
            <a href="#app" className="btn-primary">See How It Works</a>
          </div>
        </div>
      </section>

      {/* App Walkthrough Section */}
      <section id="app" className="section">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">How It Works</h2>
          <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto mb-12">Our intuitive mobile app connects seamlessly with your smart glasses to provide real-time insights and personalized recommendations.</p>
          
          <div className="flex flex-col md:flex-row gap-8 mt-12">
            <div className="md:w-1/2">
              <div className="sticky top-24">
                <div className="bg-[#F5F7FA] p-4 rounded-xl overflow-hidden">
                  <div className="bg-white rounded-lg shadow-md p-2 mx-auto max-w-xs">
                    <div className="h-12 bg-[#4A90E2] rounded-t-lg flex items-center justify-center text-white font-bold">
                      GreenScope
                    </div>
                    <div className="p-4">
                      <div className="flex justify-between mb-4">
                        <div className="text-sm font-bold">Heart Rate</div>
                        <div className="text-sm text-[#4A90E2]">72 BPM</div>
                      </div>
                      <div className="h-24 bg-[#F5F7FA] rounded-lg mb-4 flex items-center justify-center">
                        <svg viewBox="0 0 100 30" className="w-full h-full p-2">
                          <path d="M0,15 Q10,5 20,15 T40,15 T60,15 T80,15 T100,15" stroke="#4A90E2" fill="none" strokeWidth="2" />
                        </svg>
                      </div>
                      <div className="flex justify-between mb-4">
                        <div className="text-sm font-bold">Stress Level</div>
                        <div className="text-sm text-[#2ACFCF]">Low</div>
                      </div>
                      <div className="h-8 bg-[#F5F7FA] rounded-lg mb-4 overflow-hidden">
                        <div className="h-full bg-[#2ACFCF] w-1/4 rounded-lg"></div>
                      </div>
                      <div className="flex justify-between">
                        <div className="text-sm font-bold">Activity</div>
                        <div className="text-sm text-[#FF6F61]">Sitting</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="md:w-1/2">
              <div className="space-y-12">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#4A90E2] flex items-center justify-center text-white shrink-0">
                    <span className="font-bold">1</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Real-time Dashboard</h3>
                    <p className="text-gray-600">Monitor your physiological metrics in real-time. The dashboard displays heart rate, HRV, stress levels, and current activity, with alerts for significant changes.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#2ACFCF] flex items-center justify-center text-white shrink-0">
                    <span className="font-bold">2</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Personalized Insights</h3>
                    <p className="text-gray-600">Receive AI-powered insights based on your data patterns. The app identifies trends and provides actionable recommendations to improve your mental and physical wellbeing.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#FF6F61] flex items-center justify-center text-white shrink-0">
                    <span className="font-bold">3</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Journal & Notes</h3>
                    <p className="text-gray-600">Log your mood, activities, and notes to correlate with your physiological data. This helps identify triggers and patterns affecting your wellbeing.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#4A90E2] flex items-center justify-center text-white shrink-0">
                    <span className="font-bold">4</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Data Export</h3>
                    <p className="text-gray-600">Export your health data in various formats for sharing with healthcare providers or for your personal analysis and record-keeping.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Development Roadmap Section */}
      <section id="roadmap" className="section bg-[#F5F7FA]">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">Development Roadmap</h2>
          <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto mb-12">Our phased approach to bringing GreenScope to life, from hardware prototyping to machine learning integration.</p>
          
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-[#4A90E2] hidden md:block"></div>
            
            <div className="space-y-12 relative">
              {/* Phase 1 */}
              <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 md:pr-12 md:text-right mb-4 md:mb-0">
                  <div className="bg-white p-6 rounded-xl shadow-sm inline-block">
                    <h3 className="text-xl font-bold mb-2 text-[#4A90E2]">Phase 1: Hardware Prototype</h3>
                    <p className="text-gray-600">Development of initial hardware components including PPG, EDA, and IMU sensors integrated into a wearable form factor.</p>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-full bg-[#4A90E2] flex items-center justify-center text-white z-10 relative md:absolute md:left-1/2 md:transform md:-translate-x-1/2">
                  <span className="font-bold">1</span>
                </div>
                <div className="md:w-1/2 md:pl-12 hidden md:block"></div>
              </div>
              
              {/* Phase 2 */}
              <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 md:pr-12 hidden md:block"></div>
                <div className="w-10 h-10 rounded-full bg-[#2ACFCF] flex items-center justify-center text-white z-10 relative md:absolute md:left-1/2 md:transform md:-translate-x-1/2">
                  <span className="font-bold">2</span>
                </div>
                <div className="md:w-1/2 md:pl-12 mb-4 md:mb-0">
                  <div className="bg-white p-6 rounded-xl shadow-sm inline-block">
                    <h3 className="text-xl font-bold mb-2 text-[#2ACFCF]">Phase 2: App MVP</h3>
                    <p className="text-gray-600">Development of the mobile application with basic functionality for data visualization and device pairing.</p>
                  </div>
                </div>
              </div>
              
              {/* Phase 3 */}
              <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 md:pr-12 md:text-right mb-4 md:mb-0">
                  <div className="bg-white p-6 rounded-xl shadow-sm inline-block">
                    <h3 className="text-xl font-bold mb-2 text-[#FF6F61]">Phase 3: Data Integration</h3>
                    <p className="text-gray-600">Integration of all sensor data streams with secure cloud storage and real-time synchronization.</p>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-full bg-[#FF6F61] flex items-center justify-center text-white z-10 relative md:absolute md:left-1/2 md:transform md:-translate-x-1/2">
                  <span className="font-bold">3</span>
                </div>
                <div className="md:w-1/2 md:pl-12 hidden md:block"></div>
              </div>
              
              {/* Phase 4 */}
              <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 md:pr-12 hidden md:block"></div>
                <div className="w-10 h-10 rounded-full bg-[#4A90E2] flex items-center justify-center text-white z-10 relative md:absolute md:left-1/2 md:transform md:-translate-x-1/2">
                  <span className="font-bold">4</span>
                </div>
                <div className="md:w-1/2 md:pl-12 mb-4 md:mb-0">
                  <div className="bg-white p-6 rounded-xl shadow-sm inline-block">
                    <h3 className="text-xl font-bold mb-2 text-[#4A90E2]">Phase 4: Insights Engine</h3>
                    <p className="text-gray-600">Development of rule-based analytics to provide actionable insights based on physiological data patterns.</p>
                  </div>
                </div>
              </div>
              
              {/* Phase 5 */}
              <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 md:pr-12 md:text-right mb-4 md:mb-0">
                  <div className="bg-white p-6 rounded-xl shadow-sm inline-block">
                    <h3 className="text-xl font-bold mb-2 text-[#2ACFCF]">Phase 5: Vision Integration</h3>
                    <p className="text-gray-600">Integration of NoIR camera for eye-tracking and pupillometry to assess cognitive states.</p>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-full bg-[#2ACFCF] flex items-center justify-center text-white z-10 relative md:absolute md:left-1/2 md:transform md:-translate-x-1/2">
                  <span className="font-bold">5</span>
                </div>
                <div className="md:w-1/2 md:pl-12 hidden md:block"></div>
              </div>
              
              {/* Phase 6 */}
              <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 md:pr-12 hidden md:block"></div>
                <div className="w-10 h-10 rounded-full bg-[#FF6F61] flex items-center justify-center text-white z-10 relative md:absolute md:left-1/2 md:transform md:-translate-x-1/2">
                  <span className="font-bold">6</span>
                </div>
                <div className="md:w-1/2 md:pl-12 mb-4 md:mb-0">
                  <div className="bg-white p-6 rounded-xl shadow-sm inline-block">
                    <h3 className="text-xl font-bold mb-2 text-[#FF6F61]">Phase 6: ML Integration</h3>
                    <p className="text-gray-600">Implementation of machine learning algorithms to provide personalized recommendations and predictive insights.</p>
                  </div>
                </div>
              </div>
              
              {/* Phase 7 */}
              <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 md:pr-12 md:text-right mb-4 md:mb-0">
                  <div className="bg-white p-6 rounded-xl shadow-sm inline-block">
                    <h3 className="text-xl font-bold mb-2 text-[#4A90E2]">Phase 7: Final Polish</h3>
                    <p className="text-gray-600">Refinement of hardware design, software optimization, and user experience improvements based on testing feedback.</p>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-full bg-[#4A90E2] flex items-center justify-center text-white z-10 relative md:absolute md:left-1/2 md:transform md:-translate-x-1/2">
                  <span className="font-bold">7</span>
                </div>
                <div className="md:w-1/2 md:pl-12 hidden md:block"></div>
              </div>
            </div>
          </div>
          
          <div className="mt-16 text-center">
            <a href="#join" className="btn-primary">Join Our Research Program</a>
          </div>
        </div>
      </section>

      {/* Call-to-Action Section */}
      <section id="join" className="section bg-gradient-to-r from-[#4A90E2] to-[#2ACFCF] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Join the GreenScope Journey</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            We're looking for researchers, beta testers, and collaborators to help shape the future of mental and physical wellness monitoring.
          </p>
          
          <div className="bg-white p-8 rounded-lg shadow-md max-w-md mx-auto text-gray-800">
            <h3 className="text-xl font-semibold mb-4">Stay Connected</h3>
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-left mb-1">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4A90E2]" 
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-left mb-1">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4A90E2]" 
                  placeholder="your.email@example.com"
                />
              </div>
              <div>
                <label htmlFor="interest" className="block text-sm font-medium text-left mb-1">I'm interested in</label>
                <select 
                  id="interest" 
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4A90E2]"
                >
                  <option value="">Select your interest</option>
                  <option value="research">Research Collaboration</option>
                  <option value="beta">Beta Testing</option>
                  <option value="development">Development</option>
                  <option value="investment">Investment Opportunities</option>
                  <option value="updates">General Updates</option>
                </select>
              </div>
              <button 
                type="submit" 
                className="w-full bg-gradient-to-r from-[#4A90E2] to-[#2ACFCF] text-white py-2 px-4 rounded-md hover:opacity-90 transition duration-300"
              >
                Join the Waitlist
              </button>
            </form>
            <p className="text-xs mt-4 text-gray-500">
              By signing up, you agree to receive updates about GreenScope. We respect your privacy and will never share your information.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="section bg-gray-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Logo and Tagline */}
            <div className="col-span-1 md:col-span-1">
              <h3 className="text-xl font-bold mb-4">GreenScope</h3>
              <p className="text-sm text-gray-400 mb-4">Smart Glasses for Your Mind & Body</p>
              <p className="text-xs text-gray-500">© 2023 GreenScope. All rights reserved.</p>
            </div>
            
            {/* Quick Links */}
            <div className="col-span-1">
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#features" className="text-gray-400 hover:text-white transition duration-300">Features</a></li>
                <li><a href="#app" className="text-gray-400 hover:text-white transition duration-300">App</a></li>
                <li><a href="#roadmap" className="text-gray-400 hover:text-white transition duration-300">Roadmap</a></li>
                <li><a href="#join" className="text-gray-400 hover:text-white transition duration-300">Join Us</a></li>
              </ul>
            </div>
            
            {/* Contact */}
            <div className="col-span-1">
              <h4 className="text-lg font-semibold mb-4">Contact</h4>
              <ul className="space-y-2">
                <li className="text-gray-400">Email: <a href="mailto:info@greenscope.tech" className="hover:text-white transition duration-300">info@greenscope.tech</a></li>
                <li className="text-gray-400">Location: Innovation Lab, San Francisco</li>
              </ul>
            </div>
            
            {/* Legal & Social */}
            <div className="col-span-1">
              <h4 className="text-lg font-semibold mb-4">Legal & Social</h4>
              <ul className="space-y-2 mb-4">
                <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Terms of Service</a></li>
              </ul>
              
              {/* Social Icons */}
              <div className="flex space-x-4">
                {/* Twitter Icon */}
                <a href="#" className="text-gray-400 hover:text-white transition duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                  </svg>
                </a>
                {/* LinkedIn Icon */}
                <a href="#" className="text-gray-400 hover:text-white transition duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z" />
                  </svg>
                </a>
                {/* GitHub Icon */}
                <a href="#" className="text-gray-400 hover:text-white transition duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-gray-700 text-center text-xs text-gray-500">
            <p>Made with ❤️ for better mental and physical wellness</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
