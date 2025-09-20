import { useState } from 'react'
import { PhotoIcon, ArrowUpTrayIcon } from '@heroicons/react/24/outline'

export default function StorytellingStudio() {
  const [selectedFile, setSelectedFile] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [generatedContent, setGeneratedContent] = useState(null)

  const handleFileChange = (event) => {
    const file = event.target.files[0]
    if (file && (file.type.startsWith('image/') || file.type.startsWith('video/'))) {
      setSelectedFile(file)
    } else {
      alert('Please select an image or video file')
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!selectedFile) {
      alert('Please select a file first')
      return
    }

    setIsLoading(true)
    // TODO: Implement actual API call to Vertex AI
    // For now, we'll simulate a response
    setTimeout(() => {
      setGeneratedContent({
        description: 'This handcrafted piece showcases the intricate artistry of traditional Indian craftsmanship. Each detail tells a story of centuries-old techniques passed down through generations. The vibrant colors and unique patterns reflect the rich cultural heritage of the artisan\'s region.',
        socialMedia: [
          '#HandmadeInIndia #TraditionalCraft #ArtisanMade',
          'Discover the beauty of traditional Indian craftsmanship! 🎨✨',
          'Each piece tells a unique story of heritage and skill. 🧵🪢'
        ],
        culturalStory: 'This craft technique originated in the 15th century, when local artisans began developing their distinctive style. The motifs represent traditional symbols of prosperity and harmony.'
      })
      setIsLoading(false)
    }, 2000)
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center">
        <h1 className="section-title">AI Storytelling Studio</h1>
        <p className="mt-2 text-lg text-gray-600">
          Transform your craft into compelling stories that resonate with global audiences.
        </p>
      </div>

      <div className="mt-10">
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="card">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Upload your product image or video
                </label>
                <div className="mt-2 flex justify-center rounded-lg border border-dashed border-gray-900/25 px-6 py-10">
                  <div className="text-center">
                    {selectedFile ? (
                      <div className="text-sm text-gray-600">
                        <ArrowUpTrayIcon className="mx-auto h-12 w-12 text-gray-300" aria-hidden="true" />
                        <p>Selected file: {selectedFile.name}</p>
                      </div>
                    ) : (
                      <div>
                        <PhotoIcon className="mx-auto h-12 w-12 text-gray-300" aria-hidden="true" />
                        <div className="mt-4 flex text-sm leading-6 text-gray-600">
                          <label className="relative cursor-pointer rounded-md bg-white font-semibold text-primary-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-primary-600 focus-within:ring-offset-2 hover:text-primary-500">
                            <span>Upload a file</span>
                            <input
                              type="file"
                              className="sr-only"
                              accept="image/*,video/*"
                              onChange={handleFileChange}
                            />
                          </label>
                          <p className="pl-1">or drag and drop</p>
                        </div>
                        <p className="text-xs leading-5 text-gray-600">PNG, JPG, GIF up to 10MB</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="btn-primary w-full"
                disabled={!selectedFile || isLoading}
              >
                {isLoading ? 'Generating Content...' : 'Generate Content'}
              </button>
            </div>
          </div>
        </form>

        {generatedContent && (
          <div className="mt-8 space-y-8">
            <div className="card">
              <h3 className="text-lg font-medium text-gray-900">Product Description</h3>
              <p className="mt-2 text-gray-600">{generatedContent.description}</p>
            </div>

            <div className="card">
              <h3 className="text-lg font-medium text-gray-900">Social Media Content</h3>
              <div className="mt-2 space-y-2">
                {generatedContent.socialMedia.map((content, index) => (
                  <p key={index} className="text-gray-600">{content}</p>
                ))}
              </div>
            </div>

            <div className="card">
              <h3 className="text-lg font-medium text-gray-900">Cultural Heritage Story</h3>
              <p className="mt-2 text-gray-600">{generatedContent.culturalStory}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}