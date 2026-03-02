import { useState, useEffect } from 'react';
import axios from 'axios';

export default function ApiPractice() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [form, setForm] = useState({ title: '', body: '', id: null });
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    document.title = 'API Functionality';
  }, []);

  useEffect(() => {
    axios
      .get('https://jsonplaceholder.typicode.com/posts?_limit=10')
      .then((res) => {
        setPosts(res.data);
        setError(null);
      })
      .catch((err) => {
        console.error(err);
        setError('Failed to fetch data');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(null);

    if (form.id) {
      // update
      setUpdating(true);
      axios
        .put(`https://jsonplaceholder.typicode.com/posts/${form.id}`, {
          title: form.title,
          body: form.body,
        })
        .then((res) => {
          setPosts((prev) =>
            prev.map((p) => (p.id === form.id ? res.data : p))
          );
          setMessage('Update successful');
          setForm({ title: '', body: '', id: null });
        })
        .catch(() => {
          setError('Update failed');
        })
        .finally(() => {
          setUpdating(false);
        });
    } else {
      setSubmitting(true);
      axios
        .post('https://jsonplaceholder.typicode.com/posts', {
          title: form.title,
          body: form.body,
        })
        .then((res) => {
          setPosts((prev) => [res.data, ...prev]);
          setMessage('Post created successfully');
          setForm({ title: '', body: '', id: null });
        })
        .catch(() => {
          setError('Failed to create post');
        })
        .finally(() => {
          setSubmitting(false);
        });
    }
  };

  const handleEdit = (post) => {
    setForm({ title: post.title, body: post.body, id: post.id });
    setMessage('');
    setError(null);
  };

  const handleDelete = (id) => {
    setDeletingId(id);
    setError(null);
    axios
      .delete(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then(() => {
        setPosts((prev) => prev.filter((p) => p.id !== id));
        setMessage('Deleted successfully');
      })
      .catch(() => {
        setError('Delete failed');
      })
      .finally(() => {
        setDeletingId(null);
      });
  };

  return (
    <div>
      <h1>API Practice</h1>

      {loading && <p>Loading data...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {message && <p style={{ color: 'green' }}>{message}</p>}

      <form onSubmit={handleSubmit} style={{ marginBottom: '1rem' }}>
        <div>
          <label>
            Title:{' '}
            <input
              type="text"
              value={form.title}
              onChange={(e) =>
                setForm((f) => ({ ...f, title: e.target.value }))
              }
              required
            />
          </label>
        </div>
        <div>
          <label>
            Body:{' '}
            <input
              type="text"
              value={form.body}
              onChange={(e) =>
                setForm((f) => ({ ...f, body: e.target.value }))
              }
              required
            />
          </label>
        </div>
        <button type="submit" disabled={submitting || updating}>
          {form.id
            ? updating
              ? 'Updating...'
              : 'Update'
            : submitting
            ? 'Submitting...'
            : 'Submit'}
        </button>
        {form.id && !updating && (
          <button
            type="button"
            onClick={() => setForm({ title: '', body: '', id: null })}
            style={{ marginLeft: '0.5rem' }}
          >
            Cancel
          </button>
        )}
      </form>

      {!loading && posts.length > 0 && (
        <table border="1" cellPadding="4">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Body</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.title}</td>
                <td>{p.body}</td>
                <td>
                  <button onClick={() => handleEdit(p)}>Edit</button>{' '}
                  <button
                    onClick={() => handleDelete(p.id)}
                    disabled={deletingId === p.id}
                  >
                    {deletingId === p.id ? 'Deleting...' : 'Delete'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
