import { useEffect } from 'react';

export default function HomePage() {
  useEffect(() => {
    document.title = 'Home';
  }, []);

  return (
    <div>
      <h1>Welcome to the Home Page</h1>
      <section>
        <h2>Key Concepts</h2>
        <ul>
          <li>
            <strong>Conditional Rendering:</strong> React lets you render different
            UI elements based on state or props using JavaScript operators like
            <code>?</code> or <code>&amp;&amp;</code>.
          </li>
          <li>
            <strong>useEffect:</strong> A hook that allows you to run side
            effects (fetching data, updating document title, subscribing to
            events) after render. It takes a callback and a dependency array.
          </li>
          <li>
            <strong>Routing Components:</strong> <code>BrowserRouter</code>,{' '}
            <code>Routes</code>, <code>Route</code>, <code>Link</code> are
            provided by <code>react-router-dom</code>. They control which
            components appear based on the URL.
          </li>
        </ul>
      </section>
    </div>
  );
}
