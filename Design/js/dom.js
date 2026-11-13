// I testi vengono dai dati: usiamo textContent, mai innerHTML con valori dei dati.
export function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// Clona un <template id="…"> di index.html.
export function cloneTemplate(id) {
  return document.getElementById(id).content.firstElementChild.cloneNode(true);
}

// Riempie gli elementi [data-slot="nome"] con il testo corrispondente.
export function fillSlots(root, values) {
  for (const [name, value] of Object.entries(values)) {
    root.querySelectorAll(`[data-slot="${name}"]`).forEach(node => { node.textContent = value; });
  }
}
