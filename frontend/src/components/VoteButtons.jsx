import { useState } from 'react'
import { supabase } from '../supabaseClient.js'

function VoteButtons({ postId, votes, user }) {
  const initialScore = (votes || []).reduce((total, vote) => total + vote.value, 0)
  const initialVote = user ? (votes || []).find((vote) => vote.user_id === user.id) : null

  const [score, setScore] = useState(initialScore)
  const [myVote, setMyVote] = useState(initialVote ? initialVote.value : 0)
  const [saving, setSaving] = useState(false)

  async function handleVote(value) {
    if (!user) {
      window.alert('Log in to vote.')
      return
    }
    if (saving) return

    const newVote = myVote === value ? 0 : value
    const previousVote = myVote
    const previousScore = score

    setMyVote(newVote)
    setScore(score - previousVote + newVote)
    setSaving(true)

    const { error } =
      newVote === 0
        ? await supabase.from('votes').delete().eq('post_id', postId).eq('user_id', user.id)
        : await supabase
            .from('votes')
            .upsert({ post_id: postId, user_id: user.id, value: newVote }, { onConflict: 'post_id,user_id' })

    setSaving(false)

    if (error) {
      console.error('Error saving vote:', error.message)
      setMyVote(previousVote)
      setScore(previousScore)
    }
  }

  return (
    <div className="votes">
      <button
        type="button"
        className={'vote-btn' + (myVote === 1 ? ' vote-up-active' : '')}
        onClick={() => handleVote(1)}
        aria-label="Upvote"
        aria-pressed={myVote === 1}
      >
        ▲
      </button>
      <span className="vote-score">{score}</span>
      <button
        type="button"
        className={'vote-btn' + (myVote === -1 ? ' vote-down-active' : '')}
        onClick={() => handleVote(-1)}
        aria-label="Downvote"
        aria-pressed={myVote === -1}
      >
        ▼
      </button>
    </div>
  )
}

export default VoteButtons
