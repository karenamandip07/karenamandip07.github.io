/* Bhagirath Digital System website v2.1: menu button, year, contact form (Netlify Forms: messages are kept in the
   Netlify project and emailed to the owner by a Netlify form notification; no email address in this file) */
{
  // One address only: the GitHub Pages copy sends visitors to the Netlify site, where the contact form works
  if (/\.github\.io$/.test(location.hostname)) location.replace('https://bhagirath-digital-system.netlify.app' + location.pathname + location.search + location.hash);
  const mb = document.getElementById('mb'), menu = document.querySelector('nav.menu');
  if (mb && menu) mb.addEventListener('click', () => { const o = menu.classList.toggle('open'); mb.setAttribute('aria-expanded', o ? 'true' : 'false'); });
  document.querySelectorAll('[data-year]').forEach((x) => { x.textContent = String(new Date().getFullYear()); });

  const f = document.getElementById('cform');
  if (f) {
    const $ = (id) => document.getElementById(id);
    // "Free trial" and "Ask for a price" buttons open this page with the app and the need already chosen
    try {
      const q = new URLSearchParams(location.search);
      const pick = (sel, v) => { if (!v) return; [...sel.options].forEach((o) => { if (o.value === v) sel.value = v; }); };
      pick($('c-app'), q.get('app')); pick($('c-need'), q.get('need'));
    } catch (e) { /* no query */ }
    const msg = $('c-status'), btn = $('c-send');
    const again = $('c-again'); if (again) again.addEventListener('click', () => { $('c-done').hidden = true; f.hidden = false; msg.hidden = true; $('c-name').focus(); });
    const show = (t, ok) => { msg.textContent = t; msg.className = ok ? 'st ok' : 'st bad'; msg.hidden = false; };
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const v = (id) => ($(id).value || '').trim();
      if (!v('c-name')) { show('Please write your name.', false); $('c-name').focus(); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('c-email')) && v('c-phone').replace(/\D/g, '').length < 10) { show('Please give your email or a 10-digit mobile number, so we can reply.', false); $('c-email').focus(); return; }
      if (!v('c-msg') && !v('c-app')) { show('Please choose an app or write a message.', false); $('c-msg').focus(); return; }
      if (v('c-hp')) return;   // filled only by spam robots
      btn.disabled = true; btn.textContent = 'Sending…'; msg.hidden = true;
      const fd = new FormData(f);
      fd.set('form-name', 'contact');
      fd.set('app', v('c-app') || 'Not sure yet');
      fd.set('subject', 'Website enquiry: ' + (v('c-app') || 'Bhagirath Digital System') + ' - ' + v('c-need') + ' - ' + v('c-name'));
      const ac = new AbortController(), timer = setTimeout(() => ac.abort(), 20000);   // never wait more than 20 seconds
      try {
        const r = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(fd).toString(), signal: ac.signal });
        if (r.ok) {
          f.reset(); f.hidden = true; $('c-done').hidden = false; $('c-done').scrollIntoView({ block: 'center' });
        } else {
          show('Sorry, your message was not sent (error ' + r.status + '). Please try again in a minute, or call us on 94088 40971.', false);
        }
      } catch (err) {
        show(err && err.name === 'AbortError'
          ? 'Sending is taking too long. Please check your internet and try again, or call us on 94088 40971.'
          : 'Your message could not be sent (no internet?). Please try again, or call us on 94088 40971.', false);
      }
      clearTimeout(timer);
      btn.disabled = false; btn.textContent = 'Send message';
    });
  }
}
