import React from 'react';

export default function RoadmapPage() {
  return (
    <div className="font-sans min-h-screen dark-bg pt-24">
      {/* Roadmap Header */}
      <section className="section text-center mb-12">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#4A90E2] to-[#2ACFCF] bg-clip-text text-transparent">
            Development Roadmap
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Our journey from prototype to market-ready product
          </p>
        </div>
      </section>
      
      {/* Detailed Roadmap */}
      <section className="section max-w-5xl mx-auto px-4 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Phase 1: Hardware Prototype */}
          <div className="dark-card rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <div className="bg-gradient-to-r from-[#4A90E2] to-[#2ACFCF] px-6 py-4 text-white">
              <h3 className="text-xl font-bold">Phase 1: Hardware Prototype</h3>
              <p className="text-sm opacity-80">Q3 2023 - Q4 2023</p>
            </div>
            <div className="p-6">
              <div className="md:pl-12"> 
                <ul className="space-y-3 text-gray-300"> 
                  <li className="flex items-start"> 
                    <svg className="h-5 w-5 mr-2 text-gray-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> 
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Initial sensor selection and testing</span> 
                  </li>
                  <li className="flex items-start"> 
                    <svg className="h-5 w-5 mr-2 text-gray-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> 
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Frame design and ergonomics testing</span> 
                  </li>
                  <li className="flex items-start"> 
                    <svg className="h-5 w-5 mr-2 text-gray-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> 
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Power management optimization</span> 
                  </li>
                </ul>
              </div>
            </div>
          </div>
          
          {/* Phase 2: App MVP */}
          <div className="dark-card rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <div className="bg-gradient-to-r from-[#4A90E2] to-[#2ACFCF] px-6 py-4 text-white">
              <h3 className="text-xl font-bold">Phase 2: App MVP</h3>
              <p className="text-sm opacity-80">Q1 2024 - Q2 2024</p>
            </div>
            <div className="p-6">
              <div className="md:pl-12"> 
                <ul className="space-y-3 text-gray-300"> 
                  <li className="flex items-start"> 
                    <svg className="h-5 w-5 mr-2 text-gray-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> 
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Core data visualization dashboard</span> 
                  </li>
                  <li className="flex items-start"> 
                    <svg className="h-5 w-5 mr-2 text-gray-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> 
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Bluetooth connectivity and data transfer</span> 
                  </li>
                  <li className="flex items-start"> 
                    <svg className="h-5 w-5 mr-2 text-gray-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> 
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Basic user profile and settings</span> 
                  </li>
                </ul>
              </div>
            </div>
          </div>
          
          {/* Phase 3: Data Integration */}
          <div className="dark-card rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <div className="bg-gradient-to-r from-[#4A90E2] to-[#2ACFCF] px-6 py-4 text-white">
              <h3 className="text-xl font-bold">Phase 3: Data Integration</h3>
              <p className="text-sm opacity-80">Q2 2024 - Q3 2024</p>
            </div>
            <div className="p-6">
              <div className="md:pl-12"> 
                <ul className="space-y-3 text-gray-300"> 
                  <li className="flex items-start"> 
                    <svg className="h-5 w-5 mr-2 text-gray-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> 
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Cloud storage and synchronization</span> 
                  </li>
                  <li className="flex items-start"> 
                    <svg className="h-5 w-5 mr-2 text-gray-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> 
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Data export for healthcare providers</span> 
                  </li>
                  <li className="flex items-start"> 
                    <svg className="h-5 w-5 mr-2 text-gray-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> 
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Integration with health platforms (Apple Health, Google Fit)</span> 
                  </li>
                </ul>
              </div>
            </div>
          </div>
          
          {/* Phase 4: Insights Engine */}
          <div className="dark-card rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <div className="bg-gradient-to-r from-[#4A90E2] to-[#2ACFCF] px-6 py-4 text-white">
              <h3 className="text-xl font-bold">Phase 4: Insights Engine</h3>
              <p className="text-sm opacity-80">Q3 2024 - Q4 2024</p>
            </div>
            <div className="p-6">
              <div className="md:pl-12"> 
                <ul className="space-y-3 text-gray-300"> 
                  <li className="flex items-start"> 
                    <svg className="h-5 w-5 mr-2 text-gray-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> 
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Pattern recognition algorithms</span> 
                  </li>
                  <li className="flex items-start"> 
                    <svg className="h-5 w-5 mr-2 text-gray-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> 
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Personalized recommendations</span> 
                  </li>
                  <li className="flex items-start"> 
                    <svg className="h-5 w-5 mr-2 text-gray-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> 
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Trend analysis and reporting</span> 
                  </li>
                </ul>
              </div>
            </div>
          </div>
          
          {/* Phase 5: Vision Integration */}
          <div className="dark-card rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <div className="bg-gradient-to-r from-[#4A90E2] to-[#2ACFCF] px-6 py-4 text-white">
              <h3 className="text-xl font-bold">Phase 5: Vision Integration</h3>
              <p className="text-sm opacity-80">Q1 2025 - Q2 2025</p>
            </div>
            <div className="p-6">
              <div className="md:pl-12"> 
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start">
                    <svg className="h-5 w-5 mr-2 text-gray-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Eye tracking calibration and analysis</span> 
                  </li>
                  <li className="flex items-start">
                    <svg className="h-5 w-5 mr-2 text-gray-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Visual attention metrics</span> 
                  </li>
                  <li className="flex items-start">
                    <svg className="h-5 w-5 mr-2 text-gray-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Environmental context awareness</span> 
                  </li>
                </ul>
              </div>
            </div>
          </div>
          
          {/* Phase 6: ML Integration */}
          <div className="dark-card rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <div className="bg-gradient-to-r from-[#4A90E2] to-[#2ACFCF] px-6 py-4 text-white">
              <h3 className="text-xl font-bold">Phase 6: ML Integration</h3>
              <p className="text-sm opacity-80">Q2 2025 - Q3 2025</p>
            </div>
            <div className="p-6">
              <div className="md:pl-12"> 
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start">
                    <svg className="h-5 w-5 mr-2 text-gray-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Advanced pattern recognition</span> 
                  </li>
                  <li className="flex items-start">
                    <svg className="h-5 w-5 mr-2 text-gray-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Predictive health analytics</span> 
                  </li>
                  <li className="flex items-start">
                    <svg className="h-5 w-5 mr-2 text-gray-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Personalized intervention suggestions</span> 
                  </li>
                </ul>
              </div>
            </div>
          </div>
          
          {/* Phase 7: Final Polish */}
          <div className="dark-card rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 md:col-span-2">
            <div className="bg-gradient-to-r from-[#4A90E2] to-[#2ACFCF] px-6 py-4 text-white">
              <h3 className="text-xl font-bold">Phase 7: Final Polish</h3>
              <p className="text-sm opacity-80">Q4 2025</p>
            </div>
            <div className="p-6">
              <div className="md:pl-12"> 
                <ul className="space-y-3 text-gray-300 md:grid md:grid-cols-2 md:gap-4 md:space-y-0">
                  <li className="flex items-start">
                    <svg className="h-5 w-5 mr-2 text-gray-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>UI/UX refinements</span> 
                  </li>
                  <li className="flex items-start">
                    <svg className="h-5 w-5 mr-2 text-gray-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Performance optimization</span> 
                  </li>
                  <li className="flex items-start">
                    <svg className="h-5 w-5 mr-2 text-gray-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Security and privacy enhancements</span> 
                  </li>
                  <li className="flex items-start">
                    <svg className="h-5 w-5 mr-2 text-gray-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Market readiness preparation</span> 
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Call to Action */}
      <section className="section bg-gradient-to-r from-[#4A90E2] to-[#2ACFCF] text-white py-16">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold mb-4">Join Us on This Journey</h2>
          <p className="text-xl mb-8">We're looking for researchers, beta testers, and collaborators</p>
          <a href="/#join" className="bg-white text-[#4A90E2] px-8 py-3 rounded-md font-medium hover:bg-gray-100 transition-colors duration-300 inline-block">
            Get Involved
          </a>
        </div>
      </section>
    </div>
  );
}