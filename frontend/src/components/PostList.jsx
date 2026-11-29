import PostItem from './PostItem.jsx'

function PostList({ posts, loading }) {
  if (loading) {
    return <p className="message">Loading posts...</p>
  }

  if (posts.length === 0) {
    return <p className="message">No posts yet. Be the first to create one!</p>
  }

  return (
    <ul className="post-list">
      {posts.map((post) => (
        <PostItem key={post.id} post={post} />
      ))}
    </ul>
  )
}

export default PostList
