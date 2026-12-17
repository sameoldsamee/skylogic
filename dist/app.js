// Mobile menu
const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('#navigation');
function setMenu(open) {
  navigation.classList.toggle('is-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}
menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => { if (event.key === 'Escape') setMenu(false); });
window.matchMedia('(min-width: 901px)').addEventListener('change', event => { if (event.matches) setMenu(false); });

// Service details dialog
const serviceData = {
  security: {
    title: 'Software Security',
    description: 'Security is a core part of our work. We help clients strengthen their applications through security consulting and software development.',
    items: ['Software security consulting', 'Development and implementation of security features', 'Guidance on secure software architecture']
  },
  development: {
    title: 'Software Development',
    description: 'We develop software around your business requirements, with a focus on backend systems, databases and the infrastructure that supports them.',
    items: ['Custom backend software development', 'Database design and management', 'Software infrastructure management']
  },
  consulting: {
    title: 'Consulting',
    description: 'Discuss your technical challenges with us. We provide practical advice to help you plan your software and make informed technical decisions.',
    items: ['Software architecture consulting', 'Infrastructure planning and guidance', 'Software security advice']
  }
};
const dialog = document.querySelector('#service-dialog');
if (dialog) {
  document.querySelectorAll('[data-service]').forEach(button => button.addEventListener('click', () => {
    const data = serviceData[button.dataset.service];
    dialog.querySelector('#service-dialog-title').textContent = data.title;
    dialog.querySelector('#service-description').textContent = data.description;
    dialog.querySelector('#service-list').replaceChildren(...data.items.map(text => {
      const li = document.createElement('li');
      li.textContent = text;
      return li;
    }));
    dialog.showModal();
  }));
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.querySelector('[data-close-link]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  });
}

// Copy email (home page only)
const copyButton = document.querySelector('#copy-email');
if (copyButton) {
  const copyStatus = document.querySelector('#copy-status');
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('ahmedfayez@skylogicsys.com');
      copyStatus.textContent = 'Email address copied.';
    } catch {
      copyStatus.textContent = 'Please select and copy the email address above.';
    }
  });
}

// Demo request: a mailto link opens a blank tab when no email app is set up,
// so write the message here and let the visitor choose how to send it.
const demoLinks = document.querySelectorAll('[data-demo]');
if (demoLinks.length && 'HTMLDialogElement' in window) {
  const email = 'ahmedfayez@skylogicsys.com';
  const demo = document.createElement('dialog');
  demo.id = 'demo-dialog';
  demo.setAttribute('aria-labelledby', 'demo-dialog-title');
  demo.innerHTML = `
    <button class="close-button" type="button" data-close aria-label="Close"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    <p class="eyebrow">StayLogic</p>
    <h2 id="demo-dialog-title">Request a demo</h2>
    <form class="demo-form">
      <label>Your name<input name="name" autocomplete="name" maxlength="80" required></label>
      <label>Hotel name<input name="hotel" autocomplete="organization" maxlength="120" required></label>
      <label>Number of rooms<input name="rooms" type="number" inputmode="numeric" min="1" max="5000" required></label>
      <label>Phone<input name="phone" type="tel" autocomplete="tel" maxlength="40" required></label>
      <p class="demo-send">Send it by email</p>
      <div class="actions">
        <a class="btn" data-send="gmail" target="_blank" rel="noopener">Gmail</a>
        <a class="btn btn-outline" data-send="mailto">Email app</a>
      </div>
      <p class="demo-other"><button type="button" data-copy>Copy message</button></p>
      <p class="copy-status" role="status" aria-live="polite"></p>
    </form>`;
  document.body.append(demo);
  const form = demo.querySelector('form');
  const status = demo.querySelector('.copy-status');
  const message = () => {
    const value = name => form.elements[name].value.trim();
    return ['Hello, I would like a StayLogic demo.', '', `Name: ${value('name')}`, `Hotel: ${value('hotel')}`, `Rooms: ${value('rooms')}`, `Phone: ${value('phone')}`].join('\n');
  };
  const updateLinks = () => {
    const body = encodeURIComponent(message());
    const subject = encodeURIComponent('StayLogic demo request');
    demo.querySelector('[data-send="gmail"]').href = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${subject}&body=${body}`;
    demo.querySelector('[data-send="mailto"]').href = `mailto:${email}?subject=${subject}&body=${body}`;
  };
  form.addEventListener('input', updateLinks);
  form.addEventListener('submit', event => event.preventDefault());
  updateLinks();
  demo.querySelectorAll('[data-send]').forEach(link => link.addEventListener('click', event => {
    if (!form.reportValidity()) { event.preventDefault(); return; }
    status.textContent = `Press send in the window that opens. If nothing opens, copy the message and email it to ${email}.`;
  }));
  demo.querySelector('[data-copy]').addEventListener('click', async () => {
    if (!form.reportValidity()) return;
    try {
      await navigator.clipboard.writeText(message());
      status.textContent = `Copied. Send it to ${email}.`;
    } catch {
      status.textContent = `Could not copy. Please email ${email}.`;
    }
  });
  demo.querySelector('[data-close]').addEventListener('click', () => demo.close());
  demoLinks.forEach(link => link.addEventListener('click', event => {
    event.preventDefault();
    status.textContent = '';
    demo.showModal();
  }));
}

// Footer year
document.querySelector('#year').textContent = new Date().getFullYear();

// Fade sections in as they scroll into view
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => observer.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('is-visible'));
}
