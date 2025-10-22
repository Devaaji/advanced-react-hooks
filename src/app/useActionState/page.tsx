'use client'
import { useActionState } from 'react'

// Step 1 – Define an action function
async function addComment(prevState: string[], formData: FormData) {
  const comment = formData.get("comment") as string
  await new Promise(r => setTimeout(r, 5000)) // simulate server delay
  return [...prevState, comment]
}

export default function CommentForm() {
  // Step 2 – Use useActionState
  const [comments, formAction, isPending] = useActionState(addComment, ['Hello 👋'])
 
  return (
    <div style={{ fontFamily: 'sans-serif', padding: 16 }}>
      <h3>Comments</h3>
      <ul>
       {/* Render all comments */}
        {comments.map((c, i) => (
          <li key={i}>{c}</li>
        ))}
      </ul>
      
      {/* Step 3 – Hook it into the form */}
      <form action={formAction}>
        <input name="comment" placeholder="Add a comment..." required />
        <button type="submit" disabled={isPending}>
          {isPending ? "Submitting..." : "Add Comment"}
        </button>
      </form>
    </div>
  )
}