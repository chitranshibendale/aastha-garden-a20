// Site measurements: one card per area with a clean two-column table.
export default function Measurements({ data }) {
  let n = 0
  return (
    <div className="measure">
      {data.floors.map((floor) => (
        <section key={floor.name} className="measure-floor">
          <h2 className="measure-floor-title reveal">{floor.name}</h2>
          <div className="measure-grid">
            {floor.areas.map((area) => {
              n += 1
              return (
                <article key={area.title} className="measure-card reveal" style={{ '--d': n }}>
                  <header className="measure-card-head">
                    <span className="sub-num">{String(n).padStart(2, '0')}</span>
                    <h3>{area.title}</h3>
                  </header>
                  <dl className="measure-rows">
                    {area.rows.map(([label, ft, inch]) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd>
                          <strong>{ft}</strong>
                          {inch && <span>{inch}</span>}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  {area.note && (
                    <p className="measure-alert">
                      <b>Note</b> {area.note}
                    </p>
                  )}
                </article>
              )
            })}
          </div>
        </section>
      ))}

      {data.notes?.length > 0 && (
        <section className="measure-notes reveal">
          <h2>Measurement notes</h2>
          <ul>
            {data.notes.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </section>
      )}
    </div>
  )
}
