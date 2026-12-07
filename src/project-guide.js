const topics = {
  automate: [
    'Workflow automation & integration',
    'Start by mapping the repeated steps and deciding which exceptions a person should review.',
  ],
  report: [
    'Data & business intelligence',
    'Start with one decision or report, then trace its numbers back to the source records.',
  ],
  knowledge: [
    'AI & enterprise knowledge',
    'Start with the documents people use most, the questions they ask and who can access each source.',
  ],
  software: [
    'Custom software',
    'Start with the workflow people already use and the workarounds that cost them the most time.',
  ],
  unsure: [
    'Project discovery',
    'Describe what gets stuck and who is affected. We can work out what is worth changing before picking a technology.',
  ],
};

const guide = document.querySelector('[data-project-guide]');
const answer = guide.querySelector('[data-guide-answer]');
const choices = [...guide.querySelectorAll('[data-guide-topic]')];
const enquiry = document.querySelector('[data-enquiry-form]');
if (!import.meta.env.VITE_STATIC_SHOWCASE) initEnquiryForm(enquiry);
const voiceOutput = window.speechSynthesis;

function localVoice() {
  return voiceOutput?.getVoices().find((voice) => voice.localService && /^en\b/i.test(voice.lang));
}

for (const choice of choices) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = choice.textContent;
  button.setAttribute('aria-pressed', 'false');
  choice.replaceWith(button);
  const [title, guidance] = topics[choice.dataset.guideTopic];

  button.addEventListener('click', () => {
    guide.querySelector('[aria-pressed="true"]')?.setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-pressed', 'true');
    const heading = document.createElement('h3');
    heading.textContent = title;
    const paragraph = document.createElement('p');
    paragraph.textContent = guidance;
    const link = document.createElement('a');
    link.className = 'text-link';
    link.href = choice.href;
    link.textContent = 'Continue with this topic';
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const key = new URL(link.href).searchParams.get('help');
      const option = [...enquiry.querySelectorAll('[name="help"]')].find(
        (item) => item.value === key,
      );
      if (!option) return;
      event.preventDefault();
      option.checked = true;
      option.closest('details').open = true;
      enquiry.querySelector('[name="name"]').focus();
    });
    answer.hidden = false;
    answer.replaceChildren(heading, paragraph, link);

    const voice = localVoice();
    if (voice) {
      voiceOutput.cancel();
      const read = document.createElement('button');
      read.className = 'guide-voice';
      read.type = 'button';
      read.textContent = 'Read aloud';
      read.addEventListener('click', () => {
        if (voiceOutput.speaking) {
          voiceOutput.cancel();
          return;
        }
        const utterance = new SpeechSynthesisUtterance(
          heading.textContent + '. ' + paragraph.textContent,
        );
        utterance.voice = voice;
        utterance.lang = voice.lang;
        utterance.addEventListener('start', () => (read.textContent = 'Stop reading'));
        for (const event of ['end', 'error']) {
          utterance.addEventListener(event, () => (read.textContent = 'Read aloud'));
        }
        voiceOutput.speak(utterance);
      });
      answer.append(read);
    }
  });
}

window.addEventListener('pagehide', () => voiceOutput?.cancel());
import { initEnquiryForm } from './enquiry-form.js';
