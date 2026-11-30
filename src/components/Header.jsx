function Header({ user }) {
  return (
    <header className="app-header">
      <h1 className="app-title">Reddit Feed</h1>
      <p className="welcome-message">
        Welcome, {user.firstName} {user.lastName}!
      </p>
    </header>
  );
}

export default Header;