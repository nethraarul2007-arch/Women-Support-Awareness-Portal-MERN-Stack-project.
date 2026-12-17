import { Link } from 'react-router-dom';
import { CATEGORIES } from '../api.js';

export default function Home() {
  return (
    <section>
      <h1>Women Support and Awareness Portal</h1>
      <p className="lead">
        Find reliable information about women's rights, government schemes, helplines and support
        organizations in one place. No login needed.
      </p>
      <div className="grid">
        {CATEGORIES.map((c) => (
          <Link key={c} to={`/resources?category=${encodeURIComponent(c)}`} className="card category">
            <h3>{c}</h3>
            <span>Browse &rarr;</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
