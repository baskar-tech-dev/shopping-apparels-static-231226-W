import React, { useState } from 'react';
import { Share2, Check } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { toAbsoluteUrl } from '../../hooks/usePageMeta';

/**
 * Reusable Share Button using Web Share API with Clipboard Copy fallback.
 * No login required.
 */
export function ShareButton({
  title,
  text,
  path,
  className = '',
  compact = false,
}) {
  const [copied, setCopied] = useState(false);
  const { showToast } = useStore();

  const handleShare = async () => {
    const shareUrl = path ? toAbsoluteUrl(path) : window.location.href;
    const shareTitle = title || document.title;
    const shareText = text || 'Check this out on Color Nova.';

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch (err) {
        if (err?.name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      showToast('Link copied to clipboard.');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast('Unable to copy link. Please copy from the address bar.', 'info');
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      aria-label={`Share ${title || 'this page'}`}
      className={`inline-flex items-center justify-center gap-1.5 rounded-full border border-[#E4E7EC] bg-white hover:border-[#6B35DB] hover:text-[#6B35DB] text-[#101426] font-semibold transition-colors ${
        compact ? 'w-11 h-11' : 'px-4 py-2.5 text-xs'
      } ${className}`}
    >
      {copied ? (
        <Check className="w-4 h-4 text-[#6B35DB]" />
      ) : (
        <Share2 className="w-4 h-4" />
      )}
      {!compact && <span>{copied ? 'Copied' : 'Share'}</span>}
    </button>
  );
}
