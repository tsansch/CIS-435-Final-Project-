import PostItem from './PostItem.jsx'

function PostList({
  posts,
  totalCount,
  filterText,
  loading,
  user,
  onDelete,
  onEdit,
  onNavigate,
  emptyMessage = 'No posts yet. Be the first to create one!',
}) {
  if (loading) {
    return <p className="message">Loading posts...</p>
  }

  if (totalCount === 0) {
    return <p className="message">{emptyMessage}</p>
  }

  if (posts.length === 0) {
    return <p className="message">No posts match "{filterText}".</p>
  }

  return (
    <ul className="post-list">
      {posts.map((post) => (
        <PostItem
          key={post.id}
          post={post}
          user={user}
          onDelete={onDelete}
          onEdit={onEdit}
          onNavigate={onNavigate}
        />
      ))}
    </ul>
  )
}

export default PostList
