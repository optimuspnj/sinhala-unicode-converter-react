import { useCallback, useEffect, useRef, useState } from 'react';

function legacyCopy(value) {
  const textarea = document.createElement('textarea');
  textarea.value = value;
  textarea.setAttribute('aria-hidden', 'true');
  textarea.tabIndex = -1;
  Object.assign(textarea.style, {
    position: 'fixed',
    top: '0',
    left: '-9999px',
    width: '1px',
    height: '1px',
    opacity: '0',
    fontSize: '16px',
  });

  const activeElement = document.activeElement;
  document.body.appendChild(textarea);
  textarea.focus({ preventScroll: true });
  textarea.select();
  textarea.setSelectionRange(0, value.length);

  let success = false;
  try {
    success = document.execCommand('copy');
  } catch {
    success = false;
  }

  document.body.removeChild(textarea);
  if (activeElement instanceof HTMLElement) {
    activeElement.focus({ preventScroll: true });
  }
  return success;
}

export default function useCopyFeedback(targetRef) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const setFeedback = useCallback((next) => {
    setCopied(next === 'copied');
    setFailed(next === 'failed');
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setCopied(false);
      setFailed(false);
    }, 2000);
  }, []);

  const copyText = useCallback(async () => {
    const node = targetRef.current;
    const value = node?.value ?? '';
    if (!value) return;

    // Try the synchronous copy first so it runs inside the click gesture.
    let success = legacyCopy(value);

    if (!success && node) {
      node.focus({ preventScroll: true });
      node.select();
      if (typeof node.setSelectionRange === 'function') {
        node.setSelectionRange(0, value.length);
      }
      try {
        success = document.execCommand('copy');
      } catch {
        success = false;
      }
    }

    if (success) {
      setFeedback('copied');
      return;
    }

    if (window.isSecureContext && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(value);
        setFeedback('copied');
        return;
      } catch {
        // Fall through to manual-selection fallback.
      }
    }

    // Last resort: select the output so the user can copy it manually.
    if (node) {
      node.focus({ preventScroll: true });
      node.select();
      if (typeof node.setSelectionRange === 'function') {
        node.setSelectionRange(0, value.length);
      }
    }
    setFeedback('failed');
  }, [targetRef, setFeedback]);

  const resetCopy = useCallback(() => {
    clearTimeout(timerRef.current);
    setCopied(false);
    setFailed(false);
  }, []);

  return { copied, failed, copyText, resetCopy };
}
