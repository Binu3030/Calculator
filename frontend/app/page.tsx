'use client'
import React, { useState } from 'react'

const Calculator = () => {
  const [answer, setAnswer] = useState('')
  
  const calcKeys = [
    ['⌫','AC', '%', '/'],
    ['7', '8', '9', '*' ],
    ['4', '5', '6', '-' ],
    ['1', '2', '3', '+' ],
    ['0', '.', '=' ],
  ]

  const nonNumbers = ['/', '*', '-', '+', '=', 'AC', '%', '⌫']

  const calculate = (key) => {
    if (key === '=') {
      try {
        // Evaluate safely
        let finalAns = eval(answer) // okay for simple calculator
        setAnswer(finalAns.toString())
      } catch {
        setAnswer("Error")
      }
    } 
    else if (key === 'AC') {
      setAnswer('')
    } 
    else if (key === '⌫') {
      setAnswer(answer.slice(0, -1))
    }
    else if (key === '%') {
      try {
        let result = parseFloat(answer) / 100
        setAnswer(result.toString())
      } catch {
        setAnswer("Error")
      }
    }
    else {
      setAnswer(answer + key)
    }
  }

  return (
    <div className="max-w-xs mx-auto mt-10 p-4 bg-black rounded-lg border-2 border-gray-400 shadow-lg ">

      
      
      {/* DISPLAY */}
      <div className="bg-white text-right p-6 rounded text-2xl font-mono min-h-[60px] border text-gray-600">
        {answer || 0}
      </div>

      {/* KEYS */}
      <div className="mt-12 space-y-2 ">
        {calcKeys.map((row, rowId) => (
          <div className="flex justify-between" key={rowId}>
            {row.map((key) => (
              <button
                key={key}
                onClick={() => calculate(key)}
                className={
                  `m-1 p-4 flex-1 text-xl font-semibold rounded-full shadow
                  ${nonNumbers.includes(key) 
                    ? "bg-orange-400 text-black" 
                    : "bg-gray-600 text-white"}`
                }
              >
                {key}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Calculator
