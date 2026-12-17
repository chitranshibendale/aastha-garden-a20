// A numbered, wall-by-wall work list (points and sub-points).
const pad = (n) => String(n).padStart(2, '0')

export default function WorkPlan({ plan }) {
  return (
    <div className="work-plan">
      {plan.map((sec, i) => (
        <section key={sec.title} className="work-card reveal" style={{ '--d': Math.min(i + 3, 8) }}>
          <div className="work-card-head">
            <span className="sub-num">{pad(i + 1)}</span>
            <h2>{sec.title}</h2>
          </div>
          <ol className="work-items">
            {sec.items.map((item, j) => (
              <li key={item.title}>
                <span className="work-no">{i + 1}.{j + 1}</span>
                <div>
                  <p>{item.title}</p>
                  {item.points && (
                    <ul>
                      {item.points.map((pt) => <li key={pt}>{pt}</li>)}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  )
}
