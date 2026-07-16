/**
 * @file CertificatePage.jsx
 * Completion certificate page shown after all three module quizzes are passed.
 * Collects the student's full name, renders an A5-landscape certificate, and
 * exports it as a PDF using html2canvas + jsPDF — no browser print dialog needed.
 */

import { useState, useRef } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { MODULES } from '../data/courseData';

/** @returns {JSX.Element} Decorative gold star/seal SVG for the certificate */
function CertSeal() {
  return (
    <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="48" fill="url(#seal-grad)" stroke="#b45309" strokeWidth="2" />
      <path d="M50 15L58 35H80L63 47L70 68L50 56L30 68L37 47L20 35H42L50 15Z" fill="white" opacity="0.9" />
      <text x="50" y="78" textAnchor="middle" fill="white" fontSize="7" fontWeight="bold" fontFamily="sans-serif">CERTIFIED</text>
      <defs>
        <linearGradient id="seal-grad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop stopColor="#d97706" />
          <stop offset="1" stopColor="#92400e" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** @returns {JSX.Element} Shield SVG used in the certificate header band */
function ShieldIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 3L6 11v13c0 11.3 7.7 21.9 18 24 10.3-2.1 18-12.7 18-24V11L24 3z" fill="url(#sh-cert)" />
      <path d="M17 24l5.5 5.5L32 20" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <defs>
        <linearGradient id="sh-cert" x1="6" y1="3" x2="42" y2="51" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3b82f6" />
          <stop offset="1" stopColor="#1e3a8a" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Certificate page shown after all three modules are passed.
 * Two-stage render: first a full-name input form, then the A5-landscape certificate.
 * PDF export uses html2canvas to rasterise the certificate div, then jsPDF to
 * embed it into an A5-landscape PDF downloaded directly — no browser print dialog.
 *
 * @param {Object} props
 * @param {import('../hooks/useProgress').ProgressState} props.progress
 * @param {() => void} props.onGoHome
 * @returns {JSX.Element}
 */
export default function CertificatePage({ progress, onGoHome }) {
  const [fullName, setFullName] = useState(progress.fullName || '');
  const [confirmed, setConfirmed] = useState(!!progress.fullName);
  const [nameError, setNameError] = useState('');
  const [downloading, setDownloading] = useState(false);
  const certRef = useRef(null);

  const totalScore = MODULES.reduce((sum, m) => sum + (progress.modules[m.id]?.quizScore || 0), 0);
  const totalQuestions = MODULES.reduce((sum, m) => sum + (progress.modules[m.id]?.quizTotal || 0), 0);
  const pct = totalQuestions ? Math.round((totalScore / totalQuestions) * 100) : 0;

  const completionDate = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

  const handleConfirmName = () => {
    if (!fullName.trim()) { setNameError('Please enter your full name.'); return; }
    setConfirmed(true);
  };

  /**
   * Render the certificate div to a canvas at 2× scale for crisp output,
   * then embed it into an A5-landscape PDF and trigger a file download.
   */
  const handleDownloadPdf = async () => {
    if (!certRef.current || downloading) return;
    setDownloading(true);
    try {
      const canvas = await html2canvas(certRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
      });

      // A5 landscape in mm: 210 × 148
      const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a5' });
      const imgData = canvas.toDataURL('image/jpeg', 0.95);
      pdf.addImage(imgData, 'JPEG', 0, 0, 210, 148);
      pdf.save(`cybersecurity-certificate-${fullName.replace(/\s+/g, '-').toLowerCase()}.pdf`);
    } catch (err) {
      console.error('[CertificatePage] PDF export failed:', err);
    } finally {
      setDownloading(false);
    }
  };

  if (!confirmed) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center px-6 py-16">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center space-y-5">
          <div className="text-5xl mb-2">🏆</div>
          <h1 className="text-2xl font-extrabold text-slate-800">You've completed the course!</h1>
          <p className="text-slate-500 text-sm">Enter your full name exactly as you'd like it to appear on your certificate.</p>
          <input
            type="text"
            value={fullName}
            onChange={e => { setFullName(e.target.value); setNameError(''); }}
            onKeyDown={e => e.key === 'Enter' && handleConfirmName()}
            placeholder="Full name (e.g. Alex Johnson)"
            className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-blue-400 text-base"
            maxLength={60}
          />
          {nameError && <p className="text-red-500 text-sm">{nameError}</p>}
          <button
            onClick={handleConfirmName}
            className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors"
          >
            Generate My Certificate →
          </button>
          <button onClick={onGoHome} className="text-sm text-slate-400 hover:text-slate-600 underline">
            Back to course
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">
      {/* Actions */}
      <div className="max-w-4xl mx-auto flex flex-wrap gap-3 mb-6 items-center no-print">
        <button onClick={onGoHome} className="px-4 py-2 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold text-sm transition-colors">
          ← Back to Course
        </button>
        <div className="flex-1" />
        <button
          onClick={handleDownloadPdf}
          disabled={downloading}
          className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-bold rounded-lg text-sm transition-colors"
        >
          {downloading ? '⏳ Generating PDF…' : '⬇️ Download Certificate (PDF)'}
        </button>
      </div>

      {/* Certificate — fixed to A5 landscape proportions for accurate PDF capture */}
      <div id="certificate-print" ref={certRef}
        style={{ width: '794px', margin: '0 auto' }}>
        <div className="bg-white overflow-hidden"
          style={{ border: '8px solid #1e3a8a', outline: '3px solid #d97706', width: '794px' }}>
          {/* Top band */}
          <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 px-10 py-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ShieldIcon />
              <div className="text-white">
                <div className="font-extrabold text-lg leading-tight">Cybersecurity Essentials</div>
                <div className="text-blue-300 text-sm">Computing Course</div>
              </div>
            </div>
            <CertSeal />
          </div>

          {/* Main content */}
          <div className="px-10 py-5 text-center space-y-2" style={{ background: 'linear-gradient(135deg, #fff 0%, #eff6ff 50%, #fff 100%)' }}>
            <p className="text-slate-400 text-sm font-semibold uppercase tracking-widest">Certificate of Completion</p>
            <p className="text-slate-600 text-sm">This is to certify that</p>
            <p className="text-3xl font-extrabold mt-1 mb-1" style={{ fontFamily: 'Georgia, serif', color: '#1e3a8a' }}>
              {fullName}
            </p>
            <p className="text-slate-600 text-sm">has successfully completed all three modules of</p>
            <p className="text-xl font-bold text-slate-800 mt-0.5">Cybersecurity Essentials</p>
            <p className="text-slate-500 text-xs">an introductory course in online safety, cyber threats, and digital privacy</p>

            {/* Score badge — inline styles required for correct html2canvas rendering */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '1rem', backgroundColor: 'transparent', border: '2px solid #1e3a8a', color: '#1e3a8a', padding: '0.5rem 1.25rem', borderRadius: '0.75rem', marginTop: '0.75rem' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.25rem', fontWeight: 800 }}>{pct}%</div>
                <div style={{ fontSize: '0.75rem', color: '#475569' }}>Overall Score</div>
              </div>
              <div style={{ width: '1px', height: '2rem', backgroundColor: '#1e3a8a' }} />
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.25rem', fontWeight: 800 }}>{totalScore}/{totalQuestions}</div>
                <div style={{ fontSize: '0.75rem', color: '#475569' }}>Questions Correct</div>
              </div>
            </div>

            <p className="text-slate-400 text-xs pt-1">Completed on {completionDate}</p>
          </div>

          {/* Module scores table */}
          <div className="px-10 pb-4">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2 text-center">Module Scores</p>
            <div className="grid grid-cols-3 gap-2">
              {MODULES.map(m => {
                const mod = progress.modules[m.id];
                const modPct = mod?.quizTotal ? Math.round((mod.quizScore / mod.quizTotal) * 100) : 0;
                return (
                  <div key={m.id} className="bg-slate-50 rounded-lg px-3 py-2 text-center border border-slate-100">
                    <div className="text-base mb-0.5">{m.icon}</div>
                    <div className="text-xs text-slate-600 font-medium leading-tight mb-1">{m.title}</div>
                    <div className={`text-sm font-bold ${modPct >= 80 ? 'text-emerald-600' : modPct >= 60 ? 'text-amber-600' : 'text-slate-400'}`}>
                      {mod?.quizTotal ? `${mod.quizScore}/${mod.quizTotal} (${modPct}%)` : '—'}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom band */}
          <div className="bg-slate-900 text-slate-500 text-xs text-center py-3 px-6">
            Cybersecurity Essentials · Year 9 Computing · For educational use · Not a professional qualification
          </div>
        </div>
      </div>
    </div>
  );
}
