// Governance content ported from BUILD.Store main fe575c6.
import { useState, type ReactNode } from 'react'
import { VentureLaborConstellation } from './VentureLaborConstellation'
import { getEntriesForPage, type GlossaryEntry } from '../data/governance-glossary'

type FaqItem = { question: string; answer: string }
function Card({ children }: { children: ReactNode }) { return <div className="values-card governance-card">{children}</div> }
function CardEyebrow({ children }: { children: ReactNode }) { return <p className="section-label">{children}</p> }
function CardTitle({ children }: { children: ReactNode }) { return <h2>{children}</h2> }
function DefinedTermSchema({ entries, pageUrl }: { entries: GlossaryEntry[]; pageUrl: string }) {
 const glossary = 'https://build.afuturemodern.com/glossary'
 const schema = { '@context': 'https://schema.org', '@type': 'DefinedTermSet', '@id': glossary, name: 'Future Modern canonical terminology', inDefinedTermSet: glossary, mainEntityOfPage: pageUrl, hasDefinedTerm: entries.map(entry => ({ '@type': 'DefinedTerm', '@id': `${glossary}#${entry.slug}`, identifier: entry.slug, name: entry.term, description: entry.shortDefinition, inDefinedTermSet: glossary, url: `${glossary}#${entry.slug}` })) }
 return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
}
function Faq({ eyebrow, heading, items }: { eyebrow: string; heading: string; items: FaqItem[] }) {
 const [openIndex, setOpenIndex] = useState(items.length ? 0 : -1)
 const schema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(item => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } })) }
 return <section className="governance-faq"><CardEyebrow>{eyebrow}</CardEyebrow><h2>{heading}</h2><div className="values-card governance-faq-list">{items.map((item,index) => { const open=index === openIndex; const id=`faq-answer-${index}`; return <div className="value-list-item governance-faq-item" key={item.question}><button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpenIndex(current => current === index ? -1 : index)}><span>{item.question}</span><span aria-hidden="true">{open ? '−' : '+'}</span></button><div id={id} role="region" aria-label={item.question} hidden={!open}>{item.answer.split('\n\n').map((paragraph,i)=><p key={i}>{paragraph}</p>)}</div></div> })}</div><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}/></section>
}
export default function GovernancePage() {
  return (
    <div className="container governance-content">
      {/* DefinedTerm JSON-LD for every canonical term authoritatively
          defined on this page. See /glossary for the full index. */}
      <DefinedTermSchema
        entries={getEntriesForPage("/governance")}
        pageUrl="https://afuturemodern.com/governance"
      />
      <p className="governance-notice">Version 0.1 · Shape locked · Wording pending counsel review and Member countersignature.</p>

      {/* Section 1 · Tier Ladder */}
      <Section
        eyebrow="Tier ladder"
        id="tier"
        title="Viewer → Partner → Member"
        body={
          <>
            <p>
              Three tiers. Contribution and vouching. No tier for sale.
            </p>
            <ul>
              <li>
                <strong>Viewer:</strong>{" "}
                unauthenticated public + anyone signed up but not yet
                vouched. Sees marketing surfaces, open RFPs, published
                showcase, policies, trust page; can manage own profile
                and opt in/out of Tier-2 data participation.
              </li>
              <li>
                <strong>Partner:</strong> vetted
                counterparty and active revenue-sharing contributor.
                Limited-scope EPK. Discovery-hidden by default;
                recognition unlocks a discovery window. Votes in the
                Partner body on operational governance.
              </li>
              <li>
                <strong>Member:</strong> full
                builder and cooperative steward. Sees the internal
                directory, calendar, activity feed. Full MVP score
                visibility. Co-brand rights. Canonization at year
                end. Votes in both bodies; carries treasury, covenant,
                and ratification voice on structural decisions.
              </li>
            </ul>
          </>
        }
        links={[
          { label: "Cooperative Covenant", href: "https://build.afuturemodern.com/policies/covenant" },
          { label: "Privacy Policy", href: "https://build.afuturemodern.com/policies/privacy" },
        ]}
      />

      {/* Section 2 · Covenant */}
      <Section
        eyebrow="Covenant"
        id="covenant"
        title="The commitments every Member makes"
        body={
          <>
            <p>
              Deliver. Communicate. Route through the platform. Give
              honest peer review. Respect confidentiality.
            </p>
            <p>
              Each carries a consequence. Compliance penalty, or
              expulsion per bylaws.
            </p>
          </>
        }
        links={[
          { label: "Full covenant", href: "https://build.afuturemodern.com/policies/covenant" },
        ]}
      />

      {/* Section 3 · MVP Score */}
      <Section
        eyebrow="Standing"
        id="mvp"
        title="MVP Score. 0-99 OVR, updated daily."
        body={
          <>
            <p>
              Seven sub-ratings: quality, outcomes, reliability, hustle,
              collaboration, attendance, referrals + BD. Twelve-month
              rolling, weighted recent.
            </p>
            <p>
              Bands: 90+ Champion&apos;s Court eligible. 75-89 Promotion
              eligible. 65-74 Good standing. Below 65 Probation. New
              Members: provisional until promotion.
            </p>
            <p>
              Decline surfaces inside a quarter. Recovery works the same.
            </p>
          </>
        }
        links={[
          { label: "See MVP mechanics in the covenant", href: "https://build.afuturemodern.com/policies/covenant#mvp" },
        ]}
      />

      {/* Section 4 · Compliance */}
      <Section
        eyebrow="Enforcement"
        id="compliance"
        title="Compliance ladder. Real consequences, recorded."
        body={
          <>
            <p>
              Each violation:{" "}
              <strong>−9 OVR for 90 days</strong>,
              stacking. Three inside 90 days: probation.
            </p>
            <p>
              Admin-recorded with reason on the audit log. Rescission
              available, also audit-logged. Arbitration available on
              disputed penalties.
            </p>
          </>
        }
        links={[
          { label: "Trust & security", href: "https://build.afuturemodern.com/trust" },
          { label: "Audit log (admin)", href: "https://build.afuturemodern.com/admin/audit-log" },
        ]}
      />

      {/* Section 5 · Recognition Rails */}
      <Section
        eyebrow="Recognition"
        id="recognition"
        title="Three surfaces, all metric-driven"
        body={
          <>
            <ul>
              <li>
                <strong>
                  Future Modernist of the Month:
                </strong>{" "}
                metric shortlist + admin editorial pick while the
                cooperative is small. Member vote once the voting
                Membership is large enough to make the outcome
                meaningful. Open to Members and Partners. Unlocks a
                public-discovery window for Partners.
              </li>
              <li>
                <strong>Constellation of the Year:</strong>{" "}
                annual cohort of Members who held Champion&apos;s
                Court standing during the year.
              </li>
              <li>
                <strong>Champion&apos;s Court:</strong>{" "}
                top 10% of Members at OVR ≥ 90. Refreshes daily.
              </li>
            </ul>
            <p>
              Members co-brand with FM. Recognized Partners get a
              featured window at reduced weight. Full weight is for
              Members.
            </p>
          </>
        }
        links={[
          { label: "Recognition mechanics in covenant", href: "https://build.afuturemodern.com/policies/covenant#recognition" },
        ]}
      />

      {/* Section 6 · Compensation */}
      <Section
        eyebrow="Money · talent side"
        id="compensation"
        title="Base pay guaranteed. Performance ceiling gated."
        body={
          <>
            <p>
              Every quote: base and ceiling. Base pays. Ceiling releases
              on a quality gate.
            </p>
            <p>
              Gate: client rating ≥ 4/5. Fallback: PM rating (60%) +
              peer composite (40%) ≥ 4. Reclaimed ceilings feed the
              Engagement Recovery Pool.
            </p>
            <p>
              The client never sees the gate. Talent conditioning, not a
              price lever.
            </p>
          </>
        }
        links={[
          { label: "How compensation works (member docs)", href: "https://build.afuturemodern.com/policies/covenant" },
        ]}
      />

      {/* Section 7 · Revenue Model */}
      <Section
        eyebrow="Money · cooperative side"
        id="revenue"
        title="How cooperative revenue is distributed"
        body={
          <>
            <p>Cooperative revenue supports the people who deliver the work and the operations that make it possible:</p>
            <ul>
              <li>
                <strong>85%</strong> to the people
                doing the work.
              </li>
              <li>
                The remaining share supports the people who run the deal
                and cooperative operations.
              </li>
            </ul>
            <p>
              Disclosed on every contract. When a contract settles,
              everyone paid gets a statement showing their share, what
              it was calculated from, and any $BUILD issued alongside
              it. No silent skim.
            </p>
          </>
        }
        links={[
          { label: "Talent Data Agreement", href: "https://build.afuturemodern.com/data-use-policy" },
        ]}
      />

      {/* Section 8 · Canonization */}
      <Section
        eyebrow="Year-end ritual"
        id="canonization"
        title="Annual canonization. ERC-721 + ERC-6551."
        body={
          <>
            <p>
              End of every calendar year, each active Member (plus every
              Partner who held a recognition that year) mints a
              canonization card. ERC-721 NFT with an ERC-6551 token-
              bound account. A wallet for that Member&apos;s year.
            </p>
            <p>
              Tier locks to the year-end rarity band (gray probation,
              green good standing, blue promotion eligible, magenta
              Future Modernist, gold-holographic Champion). The card
              holds the $BUILD allocated that year, wrapped
              recognition NFTs, and cooperative artifacts collected
              from the cohort. On-chain provenance of a Member&apos;s
              year — not a vote-weight multiplier. Governance stays
              one-person-one-vote in each chamber.
            </p>
            <p>
              Phygital versions become a marketplace product class.
              Members buy their own at near-cost; outsiders buy as
              collectibles at market rate.
            </p>
            <p>
              Canon starts at zero. First real canonization at the end
              of the first full calendar year. No retroactive standing.
            </p>
          </>
        }
        links={[
          { label: "Canonization detail (admin)", href: "https://build.afuturemodern.com/admin/mvp/canonization" },
        ]}
      />

      {/* Bicameral voting model */}
      <Section
        eyebrow="Voting"
        id="voting"
        title="Bicameral. One person, one vote per body."
        body={
          <>
            <p>
              Two chambers. Both one-person-one-vote in their own
              body. Token holdings do not weight votes — anti-whale
              at the governance layer.
            </p>
            <ul>
              <li>
                <strong>Partner body</strong> —
                operational governance. Matching policy, project
                selection rules, admin approvals, RFP acceptance
                criteria, moderator selection, cohort spotlights.
                Working contributors get voice on how the work runs.
              </li>
              <li>
                <strong>Member body</strong> —
                existential governance. Treasury allocation, covenant
                amendments, tier structure changes, Member admissions,
                direction pivots. Also ratifies structural changes
                sent up from the Partner body.
              </li>
            </ul>
          </>
        }
        links={[
          { label: "Compliance dashboard (admin)", href: "https://build.afuturemodern.com/admin/compliance" },
        ]}
      />

      {/* How the framework changes */}
      <Section
        eyebrow="Change process"
        id="change"
        title="How the framework changes"
        body={
          <>
            <p>
              Operational rules — matching, RFP flow, moderator
              selection — change on Partner-body vote. Existential
              rules — covenant, MVP mechanic, recognition rails,
              compensation, revenue split — change on Member-body
              vote. Proposals posted 30 days before either vote.
            </p>
            <p>
              Every change audit-logged with proposal, vote results,
              effective date. On-chain provenance from each Member&apos;s
              canonization TBA gives transparency to contribution and
              standing — it is not itself a vote-weight multiplier.
            </p>
          </>
        }
        links={[
          { label: "Compliance dashboard (admin)", href: "https://build.afuturemodern.com/admin/compliance" },
        ]}
      />

      <section className="governance-diagram" id="governance-diagram" aria-labelledby="governance-diagram-title">
        <p className="section-label">The framework</p><h2 id="governance-diagram-title">Explore the Venture Labor OS.</h2>
        <div className="values-card governance-diagram-card">
          <p className="lead">The people, platform, client, treasury and $BUILD token in the Venture Labor OS.</p>
          <p className="governance-diagram-hint">Scroll sideways to explore the diagram.</p>
          <div className="governance-diagram-scroll" tabIndex={0} role="region" aria-label="Venture Labor OS diagram, scroll sideways to explore">
            <div className="governance-diagram-frame"><VentureLaborConstellation /></div>
          </div>
          <div className="governance-diagram-key" aria-label="Diagram participants">
            <p><strong>Contributor</strong><span>Skills, relationships and domain expertise</span></p>
            <p><strong>Platform</strong><span>Infrastructure, brand, distribution and leverage</span></p>
            <p><strong>Client / deal</strong><span>Revenue generated; 85% to direct labor</span></p>
            <p><strong>Treasury</strong><span>Cooperative operations and shared infrastructure</span></p>
            <p><strong>Liquidity pool / $BUILD</strong><span>Passive equity accrual and mobilization</span></p>
          </div>
        </div>
      </section>

      <div>
        <FaqSection />
      </div>
    </div>
  );
}

/**
 * Governance FAQ — the mechanics questions a serious reader lands with
 * after the framework diagram + tier ladder. Different angle from the
 * about-page FAQ (which is model-level) and the landing FAQ (which is
 * objection-handling).
 */
function FaqSection() {
  const items: FaqItem[] = [
    {
      question: "How does the MVP score actually work?",
      answer:
        "Every active Member carries an OVR (0-99) computed from seven sub-ratings: quality, outcomes, reliability, hustle, collaboration, attendance, referrals + BD. Twelve-month rolling window, weighted to recent work. Provisional new Members don't carry a public OVR until they cross the promotion threshold. Roughly three completed engagements plus two peer reviews received.\n\nBands: 90+ Champion's Court eligible. 75-89 promotion eligible. 65-74 good standing. Below 65 probation. Standing refreshes with each daily compute.",
    },
    {
      question: "What triggers a compliance penalty?",
      answer:
        "Covenant violations: missed milestones without communication, silence when the cooperative needs a signal, direct-hire circumvention around the platform, dishonest peer review, breach of client-privileged confidentiality. Each penalty is -9 OVR for 90 days, stacking.\n\nThe math is deliberate: three penalties inside 90 days moves a middle-band Member into probation; four moves them toward removal. Real-time impact. No slow decline that only surfaces after a year of accumulated damage.",
    },
    {
      question: "How does Champion's Court work?",
      answer:
        "Top 10% of active Members AND OVR ≥ 90. Both gates apply. Refreshes with each daily compute. You can enter and leave depending on how the cooperative is performing that week. Champion's Court is the only tier that carries the gold holographic canonization card.\n\nAt year-end, every Member who held Champion's Court standing during the year enters the Constellation of that year. The annual canonization cohort minted permanently on-chain.",
    },
    {
      question: "What is annual canonization?",
      answer:
        "At the end of each calendar year, every active Member (and any Partner who held a recognition during the year) mints an ERC-721 canonization card with an ERC-6551 token-bound account. Tier locks to their year-end rarity band.\n\nThe first canonization runs at the end of the cooperative's first full calendar year of operation. No retroactive canon. Members don't receive credit for pre-launch work through the cooperative record. Retroactive minting would invent standing nobody earned through the system. That's the integrity floor.",
    },
    {
      question: "Do Partners and Members have the same voting rights?",
      answer:
        "Not exactly the same, but Partners do vote. Governance is bicameral: the Partner body votes on operational rules (matching, RFP flow, moderator selection, admin approvals, cohort spotlights) and the Member body votes on existential rules (treasury, covenant amendments, tier changes, direction pivots, admissions). Both bodies run one-person-one-vote inside their own chamber. Token holdings never weight the vote.\n\nThe rationale: contribution earns voice. A Partner is an active revenue-sharing contributor and deserves a say in how the work runs. But hard-to-reverse decisions need proven stewards — that is the Member body's job. This also gives progression from Partner to Member a real step-up in weight, not just a badge.",
    },
    {
      question: "Can the Covenant change?",
      answer:
        "Yes, by Member-body vote. The covenant is existential — hard to reverse, sets the terms everyone signs — so it routes through the Member body, not the Partner body. Proposed changes are posted at least 30 days before the vote so Members have time to read, discuss, and weigh in. Voting is one-person-one-vote; token holdings do not weight the vote.\n\nProposing a change is admin-only today. The Member vote itself is not built yet, and this says so rather than implying a ballot nobody can cast.",
    },
  ];

  return (
    <Faq
      eyebrow="Common questions"
      heading="Governance mechanics"
      items={items}
    />
  );
}

function Section({
  eyebrow,
  id,
  title,
  body,
  links,
}: {
  eyebrow: string;
  id: string;
  title: string;
  body: React.ReactNode;
  links?: { label: string; href: string }[];
}) {
  return (
    <section id={id} className="governance-section">
      <Card>
        <div className="governance-card-heading"><CardEyebrow>{eyebrow}</CardEyebrow><CardTitle>{title}</CardTitle></div>
        <div className="governance-card-detail"><div>{body}</div>
        {links && links.length > 0 && (
          <div className="governance-links">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="btn btn-primary"
              >
                {l.label}
              </a>
            ))}
          </div>
        )}
        </div>
      </Card>
    </section>
  );
}
