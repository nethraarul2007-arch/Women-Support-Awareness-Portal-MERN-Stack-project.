import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { request, CATEGORIES } from '../api.js';

const empty = { title: '', category: '', description: '', contactNumber: '', websiteLink: '' };

const isValidUrl = (v) => {
  try { const u = new URL(v); return u.protocol === 'http:' || u.protocol === 'https:'; } catch { return false; }
};

export default function ResourceForm() {
  const { id } = useParams(); // present when editing
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    if (!id) return;
    (async () => {
      try {
        const r = await request(`/resources/${id}`);
        setForm({
          title: r.title, category: r.category, description: r.description,
          contactNumber: r.contactNumber || '', websiteLink: r.websiteLink || '',
        });
      } catch (err) {
        setServerError(err.message);
      }
    })();
  }, [id]);

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = 'Title is required';
    if (!form.category) e.category = 'Choose a category';
    if (form.description.trim().length < 20) e.description = 'Description must be at least 20 characters';
    if (form.websiteLink && !isValidUrl(form.websiteLink)) e.websiteLink = 'Enter a valid URL (https://...)';
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    try {
      await request(id ? `/resources/${id}` : '/resources', {
        method: id ? 'PUT' : 'POST',
        body: JSON.stringify(form),
      });
      navigate('/admin');
    } catch (err) {
      setServerError(err.message);
    }
  };

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <h2>{id ? 'Edit Resource' : 'Add Resource'}</h2>
      {serverError && <p className="error">{serverError}</p>}
      <label>Title
        <input value={form.title} onChange={set('title')} />
        {errors.title && <small className="error">{errors.title}</small>}
      </label>
      <label>Category
        <select value={form.category} onChange={set('category')}>
          <option value="">Select category</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        {errors.category && <small className="error">{errors.category}</small>}
      </label>
      <label>Description
        <textarea rows="5" value={form.description} onChange={set('description')} />
        {errors.description && <small className="error">{errors.description}</small>}
      </label>
      <label>Contact number (optional)
        <input value={form.contactNumber} onChange={set('contactNumber')} />
      </label>
      <label>Website link (optional)
        <input value={form.websiteLink} onChange={set('websiteLink')} placeholder="https://" />
        {errors.websiteLink && <small className="error">{errors.websiteLink}</small>}
      </label>
      <button className="btn" type="submit">{id ? 'Update' : 'Add'} Resource</button>
    </form>
  );
}
