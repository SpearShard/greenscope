import Image from "next/image";

export default function Home() {
  return (
    <div className="font-sans min-h-screen dark-bg">
      {/* Hero Section */}
      <section className="section flex flex-col items-center justify-center min-h-[90vh] text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-[#4A90E2] to-[#2ACFCF] bg-clip-text text-transparent animate-gradient">
            Your Health, Unfiltered
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-300 max-w-2xl mx-auto">
            Real-time health monitoring with AI-powered insights that actually matter
          </p>
          
          <div className="relative w-full max-w-2xl mx-auto mb-12">
            <div className="aspect-w-16 aspect-h-9 dark-card rounded-xl flex items-center justify-center p-8">
              {/* Real-time Health Dashboard */}
              <div className="relative w-full h-64">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-[#4A90E2] mb-2">96.31 bpm</div>
                    <div className="text-sm text-gray-400">Current Heart Rate</div>
                    <div className="mt-4 grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-lg font-semibold text-[#2ACFCF]">60.67</div>
                        <div className="text-xs text-gray-400">Resting HR</div>
                      </div>
                      <div>
                        <div className="text-lg font-semibold text-[#FF6F61]">4</div>
                        <div className="text-xs text-gray-400">Stress Events</div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Live Data Indicators */}
                <div className="absolute top-0 left-1/4 transform -translate-x-1/2 -translate-y-1/2 dark-card p-2 rounded-full shadow-md">
                  <div className="w-8 h-8 rounded-full bg-[#4A90E2] flex items-center justify-center text-white text-xs font-bold">HR</div>
                </div>
                <div className="absolute top-0 right-1/4 transform translate-x-1/2 -translate-y-1/2 dark-card p-2 rounded-full shadow-md">
                  <div className="w-8 h-8 rounded-full bg-[#2ACFCF] flex items-center justify-center text-white text-xs font-bold">EDA</div>
                </div>
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 dark-card p-2 rounded-full shadow-md">
                  <div className="w-8 h-8 rounded-full bg-[#FF6F61] flex items-center justify-center text-white text-xs font-bold">AI</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex gap-4 items-center justify-center flex-col sm:flex-row">
            <a href="#features" className="btn-primary">
              See Your Data
            </a>
            <a href="#insights" className="btn-secondary">
              View Insights
            </a>
          </div>
        </div>
      </section>

      {/* Real Data Insights Section */}
      <section id="insights" className="section dark-bg">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">Today's Health Summary</h2>
          <p className="text-lg text-gray-300 text-center max-w-3xl mx-auto mb-12">Your personalized health insights from today's monitoring session</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {/* Heart Rate Metrics */}
            <div className="dark-card p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-[#4A90E2] flex items-center justify-center text-white mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Heart Rate Analysis</h3>
              <div className="space-y-2 text-gray-300">
                <div className="flex justify-between">
                  <span>Resting HR:</span>
                  <span className="text-[#4A90E2] font-semibold">60.67 bpm</span>
                </div>
                <div className="flex justify-between">
                  <span>Daytime HR:</span>
                  <span className="text-[#4A90E2] font-semibold">96.31 bpm</span>
                </div>
                <div className="flex justify-between">
                  <span>Status:</span>
                  <span className="text-green-400 font-semibold">Normal</span>
                </div>
              </div>
            </div>
            
            {/* Stress Events */}
            <div className="dark-card p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-[#2ACFCF] flex items-center justify-center text-white mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Stress Detection</h3>
              <div className="space-y-2 text-gray-300">
                <div className="flex justify-between">
                  <span>Events Detected:</span>
                  <span className="text-[#FF6F61] font-semibold">4</span>
                </div>
                <div className="flex justify-between">
                  <span>Peak HR:</span>
                  <span className="text-[#FF6F61] font-semibold">122 bpm</span>
                </div>
                <div className="flex justify-between">
                  <span>Max EDA:</span>
                  <span className="text-[#FF6F61] font-semibold">21.5 μS</span>
                </div>
              </div>
            </div>
            
            {/* Lifestyle Metrics */}
            <div className="dark-card p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-[#FF6F61] flex items-center justify-center text-white mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Lifestyle Tracking</h3>
              <div className="space-y-2 text-gray-300">
                <div className="flex justify-between">
                  <span>Screen Time:</span>
                  <span className="text-[#FF6F61] font-semibold">6.08 hrs</span>
                </div>
                <div className="flex justify-between">
                  <span>Sleep:</span>
                  <span className="text-[#FF6F61] font-semibold">5.5 hrs</span>
                </div>
                <div className="flex justify-between">
                  <span>Steps:</span>
                  <span className="text-[#FF6F61] font-semibold">3,000</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-16 text-center">
            <a href="#analysis" className="btn-primary">View Detailed Analysis</a>
          </div>
        </div>
      </section>

      {/* AI Analysis Section */}
      <section id="analysis" className="section dark-bg">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">AI Health Analysis</h2>
          <p className="text-lg text-gray-300 text-center max-w-3xl mx-auto mb-12">Your personalized health insights and recommendations</p>
          
          <div className="flex flex-col md:flex-row gap-8 mt-12">
            <div className="md:w-1/2">
              <div className="sticky top-24">
                <div className="dark-card p-4 rounded-xl overflow-hidden">
                  <div className="dark-card rounded-lg shadow-md p-2 mx-auto max-w-xs">
                    <div className="h-12 bg-[#4A90E2] rounded-t-lg flex items-center justify-center text-white font-bold">
                      Today's Summary
                    </div>
                    <div className="p-4">
                      <div className="text-sm text-gray-300 mb-4">
                        <div className="font-semibold text-white mb-2">Stress Events Timeline:</div>
                        <div className="space-y-1 text-xs">
                          <div>11:30 AM - HR: 115 bpm, EDA: 18.2 μS</div>
                          <div>11:35 AM - HR: 110 bpm, EDA: 15.1 μS</div>
                          <div>4:15 PM - HR: 122 bpm, EDA: 21.5 μS</div>
                          <div>4:20 PM - HR: 118 bpm, EDA: 17.9 μS</div>
                        </div>
                      </div>
                      <div className="h-24 bg-gray-800 rounded-lg mb-4 flex items-center justify-center">
                        <svg viewBox="0 0 100 30" className="w-full h-full p-2">
                          <path d="M0,15 Q10,5 20,15 T40,15 T60,15 T80,15 T100,15" stroke="#4A90E2" fill="none" strokeWidth="2" />
                          <circle cx="25" cy="10" r="2" fill="#FF6F61" />
                          <circle cx="75" cy="8" r="2" fill="#FF6F61" />
                        </svg>
                      </div>
                      <div className="text-xs text-gray-400">
                        <div className="flex justify-between mb-1">
                          <span>Sleep Quality:</span>
                          <span className="text-yellow-400">Below Average</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Stress Level:</span>
                          <span className="text-orange-400">Moderate</span>
                        </div>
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
                    <span className="font-bold">📊</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Health Pattern Analysis</h3>
                    <p className="text-gray-300">Your heart rate averaged 96.31 bpm during the day, with 4 distinct stress events detected. The late afternoon spikes (4:15-4:20 PM) coincided with extended screen time, suggesting digital fatigue may be contributing to stress responses.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#2ACFCF] flex items-center justify-center text-white shrink-0">
                    <span className="font-bold">🌙</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Sleep Impact</h3>
                    <p className="text-gray-300">With only 5.5 hours of sleep, your body showed increased stress sensitivity. The shorter rest period likely contributed to the elevated daytime heart rate and stress event frequency, particularly during screen-intensive activities.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#FF6F61] flex items-center justify-center text-white shrink-0">
                    <span className="font-bold">💡</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Personalized Recommendations</h3>
                    <p className="text-gray-300">Try taking a 2-minute break before extended screen sessions. A brief breathing exercise or stretch can help reduce stress spikes. Consider increasing sleep duration to 7-8 hours for better stress resilience.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#4A90E2] flex items-center justify-center text-white shrink-0">
                    <span className="font-bold">🎯</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Tomorrow's Goals</h3>
                    <p className="text-gray-300">Aim for 7+ hours of sleep, reduce screen time to under 5 hours, and incorporate 3 short breaks during digital work. Monitor stress events to see improvement in your stress response patterns.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Features Section */}
      <section id="features" className="section dark-bg">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">Advanced Health Monitoring</h2>
          <p className="text-lg text-gray-300 text-center max-w-3xl mx-auto mb-12">Real-time physiological monitoring with actionable insights</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {/* Real-time Monitoring */}
            <div className="dark-card p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-[#4A90E2] flex items-center justify-center text-white mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Continuous Heart Rate</h3>
              <p className="text-gray-300">24/7 heart rate monitoring with resting and daytime averages. Tracks patterns and detects anomalies in real-time.</p>
            </div>
            
            {/* Stress Detection */}
            <div className="dark-card p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-[#2ACFCF] flex items-center justify-center text-white mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Stress Event Detection</h3>
              <p className="text-gray-300">AI-powered stress detection using EDA, HRV, and heart rate data. Identifies stress triggers and patterns automatically.</p>
            </div>
            
            {/* Lifestyle Tracking */}
            <div className="dark-card p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-[#FF6F61] flex items-center justify-center text-white mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Lifestyle Integration</h3>
              <p className="text-gray-300">Tracks screen time, sleep patterns, and activity levels. Correlates lifestyle factors with health metrics.</p>
            </div>
            
            {/* AI Analysis */}
            <div className="dark-card p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-[#4A90E2] flex items-center justify-center text-white mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">AI Health Insights</h3>
              <p className="text-gray-300">Personalized health analysis with actionable recommendations. Identifies patterns and suggests lifestyle improvements.</p>
            </div>
            
            {/* Medical Grade */}
            <div className="dark-card p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-[#2ACFCF] flex items-center justify-center text-white mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Medical Grade Data</h3>
              <p className="text-gray-300">Research-grade sensors provide clinical-level accuracy. Data can be shared with healthcare providers for analysis.</p>
            </div>
            
            {/* Privacy First */}
            <div className="dark-card p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-[#FF6F61] flex items-center justify-center text-white mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Privacy & Security</h3>
              <p className="text-gray-300">End-to-end encryption and HIPAA compliance. Your health data is yours, with complete control over sharing.</p>
            </div>
          </div>
          
          <div className="mt-16 text-center">
            <a href="#pricing" className="btn-primary">Get Started Today</a>
          </div>
        </div>
      </section>

      {/* Call-to-Action Section */}
      <section id="pricing" className="section bg-gradient-to-r from-[#4A90E2] to-[#2ACFCF] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Start Your Health Journey</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of users who are taking control of their health with real-time monitoring and AI-powered insights.
          </p>
          
          <div className="dark-card p-8 rounded-lg shadow-md max-w-md mx-auto text-gray-300">
            <h3 className="text-xl font-semibold mb-4 text-white">Get Your GreenScope</h3>
            <div className="text-center mb-6">
              <div className="text-3xl font-bold text-white">$299</div>
              <div className="text-sm text-gray-300">One-time purchase</div>
            </div>
            <ul className="space-y-3 mb-6 text-left">
              <li className="flex items-center">
                <svg className="h-4 w-4 mr-2 text-[#4A90E2]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Smart Glasses with all sensors
              </li>
              <li className="flex items-center">
                <svg className="h-4 w-4 mr-2 text-[#4A90E2]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Mobile app with real-time dashboard
              </li>
              <li className="flex items-center">
                <svg className="h-4 w-4 mr-2 text-[#4A90E2]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                AI health analysis & insights
              </li>
              <li className="flex items-center">
                <svg className="h-4 w-4 mr-2 text-[#4A90E2]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Lifetime data storage
              </li>
            </ul>
            <button 
              type="submit" 
              className="w-full bg-gradient-to-r from-[#4A90E2] to-[#2ACFCF] text-white py-2 px-4 rounded-md hover:opacity-90 transition duration-300"
            >
              Order Now
            </button>
            <p className="text-xs mt-4 text-gray-400">
              Free shipping • 30-day money-back guarantee • 1-year warranty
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
              <p className="text-sm text-gray-400 mb-4">Your Health, Unfiltered</p>
              <p className="text-xs text-gray-500">© 2024 GreenScope. All rights reserved.</p>
            </div>
            
            {/* Quick Links */}
            <div className="col-span-1">
              <h4 className="text-lg font-semibold mb-4">Product</h4>
              <ul className="space-y-2">
                <li><a href="#features" className="text-gray-400 hover:text-white transition duration-300">Features</a></li>
                <li><a href="#insights" className="text-gray-400 hover:text-white transition duration-300">Health Insights</a></li>
                <li><a href="#analysis" className="text-gray-400 hover:text-white transition duration-300">AI Analysis</a></li>
                <li><a href="#pricing" className="text-gray-400 hover:text-white transition duration-300">Pricing</a></li>
              </ul>
            </div>
            
            {/* Contact */}
            <div className="col-span-1">
              <h4 className="text-lg font-semibold mb-4">Support</h4>
              <ul className="space-y-2">
                <li className="text-gray-400">Email: <a href="mailto:support@greenscope.tech" className="hover:text-white transition duration-300">support@greenscope.tech</a></li>
                <li className="text-gray-400">Phone: +1 (555) 123-4567</li>
                <li className="text-gray-400">Live Chat Available</li>
              </ul>
            </div>
            
            {/* Legal & Social */}
            <div className="col-span-1">
              <h4 className="text-lg font-semibold mb-4">Legal & Social</h4>
              <ul className="space-y-2 mb-4">
                <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Terms of Service</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">HIPAA Compliance</a></li>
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
            <p>FDA Registered • HIPAA Compliant • Medical Device Class II</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
