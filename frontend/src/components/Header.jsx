function Header({ user, onNavigate, onLogout }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <div>
          <h1 className="logo">Forum Board</h1>
          <p className="tagline">Share your thoughts with the community.</p>
        </div>

        <nav className="header-nav">
          {user ? (
            <>
              <span className="welcome">Hi, {user.user_metadata.username || user.email}</span>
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
