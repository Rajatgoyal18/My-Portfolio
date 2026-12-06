import Icon from './Icon'
import { CREDENTIALS } from '../work'
import { orgFor } from '../brands'
import { OrgLogo } from './Brand'

// "Sep 2024" -> ["2024", "Sep"], "2022" -> ["2022", ""]
function splitDate(issued) {
  if (!issued) return ['—', '']
  const parts = issued.split(' ')
  return parts.length > 1 ? [parts[1], parts[0]] : [parts[0], '']
}

function Verify({ url }) {
  if (!url) return null
  return (
    <a className="verify" href={url} target="_blank" rel="noreferrer">
      Verify <Icon name="arrow" />
    </a>
  )
}

export default function Certifications() {
  const { certifications, activities } = CREDENTIALS
  return (
    <section className="section" id="certifications">
      <div className="section-head reveal">
        <div>
          <span className="kicker">05 / Certifications</span>
          <h2 className="display">
            Certified <span className="serif">&amp;</span> <span className="script">recognised</span>
          </h2>
        </div>
        <p>
          {certifications.length} certifications, plus the roles I took on outside work.
          Verified ones link straight to the issuer.
        </p>
      </div>

      <div className="certs reveal stagger">
        {certifications.map((c) => (
          <article className="card cert" key={c.title}>
            <div className="cert-head">
              <OrgLogo id={orgFor(c.issuer)} size="md" />
              <span className="issuer">{c.issuer}</span>
            </div>
            <h3>{c.title}</h3>
            <div className="cert-foot">
              <span>{[c.issued, c.note].filter(Boolean).join(' · ')}</span>
              <Verify url={c.verify_url} />
            </div>
          </article>
        ))}
      </div>

      {activities.length > 0 && (
        <>
          <h3 className="sub-head reveal">
            Leadership &amp; activities
            <span className="sub-org"><OrgLogo id="cgc" size="sm" />at CGC Landran</span>
          </h3>
          <div className="card items-card timeline reveal stagger">
            {activities.map((a) => (
              <article className="item" key={a.title}>
                <div className="date">
                  <b>{splitDate(a.issued)[0]}</b>
                  <span>{splitDate(a.issued)[1]}</span>
                </div>
                <div>
                  <h3>{a.title}</h3>
                  <p className="contrib">{[a.issuer, a.note].filter(Boolean).join(' · ')}</p>
                  <Verify url={a.verify_url} />
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  )
}
