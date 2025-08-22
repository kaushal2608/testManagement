import '../../App.css';


function Header({ isAuthenticated, onLogout, currentView, setCurrentView }) {
  if (!isAuthenticated) return null;

  return (
    <header className="header">
      <div className="header-content">
        <h1>Test Management System</h1>
        <nav className="nav">
          <button 
            className={currentView === 'dashboard' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setCurrentView('dashboard')}
          >
            Dashboard
          </button>
          <button 
            className={currentView === 'create-test' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setCurrentView('create-test')}
          >
            Create Test
          </button>
          <button className="logout-btn" onClick={onLogout}>
            Logout
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Header;