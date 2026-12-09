function UserLink({ username, onNavigate, className = 'user-link' }) {
  if (!username) {
    return <span>Unknown user</span>
  }

  const path = '/user/' + encodeURIComponent(username)

  function handleClick(event) {
    event.preventDefault()
    onNavigate(path)
  }

  return (
    <a href={path} className={className} onClick={handleClick}>
      {username}
    </a>
  )
}

export default UserLink
