export default function HighlightLastWord({ text }) {
  const words = text.trim().split(/\s+/);
  const lastWord = words.pop();

  return <>{words.length ? `${words.join(' ')} ` : null}<em>{lastWord}</em></>;
}