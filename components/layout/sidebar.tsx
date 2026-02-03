'use client'

import Link from 'next/link'
import { Home, Settings, LogOut } from 'lucide-react'
import { useAuth } from '@/providers/auth-provider'

export default function Sidebar() {
  const { user, signOut } = useAuth()

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: Home },
    { name: 'Settings', href: '/dashboard/settings', icon: Settings },
  ]

  return (
    <div className="fixed left-0 top-0 h-screen w-16 lg:w-60 bg-white border-r border-gray-200 flex flex-col">
      {/* Logo */}
      <div className="flex items-center justify-center lg:justify-start h-16 px-4 border-b border-gray-200">
        <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-sm">T</span>
        </div>
        <div className="hidden lg:block ml-3">
          <h1 className="text-lg font-semibold text-gray-900">TaskFlow</h1>
          <p className="text-xs text-gray-500">Simple Task Tracker</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-2">
        {navigation.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="flex items-center px-3 py-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors group"
          >
            <item.icon className="h-5 w-5 flex-shrink-0" />
            <span className="hidden lg:block ml-3 text-sm font-medium">
              {item.name}
            </span>
          </Link>
        ))}
      </nav>

      {/* User Section */}
      <div className="border-t border-gray-200 p-3">
        <div className="flex items-center">
          <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-indigo-600 font-medium text-sm">
              {user?.email?.charAt(0).toUpperCase()}
            </span>
          </div>
          <div className="hidden lg:block ml-3 flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              {user?.email}
            </p>
          </div>
          <button
            onClick={signOut}
            className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
            title="Sign out"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}