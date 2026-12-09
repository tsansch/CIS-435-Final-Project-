import { useState } from 'react'
import EditPostForm from './EditPostForm.jsx'
import CommentSection from './CommentSection.jsx'
import VoteButtons from './VoteButtons.jsx'
import UserLink from './UserLink.jsx'

function PostItem({ post, user, onDelete, onEdit, onNavigate }) {
  const [isEditing, setIsEditing] = useState(false)
  const [showComments, setShowComments] = useState(false)
  const [commentCount, setCommentCount] = useState(
    post.comments && post.comments[0] ? post.comments[0].count : 0,
  )

  const author = post.profiles ? post.profiles.username : null
  const date = new Date(post.created_at).toLocaleDateString()
  const isOwner = user && user.id === post.user_id

  async function handleSave(changes) {
    await onEdit(post.id, changes)
    setIsEditing(false)
  }

  if (isEditing) {
    return (
      <li className="post-card">
        <EditPostForm post={post} onSave={handleSave} onCancel={() => setIsEditing(false)} />
      </li>
    )
  }

  return (
    <li className="post-card post-with-votes">
      <VoteButtons key={user ? user.id : 'guest'} postId={post.id} votes={post.votes} user={user} />
      <div className="post-content">
        <h3>{post.title}</h3>
        <p className="post-body">{post.content}</p>
        <div className="post-footer">
          <p className="muted post-meta">
            Posted by <UserLink username={author} onNavigate={onNavigate} /> on {date}
          </p>
          <div className="form-buttons">
            <button type="button" className="btn-small" onClick={() => setShowComments(!showComments)}>
              {showComments ? 'Hide comments' : `Comments (${commentCount})`}
            </button>
            {isOwner && (
              <>
                <button type="button" className="btn-small" onClick={() => setIsEditing(true)}>
                  Edit
                </button>
                <button type="button" className="btn-small btn-delete" onClick={() => onDelete(post.id)}>
                  Delete
                </button>
              </>
            )}
          </div>
        </div>
        {showComments && (
          <CommentSection
            postId={post.id}
            postOwnerId={post.user_id}
            user={user}
            onNavigate={onNavigate}
            onCountChange={setCommentCount}
          />
        )}
      </div>
    </li>
  )
}

export default PostItem
