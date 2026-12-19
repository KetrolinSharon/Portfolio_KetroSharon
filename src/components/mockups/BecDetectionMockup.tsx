import { useState } from 'react';
import { FileSearch, MailCheck, ShieldAlert } from 'lucide-react';

interface EmailSample {
  id: string;
  label: string;
  subject: string;
  contentSignal: string;
  behaviorSignal: string;
  ocrSignal: string;
  verdict: string;
  level: 'flagged' | 'safe' | 'review';
}

const SAMPLES: EmailSample[] = [
  {
    id: 'invoice',
    label: 'Vendor Invoice',
    subject: 'Urgent bank account update for pending invoice',
    contentSignal: 'Elevated urgency wording',
    behaviorSignal: 'Unusual sender pattern',
    ocrSignal: 'No image attachment',
    verdict: 'Flagged by Hybrid Threat Score',
    level: 'flagged',
  },
  {
    id: 'ocr',
    label: 'OCR Attachment',
    subject: 'Updated payment details (image attachment)',
    contentSignal: 'Minimal email body text',
    behaviorSignal: 'First-time sender context',
    ocrSignal: 'Text extracted via Tesseract OCR',
    verdict: 'Review recommended',
    level: 'review',
  },
  {
    id: 'normal',
    label: 'Team Update',
    subject: 'Weekly project notes and meeting agenda',
    contentSignal: 'Typical phrasing',
    behaviorSignal: 'Consistent sender behavior',
    ocrSignal: 'No image attachment',
    verdict: 'Low risk signal',
    level: 'safe',
  },
];

export function BecDetectionMockup() {
  const [selectedId, setSelectedId] = useState(SAMPLES[0].id);
  const sample = SAMPLES.find((s) => s.id === selectedId) ?? SAMPLES[0];

  return (
    <div className="rounded-[20px] overflow-hidden border border-pink/20 bg-surface-deep shadow-[0_24px_60px_-20px_rgba(8,3,7,0.35)]">
      {/* Window Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-pink/14 bg-burgundy-elevated/90">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-rose/65" />
          <span className="w-2.5 h-2.5 rounded-full bg-pink/45" />
          <span className="w-2.5 h-2.5 rounded-full bg-champagne/30" />
          <span className="ml-2 text-xs font-medium text-champagne/88">
            BEC Threat Analysis Concept
          </span>
        </div>
        <span className="text-[11px] text-pink/80">Illustrative Preview</span>
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        {/* Sample Email Selector */}
        <div className="flex flex-wrap items-center gap-1.5">
          {SAMPLES.map((item) => {
            const active = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-rose/88 text-[#FFF6EE] border border-pink/30'
                    : 'bg-wine/28 text-champagne/72 border border-transparent hover:text-champagne'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Active Email Concept Analysis */}
        <div className="rounded-xl p-4 bg-wine/22 border border-pink/14 space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[10.5px] font-mono text-pink/82">Sample Message</p>
              <p className="text-sm font-medium text-champagne leading-snug mt-0.5">
                &ldquo;{sample.subject}&rdquo;
              </p>
            </div>
            {sample.level === 'flagged' ? (
              <ShieldAlert className="w-5 h-5 text-pink shrink-0" aria-hidden="true" />
            ) : sample.level === 'review' ? (
              <FileSearch className="w-5 h-5 text-pink shrink-0" aria-hidden="true" />
            ) : (
              <MailCheck className="w-5 h-5 text-pink shrink-0" aria-hidden="true" />
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
            <div className="rounded-lg p-2.5 bg-burgundy/65 border border-pink/12">
              <p className="text-[10px] text-pink/80">Content Model</p>
              <p className="text-[11.5px] text-champagne/86 mt-1 leading-snug">
                {sample.contentSignal}
              </p>
            </div>
            <div className="rounded-lg p-2.5 bg-burgundy/65 border border-pink/12">
              <p className="text-[10px] text-pink/80">Behavioral Check</p>
              <p className="text-[11.5px] text-champagne/86 mt-1 leading-snug">
                {sample.behaviorSignal}
              </p>
            </div>
            <div className="rounded-lg p-2.5 bg-burgundy/65 border border-pink/12">
              <p className="text-[10px] text-pink/80">OCR Attachment</p>
              <p className="text-[11.5px] text-champagne/86 mt-1 leading-snug">
                {sample.ocrSignal}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-pink/12 text-[11px]">
            <span className="text-champagne/68">{sample.verdict}</span>
            <span className="font-mono text-pink">LR Eval: 95.77% acc</span>
          </div>
        </div>

        {/* Model Pipeline Footer */}
        <p className="text-[11px] text-champagne/60 leading-relaxed">
          Pipeline: Logistic Regression &amp; XGBoost · Isolation Forest &amp; Denoising Autoencoder · Tesseract OCR
        </p>
      </div>
    </div>
  );
}
