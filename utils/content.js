import { getAssetPath } from './paths';

/** Full web links stay as they are; local files (e.g. "images/logo.png") get the site prefix. */
export function asset(path) {
  if (!path) return path;
  return /^(https?:)?\/\//.test(path) ? path : getAssetPath(path);
}

/** Turns **bold** markers in JSON text into <strong> pieces. */
export function richText(text, React) {
  return text.split(/(\*\*[^*]+\*\*)/g).filter(Boolean).map((part, i) =>
    part.startsWith('**') ? React.createElement('strong', { key: i }, part.slice(2, -2)) : part
  );
}
