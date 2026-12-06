import PostItem from './PostItem.jsx'

function PostList({ posts, totalCount, filterText, loading, user, onDelete, onEdit }) {
  if (loading) {
    return <p className="message">Loading posts...</p>
  }

  if (totalCount === 0) {
    return <p className="message">No posts yet. Be the first to create one!</p>
  }

  if (posts.length === 0) {
    return <p className="message">No posts match "{filterText}".</p>
  }

  return (
    <ul className="post-list">
      {posts.map((post) => (
        <PostItem key={post.id} post={post} user={user} onDelete={onDelete} onEdit={onEdit} />
      ))}
    </ul>
  )
}

export default PostList
