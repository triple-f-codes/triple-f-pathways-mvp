import './SparkSelector.css'

export default function SparkSelector({ sparks, onSelect }) {
  return (
    <div className="spark-selector">
      <h2 className="spark-intro">What are you excited about?</h2>
      <p className="spark-subtitle">
        Select the spark that feels most like you. You can explore this at your own pace.
      </p>
      <div className="sparks-grid">
        {sparks.map((spark) => (
          <button
            key={spark.id}
            className="spark-card"
            onClick={() => onSelect(spark)}
          >
            <span className="spark-label">{spark.label}</span>
            <span className="spark-desc">{spark.shortDescription}</span>
          </button>
        ))}
      </div>
    </div>
  )
}