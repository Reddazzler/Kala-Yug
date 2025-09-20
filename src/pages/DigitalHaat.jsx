import { useState } from 'react'
import { VideoCameraIcon, GlobeAltIcon, UserGroupIcon, HeartIcon } from '@heroicons/react/24/outline'

const featuredStreams = [
  {
    id: 1,
    title: 'Traditional Pottery Making',
    artisan: 'Ramesh Kumar',
    craft: 'Pottery',
    viewers: 245,
    likes: 1.2,
    location: 'Jaipur, Rajasthan'
  },
  {
    id: 2,
    title: 'Madhubani Painting Live',
    artisan: 'Priya Singh',
    craft: 'Painting',
    viewers: 189,
    likes: 0.9,
    location: 'Madhubani, Bihar'
  },
  {
    id: 3,
    title: 'Handloom Weaving Demo',
    artisan: 'Anita Devi',
    craft: 'Weaving',
    viewers: 302,
    likes: 1.5,
    location: 'Varanasi, UP'
  },
  {
    id: 4,
    title: 'Brass Work Crafting',
    artisan: 'Mohammed Ali',
    craft: 'Metal Work',
    viewers: 156,
    likes: 0.7,
    location: 'Moradabad, UP'
  }
]

export default function DigitalHaat() {
  const [isStreaming, setIsStreaming] = useState(false)
  const [streamKey, setStreamKey] = useState('')

  const startStream = () => {
    // TODO: Implement actual streaming setup with Media Translation API
    const mockStreamKey = 'live_' + Math.random().toString(36).substr(2, 9)
    setStreamKey(mockStreamKey)
    setIsStreaming(true)
  }

  const stopStream = () => {
    setIsStreaming(false)
    setStreamKey('')
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center">
        <h1 className="section-title">Digital Haat</h1>
        <p className="mt-2 text-lg text-gray-600">
          Connect with global audiences through live streaming and showcase your craftsmanship in action.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Streaming Control Panel */}
        <div className="lg:col-span-1">
          <div className="card">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Start Streaming</h2>
            <div className="space-y-4">
              {!isStreaming ? (
                <button
                  onClick={startStream}
                  className="btn-primary w-full flex items-center justify-center space-x-2"
                >
                  <VideoCameraIcon className="h-5 w-5" />
                  <span>Go Live</span>
                </button>
              ) : (
                <div className="space-y-4">
                  <div className="bg-green-50 border border-green-200 rounded-md p-4">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <div className="h-3 w-3 bg-green-500 rounded-full animate-pulse" />
                      </div>
                      <div className="ml-3">
                        <p className="text-sm font-medium text-green-800">Live Now</p>
                      </div>
                    </div>
                    <div className="mt-2">
                      <p className="text-sm text-green-700">Stream Key: {streamKey}</p>
                    </div>
                  </div>
                  <button
                    onClick={stopStream}
                    className="w-full px-4 py-2 border border-red-300 rounded-md text-red-700 hover:bg-red-50"
                  >
                    End Stream
                  </button>
                </div>
              )}

              <div className="border-t border-gray-200 pt-4">
                <h3 className="text-sm font-medium text-gray-900 mb-2">Quick Tips</h3>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• Ensure good lighting and clear audio</li>
                  <li>• Position camera to show your work clearly</li>
                  <li>• Interact with viewers through comments</li>
                  <li>• Share your schedule beforehand</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Featured Streams */}
        <div className="lg:col-span-2">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Live Now</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredStreams.map((stream) => (
              <div key={stream.id} className="card hover:shadow-lg transition-shadow">
                <div className="aspect-w-16 aspect-h-9 bg-gray-100 rounded-lg mb-4 relative">
                  <VideoCameraIcon className="h-full w-full text-gray-300 p-8" />
                  <div className="absolute top-2 left-2 bg-red-600 text-white text-xs px-2 py-1 rounded-full flex items-center space-x-1">
                    <div className="h-2 w-2 bg-white rounded-full animate-pulse" />
                    <span>LIVE</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium text-gray-900">{stream.title}</h3>
                    <span className="text-sm text-gray-500">{stream.craft}</span>
                  </div>
                  <p className="text-sm text-gray-600">{stream.artisan}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <GlobeAltIcon className="h-4 w-4" />
                      <span>{stream.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <UserGroupIcon className="h-4 w-4" />
                      <span>{stream.viewers}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <HeartIcon className="h-4 w-4" />
                      <span>{stream.likes}K</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}