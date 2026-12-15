/* Bhagirath Digital System website v2: menu button, year, contact form that emails the owner (FormSubmit, no server needed) */
{
  const MAIL_TO = 'karenamandip07@gmail.com';   // contact form messages arrive here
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
      const data = {
        Name: v('c-name'), Email: v('c-email'), Mobile: v('c-phone'), Business: v('c-biz'), City: v('c-city'),
        App: v('c-app') || 'Not sure yet', 'Looking for': v('c-need'), Message: v('c-msg'),
        _subject: 'Website enquiry: ' + (v('c-app') || 'Bhagirath Digital System') + ' - ' + v('c-name'),
        _template: 'table', _captcha: 'false'
      };
      if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('c-email'))) data._replyto = v('c-email');
      try {
        const r = await fetch('https://formsubmit.co/ajax/' + MAIL_TO, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
        const j = await r.json().catch(() => ({}));
        if (r.ok && String(j.success) === 'true') {
          f.reset(); f.hidden = true; $('c-done').hidden = false; $('c-done').scrollIntoView({ block: 'center' });
        } else {
          show((j && j.message ? j.message + ' ' : '') + 'Your message was not sent. Please try again, or call us on 94088 40971.', false);
        }
      } catch (err) {
        show('Your message could not be sent (no internet?). Please try again, or call us on 94088 40971.', false);
      }
      btn.disabled = false; btn.textContent = 'Send message';
    });
  }
}
