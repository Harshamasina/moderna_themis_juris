import { useEffect, useRef } from 'react';
import { disclaimer } from '../content/legal';

const DisclaimerDialog = ({ onAgree, onDecline }) => {
  const dialogRef = useRef(null);
  const headingRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
    // Start at the text rather than on the "I agree" button.
    headingRef.current.focus();
    return () => dialog.close();
  }, []);

  const handleCancel = (event) => {
    event.preventDefault();
    onDecline();
  };

  return (
    <dialog
      ref={dialogRef}
      className="disclaimer-dialog"
      aria-labelledby="disclaimer-title"
      onCancel={handleCancel}
    >
      <h2 id="disclaimer-title" ref={headingRef} tabIndex={-1}>
        Disclaimer
      </h2>
      {disclaimer.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <div className="disclaimer-actions">
        <button type="button" className="primary-cta" onClick={onAgree}>
          I agree
        </button>
        <button type="button" className="ghost-cta" onClick={onDecline}>
          I do not agree
        </button>
      </div>
    </dialog>
  );
};

export default DisclaimerDialog;
