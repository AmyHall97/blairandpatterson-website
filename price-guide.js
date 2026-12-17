// Page 2 — guide price cards.
// Card CTAs are plain #calendar anchors (smooth scroll via CSS). The calendar
// section is ALWAYS visible; this script only records which tier was chosen.

const tiers = document.querySelectorAll('.tier[data-tier]');
const note = document.getElementById('selected-tier');

tiers.forEach((card) => {
  const btn = card.querySelector('a[href="#calendar"]');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const tier = card.dataset.tier;
    tiers.forEach((c) => c.classList.toggle('is-selected', c === card));
    if (note) {
      note.textContent = 'You selected: ' + tier + '. Mention this on your call.';
      note.classList.add('is-visible');
    }
    try {
      sessionStorage.setItem('bp_selected_tier', tier);
    } catch (e) {
      /* storage unavailable — ignore */
    }
    // TODO: pass selected tier into the GHL calendar embed's hidden field
    // (e.g. append ?selected_tier=... to the booking iframe src once a
    // matching custom field exists in GoHighLevel).
  });
});

// Keep the copyright year current.
document.querySelectorAll('.year').forEach((el) => {
  el.textContent = String(new Date().getFullYear());
});
