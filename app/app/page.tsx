export default function AppPage() {
  return (
    <main className="pt-24 min-h-screen bg-white">
      <section className="section">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center bg-gradient-to-r from-[#4A90E2] to-[#2ACFCF] bg-clip-text text-transparent">The GreenScope App</h1>
          <p className="text-xl text-center text-gray-700 max-w-3xl mx-auto mb-16">Your personal health dashboard with AI-powered insights and recommendations</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-3xl font-bold mb-6">Real-time Health Monitoring</h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-10 h-10 bg-[#4A90E2] bg-opacity-10 rounded-full flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#4A90E2]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    </div>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-xl font-semibold mb-2">Comprehensive Dashboard</h3>
                    <p className="text-gray-600">View all your vital metrics in one place with intuitive visualizations and trend analysis.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-10 h-10 bg-[#2ACFCF] bg-opacity-10 rounded-full flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#2ACFCF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-xl font-semibold mb-2">Personalized Insights</h3>
                    <p className="text-gray-600">Receive AI-generated insights based on your unique health patterns and behaviors.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-10 h-10 bg-[#FF6F61] bg-opacity-10 rounded-full flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#FF6F61]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                      </svg>
                    </div>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-xl font-semibold mb-2">Journal & Notes</h3>
                    <p className="text-gray-600">Log your mood, activities, and notes to correlate with your physiological data.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="order-1 md:order-2 flex justify-center">
              <div className="relative w-full max-w-md">
                <div className="bg-gradient-to-br from-[#4A90E2] to-[#2ACFCF] rounded-3xl p-1 shadow-xl">
                  <div className="bg-white rounded-3xl overflow-hidden">
                    <div className="bg-gray-800 text-white p-4 flex items-center justify-between rounded-t-2xl">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      </div>
                      <div className="text-sm">GreenScope App</div>
                      <div className="w-8"></div>
                    </div>
                    <div className="p-4">
                      <div className="flex justify-between items-center mb-6">
                        <div>
                          <h4 className="text-lg font-bold">Health Dashboard</h4>
                          <p className="text-sm text-gray-500">Today, May 15</p>
                        </div>
                        <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="bg-gray-50 p-3 rounded-lg">
                          <div className="text-sm text-gray-500 mb-1">Heart Rate</div>
                          <div className="text-2xl font-bold text-[#4A90E2]">72 <span className="text-sm font-normal">bpm</span></div>
                          <div className="text-xs text-green-500 flex items-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                            </svg>
                            Normal
                          </div>
                        </div>
                        <div className="bg-gray-50 p-3 rounded-lg">
                          <div className="text-sm text-gray-500 mb-1">Stress Level</div>
                          <div className="text-2xl font-bold text-[#2ACFCF]">Low</div>
                          <div className="text-xs text-green-500 flex items-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                            </svg>
                            Improved
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-gray-50 p-4 rounded-lg mb-6">
                        <div className="flex justify-between items-center mb-2">
                          <div className="text-sm font-medium">Daily Activity</div>
                          <div className="text-xs text-gray-500">May 15</div>
                        </div>
                        <div className="h-24 flex items-end justify-between">
                          <div className="w-1/7 flex flex-col items-center">
                            <div className="bg-[#4A90E2] w-4 h-12 rounded-t-sm"></div>
                            <div className="text-xs mt-1">M</div>
                          </div>
                          <div className="w-1/7 flex flex-col items-center">
                            <div className="bg-[#4A90E2] w-4 h-16 rounded-t-sm"></div>
                            <div className="text-xs mt-1">T</div>
                          </div>
                          <div className="w-1/7 flex flex-col items-center">
                            <div className="bg-[#4A90E2] w-4 h-8 rounded-t-sm"></div>
                            <div className="text-xs mt-1">W</div>
                          </div>
                          <div className="w-1/7 flex flex-col items-center">
                            <div className="bg-[#4A90E2] w-4 h-14 rounded-t-sm"></div>
                            <div className="text-xs mt-1">T</div>
                          </div>
                          <div className="w-1/7 flex flex-col items-center">
                            <div className="bg-[#4A90E2] w-4 h-10 rounded-t-sm"></div>
                            <div className="text-xs mt-1">F</div>
                          </div>
                          <div className="w-1/7 flex flex-col items-center">
                            <div className="bg-[#4A90E2] w-4 h-18 rounded-t-sm"></div>
                            <div className="text-xs mt-1">S</div>
                          </div>
                          <div className="w-1/7 flex flex-col items-center">
                            <div className="bg-[#4A90E2] w-4 h-6 rounded-t-sm"></div>
                            <div className="text-xs mt-1">S</div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-[#4A90E2] bg-opacity-10 p-4 rounded-lg">
                        <div className="flex items-start">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#4A90E2] mt-1 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <div>
                            <div className="text-sm font-medium text-[#4A90E2] mb-1">Insight</div>
                            <div className="text-xs text-gray-700">Your stress levels have decreased by 15% this week. Continue with your meditation practice.</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-[#FF6F61] bg-opacity-10 rounded-full z-0"></div>
                <div className="absolute -top-6 -left-6 w-16 h-16 bg-[#2ACFCF] bg-opacity-10 rounded-full z-0"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}