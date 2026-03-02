import { Link, Outlet } from 'react-router-dom';

export default function Navigation() {
  return (
    <div>
      <nav style={{ padding: '1rem', borderBottom: '1px solid #ccc' }}>
        <Link to="/" style={{ marginRight: '1rem' }}>Home</Link>
        <Link to="/price-checker" style={{ marginRight: '1rem' }}>Price Checker</Link>
        <Link to="/api-practice">API Practice</Link>
      </nav>
      <main style={{ padding: '1rem' }}>
        <Outlet />
      </main>
    </div>
  );
}
