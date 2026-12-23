import type { Metadata } from 'next'
import { BreadcrumbJsonLd, PERSON_ID } from '../components/JsonLd'
import { entities, PUBLISHER_NAME, type Entity } from '../entitymap-data'
import { pageMetadata, siteUrl } from '../site'

// Companion page required by EntityMap v1.0 next to /entitymap.json.
// Spec requirements met here: rel="alternate" link to the JSON, one JSON-LD
// block per entity, relations as in-page links, data-publisher on every chunk
// blockquote, "<title> - published by <publisher>" in each <cite>, no noindex.

const pageUrl = `${siteUrl}/entitymap.html`
const base = pageMetadata({
  path: '/entitymap.html',
  title: 'EntityMap \\ Filippo Danesi',
  description:
    'Structured index of the entities on filippodanesi.com (people, organisations, tools and concepts) with their relations and source passages. EntityMap v1.0.',
  ogImageTitle: 'EntityMap',
})

export const metadata: Metadata = {
  ...base,
  alternates: {
    ...base.alternates,
    types: { 'application/json': `${siteUrl}/entitymap.json` },
  },
}

const breadcrumbItems = [
  { name: 'Home', url: siteUrl },
  { name: 'EntityMap', url: pageUrl },
]

// EntityMap types mapped to the closest schema.org type for the JSON-LD.
const schemaType: Record<string, string> = {
  Person: 'Person',
  Organization: 'Organization',
  SoftwareProduct: 'SoftwareApplication',
  Concept: 'DefinedTerm',
  Methodology: 'DefinedTerm',
  Platform: 'SoftwareApplication',
}

const byId = new Map(entities.map((e) => [e.entityId, e]))

function entityJsonLd(entity: Entity) {
  const isSelf = entity['@type'] === 'Person' && entity.name === PUBLISHER_NAME
  // The full Person node is in the layout; repeating its fields here would give
  // the same @id two different descriptions.
  if (isSelf) {
    return {
      '@context': 'https://schema.org',
      '@type': 'Person',
      '@id': PERSON_ID,
      name: entity.name,
    }
  }
  return {
    '@context': 'https://schema.org',
    '@type': schemaType[entity['@type']] ?? 'Thing',
    '@id': `${pageUrl}#${entity.entityId}`,
    name: entity.name,
    ...(entity.alternateName && { alternateName: entity.alternateName }),
    description: entity.description,
    ...(entity.sameAs && { sameAs: entity.sameAs }),
    url: `${pageUrl}#${entity.entityId}`,
  }
}

export default function EntityMapPage() {
  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbItems} />
      {entities.map((entity) => (
        <script
          key={entity.entityId}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(entityJsonLd(entity)) }}
        />
      ))}

      <header className="page-header">
        <h1 className="page-title">EntityMap</h1>
        <p className="page-description inline-links">
          The people, organisations, tools and concepts on this site, how they relate, and the
          passages they come from. Machine-readable version:{' '}
          <a href="/entitymap.json">entitymap.json</a>. Format:{' '}
          <a href="https://entitymap.org/spec/v1.0" target="_blank" rel="noopener">
            EntityMap v1.0
          </a>
          , self-declared by the publisher.
        </p>
      </header>

      {entities.map((entity) => (
        <section key={entity.entityId} id={entity.entityId} className="section entity">
          <h2 className="entity-name">
            {entity.name}
            {entity.alternateName && <span className="entity-alt"> ({entity.alternateName})</span>}
          </h2>
          <p className="entity-meta">
            {entity['@type']} · <code>{entity.entityId}</code>
            {entity.sameAs && (
              <>
                {' · '}
                <a href={entity.sameAs} target="_blank" rel="noopener">
                  sameAs
                </a>
              </>
            )}
          </p>
          <p className="section-content">{entity.description}</p>

          {entity.relations && entity.relations.length > 0 && (
            <ul className="entity-relations">
              {entity.relations.map((rel, i) => {
                const internal = rel.targetId && byId.has(rel.targetId)
                return (
                  <li key={i}>
                    <span className="entity-predicate">{rel.predicate}</span>{' '}
                    {internal ? (
                      <a href={`#${rel.targetId}`}>{rel.targetName}</a>
                    ) : rel.targetUri ? (
                      <a href={rel.targetUri} target="_blank" rel="noopener">
                        {rel.targetName}
                      </a>
                    ) : (
                      rel.targetName
                    )}
                  </li>
                )
              })}
            </ul>
          )}

          {entity.hasChunks.map((c) => (
            <blockquote
              key={c.chunkId}
              id={c.chunkId}
              className="entity-chunk"
              cite={c.sourceUrl}
              data-publisher={c.publisher}
            >
              <p>{c.text}</p>
              <cite>
                <a href={c.sourceUrl}>{c.pageTitle}</a> - published by {c.publisher}
              </cite>
            </blockquote>
          ))}
        </section>
      ))}
    </>
  )
}
