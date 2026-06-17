/**
 * @file ExpandablePanel.jsx
 * "Dig Deeper" collapsible panel shown at the bottom of content sections.
 * Provides optional further reading without blocking course progression.
 */

import { useState } from 'react';

/**
 * Collapsible "Dig Deeper" panel placed at the end of a content section.
 * Collapsed by default so it does not interrupt the reading flow for students
 * who do not want the additional detail.
 *
 * @param {Object} props
 * @param {string} props.title - Heading shown in the toggle button
 * @param {string} props.content - Extended explanation revealed when expanded
 * @param {string} [props.link] - Optional external URL; rendered as a "Learn more ↗" link
 * @returns {JSX.Element}
 */
export default function ExpandablePanel({ title, content, link }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-4 border border-blue-200 rounded-lg overflow-hidden">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between px-4 py-3 bg-blue-50 hover:bg-blue-100 transition-colors text-left"
      >
        <span className="flex items-center gap-2 text-sm font-semibold text-blue-700">
          <span>🔍</span>
          <span>Dig Deeper: {title}</span>
        </span>
        <span className="text-blue-500 text-lg">{open ? '−' : '+'}</span>
      </button>
      {open && (
        <div className="px-4 py-3 bg-white text-sm text-slate-600 leading-relaxed">
          <p>{content}</p>
          {link && (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 text-blue-600 hover:underline font-medium"
            >
              Learn more ↗
            </a>
          )}
        </div>
      )}
    </div>
  );
}
