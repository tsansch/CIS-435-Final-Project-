import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient.js'
import Signup from './pages/Signup.jsx'
import Login from './pages/Login.jsx'
import Header from './components/Header.jsx'
import CreatePost from './components/CreatePost.jsx'
import PostList from './components/PostList.jsx'
import SearchBar from './components/SearchBar.jsx'

function App() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState(null)
  const [currentPath, setCurrentPath] = useState(window.location.pathname)
  const [filterText, setFilterText] = useState('')
  const [sortOrder, setSortOrder] = useState('newest')

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session ? data.session.user : null)
    })

    const listener = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session ? session.user : null)
    })

    return () => listener.data.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    function handlePopState() {
      setCurrentPath(window.location.pathname)
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    fetchPosts()
  }, [])

  function navigate(path) {
    window.history.pushState({}, '', path)
    setCurrentPath(path)
    window.scrollTo(0, 0)
  }

  async function fetchPosts() {
    const { data, error } = await supabase
      .from('posts')
      .select('id, title, content, created_at, user_id, profiles!posts_user_id_fkey(username), comments(count), votes(user_id, value)')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching posts:', error.message)
    } else {
      setPosts(data || [])
    }

    setLoading(false)
  }

  async function handleLogout() {
    await supabase.auth.signOut()
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this post?')) return

    const { error } = await supabase.from('posts').delete().eq('id', id)

    if (error) {
      console.error('Error deleting post:', error.message)
      return
    }

    setPosts((prev) => prev.filter((post) => post.id !== id))
  }

  async function handleEdit(id, changes) {
    const { error } = await supabase.from('posts').update(changes).eq('id', id)

    if (error) {
      console.error('Error editing post:', error.message)
      return
    }

    setPosts((prev) => prev.map((post) => (post.id === id ? { ...post, ...changes } : post)))
  }

  const search = filterText.trim().toLowerCase()
  const filteredPosts = posts.filter(
    (post) =>
      post.title.toLowerCase().includes(search) ||
      post.content.toLowerCase().includes(search),
  )
  const shownPosts = sortOrder === 'oldest' ? [...filteredPosts].reverse() : filteredPosts

  if (currentPath === '/signup') {
    return <Signup onNavigate={navigate} />;
  }

  if (currentPath === '/login') {
    return <Login onLogin={() => navigate('/')} />
  }

  if (currentPath.startsWith('/user/')) {
    const profileName = decodeURIComponent(currentPath.slice('/user/'.length))
    const userPosts = posts.filter(
      (post) => post.profiles && post.profiles.username === profileName,
    )

    return (
      <div className="home">
        <Header user={user} onNavigate={navigate} onLogout={handleLogout} />

        <main className="home-main">
          <section>
            <button type="button" className="btn-small back-link" onClick={() => navigate('/')}>
              ← All posts
            </button>
            <div className="list-header">
              <h2 className="section-title">
                Posts by {profileName} ({userPosts.length})
              </h2>
            </div>
            <PostList
              posts={userPosts}
              totalCount={userPosts.length}
              filterText=""
              loading={loading}
              user={user}
              onDelete={handleDelete}
              onEdit={handleEdit}
              onNavigate={navigate}
              emptyMessage={`${profileName} hasn't posted anything yet.`}
            />
          </section>
        </main>
      </div>
    )
  }

  return (
    <div className="home">
      <Header user={user} onNavigate={navigate} onLogout={handleLogout} />

      <main className="home-main">
        {user ? (
          <CreatePost user={user} onPostCreated={fetchPosts} />
        ) : (
          <p className="message">Sign up or log in to create a post.</p>
        )}

        <section>
          <div className="list-header">
            <h2 className="section-title">Recent Posts ({posts.length})</h2>
            <div className="list-controls">
              <SearchBar value={filterText} onChange={setFilterText} />
              <select
                className="sort-select"
                value={sortOrder}
                onChange={(event) => setSortOrder(event.target.value)}
              >
                <option value="newest">Newest</option>
                <option value="oldest">Oldest</option>
              </select>
            </div>
          </div>
          <PostList
            posts={shownPosts}
            totalCount={posts.length}
            filterText={filterText}
            loading={loading}
            user={user}
            onDelete={handleDelete}
            onEdit={handleEdit}
            onNavigate={navigate}
          />
        </section>
      </main>
    </div>
  )
}

export default App
