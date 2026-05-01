import './PathwayCard.css'

export default function PathwayCard({ pathway }) {
  return (
    <div className="pathway-card">
      <div className="pathway-header">
        <h3 className="pathway-name">{pathway.name}</h3>
        <span className="pathway-category">{pathway.category}</span>
      </div>
      <p className="pathway-why">{pathway.why}</p>
      <div className="pathway-section">
        <h4 className="pathway-section-title">Paths to get there</h4>
        <ul className="paths-list">
          {pathway.pathsToGetThere.map((path, idx) => (
            <li key={idx} className="path-item">{path}</li>
          ))}
        </ul>
      </div>
      <div className="pathway-section">
        <h4 className="pathway-section-title">Start here</h4>
        <div className="start-links">
          {pathway.startHereLinks.map((link, idx) => (
            <a
              key={idx}
              href={link.url}
              className="start-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}