
import type { TranslateRequest, TranslateResponse } from '@ai-solo-projects/shared/types'

export const fetchTranslation = createServerFn({ method: 'POST' }).handler(
  async () => {
    console.info('Fetching Transation...')
    return axios
      .postForm(t<Array<TranslationType>>('http://localhost:3000/pollyglot'))

  }
)
