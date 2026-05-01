import { useState } from 'react'
import PathwayCard from './PathwayCard'
import './PathwayList.css'

const familyGuidance = {
  excited:
    "That's great! When your family is on board, they can help you stay motivated and explore options together. Ask them to help you research pathways, visit schools, or talk to people in the field. Having support makes the journey easier.",
  unsure:
    "That's totally normal. Many families need time to warm up to new ideas. Start by sharing what excites you, then give them space to ask questions. You might print out some info or find someone they can talk to (a counselor, mentor, or professional in the field). Over time, they often come around.",
  notYet:
    "No rush—this is your journey. Some teens share early, some wait until they've done more research. In the meantime, you can explore on your own. Keep notes, save links, and when you're ready, you'll have a clear way to explain what you're thinking.",
}

export default function PathwayList({ spark }) {
  const [familyResponse, setFamilyResponse] = useState(null)

  return (
    <div className="pathway-list">
      <div className="pathway-list-header">
        <h2 className="pathway-list-title">{spark.label}</h2>
        <p className="pathway-list-desc">{spark.shortDescription}</p>
      </div>

      <div className="pathways-container">
        {spark.pathways.map((pathway, idx) => (
          <PathwayCard key={idx} pathway={pathway} />
        ))}
      </div>

      <section className="family-question">
        <h3 className="family-question-title">How does your family feel about this?</h3>
        <div className="family-buttons">
          <button
            className="family-btn"
            onClick={() => setFamilyResponse('excited')}
          >
            They're excited
          </button>
          <button
            className="family-btn"
            onClick={() => setFamilyResponse('unsure')}
          >
            They're unsure
          </button>
          <button
            className="family-btn"
            onClick={() => setFamilyResponse('notYet')}
          >
            I haven't told them yet
          </button>
        </div>
        {familyResponse && (
          <p className="family-guidance">{familyGuidance[familyResponse]}</p>
        )}
      </section>
    </div>
  )
}