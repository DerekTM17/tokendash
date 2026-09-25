import { formatTokens } from '../lib/format';

/**
 * Banner for models that have tokens but no price entry.
 *
 * Such a model is counted as $0, so every cost figure on the page is quietly
 * understated — and nothing else on the page hints at it. `gpt-6-astra` ran
 * that way for weeks because the only signal was an ingest WARNING in a log
 * file. This puts the same fact where the numbers are read. Renders nothing
 * when every model is priced, which is the normal case.
 *
 * `unpriced` is `{ [model]: { sessions, tokens } }` straight from tokens.json.
 */
export default function UnpricedNotice({ unpriced }) {
  const entries = Object.entries(unpriced || {});
  if (!entries.length) return null;

  return (
    <div
      role="alert"
      style={{
        fontFamily: 'var(--f-body)', fontSize: 12, lineHeight: 1.55,
        color: 'var(--color-text)', marginTop: 28,
        border: '1px solid var(--color-cost)', borderLeftWidth: 3, borderRadius: 4,
        background: 'var(--color-detail-bg)', padding: '10px 14px',
      }}
    >
      <strong style={{ fontWeight: 600, color: 'var(--color-cost)' }}>
        Cost is understated — {entries.length === 1 ? 'a model has' : `${entries.length} models have`} no price.
      </strong>
      {' '}
      {entries.map(([model, { sessions, tokens }], i) => (
        <span key={model}>
          {i > 0 && '; '}
          <code style={{ fontFamily: 'var(--f-mono)', fontSize: 11.5 }}>{model}</code>
          {' '}({sessions} session{sessions === 1 ? '' : 's'}, {formatTokens(tokens)} tokens) counted as $0
        </span>
      ))}
      . Run <code style={{ fontFamily: 'var(--f-mono)', fontSize: 11.5 }}>node scripts/update-pricing.mjs</code>,
      or add the model to <code style={{ fontFamily: 'var(--f-mono)', fontSize: 11.5 }}>pricing.js</code>.
    </div>
  );
}
