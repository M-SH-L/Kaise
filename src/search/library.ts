/** The search box of the library. What people type stays on their phone. */
import { makeSearch } from './search.ts';

const form = document.querySelector<HTMLFormElement>('.search');
const input = document.querySelector<HTMLInputElement>('#query');
const status = form?.querySelector<HTMLElement>('[role=status]');
const results = document.querySelector<HTMLElement>('#results');
const sections = document.querySelector<HTMLElement>('#sections');

if (form && input && status && results && sections) {
  const items = new Map(
    [...sections.querySelectorAll<HTMLElement>('[data-guide]')].map((item) => [
      item.dataset['guide'] ?? '',
      item,
    ]),
  );
  const find = makeSearch(
    [...items].map(([id, item]) => ({
      id,
      title: item.textContent.trim(),
      words: item.dataset['words'] ?? '',
    })),
  );

  const show = () => {
    const ids = find(input.value);
    const found = (ids ?? []).flatMap((id) => items.get(id)?.cloneNode(true) ?? []);
    results.replaceChildren(...found);
    results.hidden = !found.length;
    // With nothing found, the whole list stays, so nobody meets an empty page.
    sections.hidden = found.length > 0;
    status.textContent = !ids
      ? ''
      : found.length
        ? (status.dataset['found'] ?? '').replace('{n}', String(found.length))
        : (status.dataset['notFound'] ?? '');
  };

  input.addEventListener('input', show);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    // Puts the phone's keyboard away, so the results can be seen.
    input.blur();
  });
  form.hidden = false;
  // A browser can bring back what was typed when the reader returns with Back.
  show();
}
