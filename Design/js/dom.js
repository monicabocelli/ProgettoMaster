// Texts come from data: we use textContent, never innerHTML with data values.
export function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// Messages: each sentence on its own line, a <br> after a ". " that ends a word and comes before a capital
// (so "S. Giovanni" and "17.39" stay whole).
export const splitSentences = text => String(text ?? '').split(/(?<=[a-zà-ù0-9)»"]\.)\s+(?=[A-ZÀ-Ý«"])/).filter(Boolean);

export function sentences(node, text) {
  const parts = splitSentences(text);
  node.replaceChildren(...parts.flatMap((part, i) => (i ? [document.createElement('br'), part] : [part])));
  return node;
}
