// Fill these in. Blank items stay hidden.
const CONFIG = {
  name: 'We Care Eye Center',
  businessType: 'Eye Care Center',
  address: 'P8C5+89Q, Naya Bazaar Marg, Kathmandu, Bagmati Province 44600, Nepal',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=We%20Care%20Eye%20Center%2C%20P8C5%2B89Q%2C%20Kathmandu%2C%20Nepal',
  phone: '980-8973703',
  hours: 'Monday–Sunday, 8:00 AM – 8:00 PM',
  rating: '4.8/5 (5 reviews)',
  whatsapp: '',
  email: '',
  endpoint: '',   // booking form URL, if you have one
  products: [
    ['Prescription eyeglasses', 'optical', 'Everyday frames fitted to your prescription.', 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=800&q=80'],
    ['Designer frames', 'optical', 'Frames chosen for shape and finish.', 'https://images.unsplash.com/photo-1761896883591-0f3e5c9bfba7?auto=format&fit=crop&w=800&q=80'],
    ['Sunglasses', 'sun', 'Styles for bright days. Ask about UV protection.', 'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=800&q=80'],
    ['Computer glasses', 'optical', 'Lenses set up for your screen distance.', 'https://images.unsplash.com/photo-1775338845696-3d6b1f5e2124?auto=format&fit=crop&w=800&q=80'],
    ['Kids’ eyewear', 'kids', 'Comfortable frames for active days.', 'https://images.unsplash.com/photo-1742321694002-77d33db25f68?auto=format&fit=crop&w=800&q=80'],
    ['Contact lenses', 'contacts', 'Supplied after a consultation and fitting.', 'https://images.unsplash.com/photo-1743590363059-ce890f6cc97b?auto=format&fit=crop&w=800&q=80']
  ],
  services: ['Eye examination', 'Vision testing', 'Prescription consultation', 'Contact lens consultation', 'Screen-use guidance', 'Eye health screening', 'Children’s eye care', 'Fitting and adjustment'],
  lenses: [
    ['Anti-reflective', 'Reduces reflections on the lens surface.'],
    ['Photochromic', 'Darkens in UV light and clears again indoors.'],
    ['Polarised', 'Cuts glare from flat surfaces such as water and roads.']
  ]
};

const $ = (s, el = document) => el.querySelector(s);
const make = (tag, text, parent) => {
  const el = document.createElement(tag);
  el.textContent = text;
  parent.append(el);
  return el;
};
const press = (group, on) => [...group.children].forEach(b => b.setAttribute('aria-pressed', b === on));

function header() {
  const top = $('#top'), menu = $('#menu');
  let lastScrollY = scrollY;
  const set = open => { top.classList.toggle('open', open); if (open) top.classList.remove('hidden'); menu.setAttribute('aria-expanded', open); menu.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu'); document.documentElement.classList.toggle('lock', open); };
  matchMedia('(min-width:900px)').addEventListener('change', () => set(false));
  menu.onclick = () => set(!top.classList.contains('open'));
  $('#nav').onclick = e => { if (e.target.closest('a')) set(false); };
  addEventListener('keydown', e => { if (e.key === 'Escape' && top.classList.contains('open')) { set(false); menu.focus(); } });
  addEventListener('scroll', () => {
    const currentScrollY = scrollY;
    top.classList.toggle('solid', currentScrollY > 20);
    if (top.classList.contains('open') || top.contains(document.activeElement)) {
      top.classList.remove('hidden');
    } else if (currentScrollY <= 20 || currentScrollY < lastScrollY) {
      top.classList.remove('hidden');
    } else if (currentScrollY > lastScrollY) {
      top.classList.add('hidden');
    }
    lastScrollY = currentScrollY;
  }, { passive: true });
}

function collections() {
  const list = $('#products'), dialog = $('#detail');
  const show = cat => {
    list.textContent = '';
    CONFIG.products.filter(p => cat === 'all' || p[1] === cat).forEach(([name, , text, image]) => {
      const b = make('button', '', list);
      if (image) {
        const img = make('img', '', b);
        img.src = image;
        img.srcset = [400, 800].map(w => `${image.replace('w=800', 'w=' + w)} ${w}w`).join();
        img.sizes = '(min-width:768px) 30vw, 46vw';
        img.width = 800;
        img.height = 1000;
        img.alt = '';
        img.loading = 'lazy';
        img.decoding = 'async';
      } else {
        b.innerHTML = '<svg viewBox="0 0 200 80" aria-hidden="true"><use href="#frame"/></svg>';
      }
      b.append(name + ' (sample)');
      b.onclick = () => { $('h3', dialog).textContent = name; $('p', dialog).textContent = text; dialog.showModal(); };
    });
  };
  [['All', 'all'], ['Optical', 'optical'], ['Sun', 'sun'], ['Kids', 'kids'], ['Contacts', 'contacts']].forEach(([label, cat], i) => {
    const b = make('button', label, $('#filters'));
    b.setAttribute('aria-pressed', !i);
    b.onclick = () => { press($('#filters'), b); show(cat); };
  });
  dialog.onclick = e => { if (e.target.closest('[data-close], a') || e.target === dialog) dialog.close(); };
  show('all');
}

function lenses() {
  const box = $('#compare'), tabs = $('#lensTabs');
  CONFIG.lenses.forEach(([name, text], i) => {
    const b = make('button', name, tabs);
    b.onclick = () => { press(tabs, b); box.dataset.lens = i; $('#lensText').textContent = text + ' Ask us whether we offer it.'; };
    if (!i) b.click();
  });
  $('#slider').oninput = e => box.style.setProperty('--cut', e.target.value + '%');
}

function services() {
  const select = $('[name=service]');
  select.add(new Option('Choose a service', ''));
  CONFIG.services.forEach(name => {
    const d = make('details', '', $('#services'));
    d.name = 'service';
    make('summary', name, d);
    make('p', 'Ask us what this visit includes and whether it suits you.', d);
    select.add(new Option(name));
  });
}

function finder() {
  const steps = [['Occasion', ['Work', 'Everyday', 'Going out']], ['Style', ['Minimal', 'Classic', 'Bold']], ['Colour', ['Metal', 'Tortoiseshell', 'Black']]];
  const shapes = { Minimal: 'thin rimless or wire', Classic: 'soft rectangular or panto', Bold: 'deep, strong-lined' };
  const picks = [];
  steps.forEach(([title, options], i) => {
    make('h3', title, $('#quiz'));
    const row = make('div', '', $('#quiz'));
    row.className = 'chips';
    options.forEach(option => {
      const b = make('button', option, row);
      b.setAttribute('aria-pressed', false);
      b.onclick = () => {
        press(row, b);
        picks[i] = option;
        if (picks.filter(Boolean).length < 3) return;
        const idea = `${shapes[picks[1]]} frames in ${picks[2].toLowerCase()} for ${picks[0].toLowerCase()}`;
        $('#result').textContent = `Try ${idea}. This has been added to your booking message.`;
        const box = $('[name=message]');
        if (!box.value || box.value === box.dataset.auto) box.value = box.dataset.auto = `I would like to try ${idea}.`;
        else $('#result').textContent = `Try ${idea}. Your booking message was left as you wrote it.`;
      };
    });
  });
}

function booking() {
  const form = $('#form'), status = $('#status');
  const now = new Date();
  form.date.min = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

  const check = field => {
    field.parentNode.querySelector('.error')?.remove();
    field.removeAttribute('aria-describedby');
    field.setCustomValidity('');
    if (field.name === 'time' && field.value && form.date.value === form.date.min && field.value <= new Date().toTimeString().slice(0, 5)) field.setCustomValidity('past');
    const ok = field.checkValidity() && (!field.required || field.value.trim() !== '');
    field.setAttribute('aria-invalid', !ok);
    if (!ok) {
      const msg = make('span', field.validity.rangeUnderflow ? 'Choose today or a later date.' : field.validity.customError ? 'Choose a later time.' : 'Please complete this field correctly.', field.parentNode);
      msg.className = 'error';
      msg.id = field.name + '-error';
      field.setAttribute('aria-describedby', msg.id);
    }
    return ok;
  };

  form.onsubmit = async e => {
    e.preventDefault();
    const bad = [...form.querySelectorAll('input, select')].filter(f => !check(f));
    if (bad.length) { bad[0].focus(); return; }
    const data = Object.fromEntries(new FormData(form));
    const text = 'Appointment request\n' + Object.entries(data).filter(([k]) => k !== 'consent').map(([k, v]) => `${k}: ${v}`).join('\n');
    const button = $('button', form);

    if (CONFIG.endpoint) {
      button.disabled = true;
      status.textContent = 'Sending…';
      try {
        const res = await fetch(CONFIG.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
        if (!res.ok) throw new Error();
        status.textContent = 'Your request was sent. We will reply to confirm a time.';
        form.reset();
      } catch {
        status.textContent = 'The request was not sent. Please try again.';
      }
      button.disabled = false;
    } else if (CONFIG.whatsapp || CONFIG.email) {
      location.href = CONFIG.whatsapp
        ? `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`
        : `mailto:${CONFIG.email}?subject=Appointment%20request&body=${encodeURIComponent(text)}`;
      status.textContent = 'Send the message that opens. Your appointment is not booked until the clinic replies.';
    } else {
      status.textContent = 'Online booking is not set up yet, so nothing was sent.';
    }
  };
}

function visit() {
  const items = [
    [CONFIG.name], [CONFIG.businessType], [CONFIG.address], [CONFIG.hours], ['Rating: ' + CONFIG.rating],
    [CONFIG.mapLink, CONFIG.mapLink, 'Get directions'],
    [CONFIG.phone, 'tel:' + CONFIG.phone, 'Call ' + CONFIG.phone],
    [CONFIG.whatsapp, 'https://wa.me/' + CONFIG.whatsapp, 'WhatsApp'],
    [CONFIG.email, 'mailto:' + CONFIG.email, CONFIG.email]
  ].filter(i => i[0]);
  if (!items.length) return;
  const info = $('#info');
  info.textContent = '';
  items.forEach(([value, href, label]) => {
    const p = make('p', href ? '' : value, info);
    if (href) make('a', label, p).href = href;
  });
}

function whatsappButton() {
  if (!CONFIG.whatsapp) return;
  const button = $('#whatsapp-float');
  button.href = `https://wa.me/${CONFIG.whatsapp}`;
  button.hidden = false;
}

function reveal() {
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }));
  document.querySelectorAll('main h2, .products button, #services details, .journey li, .why li').forEach(el => {
    el.classList.add('reveal');
    io.observe(el);
  });
}

[header, collections, lenses, services, finder, booking, visit, whatsappButton, reveal].forEach(fn => fn());
$('#year').textContent = new Date().getFullYear();
