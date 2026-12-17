import { Link } from 'react-router-dom';

export default function ResourceCard({ resource }) {
  const { _id, title, category, description, contactNumber } = resource;
  return (
    <div className="card">
      <span className="badge">{category}</span>
      <h3>{title}</h3>
      <p>{description.length > 110 ? description.slice(0, 110) + '...' : description}</p>
      {contactNumber && <p><strong>Call:</strong> {contactNumber}</p>}
      <Link className="btn" to={`/resources/${_id}`}>View details</Link>
    </div>
  );
}
