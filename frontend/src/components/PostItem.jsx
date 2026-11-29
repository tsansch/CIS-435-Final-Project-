function PostItem({ post }) {
  const author = post.profiles ? post.profiles.username : 'Unknown user'
  const date = new Date(post.created_at).toLocaleDateString()

  return (
    <li className="post-card">
      <h3>{post.title}</h3>
      <p className="post-body">{post.content}</p>
      <p className="muted post-meta">Posted by {author} on {date}</p>
    </li>
  )
}

export default PostItem
