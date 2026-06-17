/**
 * @file InfoBox.jsx
 * Callout box component used within module content sections.
 */

/**
 * Visual config keyed by InfoBoxType — maps each type to Tailwind colour classes and a label.
 * @type {Object.<string, {bg: string, border: string, text: string, icon: string, label: string}>}
 */
const CONFIG = {
  tip:     { bg: 'bg-emerald-50', border: 'border-emerald-300', text: 'text-emerald-800', icon: '💡', label: 'Tip' },
  warning: { bg: 'bg-amber-50',   border: 'border-amber-300',   text: 'text-amber-800',   icon: '⚠️', label: 'Watch out' },
  fact:    { bg: 'bg-blue-50',    border: 'border-blue-300',    text: 'text-blue-800',    icon: '📊', label: 'Did you know?' },
};

/**
 * Highlighted callout box inserted between content paragraphs.
 *
 * @param {Object} props
 * @param {'tip'|'warning'|'fact'} [props.type='tip'] - Controls colour scheme and icon
 * @param {string} props.content - Plain-text body of the callout
 * @returns {JSX.Element}
 */
export default function InfoBox({ type = 'tip', content }) {
  const c = CONFIG[type] || CONFIG.tip;
  return (
    <div className={`my-4 px-4 py-3 rounded-lg border-l-4 ${c.bg} ${c.border}`}>
      <p className={`text-sm font-semibold mb-1 ${c.text}`}>{c.icon} {c.label}</p>
      <p className={`text-sm leading-relaxed ${c.text}`}>{content}</p>
    </div>
  );
}
