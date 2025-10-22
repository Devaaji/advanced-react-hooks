'use client'
import { useState } from 'react'
import { useOptimistic } from 'react'

export default function CommentDemo() {
  // Step 1: Original state
  const [comments, setComments] = useState<string[]>(['Hello 👋'])

  // Step 2: Optimistic state
  const [optimisticComments, addOptimisticComment] = useOptimistic(
    comments,
    (state, newComment: string) => [...state, newComment]
  )

  async function handleAddComment(comment: string) {
    // Step 3: Add optimistic update (immediate UI feedback)
    addOptimisticComment(comment)

    // Step 4: Update real state after "server" responds
    await new Promise(r => setTimeout(r, 1000))
    setComments(prev => [...prev, comment])
  }

  return (
    <div style={{ fontFamily: 'sans-serif', padding: 16 }}>
      <h3>Comments</h3>
      <ul>
        {optimisticComments.map((c, i) => (
          <li key={i}>{c}</li>
        ))}
      </ul>
      <button onClick={() => handleAddComment('New comment ✨')}>
        Add Comment
      </button>
    </div>
  )
}
