const map = document.querySelector('[data-system-map]');
const steps = [...map.querySelectorAll('[data-system-step]')];
const wide = matchMedia('(min-width: 651px)');
const diagram = document.createElement('div');
diagram.className = 'system-diagram';
diagram.setAttribute('role', 'group');
diagram.setAttribute('aria-label', 'Purchasing system stages');
const detail = document.createElement('div');
detail.className = 'system-selected';
detail.id = 'system-selected';
detail.setAttribute('aria-live', 'polite');

const buttons = steps.map((step, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.replaceChildren(...step.querySelector('summary').cloneNode(true).childNodes);
  button.setAttribute('aria-controls', detail.id);
  button.addEventListener('click', () => activate(index));
  diagram.append(button);
  return button;
});

map.prepend(diagram, detail);
let selected = 0;

function activate(index) {
  selected = index;
  buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  detail.replaceChildren(steps[index].querySelector('.system-note').cloneNode(true));
}

function setLayout() {
  const focus = document.activeElement;
  const focusedButton = buttons.indexOf(focus);
  const focusedStep = steps.findIndex((step) => step.contains(focus));
  diagram.hidden = detail.hidden = !wide.matches;
  steps.forEach((step) => (step.hidden = wide.matches));
  if (!wide.matches && focusedButton !== -1) {
    steps[focusedButton].open = true;
    steps[focusedButton].querySelector('summary').focus();
  } else if (wide.matches && focusedStep !== -1) {
    activate(focusedStep);
    buttons[focusedStep].focus();
  }
}

diagram.addEventListener('keydown', (event) => {
  const index = buttons.indexOf(event.target);
  const moves = {
    ArrowLeft: (index + buttons.length - 1) % buttons.length,
    ArrowRight: (index + 1) % buttons.length,
    Home: 0,
    End: buttons.length - 1,
  };
  if (!Object.hasOwn(moves, event.key)) return;
  event.preventDefault();
  activate(moves[event.key]);
  buttons[moves[event.key]].focus();
});
steps.forEach((step, index) => {
  step.addEventListener('toggle', () => {
    if (step.open && !wide.matches) activate(index);
  });
});
activate(selected);
setLayout();
wide.addEventListener('change', setLayout);
