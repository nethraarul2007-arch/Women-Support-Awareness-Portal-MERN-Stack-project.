import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { request } from '../api.js';

export default function ResourceDetails() {
  const { id } = useParams();
  const [resource, setResource] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    (async () => {
      try {
        setResource(await request(`/resources/${id}`));
      } catch (err) {
        setError(err.message);
      }
    })();
  }, [id]);

  if (error) return <p className="error">{error}</p>;
  if (!resource) return <p>Loading...</p>;

  return (
    <article className="card detail">
      <span className="badge">{resource.category}</span>
      <h2>{resource.title}</h2>
      <p>{resource.description}</p>
      {resource.contactNumber && <p><strong>Contact number:</strong> {resource.contactNumber}</p>}
      {resource.websiteLink && (
        <p><strong>Website:</strong> <a href={resource.websiteLink} target="_blank" rel="noreferrer">{resource.websiteLink}</a></p>
      )}
      <p className="muted">Added on {new Date(resource.dateAdded).toLocaleDateString()}</p>
      <Link className="btn" to="/resources">&larr; Back to resources</Link>
    </article>
  );
}
