export type ResultType =
  | 'ddl_warrior'
  | 'night_owl'
  | 'library_pretender'
  | 'cafeteria_wanderer'
  | 'social_battery_low'
  | 'startup_brain'
  | 'exam_temp_believer'
  | 'emotionally_stable_tank'

export interface Option {
  id: string
  text: string
  scores: Partial<Record<ResultType, number>>
}

export interface Question {
  id: number
  text: string
  options: Option[]
}

export interface Result {
  type: ResultType
  name: string
  keywords: string[]
  description: string
  advantages: string[]
  dangerSigns: string[]
  dailyTip: string
  shareText: string
  roommateComment: string
  survivalTip: string
}

export interface QuizState {
  currentQuestion: number
  answers: Record<number, string>
  scores: Partial<Record<ResultType, number>>
}
