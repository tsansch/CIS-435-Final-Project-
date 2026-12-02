function PostItem({ post, user, onDelete }) {
  const author = post.profiles ? post.profiles.username : 'Unknown user'
  const date = new Date(post.created_at).toLocaleDateString()
  const isOwner = user && user.id === post.user_id

  return (
    <li className="post-card">
      <h3>{post.title}</h3>
      <p className="post-body">{post.content}</p>
      <div className="post-footer">
        <p className="muted post-meta">Posted by {author} on {date}</p>
        {isOwner && (
          <button type="button" className="btn-delete" onClick={() => onDelete(post.id)}>
            Delete
          </button>
        )}
      </div>
    </li>
  )
}

export default PostItem
