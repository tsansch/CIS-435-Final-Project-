import UserLink from './UserLink.jsx'

function Header({ user, onNavigate, onLogout }) {
  function goHome(event) {
    event.preventDefault()
    onNavigate('/')
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <div>
          <h1 className="logo">
            <a href="/" className="logo-link" onClick={goHome}>
              Forum Board
            </a>
          </h1>
          <p className="tagline">Share your thoughts with the community.</p>
        </div>

        <nav className="header-nav">
          {user ? (
            <>
              <span className="welcome">
                Hi,{' '}
                {user.user_metadata.username ? (
                  <UserLink
                    username={user.user_metadata.username}
                    onNavigate={onNavigate}
                    className="user-link header-user-link"
                  />
                ) : (
                  user.email
                )}
              </span>
              <button type="button" className="btn-header" onClick={onLogout}>
                Log Out
              </button>
            </>
          ) : (
            <>
              <button type="button" className="btn-header" onClick={() => onNavigate('/login')}>
                Log In
              </button>
              <button type="button" className="btn-header btn-signup" onClick={() => onNavigate('/signup')}>
                Sign Up
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}

export default Header
