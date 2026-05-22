import {
  useState,
  useEffect,
  useRef
} from 'react'

import {
  FaPaperPlane
} from 'react-icons/fa'

import toast from 'react-hot-toast'

import Loader
from '../loaders/Loader'

import {
  askChatBotService
} from '../../services/chatbotService'

function ChatBot() {

  const [messages, setMessages] =
    useState([
      {
        sender: 'bot',

        text:
          "Say the symptoms of your illness here. Let's figure it out !"
      }
    ])

  const [input, setInput] = useState('')

  const [loading, setLoading] = useState(false)

  const messagesEndRef = useRef(null)

  useEffect(() => {

    messagesEndRef.current?.scrollIntoView({behavior: 'smooth'})

    }, [messages, loading])

  const handleSend = async () => {

      if (!input.trim()) return

      const userMessage = {
        sender: 'user',
        text: input
      }

      setMessages((prev) => [
        ...prev,
        userMessage
      ])

      const currentInput = input

      setInput('')

      try {

        setLoading(true)

        const data =
          await askChatBotService(
            currentInput
          )

        const botMessage = {
          sender: 'bot',
          text: data.reply
        }

        setMessages((prev) => [
          ...prev,
          botMessage
        ])

      } catch (error) {

        toast.error(
          error.response?.data?.message ||
          'Something went wrong'
        )

      } finally {

        setLoading(false)

      }
    }

  return (
    <div className='real-chatbot-container'>

      <div className='chatbot-header'>

        <h2>
          AI Health Assistant
        </h2>

      </div>

      <div className='real-chat-messages'>

        {messages.map((msg, index) => (

          <div
            key={index}
            className={
              msg.sender === 'user'
                ? 'user-message'
                : 'bot-message'
            }
          >

            {msg.text}

          </div>

        ))}

        {loading && (
          <Loader />
        )}

        <div ref={messagesEndRef}></div>

      </div>

      <div className='chatbot-input-section'>

        <input
          type='text'
          placeholder='Describe your symptoms...'
          value={input}
          onChange={(e) =>
            setInput(e.target.value)
          }
        />

        <button onClick={handleSend}>

          <FaPaperPlane />

        </button>

      </div>

    </div>
  )
}

export default ChatBot