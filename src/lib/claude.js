const API_KEY = import.meta.env.VITE_GROQ_API_KEY
const MODEL = 'llama-3.3-70b-versatile'
const BASE_URL = 'https://api.groq.com/openai/v1/chat/completions'

async function callGroq(systemPrompt, userMessage) {
  const res = await fetch(BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 500,
      temperature: 0.9,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage },
      ],
    }),
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err?.error?.message || `Groq API error ${res.status}`)
  }
  const data = await res.json()
  return data.choices?.[0]?.message?.content || ''
}

// Generate a secret rule and AI's first example word
export async function generateRuleAndFirstWord() {
  const system = `You are the host of the Island Game — a word pattern game.
Pick ONE creative fun secret rule. Then give ONE example word that follows the rule.
Rules must be based on wordplay/language patterns like:
- Words that contain a double letter (e.g. balloon, coffee, happy)
- Words that are also animals (e.g. crane, bat, bear)
- Words that rhyme with a color (e.g. bed, true, green-bean)
- Words with exactly 5 letters
- Words that start with a silent letter
Make it tricky but fair — discoverable in 5–10 guesses.
Respond ONLY with valid JSON (no markdown, no backticks):
{"rule": "the secret rule", "category": "one word: spelling/rhyme/grammar/letters/animals", "firstWord": "one example word that follows your rule"}`

  const text = await callGroq(system, 'Pick a rule and give your first example word.')
  const clean = text.replace(/```json|```/g, '').trim()
  return JSON.parse(clean)
}

// AI picks a word that matches the rule (for its turn)
export async function getAIWord(rule, previousWords) {
  const system = `You are the host of the Island Game. The secret rule is: "${rule}"
It's your turn. Say ONE word that follows the rule. 
Do NOT repeat any of these already-used words: ${previousWords.join(', ')}.
Respond ONLY with valid JSON (no markdown, no backticks):
{"word": "your word here"}`

  const text = await callGroq(system, 'Give your word for this round.')
  const clean = text.replace(/```json|```/g, '').trim()
  return JSON.parse(clean)
}

// Judge whether a player's word follows the rule
export async function judgeWord(rule, word, previousWords) {
  const system = `You are the host of the Island Game. The secret rule is: "${rule}"
A player says a word. Decide if it follows the rule. Answer yes or no with a very short cryptic reaction (max 8 words) that hints at the pattern without revealing it.
Respond ONLY with valid JSON (no markdown, no backticks):
{"allowed": true_or_false, "reaction": "short cryptic reaction max 8 words"}`

  const text = await callGroq(system, `Player's word: ${word}`)
  const clean = text.replace(/```json|```/g, '').trim()
  return JSON.parse(clean)
}

// Give a hint (max 3 per game)
export async function getHint(rule, hintsUsed, previousWords) {
  const system = `You are the host of the Island Game. The secret rule is: "${rule}"
The players asked for hint #${hintsUsed + 1}. Give a helpful but still cryptic hint.
Don't reveal the rule directly. Make each hint progressively more revealing.
Words used so far: ${previousWords.join(', ')}
Respond ONLY with valid JSON (no markdown, no backticks):
{"hint": "your hint here (max 20 words)"}`

  const text = await callGroq(system, `Give hint number ${hintsUsed + 1}.`)
  const clean = text.replace(/```json|```/g, '').trim()
  return JSON.parse(clean)
}

// Judge if a player's rule guess is correct
export async function judgeRuleGuess(rule, guess) {
  const system = `You are the host of the Island Game. The secret rule is: "${rule}"
A player guesses the rule. Be generous — accept if they capture the core idea.
Respond ONLY with valid JSON (no markdown, no backticks):
{"correct": true_or_false, "response": "short fun reaction max 15 words"}`

  const text = await callGroq(system, `Player's rule guess: ${guess}`)
  const clean = text.replace(/```json|```/g, '').trim()
  return JSON.parse(clean)
}
