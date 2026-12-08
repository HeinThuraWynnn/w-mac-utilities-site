import { useState } from 'react';
import { site } from './site.config';

export function Share() {
  const [status, setStatus] = useState('');
  const [showManualCopy, setShowManualCopy] = useState(false);

  async function share() {
    setStatus('');
    setShowManualCopy(false);
    if (navigator.share) {
      try {
        await navigator.share({ title: site.name, url: site.url });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(site.url);
      setStatus('Link copied.');
    } catch {
      setShowManualCopy(true);
      setStatus('Select and copy the link below.');
    }
  }

  return (
    <div className="share">
      <button type="button" onClick={share}>Share to a Friend</button>
      <span className="share-status" role="status">{status}</span>
      {showManualCopy && (
        <label className="manual-copy">
          Page link
          <input readOnly value={site.url} onFocus={(event) => event.currentTarget.select()} />
        </label>
      )}
    </div>
  );
}
