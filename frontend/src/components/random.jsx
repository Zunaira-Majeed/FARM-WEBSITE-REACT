const { isAuthenticated, logout } = useAuth();

return (
  <div>
    {isAuthenticated ? (
      <button onClick={logout}>Logout</button>
    ) : (
      <Link to="/login">Login</Link>
    )}
  </div>
);
