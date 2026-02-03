'use client'

import Link from 'next/link'
import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'

// Create simple icon components to replace Heroicons
function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  )
}

function StarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  )
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4 bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Simple Task Tracking
            <span className="block text-indigo-600">That Actually Works</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Stop juggling scattered notes and complex tools. TaskFlow helps individuals and small teams stay organized with beautifully simple task management.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/signup" className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors shadow-lg">
              Get Started Free
            </Link>
            <Link href="/login" className="border-2 border-gray-300 hover:border-indigo-600 text-gray-700 px-8 py-4 rounded-lg text-lg font-semibold transition-colors">
              Login
            </Link>
          </div>
          <div className="mt-16">
            <img src="/api/placeholder/800/500" alt="TaskFlow Dashboard" className="rounded-xl shadow-2xl mx-auto max-w-4xl w-full" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Everything you need, nothing you don't</h2>
            <p className="text-xl text-gray-600">Powerful task management without the complexity</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-indigo-200 transition-colors">
                <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Simple Task Creation</h3>
              <p className="text-gray-600">Add tasks instantly with our intuitive interface. No complex forms or unnecessary fields.</p>
            </div>
            
            <div className="text-center group">
              <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-indigo-200 transition-colors">
                <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Smart Prioritization</h3>
              <p className="text-gray-600">Automatically organize tasks by priority and deadline to focus on what matters most.</p>
            </div>
            
            <div className="text-center group">
              <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-indigo-200 transition-colors">
                <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Team Collaboration</h3>
              <p className="text-gray-600">Share tasks and projects with your team while maintaining simplicity and clarity.</p>
            </div>
            
            <div className="text-center group">
              <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-indigo-200 transition-colors">
                <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Progress Tracking</h3>
              <p className="text-gray-600">Visual progress indicators help you stay motivated and on track with your goals.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Get organized in 3 simple steps</h2>
            <p className="text-xl text-gray-600">Start tracking your tasks in minutes, not hours</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="bg-indigo-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">1</div>
              <h3 className="text-xl font-semibold mb-3">Create Your Tasks</h3>
              <p className="text-gray-600">Quickly add tasks with due dates and priorities. No complicated setup required.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-indigo-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">2</div>
              <h3 className="text-xl font-semibold mb-3">Organize & Prioritize</h3>
              <p className="text-gray-600">Let TaskFlow intelligently sort your tasks by importance and deadlines.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-indigo-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">3</div>
              <h3 className="text-xl font-semibold mb-3">Track Progress</h3>
              <p className="text-gray-600">Check off completed tasks and watch your productivity soar with clear progress tracking.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Loved by thousands of users</h2>
            <p className="text-xl text-gray-600">See what our customers are saying about TaskFlow</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-8 rounded-xl">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} className="w-5 h-5 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4">"TaskFlow transformed how I manage my daily work. It's exactly what I needed - simple but powerful."</p>
              <div className="flex items-center">
                <img src="/api/placeholder/40/40" alt="Sarah Chen" className="w-10 h-10 rounded-full mr-3" />
                <div>
                  <div className="font-semibold">Sarah Chen</div>
                  <div className="text-sm text-gray-600">Freelance Designer</div>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-xl">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} className="w-5 h-5 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4">"Finally, a task tracker that doesn't overwhelm me with features I don't need. Perfect for our small team."</p>
              <div className="flex items-center">
                <img src="/api/placeholder/40/40" alt="Mike Rodriguez" className="w-10 h-10 rounded-full mr-3" />
                <div>
                  <div className="font-semibold">Mike Rodriguez</div>
                  <div className="text-sm text-gray-600">Startup Founder</div>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-xl">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} className="w-5 h-5 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4">"I've tried many task apps, but TaskFlow is the only one I actually stick with. It just works beautifully."</p>
              <div className="flex items-center">
                <img src="/api/placeholder/40/40" alt="Emma Thompson" className="w-10 h-10 rounded-full mr-3" />
                <div>
                  <div className="font-semibold">Emma Thompson</div>
                  <div className="text-sm text-gray-600">Project Manager</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Simple, transparent pricing</h2>
            <p className="text-xl text-gray-600">Choose the plan that's right for you</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-8 rounded-xl border-2 border-gray-200">
              <h3 className="text-xl font-semibold mb-2">Free</h3>
              <div className="text-3xl font-bold mb-4">$0<span className="text-base font-normal text-gray-600">/month</span></div>
              <p className="text-gray-600 mb-6">Perfect for individuals getting started</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center"><CheckIcon className="w-5 h-5 text-green-500 mr-2" />Up to 50 tasks</li>
                <li className="flex items-center"><CheckIcon className="w-5 h-5 text-green-500 mr-2" />Basic organization</li>
                <li className="flex items-center"><CheckIcon className="w-5 h-5 text-green-500 mr-2" />Mobile app</li>
              </ul>
              <Link href="/signup" className="w-full bg-gray-100 hover:bg-gray-200 text-gray-900 py-3 rounded-lg font-semibold transition-colors block text-center">
                Get Started
              </Link>
            </div>
            
            <div className="bg-white p-8 rounded-xl border-2 border-indigo-600 relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-indigo-600 text-white px-4 py-1 rounded-full text-sm font-semibold">Most Popular</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Pro</h3>
              <div className="text-3xl font-bold mb-4">$9<span className="text-base font-normal text-gray-600">/month</span></div>
              <p className="text-gray-600 mb-6">For professionals and small teams</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center"><CheckIcon className="w-5 h-5 text-green-500 mr-2" />Unlimited tasks</li>
                <li className="flex items-center"><CheckIcon className="w-5 h-5 text-green-500 mr-2" />Team collaboration</li>
                <li className="flex items-center"><CheckIcon className="w-5 h-5 text-green-500 mr-2" />Priority support</li>
                <li className="flex items-center"><CheckIcon className="w-5 h-5 text-green-500 mr-2" />Advanced analytics</li>
              </ul>
              <Link href="/signup" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold transition-colors block text-center">
                Start Pro Trial
              </Link>
            </div>
            
            <div className="bg-white p-8 rounded-xl border-2 border-gray-200">
              <h3 className="text-xl font-semibold mb-2">Enterprise</h3>
              <div className="text-3xl font-bold mb-4">$29<span className="text-base font-normal text-gray-600">/month</span></div>
              <p className="text-gray-600 mb-6">For larger teams and organizations</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center"><CheckIcon className="w-5 h-5 text-green-500 mr-2" />Everything in Pro</li>
                <li className="flex items-center"><CheckIcon className="w-5 h-5 text-green-500 mr-2" />Advanced permissions</li>
                <li className="flex items-center"><CheckIcon className="w-5 h-5 text-green-500 mr-2" />Custom integrations</li>
                <li className="flex items-center"><CheckIcon className="w-5 h-5 text-green-500 mr-2" />Dedicated support</li>
              </ul>
              <Link href="/contact" className="w-full bg-gray-100 hover:bg-gray-200 text-gray-900 py-3 rounded-lg font-semibold transition-colors block text-center">
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 bg-indigo-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to get organized?</h2>
          <p className="text-xl text-indigo-100 mb-8">Join thousands of users who've transformed their productivity with TaskFlow</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup" className="bg-white hover:bg-gray-100 text-indigo-600 px-8 py-4 rounded-lg text-lg font-semibold transition-colors">
              Start Free Today
            </Link>
            <Link href="/demo" className="border-2 border-white hover:bg-white hover:text-indigo-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors">
              Watch Demo
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}