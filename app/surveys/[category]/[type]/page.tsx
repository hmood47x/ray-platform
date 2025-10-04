'use client'

import { useParams } from 'next/navigation'
import SurveyComponent from '@/components/surveys/SurveyComponent'

interface SurveyData {
  simple_survey: Array<{
    id: string
    text_ar: string
    text_en: string
    type: 'yes_no' | 'single_choice' | 'likert_1_5' | 'short_text' | 'long_text'
    options?: string[]
  }>
  category: string
  intro: {
    ar: string
  }
}

const surveyData: Record<string, SurveyData> = {
  entrepreneurs: {
    simple_survey: [
      {
        id: "q1",
        text_ar: "هل تشارك عادة في أنشطة مرتبطة بفئتك؟",
        text_en: "Do you usually participate in activities related to your category?",
        type: "yes_no"
      },
      {
        id: "q2",
        text_ar: "ما أكثر ما تحتاجه حاليًا لتطوير نفسك؟",
        text_en: "What do you currently need most to develop yourself?",
        type: "single_choice",
        options: ["التدريب", "الدعم المالي", "الإرشاد", "الوقت", "أخرى"]
      },
      {
        id: "q3",
        text_ar: "كيف تقيّم تجربتك اليومية؟",
        text_en: "How would you rate your daily experience?",
        type: "likert_1_5"
      },
      {
        id: "q4",
        text_ar: "🎯 لو قدرت تغيّر شيء واحد في يومك، وش يكون؟",
        text_en: "🎯 If you could change one thing in your day, what would it be?",
        type: "short_text"
      }
    ],
    category: "رواد الأعمال",
    intro: {
      ar: "👋 أهلاً بك في استبيان رواد الأعمال! لنأخذ نظرة على احتياجاتك وأفكارك لتطوير المستقبل.",
    }
  },
  health_fitness: {
    simple_survey: [
      {
        id: "q1",
        text_ar: "كم مرة تمارس الرياضة في الأسبوع؟",
        text_en: "How often do you exercise per week?",
        type: "single_choice",
        options: ["أقل من مرة", "1-2 مرات", "3-4 مرات", "5 مرات أو أكثر"]
      },
      {
        id: "q2",
        text_ar: "ما هو أكبر تحدي تواجهه في الحفاظ على لياقتك؟",
        text_en: "What is the biggest challenge you face in maintaining your fitness?",
        type: "long_text"
      }
    ],
    category: "الصحة واللياقة",
    intro: {
      ar: "👋 أهلاً بك في استبيان الصحة واللياقة!",
    }
  },
  job_seekers: {
    simple_survey: [
      {
        id: "q1",
        text_ar: "كم مدة البحث عن عمل؟",
        text_en: "How long have you been looking for a job?",
        type: "single_choice",
        options: ["أقل من شهر", "1-3 أشهر", "3-6 أشهر", "أكثر من 6 أشهر"]
      },
      {
        id: "q2",
        text_ar: "ما هي أكبر التحديات في البحث عن عمل؟",
        text_en: "What are the biggest challenges in job searching?",
        type: "long_text"
      }
    ],
    category: "الباحثون عن عمل",
    intro: {
      ar: "👋 أهلاً بك في استبيان الباحثون عن عمل!",
    }
  },
  students_academics: {
    simple_survey: [
      {
        id: "q1",
        text_ar: "ما هو تخصصك الدراسي؟",
        text_en: "What is your field of study?",
        type: "short_text"
      },
      {
        id: "q2",
        text_ar: "كيف تقيم تجربتك التعليمية؟",
        text_en: "How do you rate your educational experience?",
        type: "likert_1_5"
      }
    ],
    category: "الطلاب والأكاديميون",
    intro: {
      ar: "👋 أهلاً بك في استبيان الطلاب والأكاديميون!",
    }
  }
}

export default function SurveyPage() {
  const params = useParams()
  const category = params.category as string

  const categoryData = surveyData[category]

  if (!categoryData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-8">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-red-600 mb-4">⚠️ الاستبيان غير موجود</h1>
          <p className="text-lg text-gray-600">لم نتمكن من العثور على الاستبيان المطلوب.</p>
        </div>
      </div>
    )
  }

  const questions = categoryData.simple_survey

  const handleSurveyComplete = (answers: Record<string, string | number>) => {
    console.log('الإجابات:', answers)
    alert('شكراً لمشاركتك! تم حفظ إجاباتك بنجاح.')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-8">
      <div className="container mx-auto px-4">
        {/* الهيدر */}
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-blue-800 mb-4">
            {categoryData.category}
          </h1>
          <p className="text-lg text-gray-600">
            {categoryData.intro.ar}
          </p>
        </header>

        {/* محتوى الاستبيان */}
        <SurveyComponent
          questions={questions}
          onComplete={handleSurveyComplete}
        />
      </div>
    </div>
  )
}