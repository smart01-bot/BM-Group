(function(){
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');
  if(menuButton && nav){
    menuButton.addEventListener('click', function(){
      const open = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      document.body.classList.toggle('menu-open', open);
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded','false');
      menuButton.setAttribute('aria-label','Open navigation');
      document.body.classList.remove('menu-open');
    }));
  }

  const cards = Array.from(document.querySelectorAll('.service-card'));
  const filters = Array.from(document.querySelectorAll('.filter-btn'));
  const search = document.querySelector('#service-search');
  const count = document.querySelector('#service-count');
  let activeFilter = 'All';
  function filterCards(){
    const term = (search && search.value || '').trim().toLowerCase();
    let visible = 0;
    cards.forEach(card => {
      const category = card.dataset.category;
      const text = (card.dataset.search || '').toLowerCase();
      const show = (activeFilter === 'All' || category === activeFilter) && (!term || text.includes(term));
      card.hidden = !show;
      if(show) visible++;
    });
    const empty = document.querySelector('.empty-state');
    if(empty) empty.hidden = visible !== 0;
    if(count) count.textContent = 'Showing ' + visible + ' of ' + cards.length + ' services';
  }
  filters.forEach(btn => btn.addEventListener('click', () => {
    activeFilter = btn.dataset.filter;
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === btn)));
    filterCards();
  }));
  if(search) search.addEventListener('input', filterCards);

  const selected = new Map();
  const selectedText = document.querySelector('#selected-items');
  const fab = document.querySelector('.quote-fab');
  const fabCount = document.querySelector('#quote-count');
  function escapeHtml(value){
    return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  }
  function setCardButton(id, isSelected){
    const button = Array.from(document.querySelectorAll('.add-btn')).find(item => item.dataset.id === id);
    if(!button) return;
    button.textContent = isSelected ? 'Added ✓' : 'Add to quote +';
    button.setAttribute('aria-pressed', String(isSelected));
  }
  function renderSelection(){
    const entries = Array.from(selected.entries());
    if(selectedText){
      if(entries.length){
        const chips = entries.map(([id,name]) => '<span class="selected-chip">' + escapeHtml(name) + '<button class="remove-selected" type="button" data-remove="' + escapeHtml(id) + '" aria-label="Remove ' + escapeHtml(name) + '">×</button></span>').join('');
        selectedText.innerHTML = '<strong>Your selection:</strong><div class="selected-chips">' + chips + '</div>';
        selectedText.querySelectorAll('[data-remove]').forEach(button => button.addEventListener('click', () => {
          const id = button.dataset.remove;
          selected.delete(id);
          setCardButton(id, false);
          renderSelection();
        }));
      } else {
        selectedText.innerHTML = '<strong>Your selection:</strong> No services selected yet. Add services above to build your request.';
      }
    }
    if(fabCount) fabCount.textContent = entries.length;
    if(fab) fab.classList.toggle('visible', entries.length > 0);
  }
  document.querySelectorAll('.add-btn').forEach(button => {
    button.addEventListener('click', () => {
      const id = button.dataset.id;
      const name = button.dataset.name;
      if(selected.has(id)) selected.delete(id);
      else selected.set(id,name);
      setCardButton(id, selected.has(id));
      renderSelection();
    });
  });
  if(fab) fab.addEventListener('click', () => document.querySelector('#quote').scrollIntoView({behavior:'smooth'}));

  const dateInput = document.querySelector('#event-date');
  if(dateInput){
    const today = new Date();
    const local = new Date(today.getTime() - today.getTimezoneOffset()*60000).toISOString().slice(0,10);
    dateInput.min = local;
  }

  const quoteForm = document.querySelector('#quote-form');
  if(quoteForm){
    quoteForm.addEventListener('submit', event => {
      event.preventDefault();
      const status = document.querySelector('#form-status');
      const names = Array.from(selected.values());
      if(!names.length){ status.textContent = 'Please add at least one service from the catalogue.'; return; }
      const name = document.querySelector('#customer-name').value.trim();
      const date = document.querySelector('#event-date').value;
      const location = document.querySelector('#event-location').value.trim();
      const guests = document.querySelector('#guest-count').value;
      const message = [
        'Hello Home of Jumping Castles, I would like to request a quote.',
        'Services: ' + names.join(', '),
        'Name: ' + name,
        'Event date: ' + date,
        'Number of kids/guests: ' + (guests || 'Not specified'),
        'Location: ' + location
      ].join('\n');
      const phone = document.body.dataset.whatsapp;
      if(phone){
        window.open('https://wa.me/' + phone.replace(/\D/g,'') + '?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
        status.textContent = 'WhatsApp opened with your request. Review the message and tap Send to complete your enquiry.';
      } else if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(message).then(() => {
          status.textContent = 'The WhatsApp number has not been configured yet. Your request was copied so you can send it manually.';
        }).catch(() => {
          status.textContent = 'The WhatsApp number has not been configured. Please contact the business through Instagram.';
        });
      } else {
        status.textContent = 'The WhatsApp number has not been configured. Please contact the business through Instagram.';
      }
    });
  }

  const revealItems = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if(entry.isIntersecting){ entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), {threshold:.12});
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add('is-visible'));
})();
