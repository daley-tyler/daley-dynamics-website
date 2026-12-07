import { inventoryForecast } from './demo-models.js';

const demo = document.querySelector('[data-forecast]');
const demand = demo.querySelector('[data-demand]');
const lead = demo.querySelector('[data-lead]');
const output = demo.querySelector('[data-forecast-output]');
const figure = demo.querySelector('[data-forecast-figure]');
const chart = figure.querySelector('svg');
const table = demo.querySelector('[data-forecast-table]');
const maxForecastWeeks = 6;
const svgNamespace = 'http://www.w3.org/2000/svg';

function element(name, attributes, text = '') {
  const node = document.createElementNS(svgNamespace, name);
  Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, value));
  if (text) node.textContent = text;
  return node;
}

function render() {
  const model = inventoryForecast(demand.value, Number(lead.value));
  const headline = document.createElement('strong');
  headline.textContent = model.reorder ? `${model.reorder} units` : 'No reorder suggested';
  const explanation = document.createElement('p');
  explanation.textContent = `${model.central} units per week × ${model.leadWeeks + 1} weeks of cover, less ${model.onHand} units on hand. Includes one week of buffer.`;
  output.replaceChildren(headline, explanation);

  const boundary = model.history.length - 1;
  const x = (index) => 44 + (index / (boundary + maxForecastWeeks)) * 581;
  const y = (units) => 207 - (units / 200) * 180;
  const coords = (index, value) => `${x(index)},${y(value)}`;
  const range = [
    coords(boundary, model.history.at(-1)),
    coords(boundary + 1, model.high),
    coords(boundary + maxForecastWeeks, model.high),
    coords(boundary + maxForecastWeeks, model.low),
    coords(boundary + 1, model.low),
  ];
  const path = [
    coords(boundary, model.history.at(-1)),
    coords(boundary + 1, model.central),
    coords(boundary + maxForecastWeeks, model.central),
  ];

  chart.replaceChildren(
    ...[0, 50, 100, 150, 200].flatMap((units) => [
      element('line', { x1: 44, x2: 625, y1: y(units), y2: y(units), class: 'gridline' }),
      element('text', { x: 2, y: y(units) + 4 }, String(units)),
    ]),
    element('polygon', { points: range.join(' '), class: 'range' }),
    element('polyline', {
      points: model.history.map((units, index) => coords(index, units)).join(' '),
      class: 'history',
    }),
    element('polyline', { points: path.join(' '), class: 'forecast' }),
    element('text', { x: 44, y: 232 }, 'Historical weeks'),
    element('text', { x: x(boundary + 1), y: 232 }, 'Forecast weeks'),
  );

  const rows = Array.from({ length: maxForecastWeeks }, (_, index) => {
    const row = document.createElement('tr');
    for (const value of [index + 1, model.low, model.central, model.high]) {
      row.insertCell().textContent = value;
    }
    return row;
  });
  table.querySelector('tbody').replaceChildren(...rows);
}

[demand, lead].forEach((select) => select.addEventListener('change', render));
render();
demo.querySelector('.demo-controls').hidden = figure.hidden = table.hidden = false;
