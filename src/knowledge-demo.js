import { rankPassages } from './demo-models.js';

const demo = document.querySelector('[data-knowledge]');
const form = demo.querySelector('[data-knowledge-form]');
const output = demo.querySelector('[data-knowledge-results]');
const status = demo.querySelector('[data-knowledge-status]');
const sources = demo.querySelector('details');
const passages = [...sources.querySelectorAll('[data-document]')].flatMap((document) =>
  [...document.querySelectorAll('[data-source]')].map((paragraph) => ({
    id: document.id,
    title: document.querySelector('h3').textContent,
    text: paragraph.textContent,
    reference: paragraph.dataset.source,
  })),
);

function result(passage) {
  const article = document.createElement('article');
  article.className = 'document-result';
  const heading = document.createElement('h3');
  heading.textContent = passage.title;
  const paragraph = document.createElement('p');
  paragraph.textContent = passage.text;
  const source = document.createElement('a');
  source.href = '#' + passage.id;
  source.className = 'text-link';
  source.textContent = passage.reference + ' ↗';
  source.addEventListener('click', () => {
    sources.open = true;
  });
  article.append(heading, paragraph, source);
  return article;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const matches = rankPassages(passages, form.elements.query.value).slice(0, 3);
  status.textContent = matches.length
    ? `${matches.length} matching ${matches.length === 1 ? 'passage' : 'passages'}`
    : 'No matching passages. Try a term from the sample procedures.';
  output.replaceChildren(...matches.map(result));
});
form.hidden = false;
