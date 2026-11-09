// Legge un file di dati mock dalla cartella /data.
export async function loadData(name) {
  const response = await fetch(`data/${name}.json`);
  if (!response.ok) throw new Error(`Impossibile caricare data/${name}.json (${response.status})`);
  return response.json();
}
