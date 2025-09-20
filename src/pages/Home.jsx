import { Link } from 'react-router-dom'
import { PencilSquareIcon, SparklesIcon, ChatBubbleBottomCenterTextIcon, VideoCameraIcon } from '@heroicons/react/24/outline'

const features = [
  {
    name: 'AI Storytelling Studio',
    description: 'Transform your craft into compelling stories with AI-powered content generation.',
    icon: PencilSquareIcon,
    href: '/storytelling'
  },
  {
    name: 'AI Craft Designer',
    description: 'Blend traditional motifs with modern trends using AI-generated design suggestions.',
    icon: SparklesIcon,
    href: '/designer'
  },
  {
    name: 'CraftAI Mentor',
    description: 'Get personalized marketing advice and business strategies from our AI mentor.',
    icon: ChatBubbleBottomCenterTextIcon,
    href: '/mentor'
  },
  {
    name: 'Digital Haat',
    description: 'Showcase your craftsmanship through live streaming and connect with global audiences.',
    icon: VideoCameraIcon,
    href: '/haat'
  },
]

export default function Home() {
  return (
    <div className="relative isolate">
      {/* Hero section */}
      <div className="relative pt-14">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              Empowering Indian Artisans
              <br />
              <span className="text-primary-600">in the Digital Age</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Kala-Yug brings the power of AI to traditional craftsmanship,
              helping artisans tell their stories, innovate their designs,
              and reach global audiences while preserving their cultural heritage.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                to="/storytelling"
                className="btn-primary text-base font-semibold leading-7"
              >
                Get Started
              </Link>
              <Link
                to="/mentor"
                className="text-base font-semibold leading-7 text-gray-900 hover:text-primary-600"
              >
                Learn more <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Feature section */}
      <div className="mx-auto mt-8 max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-primary-600">Everything you need</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Digital Tools for Traditional Artisans
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Our AI-powered platform provides all the tools you need to bring your craft to the digital world,
            without compromising on tradition or authenticity.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-2">
            {features.map((feature) => (
              <Link
                key={feature.name}
                to={feature.href}
                className="card hover:shadow-lg transition-shadow duration-300 ease-in-out"
              >
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                  <feature.icon className="h-5 w-5 flex-none text-primary-600" aria-hidden="true" />
                  {feature.name}
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                  <p className="flex-auto">{feature.description}</p>
                </dd>
              </Link>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}