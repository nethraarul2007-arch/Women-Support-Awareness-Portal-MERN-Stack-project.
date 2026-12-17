import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { request, CATEGORIES } from '../api.js';
import ResourceCard from '../components/ResourceCard.jsx';

export default function ResourcesList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const category = searchParams.get('category') || '';
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const params = new URLSearchParams();
        if (search) params.set('search', search);
        if (category) params.set('category', category);
        setResources(await request(`/resources?${params.toString()}`));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [search, category]);

  const changeCategory = (value) => (value ? setSearchParams({ category: value }) : setSearchParams({}));

  return (
    <section>
      <h2>Resources</h2>
      <div className="filters">
        <input type="text" placeholder="Search by title..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={category} onChange={(e) => changeCategory(e.target.value)}>
          <option value="">All categories</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && resources.length === 0 && <p>No resources found.</p>}
      <div className="grid">
        {resources.map((r) => <ResourceCard key={r._id} resource={r} />)}
      </div>
    </section>
  );
}
