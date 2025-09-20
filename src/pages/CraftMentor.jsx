import { useState } from 'react'
import { ChatBubbleLeftIcon, ChatBubbleLeftEllipsisIcon } from '@heroicons/react/24/outline'

const sampleQuestions = [
  'How can I improve my sales during festival seasons?',
  'What are the best ways to photograph my crafts?',
  'How should I price my handmade products?',
  'Which social media platform is best for my craft?'
]

export default function CraftMentor() {
  const [messages, setMessages] = useState([])
  const [inputMessage, setInputMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!inputMessage.trim()) return

    const newMessage = {
      id: Date.now(),
      text: inputMessage,
      sender: 'user'
    }

    setMessages(prev => [...prev, newMessage])
    setInputMessage('')
    setIsLoading(true)

    // TODO: Implement actual API call to Vertex AI
    // For now, we'll simulate a response
    setTimeout(() => {
      const response = {
        id: Date.now() + 1,
        text: generateMockResponse(inputMessage),
        sender: 'ai'
      }
      setMessages(prev => [...prev, response])
      setIsLoading(false)
    }, 1500)
  }

  const handleQuickQuestion = (question) => {
    setInputMessage(question)
  }

  const generateMockResponse = (question) => {
    // Simple mock responses based on keywords
    if (question.toLowerCase().includes('festival') || question.toLowerCase().includes('season')) {
      return 'Start preparing at least 2-3 months before major festivals. Create festival-specific collections, use themed packaging, and leverage social media to showcase your preparations. Consider early-bird discounts for pre-orders.'
    }
    if (question.toLowerCase().includes('photograph')) {
      return 'Use natural lighting whenever possible. Shoot during golden hours (early morning or late afternoon). Include both close-up shots showing details and wider shots showing scale. Use neutral backgrounds to make your craft stand out.'
    }
    if (question.toLowerCase().includes('price')) {
      return 'Calculate your material costs and time spent. Add overhead costs (tools, workspace, etc.). Research similar products in the market. Consider your unique value proposition. Don\'t undervalue your craftsmanship - premium pricing can actually attract the right customers.'
    }
    if (question.toLowerCase().includes('social media')) {
      return 'Instagram is excellent for visual crafts due to its photo-focused nature. Use Pinterest for long-term discovery. Facebook is good for building community and selling locally. Consider YouTube for showing your process.'
    }
    return 'Thank you for your question. Let me help you with that. Could you provide more specific details about your craft and business goals?'
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center">
        <h1 className="section-title">CraftAI Mentor</h1>
        <p className="mt-2 text-lg text-gray-600">
          Get personalized marketing advice and business strategies for your craft business.
        </p>
      </div>

      <div className="mt-10">
        {/* Quick Questions */}
        <div className="card mb-8">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Quick Questions</h2>
          <div className="grid grid-cols-2 gap-4">
            {sampleQuestions.map((question, index) => (
              <button
                key={index}
                className="text-left px-4 py-2 rounded-lg border border-gray-200 hover:border-primary-500 hover:text-primary-600 text-sm"
                onClick={() => handleQuickQuestion(question)}
              >
                {question}
              </button>
            ))}
          </div>
        </div>

        {/* Chat Interface */}
        <div className="card min-h-[400px] flex flex-col">
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`flex items-start space-x-2 max-w-[80%] ${message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}
                >
                  <div className="flex-shrink-0">
                    {message.sender === 'user' ? (
                      <ChatBubbleLeftIcon className="h-6 w-6 text-gray-400" />
                    ) : (
                      <ChatBubbleLeftEllipsisIcon className="h-6 w-6 text-primary-600" />
                    )}
                  </div>
                  <div
                    className={`rounded-lg p-4 ${message.sender === 'user'
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-900'
                      }`}
                  >
                    {message.text}
                  </div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 rounded-lg p-4">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="p-4 border-t border-gray-200">
            <div className="flex space-x-4">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Ask your question here..."
                className="input-field"
              />
              <button
                type="submit"
                className="btn-primary"
                disabled={!inputMessage.trim() || isLoading}
              >
                Send
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}