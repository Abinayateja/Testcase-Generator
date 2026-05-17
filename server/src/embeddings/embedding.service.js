const VECTOR_SIZE = 64;

export function createEmbedding(text = "") {
  const vector = Array(VECTOR_SIZE).fill(0);
  const tokens = text.toLowerCase().match(/[a-z0-9_]+/g) || [];

  for (const token of tokens) {
    let hash = 0;
    for (let i = 0; i < token.length; i += 1) {
      hash = (hash * 31 + token.charCodeAt(i)) >>> 0;
    }
    vector[hash % VECTOR_SIZE] += 1;
  }

  const magnitude = Math.sqrt(vector.reduce((sum, value) => sum + value * value, 0)) || 1;
  return vector.map((value) => Number((value / magnitude).toFixed(6)));
}

export function cosineSimilarity(a = [], b = []) {
  return a.reduce((sum, value, index) => sum + value * (b[index] || 0), 0);
}
