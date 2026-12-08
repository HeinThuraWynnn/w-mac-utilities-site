import { useEffect, useState, type FormEvent } from 'react';
import { site } from './site.config';

export function SupportPage() {
  const [status, setStatus] = useState('');
  const [copyText, setCopyText] = useState('');

  const [challenge, setChallenge] = useState<{ left: number; right: number } | null>(null);

  useEffect(() => {
    const numbers = crypto.getRandomValues(new Uint8Array(2));
    setChallenge({ left: (numbers[0] % 8) + 2, right: (numbers[1] % 8) + 2 });
  }, []);

  async function prepareFeedback(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('');
    setCopyText('');
    const fields = new FormData(event.currentTarget);
    const read = (name: string) => String(fields.get(name) ?? '').trim();
    if (read('website-confirmation') || !challenge) return;
    const answer = read('human-check');
    if (answer === '' || Number(answer) !== challenge.left + challenge.right) {
      const field = event.currentTarget.elements.namedItem('human-check') as HTMLInputElement;
      field.setCustomValidity('Enter the correct total to continue.');
      field.reportValidity();
      return;
    }

    const message = read('message');
    if (!message) {
      const field = event.currentTarget.elements.namedItem('message') as HTMLTextAreaElement;
      field.setCustomValidity('Enter your feedback.');
      field.reportValidity();
      return;
    }

    const subject = `${site.name} feedback — ${read('type')}`;
    const details = [
      ['App version', read('app-version')],
      ['macOS version', read('macos-version')],
      ['Reply email', read('email')],
    ].filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`);
    const body = [message, ...(details.length ? ['', ...details] : [])].join('\r\n');
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;

    if (submitter?.value !== 'copy') {
      setStatus('Review the draft in your email app and choose Send there.');
      window.location.href = `mailto:${site.supportEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }

    const email = `To: ${site.supportEmail}\nSubject: ${subject}\n\n${body}`;
    try {
      await navigator.clipboard.writeText(email);
      setStatus('Feedback copied. Paste it into an email and send it to the support address.');
    } catch {
      setCopyText(email);
      setStatus('Select and copy the feedback below.');
    }
  }

  return (
    <main id="main-content" className="section support-page" tabIndex={-1}>
      <div className="wrap support-layout">
        <div>
          <h1>Support and feedback</h1>
          <p>Report a bug, suggest a feature, or ask a question about {site.name}.</p>
          <p>You can also email <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>.</p>
        </div>
        <form className="support-form" inert={!challenge} onSubmit={prepareFeedback}>
          <div hidden>
            <label>Leave this field empty<input name="website-confirmation" autoComplete="off" tabIndex={-1} /></label>
          </div>
          <label>
            Feedback type
            <select name="type" defaultValue="" required>
              <option value="" disabled>Choose a type</option>
              <option>Bug report</option>
              <option>Feature request</option>
              <option>Question or other feedback</option>
            </select>
          </label>
          <label>
            What would you like us to know?
            <textarea name="message" rows={6} maxLength={2000} required aria-describedby="feedback-hint" onInput={(event) => event.currentTarget.setCustomValidity('')} />
            <span id="feedback-hint" className="field-hint">For a bug, include the steps to reproduce it and what happened. Leave out passwords and private content.</span>
          </label>
          <div className="support-versions">
            <label>App version <span>(optional)</span><input name="app-version" maxLength={40} /></label>
            <label>macOS version <span>(optional)</span><input name="macos-version" maxLength={40} /></label>
          </div>
          <label>Reply email <span>(optional)</span><input type="email" name="email" autoComplete="email" maxLength={254} /></label>
          {challenge && (
            <label>
              Human check: What is {challenge.left} + {challenge.right}?
              <input name="human-check" inputMode="numeric" pattern="[0-9]+" autoComplete="off"
                maxLength={2} required onInput={(event) => event.currentTarget.setCustomValidity('')} />
            </label>
          )}
          <div className="actions">
            <button className="button glass-button" type="submit" value="draft">Open email draft</button>
            <button className="button support-copy" type="submit" value="copy">Copy feedback</button>
          </div>
          <p className="field-hint">Your feedback is sent when you send the draft from your email app.</p>
          <p className="feedback-status" role="status">{status}</p>
          {copyText && (
            <label>Feedback to copy<textarea readOnly rows={6} value={copyText} onFocus={(event) => event.currentTarget.select()} /></label>
          )}
        </form>
      </div>
    </main>
  );
}
