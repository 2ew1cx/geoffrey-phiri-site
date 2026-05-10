import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [currentQuote, setCurrentQuote] = useState(0)

  const quotes = [
    "The only way to do great work is to love what you do. - Steve Jobs",
    "Believe you can and you're halfway there. - Theodore Roosevelt",
    "Success is not final, failure is not fatal. - Winston Churchill",
    "The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt",
    "It is during our darkest moments that we must focus to see the light. - Aristotle",
    "The only impossible journey is the one you never begin. - Tony Robbins",
    "Life is what happens when you're busy making other plans. - John Lennon",
    "The way to get started is to quit talking and begin doing. - Walt Disney",
    "Don't let yesterday take up too much of today. - Will Rogers",
    "You learn more from failure than from success. - Unknown",
    "It's not whether you get knocked down, it's whether you get up. - Vince Lombardi",
    "If you are working on something that you really care about, you don't have to be pushed. The vision pulls you. - Steve Jobs",
    "People who are crazy enough to think they can change the world, are the ones who do. - Rob Siltanen",
    "Failure is the condiment that gives success its flavor. - Truman Capote",
    "Success is walking from failure to failure with no loss of enthusiasm. - Winston Churchill",
    "The only limit to our realization of tomorrow is our doubts of today. - Franklin D. Roosevelt",
    "What lies behind us and what lies before us are tiny matters compared to what lies within us. - Ralph Waldo Emerson",
    "The best time to plant a tree was 20 years ago. The second best time is now. - Chinese Proverb",
    "Your time is limited, don't waste it living someone else's life. - Steve Jobs",
    "The only person you are destined to become is the person you decide to be. - Ralph Waldo Emerson"
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length)
    }, 8000)
    return () => clearInterval(interval)
  }, [])

  const handleNextQuote = () => {
    setCurrentQuote((prev) => (prev + 1) % quotes.length)
  }

  const handlePrevQuote = () => {
    setCurrentQuote((prev) => (prev - 1 + quotes.length) % quotes.length)
  }

  return (
    <div className="app-container">
      <div className="quote-section">
        <h1 className="title">GEOFFREY PHIRI.COM</h1>
        <p className="subtitle">Motivational Quotes for Life</p>
        
        <div className="quote-card">
          <p className="quote-text">{quotes[currentQuote]}</p>
        </div>

        <div className="controls">
          <button className="btn-prev" onClick={handlePrevQuote}>← Previous</button>
          <span className="quote-counter">{currentQuote + 1} / {quotes.length}</span>
          <button className="btn-next" onClick={handleNextQuote}>Next →</button>
        </div>

        <div className="dots">
          {quotes.map((_, index) => (
            <div
              key={index}
              className={`dot ${index === currentQuote ? 'active' : ''}`}
              onClick={() => setCurrentQuote(index)}
            ></div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App
