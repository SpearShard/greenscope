export default function FeaturesPage() {
  return (
    <main className="pt-24 min-h-screen dark-bg">
      <section className="section">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center bg-gradient-to-r from-[#4A90E2] to-[#2ACFCF] bg-clip-text text-transparent">Product Features & Technology</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {/* Real-time Heart Rate Monitoring */}
            <div className="dark-card p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-[#4A90E2] bg-opacity-10 rounded-full flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#4A90E2]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Real-time Heart Rate</h3>
              <p className="text-gray-300">Continuous heart rate monitoring with resting and daytime averages. Tracks patterns and detects anomalies in real-time.</p>
              <div className="mt-4 p-3 bg-gray-800 rounded-lg">
                <div className="text-sm text-gray-300">
                  <div className="flex justify-between mb-1">
                    <span>Resting HR:</span>
                    <span className="text-[#4A90E2] font-semibold">60.67 bpm</span>
                  </div>
                  <div className="flex justify-between mb-1">
                    <span>Daytime HR:</span>
                    <span className="text-[#4A90E2] font-semibold">96.31 bpm</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Peak HR:</span>
                    <span className="text-[#FF6F61] font-semibold">122 bpm</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Stress Event Detection */}
            <div className="dark-card p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-[#2ACFCF] bg-opacity-10 rounded-full flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#2ACFCF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Stress Event Detection</h3>
              <p className="text-gray-300">AI-powered stress detection using EDA, HRV, and heart rate data. Identifies stress triggers and patterns automatically.</p>
              <div className="mt-4 p-3 bg-gray-800 rounded-lg">
                <div className="text-sm text-gray-300">
                  <div className="flex justify-between mb-1">
                    <span>Events Today:</span>
                    <span className="text-[#FF6F61] font-semibold">4</span>
                  </div>
                  <div className="flex justify-between mb-1">
                    <span>Max EDA:</span>
                    <span className="text-[#FF6F61] font-semibold">21.5 μS</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Avg HRV:</span>
                    <span className="text-[#2ACFCF] font-semibold">22.8 ms</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Lifestyle Integration */}
            <div className="dark-card p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-[#FF6F61] bg-opacity-10 rounded-full flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#FF6F61]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Lifestyle Integration</h3>
              <p className="text-gray-300">Tracks screen time, sleep patterns, and activity levels. Correlates lifestyle factors with health metrics.</p>
              <div className="mt-4 p-3 bg-gray-800 rounded-lg">
                <div className="text-sm text-gray-300">
                  <div className="flex justify-between mb-1">
                    <span>Screen Time:</span>
                    <span className="text-[#FF6F61] font-semibold">6.08 hrs</span>
                  </div>
                  <div className="flex justify-between mb-1">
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

            {/* AI Health Insights */}
            <div className="dark-card p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-[#4A90E2] bg-opacity-10 rounded-full flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#4A90E2]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">AI Health Insights</h3>
              <p className="text-gray-300">Personalized health analysis with actionable recommendations. Identifies patterns and suggests lifestyle improvements.</p>
              <div className="mt-4 p-3 bg-gray-800 rounded-lg">
                <div className="text-sm text-gray-300">
                  <div className="mb-2">
                    <span className="font-semibold text-white">Today's Insight:</span>
                  </div>
                  <div className="text-xs">
                    "Late afternoon stress spikes coincided with extended screen time. Consider taking 2-minute breaks before digital sessions."
                  </div>
                </div>
              </div>
            </div>

            {/* Medical Grade Data */}
            <div className="dark-card p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-[#2ACFCF] bg-opacity-10 rounded-full flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#2ACFCF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Medical Grade Data</h3>
              <p className="text-gray-300">Research-grade sensors provide clinical-level accuracy. Data can be shared with healthcare providers for analysis.</p>
              <div className="mt-4 p-3 bg-gray-800 rounded-lg">
                <div className="text-sm text-gray-300">
                  <div className="flex justify-between mb-1">
                    <span>Accuracy:</span>
                    <span className="text-green-400 font-semibold">±2 bpm</span>
                  </div>
                  <div className="flex justify-between mb-1">
                    <span>Sample Rate:</span>
                    <span className="text-[#2ACFCF] font-semibold">100 Hz</span>
                  </div>
                  <div className="flex justify-between">
                    <span>FDA Status:</span>
                    <span className="text-green-400 font-semibold">Registered</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Privacy & Security */}
            <div className="dark-card p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-[#FF6F61] bg-opacity-10 rounded-full flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#FF6F61]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Privacy & Security</h3>
              <p className="text-gray-300">End-to-end encryption and HIPAA compliance. Your health data is yours, with complete control over sharing.</p>
              <div className="mt-4 p-3 bg-gray-800 rounded-lg">
                <div className="text-sm text-gray-300">
                  <div className="flex justify-between mb-1">
                    <span>Encryption:</span>
                    <span className="text-green-400 font-semibold">AES-256</span>
                  </div>
                  <div className="flex justify-between mb-1">
                    <span>HIPAA:</span>
                    <span className="text-green-400 font-semibold">Compliant</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Data Control:</span>
                    <span className="text-[#FF6F61] font-semibold">100% Yours</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Technical Specifications */}
          <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Technical Specifications</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="dark-card p-6">
                <h3 className="text-xl font-bold mb-4 text-[#4A90E2]">Sensors</h3>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-center">
                    <svg className="h-4 w-4 mr-2 text-[#4A90E2]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    PPG Heart Rate Sensor (100 Hz sampling)
                  </li>
                  <li className="flex items-center">
                    <svg className="h-4 w-4 mr-2 text-[#4A90E2]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    EDA Sensor (10 Hz sampling)
                  </li>
                  <li className="flex items-center">
                    <svg className="h-4 w-4 mr-2 text-[#4A90E2]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    6-Axis IMU (Accelerometer + Gyroscope)
                  </li>
                  <li className="flex items-center">
                    <svg className="h-4 w-4 mr-2 text-[#4A90E2]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Temperature Sensor (±0.1°C accuracy)
                  </li>
                </ul>
              </div>
              
              <div className="dark-card p-6">
                <h3 className="text-xl font-bold mb-4 text-[#2ACFCF]">Connectivity & Battery</h3>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-center">
                    <svg className="h-4 w-4 mr-2 text-[#2ACFCF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Bluetooth 5.2 Low Energy
                  </li>
                  <li className="flex items-center">
                    <svg className="h-4 w-4 mr-2 text-[#2ACFCF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    24-hour battery life
                  </li>
                  <li className="flex items-center">
                    <svg className="h-4 w-4 mr-2 text-[#2ACFCF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Wireless charging compatible
                  </li>
                  <li className="flex items-center">
                    <svg className="h-4 w-4 mr-2 text-[#2ACFCF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    32GB onboard storage
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}