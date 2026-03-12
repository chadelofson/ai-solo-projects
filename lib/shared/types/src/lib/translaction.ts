export interface TranslateRequest {
  text: string
  targetLanguage: string
}

export interface TranslateResponse {
  translatedText: string
  detectedLanguage?: string
}
