"use client"
import { useFormStatus } from "react-dom"

async function saveMessage(formData: FormData) {
  "use server"
  const msg = formData.get("message")
  await new Promise(r => setTimeout(r, 1000))
  console.log("Saved:", msg)
}

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <button type="submit" disabled={pending}>
      {pending ? "Saving..." : "Send"}
    </button>
  )
}

export default function MessageForm() {
  return (
    <form action={saveMessage}>
      <input name="message" placeholder="Type a message..." required />
      <SubmitButton />
    </form>
  )
}
