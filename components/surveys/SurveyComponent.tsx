'use client'

import { useState } from 'react'

interface SurveyQuestion {
  id: string
  text_ar: string
  text_en: string
  type: 'yes_no' | 'single_choice' | 'likert_1_5' | 'short_text' | 'long_text'
  options?: string[]
}

interface SurveyComponentProps {
  questions: SurveyQuestion[]
  onComplete: (answers: Record<string, string | number>) => void
}

export default function SurveyComponent({ questions, onComplete }: SurveyComponentProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string | number>>({})

  const question = questions[currentQuestion]
  const progress = ((currentQuestion + 1) / questions.length) * 100

  const handleAnswer = (value: string | number) => {
    setAnswers(prev => ({
      ...prev,
      [question.id]: value
    }))
  }

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1)
    } else {
      onComplete(answers)
    }
  }

  const prevQuestion = () => {
    setCurrentQuestion(prev => Math.max(0, prev - 1))
  }

  return (
    <div className="max-w-2xl mx-auto p-6 text-right">
      {/* شريط التقدم */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-600">التقدم {Math.round(progress)}%</span>
          <span className="text-sm text-gray-600">{currentQuestion + 1} / {questions.length}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-blue-800 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* السؤال الحالي */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">
          {question.text_ar}
        </h2>

        {/* أنواع الإجابة المختلفة */}
        <div className="space-y-4">
          {question.type === 'yes_no' && (
            <div className="flex gap-4">
              <button
                onClick={() => handleAnswer('نعم')}
                className={`flex-1 py-3 px-4 rounded-lg border-2 transition-all ${
                  answers[question.id] === 'نعم' 
                    ? 'border-blue-800 bg-blue-800 text-white' 
                    : 'border-gray-300 hover:border-blue-800'
                }`}
              >
                نعم
              </button>
              <button
                onClick={() => handleAnswer('لا')}
                className={`flex-1 py-3 px-4 rounded-lg border-2 transition-all ${
                  answers[question.id] === 'لا' 
                    ? 'border-blue-800 bg-blue-800 text-white' 
                    : 'border-gray-300 hover:border-blue-800'
                }`}
              >
                لا
              </button>
            </div>
          )}

          {question.type === 'single_choice' && question.options && (
            <div className="space-y-2">
              {question.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(option)}
                  className={`w-full py-3 px-4 rounded-lg border-2 text-right transition-all ${
                    answers[question.id] === option
                      ? 'border-blue-800 bg-blue-800 text-white'
                      : 'border-gray-300 hover:border-blue-800'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          )}

          {question.type === 'likert_1_5' && (
            <div className="flex justify-between gap-2">
              {[1, 2, 3, 4, 5].map((rating) => (
                <button
                  key={rating}
                  onClick={() => handleAnswer(rating)}
                  className={`flex-1 py-3 rounded-lg border-2 transition-all ${
                    answers[question.id] === rating
                      ? 'border-yellow-500 bg-yellow-500 text-white'
                      : 'border-gray-300 hover:border-yellow-500'
                  }`}
                >
                  {rating}
                </button>
              ))}
            </div>
          )}

          {question.type === 'short_text' && (
            <input
              type="text"
              value={answers[question.id] as string || ''}
              onChange={(e) => handleAnswer(e.target.value)}
              className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-blue-800 focus:outline-none text-right"
              placeholder="اكتب إجابتك هنا..."
            />
          )}

          {question.type === 'long_text' && (
            <textarea
              value={answers[question.id] as string || ''}
              onChange={(e) => handleAnswer(e.target.value)}
              rows={4}
              className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-blue-800 focus:outline-none text-right"
              placeholder="اكتب إجابتك هنا..."
            />
          )}
        </div>
      </div>

      {/* أزرار التنقل */}
      <div className="flex gap-4 flex-row-reverse">
        <button
          onClick={prevQuestion}
          disabled={currentQuestion === 0}
          className="flex-1 py-3 px-6 bg-gray-300 text-gray-700 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-400 transition-colors"
        >
          السابق
        </button>
        <button
          onClick={nextQuestion}
          disabled={!answers[question.id]}
          className="flex-1 py-3 px-6 bg-blue-800 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-900 transition-colors"
        >
          {currentQuestion === questions.length - 1 ? 'إنهاء' : 'التالي'}
        </button>
      </div>
    </div>
  )
}