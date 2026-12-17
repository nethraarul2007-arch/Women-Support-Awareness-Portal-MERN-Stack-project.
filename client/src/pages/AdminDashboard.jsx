import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { request } from '../api.js';

export default function AdminDashboard() {
  const [resources, setResources] = useState([]);
  const [error, setError] = useState('');

  const load = async () => {
    try {
      setResources(await request('/resources'));
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete "${title}"?`)) return;
    try {
      await request(`/resources/${id}`, { method: 'DELETE' });
      setResources((prev) => prev.filter((r) => r._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section>
      <div className="row">
        <h2>Admin Dashboard</h2>
        <Link className="btn" to="/admin/add">+ Add Resource</Link>
      </div>
      {error && <p className="error">{error}</p>}
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Title</th><th>Category</th><th>Contact</th><th>Date Added</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {resources.map((r) => (
              <tr key={r._id}>
                <td>{r.title}</td>
                <td>{r.category}</td>
                <td>{r.contactNumber || '-'}</td>
                <td>{new Date(r.dateAdded).toLocaleDateString()}</td>
                <td>
                  <Link to={`/admin/edit/${r._id}`}>Edit</Link>{' '}
                  <button className="link-danger" onClick={() => handleDelete(r._id, r.title)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
