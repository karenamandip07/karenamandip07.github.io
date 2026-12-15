/* Bhagirath Digital System website: menu button, year, WhatsApp enquiry link (no server needed) */
{
  const WA = '919408840971';
  const mb = document.getElementById('mb'), menu = document.querySelector('nav.menu');
  if (mb && menu) mb.addEventListener('click', () => { const o = menu.classList.toggle('open'); mb.setAttribute('aria-expanded', o ? 'true' : 'false'); });
  if (menu) menu.addEventListener('click', (e) => { if (e.target.closest('a')) menu.classList.remove('open'); });
  document.querySelectorAll('[data-year]').forEach((x) => { x.textContent = String(new Date().getFullYear()); });

  // every [data-wa] link gets a WhatsApp link with its text filled in
  document.querySelectorAll('a[data-wa]').forEach((a) => { a.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });

  // enquiry form → a ready WhatsApp message (the visitor presses Send in WhatsApp)
  const f = document.getElementById('enq'), go = document.getElementById('enq-go');
  if (f && go) {
    const val = (id) => (document.getElementById(id).value || '').trim();
    const build = () => {
      const lines = ['Hello Bhagirath Digital System,'];
      const app = val('q-app'), plan = val('q-plan');
      lines.push('I am interested in: ' + (app || 'your apps') + (plan ? ' (' + plan + ')' : ''));
      if (val('q-name')) lines.push('Name: ' + val('q-name'));
      if (val('q-biz')) lines.push('Business: ' + val('q-biz'));
      if (val('q-city')) lines.push('City: ' + val('q-city'));
      if (val('q-mob')) lines.push('Mobile: ' + val('q-mob'));
      if (val('q-msg')) lines.push('Message: ' + val('q-msg'));
      return lines.join('\n');
    };
    const upd = () => { const t = build(); go.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); const pv = document.getElementById('enq-pv'); if (pv) pv.textContent = t; };
    f.addEventListener('input', upd); f.addEventListener('change', upd);
    f.addEventListener('submit', (e) => { e.preventDefault(); upd(); go.click(); });
    const p = new URLSearchParams(location.search).get('app'); if (p) { const s = document.getElementById('q-app'); [...s.options].forEach((o) => { if (o.value === p) s.value = p; }); }
    upd(); go.target = '_blank'; go.rel = 'noopener';
  }
}
