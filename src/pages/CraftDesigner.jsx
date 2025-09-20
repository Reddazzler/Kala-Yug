import { useState } from 'react'
import { PhotoIcon, ArrowUpTrayIcon, SwatchIcon } from '@heroicons/react/24/outline'

const designStyles = [
  { id: 'modern', name: 'Modern Fusion' },
  { id: 'traditional', name: 'Traditional' },
  { id: 'contemporary', name: 'Contemporary' },
  { id: 'minimalist', name: 'Minimalist' },
]

const colorPalettes = [
  { id: 'earthy', name: 'Earthy Tones', colors: ['#8B4513', '#DAA520', '#CD853F', '#D2691E'] },
  { id: 'vibrant', name: 'Vibrant India', colors: ['#FF9933', '#FF1F5B', '#138808', '#000080'] },
  { id: 'pastel', name: 'Soft Pastels', colors: ['#FFB5C5', '#FFE4E1', '#E6E6FA', '#98FB98'] },
  { id: 'jewel', name: 'Jewel Tones', colors: ['#800020', '#4B0082', '#006400', '#FFD700'] },
]

export default function CraftDesigner() {
  const [selectedFile, setSelectedFile] = useState(null)
  const [selectedStyle, setSelectedStyle] = useState('modern')
  const [selectedPalette, setSelectedPalette] = useState('vibrant')
  const [isLoading, setIsLoading] = useState(false)
  const [generatedDesigns, setGeneratedDesigns] = useState(null)

  const handleFileChange = (event) => {
    const file = event.target.files[0]
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file)
    } else {
      alert('Please select an image file')
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!selectedFile) {
      alert('Please select a file first')
      return
    }

    setIsLoading(true)
    // TODO: Implement actual API call to Vertex AI Imagen
    // For now, we'll simulate a response
    setTimeout(() => {
      setGeneratedDesigns({
        variations: [
          { id: 1, description: 'Modern interpretation with selected color palette' },
          { id: 2, description: 'Alternative design with traditional elements' },
          { id: 3, description: 'Minimalist version of the original pattern' },
          { id: 4, description: 'Bold, contemporary adaptation' },
        ]
      })
      setIsLoading(false)
    }, 2000)
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center">
        <h1 className="section-title">AI Craft Designer</h1>
        <p className="mt-2 text-lg text-gray-600">
          Blend traditional motifs with modern trends to create innovative designs.
        </p>
      </div>

      <div className="mt-10">
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="card">
            <div className="space-y-6">
              {/* File Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Upload your traditional motif or pattern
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
                              accept="image/*"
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

              {/* Design Style Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Choose Design Style
                </label>
                <div className="grid grid-cols-2 gap-4">
                  {designStyles.map((style) => (
                    <button
                      key={style.id}
                      type="button"
                      className={`${selectedStyle === style.id
                        ? 'ring-2 ring-primary-600 text-primary-600'
                        : 'ring-1 ring-gray-200 text-gray-900'
                        } p-4 rounded-lg text-sm font-medium hover:bg-gray-50`}
                      onClick={() => setSelectedStyle(style.id)}
                    >
                      {style.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Palette Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Color Palette
                </label>
                <div className="grid grid-cols-2 gap-4">
                  {colorPalettes.map((palette) => (
                    <button
                      key={palette.id}
                      type="button"
                      className={`${selectedPalette === palette.id
                        ? 'ring-2 ring-primary-600'
                        : 'ring-1 ring-gray-200'
                        } p-4 rounded-lg hover:bg-gray-50`}
                      onClick={() => setSelectedPalette(palette.id)}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-900">{palette.name}</span>
                        <div className="flex space-x-1">
                          {palette.colors.map((color) => (
                            <div
                              key={color}
                              className="w-4 h-4 rounded-full"
                              style={{ backgroundColor: color }}
                            />
                          ))}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="btn-primary w-full"
                disabled={!selectedFile || isLoading}
              >
                {isLoading ? 'Generating Designs...' : 'Generate Designs'}
              </button>
            </div>
          </div>
        </form>

        {/* Generated Designs */}
        {generatedDesigns && (
          <div className="mt-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Generated Design Variations</h2>
            <div className="grid grid-cols-2 gap-6">
              {generatedDesigns.variations.map((design) => (
                <div key={design.id} className="card">
                  <div className="aspect-w-1 aspect-h-1 bg-gray-100 rounded-lg mb-4">
                    <SwatchIcon className="h-full w-full text-gray-300" aria-hidden="true" />
                  </div>
                  <p className="text-sm text-gray-600">{design.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}