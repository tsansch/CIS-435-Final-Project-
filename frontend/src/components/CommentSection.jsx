import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient.js'
import UserLink from './UserLink.jsx'

function CommentSection({ postId, postOwnerId, user, onCountChange, onNavigate }) {
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)
  const [text, setText] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    let ignore = false

    supabase
      .from('comments')
      .select('id, content, created_at, user_id, profiles(username)')
      .eq('post_id', postId)
      .order('created_at', { ascending: true })
      .then(({ data, error }) => {
        if (ignore) return
        if (error) {
          console.error('Error fetching comments:', error.message)
          setErrorMessage('Could not load comments.')
        } else {
          setComments(data || [])
        }
        setLoading(false)
      })

    return () => {
      ignore = true
    }
  }, [postId])

  async function handleSubmit(event) {
    event.preventDefault()

    if (!text.trim()) {
      setErrorMessage('Comment cannot be empty.')
      return
    }

    setErrorMessage('')
    setSubmitting(true)

    const { data, error } = await supabase
      .from('comments')
      .insert({ post_id: postId, user_id: user.id, content: text.trim() })
      .select('id, content, created_at, user_id, profiles(username)')
      .single()

    setSubmitting(false)

    if (error) {
      console.error('Error adding comment:', error.message)
      setErrorMessage(error.message)
      return
    }

    const updated = [...comments, data]
    setComments(updated)
    onCountChange(updated.length)
    setText('')
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this comment?')) return

    const { error } = await supabase.from('comments').delete().eq('id', id)

    if (error) {
      console.error('Error deleting comment:', error.message)
      return
    }

    const updated = comments.filter((comment) => comment.id !== id)
    setComments(updated)
    onCountChange(updated.length)
  }

  return (
    <div className="comments">
      {loading ? (
        <p className="muted comment-note">Loading comments...</p>
      ) : comments.length === 0 ? (
        <p className="muted comment-note">No comments yet.</p>
      ) : (
        <ul className="comment-list">
          {comments.map((comment) => (
            <li key={comment.id} className="comment">
              <p className="comment-body">{comment.content}</p>
              <div className="post-footer">
                <p className="muted post-meta">
                  <UserLink
                    username={comment.profiles ? comment.profiles.username : null}
                    onNavigate={onNavigate}
                  />{' '}
                  on{' '}
                  {new Date(comment.created_at).toLocaleDateString()}
                </p>
                {user && (user.id === comment.user_id || user.id === postOwnerId) && (
                  <button
                    type="button"
                    className="btn-small btn-delete"
                    onClick={() => handleDelete(comment.id)}
                  >
                    Delete
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      {user ? (
        <form className="comment-form" onSubmit={handleSubmit}>
          <textarea
            rows="2"
            placeholder="Write a comment..."
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
          {errorMessage && <p className="error">{errorMessage}</p>}
          <div className="form-buttons">
            <button type="submit" className="btn-save" disabled={submitting}>
              {submitting ? 'Posting...' : 'Comment'}
            </button>
          </div>
        </form>
      ) : (
        <p className="muted comment-note">Log in to leave a comment.</p>
      )}
    </div>
  )
}

export default CommentSection
