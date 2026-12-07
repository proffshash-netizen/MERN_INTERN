import { useState } from 'react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { askAi } from '../services/StudentApi'

const AiChat = () => {
  const [question, setQuestion] = useState('')
  const [reply, setReply] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSend = async (e) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)
    try {
      const data = await askAi(question)
      setReply(data.ans || '')
    } catch (requestError) {
      setError(requestError.message || 'The AI request failed.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex-1 p-6">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">AI Assistant</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <form onSubmit={handleSend} className="flex gap-2">
            <Input type="text" placeholder="Ask anything" value={question} onChange={(e) => setQuestion(e.target.value)} required/>
            <Button type="submit" disabled={isLoading}>{isLoading ? 'Sending...' : 'Send'}</Button>
          </form>
          {reply && (<div className="rounded-lg border p-3 text-sm whitespace-pre-wrap">{reply}</div>)}
          {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        </CardContent>
      </Card>
    </div>
  ) 
}

export default AiChat
