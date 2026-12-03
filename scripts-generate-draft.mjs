import fs from 'node:fs/promises';
import path from 'node:path';

const apiKey = process.env.OPENAI_API_KEY;
if (!apiKey) throw new Error('Brak OPENAI_API_KEY w GitHub Secrets.');
const model = process.env.OPENAI_MODEL || 'gpt-6-luna';
const today = new Date().toISOString().slice(0, 10);
const prompt = `Jesteś redaktorem polskiego magazynu CRYPTOMIND o kryptowalutach, psychologii inwestowania i zachowaniach tłumu. Przygotuj JEDEN oryginalny artykuł po polsku do redakcyjnej weryfikacji. Data: ${today}.

Proporcje tematyczne marki: 40% viralowe obserwacje i dyskusje, 35% psychologia inwestowania, 25% mechanizmy rynku i kontekst krypto. Wybierz temat, który nie jest banalny. Artykuł 600-900 słów, konkretny, klarowny, bez clickbaitu wprowadzającego w błąd.

ZASADY FAKTÓW: nie wymyślaj danych, cytatów, wydarzeń, cen, nazw raportów ani źródeł. Jeśli temat wymaga aktualnych danych, używaj tylko informacji, które możesz poprzeć prawdziwymi adresami URL w sources; w przeciwnym razie wybierz temat evergreen z psychologii i jasno oddziel obserwację od interpretacji. Nie udzielaj porad inwestycyjnych, nie obiecuj zysków, nie sugeruj kupna/sprzedaży konkretnych tokenów.

Zwróć WYŁĄCZNIE poprawny JSON o polach: slug (lowercase-kebab-case), title, description (do 160 znaków), category (dokładnie jedna z: Psychologia rynku, Bitcoin i krypto, Mechanizmy rynku, Felietony), readTime (np. 6 min), markdown (treść artykułu z nagłówkami ##), xPosts (tablica 8 krótkich postów do X, mieszanka virali, psychologii i dyskusji), sources (tablica prawdziwych URL-i; pusta, jeśli nie użyto źródeł). W markdown zakończ krótką informacją, że tekst ma charakter edukacyjny i nie jest poradą inwestycyjną.`;

const response = await fetch('https://api.openai.com/v1/responses', {
  method: 'POST',
  headers: { 'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
  body: JSON.stringify({ model, input: prompt, text: { format: { type: 'json_object' } } })
});
if (!response.ok) throw new Error(`OpenAI API: ${response.status} ${await response.text()}`);
const data = await response.json();
const text = data.output?.flatMap(x => x.content || []).find(x => x.type === 'output_text')?.text;
if (!text) throw new Error('Model nie zwrócił treści tekstowej.');
const article = JSON.parse(text);
if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.slug || '')) throw new Error('Nieprawidłowy slug.');
const allowed = ['Psychologia rynku','Bitcoin i krypto','Mechanizmy rynku','Felietony'];
if (!allowed.includes(article.category)) throw new Error('Nieprawidłowa kategoria.');
const esc = s => String(s ?? '').replaceAll('"','\\"');
const yamlList = arr => (arr || []).map(x => `  - "${esc(x)}"`).join('\n');
const frontmatter = `---\ntitle: "${esc(article.title)}"\ndescription: "${esc(article.description)}"\ncategory: "${esc(article.category)}"\npublishedAt: ${today}\nreadTime: "${esc(article.readTime || '5 min')}"\nfeatured: false\nxPosts:\n${yamlList(article.xPosts)}\nsources:\n${yamlList(article.sources)}\n---\n\n`;
const outDir = path.join('drafts');
await fs.mkdir(outDir, { recursive: true });
const file = path.join(outDir, `${today}-${article.slug}.md`);
await fs.writeFile(file, frontmatter + article.markdown + '\n', 'utf8');
console.log(`Utworzono szkic: ${file}`);
