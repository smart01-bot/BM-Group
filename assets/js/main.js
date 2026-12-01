(function(){
  const themeButton = document.querySelector('#theme-toggle');
  const languageButton = document.querySelector('#language-toggle');
  const translations = {
    "Skip to content":"Ruka hadi kwenye maudhui","Experience":"Uzoefu","What we offer":"Huduma zetu","About the group":"Kuhusu kundi","WhatsApp quote":"Omba bei WhatsApp","Get a quote":"Omba bei","A BM Group experience":"Uzoefu wa BM Group","Big smiles.":"Tabasamu kubwa.","Unforgettable":"Yasiyosahaulika","celebrations.":"sherehe.","Explore the fun":"Gundua burudani","Chat on WhatsApp":"Wasiliana WhatsApp","Build a quote":"Tengeneza ombi la bei","Real event fun":"Burudani halisi","Made for big smiles":"Kwa tabasamu kubwa","Let's play!":"Tucheze!","Bring the bounce":"Furaha inaanza hapa","Playful moments, thoughtfully delivered":"Furaha iliyopangwa kwa umakini","Everything for a day to remember":"Kila kitu kwa siku ya kukumbukwa","Kids' entertainment":"Burudani za watoto","Event essentials":"Mahitaji ya hafla","Party treats":"Vitafunwa vya sherehe","Make it a moment":"Fanya iwe kumbukumbu","More than a party.":"Zaidi ya sherehe.","It's an experience.":"Ni tukio la kipekee.","From colourful entertainment to thoughtful event details, bring the pieces together for a celebration everyone can enjoy.":"Kuanzia burudani za rangi hadi maandalizi ya hafla, tunaleta kila kitu pamoja kwa sherehe ya kufurahia.","The people bring the party":"Watu huleta furaha","Bring colour, character and energy to the day.":"Leta rangi, wahusika na uchangamfu kwenye siku yako.","Give younger guests something memorable with lively entertainment and playful moments.":"Wape watoto kumbukumbu nzuri kupitia burudani na michezo.","Little details, big smiles":"Maelezo madogo, tabasamu kubwa","Add colour to the celebration.":"Ongeza rangi kwenye sherehe.","Set the scene for a great day.":"Andaa mazingira ya siku nzuri.","Your celebration, your way":"Sherehe yako, kwa namna yako","Find your kind of fun.":"Chagua burudani unayoipenda.","Choose the services you need and add them to your quote request. We'll help you plan the details.":"Chagua huduma unazohitaji na uziongeze kwenye ombi lako la bei. Tutakusaidia kupanga maelezo.","All services":"Huduma zote","Search services…":"Tafuta huduma…","Price on request":"Bei kwa maombi","Add to quote +":"Ongeza kwenye ombi +","Added ✓":"Imeongezwa ✓","No services match that search. Try another term or category.":"Hakuna huduma zilizopatikana. Jaribu neno au kundi jingine.","Photos are illustrative. Actual equipment, character styles and availability may vary by event.":"Picha ni za mfano. Vifaa, wahusika na upatikanaji halisi vinaweza kutofautiana.","Part of something bigger":"Sehemu ya kundi kubwa","One group.":"Kundi moja.","Many ways to make things happen.":"Njia nyingi za kutimiza mahitaji.","Home of Jumping Castles is part of BM Group of Companies, a group bringing together businesses across marketing, events and rentals. Our focus is simple: deliver thoughtful services and create great customer experiences.":"Home of Jumping Castles ni sehemu ya BM Group of Companies, inayojumuisha biashara za masoko, hafla na ukodishaji. Lengo letu ni kutoa huduma bora na uzoefu mzuri kwa wateja.","Group flagship":"Biashara kuu ya kundi","Marketing services":"Huduma za masoko","Kids' events & entertainment":"Hafla na burudani za watoto","Rental solutions":"Huduma za ukodishaji","Let's make a plan":"Tupange pamoja","Your event starts with a hello.":"Hafla yako inaanza kwa salamu.","Choose your services, share a few event details and send the request directly to our WhatsApp chat.":"Chagua huduma, toa maelezo ya hafla yako na utume ombi moja kwa moja WhatsApp.","Your selection:":"Umechagua:","No services selected yet. Add services above to build your request.":"Bado hujachagua huduma. Ongeza huduma hapo juu kuandaa ombi lako.","Your name *":"Jina lako *","Event date *":"Tarehe ya hafla *","Number of kids / guests":"Idadi ya watoto / wageni","Event location *":"Mahali pa hafla *","Extra details (optional)":"Maelezo ya ziada (hiari)","Send quote request on WhatsApp":"Tuma ombi la bei WhatsApp","Making celebrations easier, brighter and more memorable.":"Tunafanya sherehe ziwe rahisi, angavu na za kukumbukwa.","Explore services":"Tazama huduma","Our group":"Kundi letu","Request a quote":"Omba bei","WhatsApp":"WhatsApp","Your quote":"Ombi lako","Inflatables":"Vifaa vya kuruka","Activities":"Shughuli","Entertainment":"Burudani","Treats":"Vitafunwa","Jumping castles":"Majumba ya kuruka","Trampolines":"Trampolini","Go-kart moving cars":"Magari ya go-kart","Face painting":"Upakaji rangi usoni","Costumed characters":"Wahusika waliovalia mavazi","Popcorn & cotton candy":"Popcorn na peremende za pamba","Ice cream":"Aiskrimu","Tables, chairs & tablecloths":"Meza, viti na vitambaa","Bouncy castles in several sizes and themes for birthdays, school events and celebrations.":"Majumba ya kuruka ya ukubwa na mitindo mbalimbali kwa siku za kuzaliwa, shule na sherehe.","Active, joyful entertainment for kids and family events.":"Burudani ya kusisimua kwa watoto na hafla za familia.","Ride-on cars that bring an extra dose of excitement to the party.":"Magari ya kuendesha yanayoleta msisimko zaidi kwenye sherehe.","Colourful designs and creative fun for young guests.":"Michoro ya rangi na ubunifu kwa wageni wadogo.","Character appearances including superheroes and clowns.":"Wahusika kama mashujaa na vichekesho.","Freshly prepared party treats served at your event.":"Vitafunwa vinavyoandaliwa freshi kwenye hafla yako.","A live ice-cream treat station for your celebration.":"Kituo cha aiskrimu kwa sherehe yako.","Kids' tables, seating and tablecloths to complete your setup.":"Meza, viti na vitambaa vya watoto kukamilisha maandalizi yako.",
    "Business areas":"Maeneo ya biashara",
    "Event services":"Huduma za hafla",
    "About BM Group":"Kuhusu BM Group",
    "Event enquiries":"Maulizo ya hafla",
    "Established 2013":"Ilianzishwa 2013",
    "One group.":"Kundi moja.",
    "Many businesses.":"Biashara nyingi.",
    "One portfolio.":"Kwingineko moja.",
    "Explore our businesses":"Gundua biashara zetu",
    "Event service enquiries":"Maulizo ya huduma za hafla",
    "Diversified since 2013":"Imejitanua tangu 2013",
    "A diversified business portfolio":"Kwingineko ya biashara mbalimbali",
    "Distribution roots":"Asili ya usambazaji",
    "Rentals & events":"Ukodishaji na hafla",
    "Cleaning & facilities":"Usafi na huduma za majengo",
    "Our business areas":"Maeneo yetu ya biashara",
    "Different businesses.":"Biashara tofauti.",
    "One growing group.":"Kundi moja linalokua.",
    "Founded as a distribution company in 2013, BM Group has diversified into businesses spanning rentals, event services, marketing, cleaning, hygiene and facility management.":"Ilianzishwa kama kampuni ya usambazaji mwaka 2013, BM Group imepanuka na kujumuisha biashara za ukodishaji, huduma za hafla, masoko, usafi, afya na usimamizi wa majengo.",
    "Services and experiences for memorable occasions.":"Huduma na matukio ya kukumbukwa.",
    "Through its Jumping Castles business, the group brings together entertainment, party experiences and event equipment.":"Kupitia biashara yake ya Jumping Castles, kundi linajumuisha burudani, shughuli za sherehe na vifaa vya hafla.",
    "Rental solutions":"Suluhisho za ukodishaji",
    "Equipment for events and celebrations.":"Vifaa vya hafla na sherehe.",
    "Cleaning & facility services":"Huduma za usafi na usimamizi wa majengo",
    "Professional hygiene and cleaning support.":"Huduma za kitaalamu za usafi na afya.",
    "Jumping Castles | Event services":"Jumping Castles | Huduma za hafla",
    "Event services for memorable occasions.":"Huduma za hafla za matukio ya kukumbukwa.",
    "The Home of Jumping Castles catalogue brings together entertainment and event equipment for birthdays, children's parties, school events, family gatherings, corporate functions and special celebrations.":"Orodha ya huduma za Home of Jumping Castles inajumuisha burudani na vifaa vya hafla kwa siku za kuzaliwa, sherehe za watoto, hafla za shule, mikusanyiko ya familia na shughuli za kampuni.",
    "The parent company":"Kampuni mama",
    "BM Group of Companies":"BM Group of Companies",
    "Founded in 2013 as a distribution company, BM Group has diversified into a portfolio of business brands and registered companies. Its portfolio brings together rentals and event services, marketing, and cleaning, hygiene and facility management. BM Group also holds majority shareholdings in registered companies within its portfolio.":"BM Group ilianzishwa mwaka 2013 kama kampuni ya usambazaji na imepanuka kuwa kundi lenye chapa za biashara na kampuni zilizosajiliwa. Kwingineko yake inajumuisha ukodishaji na huduma za hafla, masoko, usafi, afya na usimamizi wa majengo. BM Group pia inamiliki hisa nyingi katika kampuni zilizosajiliwa ndani ya kundi lake.",
    "Parent company · Established 2013":"Kampuni mama · Ilianzishwa 2013",
    "Tent rental division · Group brand":"Kitengo cha kukodisha mahema · Chapa ya kundi",
    "Event entertainment and equipment rentals":"Burudani na ukodishaji wa vifaa vya hafla",
    "Chair rental division · Group brand":"Kitengo cha kukodisha viti · Chapa ya kundi",
    "Cleaning, hygiene, sanitary services, pest control and fumigation · Registered company":"Usafi, huduma za usafi wa mazingira, udhibiti wa wadudu na ufukizaji · Kampuni iliyosajiliwa",
    "Registered company · BM Group majority shareholding":"Kampuni iliyosajiliwa · BM Group inamiliki hisa nyingi",
    "Marketing services":"Huduma za masoko",
    "Jumping Castles enquiries":"Maulizo ya Jumping Castles",
    "Planning an event? Let's talk.":"Unapanga hafla? Tuongee.",
    "Choose from the event services above, share a few details and send your enquiry to the existing Jumping Castles WhatsApp contact.":"Chagua huduma za hafla hapo juu, toa maelezo machache na utume maulizo yako kwa mawasiliano ya WhatsApp ya Jumping Castles.",
    "Send event enquiry on WhatsApp":"Tuma maulizo ya hafla WhatsApp",
    "Go to event enquiry":"Nenda kwenye maulizo ya hafla",
    "Event enquiry":"Maulizo ya hafla",
    "BM Group brings together businesses across distribution, rentals, events, marketing, cleaning and facility services.":"BM Group inajumuisha biashara za usambazaji, ukodishaji, hafla, masoko, usafi na huduma za majengo.",
    "Our portfolio":"Kwingineko yetu",
    "Jumping Castles Instagram":"Instagram ya Jumping Castles"

  };
  const originalTexts = new WeakMap();
  function applyLanguage(lang){
    document.documentElement.lang = lang === 'sw' ? 'sw' : 'en';
    document.body.dataset.language = lang;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while((node = walker.nextNode())){
      if(!originalTexts.has(node)) originalTexts.set(node,node.nodeValue);
      const original = originalTexts.get(node).trim();
      const translated = lang === 'sw' ? translations[original] : original;
      if(translated) node.nodeValue = node.nodeValue.replace(original,translated);
    }
    const placeholders = {'Search services…':'Tafuta huduma…','e.g. Alex':'mf. Asha','Area or venue':'Eneo au ukumbi','Theme, timing or anything else we should know':'Mandhari, muda au maelezo mengine'};
    document.querySelectorAll('input,textarea').forEach(el => {
      if(!el.dataset.originalPlaceholder) el.dataset.originalPlaceholder = el.placeholder;
      el.placeholder = lang === 'sw' ? (placeholders[el.dataset.originalPlaceholder] || el.dataset.originalPlaceholder) : el.dataset.originalPlaceholder;
    });
    if(languageButton) languageButton.textContent = lang === 'sw' ? 'EN' : 'SW';
    localStorage.setItem('bm-language',lang);
    refreshLanguageStrings(lang);
  }
  function refreshLanguageStrings(lang){
    document.querySelectorAll('.add-btn').forEach(btn => btn.textContent = btn.getAttribute('aria-pressed') === 'true' ? (lang === 'sw' ? 'Imeongezwa ✓' : 'Added ✓') : (lang === 'sw' ? 'Ongeza kwenye ombi +' : 'Add to quote +'));
    const count = document.querySelector('#service-count');
    if(count){const visible=document.querySelectorAll('.service-card:not([hidden])').length;count.textContent=lang==='sw'?'Inaonyesha huduma '+visible+' kati ya '+document.querySelectorAll('.service-card').length:'Showing '+visible+' of '+document.querySelectorAll('.service-card').length+' services';}
  }
  const savedTheme = localStorage.getItem('bm-theme') || 'light';
  document.documentElement.dataset.theme = savedTheme;
  if(themeButton){themeButton.textContent=savedTheme==='dark'?'☀':'☾';themeButton.addEventListener('click',()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=next;localStorage.setItem('bm-theme',next);themeButton.textContent=next==='dark'?'☀':'☾';themeButton.setAttribute('aria-label',next==='dark'?'Switch to light theme':'Switch to dark theme');});}
  if(languageButton){languageButton.addEventListener('click',()=>applyLanguage(document.body.dataset.language==='sw'?'en':'sw'));applyLanguage(localStorage.getItem('bm-language')||'en');}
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
    return String(value).replace(/[&<>"']/g, char => ({
      '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
    }[char]));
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
        const chips = entries.map(([id,name]) =>
          '<span class="selected-chip">' + escapeHtml(name) +
          '<button class="remove-selected" type="button" data-remove="' + escapeHtml(id) +
          '" aria-label="Remove ' + escapeHtml(name) + '">×</button></span>'
        ).join('');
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

  if(fab) fab.addEventListener('click', () => {
    const quote = document.querySelector('#quote');
    if(quote) quote.scrollIntoView({behavior:'smooth'});
  });

  const dateInput = document.querySelector('#event-date');
  if(dateInput){
    const today = new Date();
    const local = new Date(today.getTime() - today.getTimezoneOffset()*60000).toISOString().slice(0,10);
    dateInput.min = local;
  }

  function buildQuoteMessage(){
    const names = Array.from(selected.values());
    const name = document.querySelector('#customer-name').value.trim();
    const date = document.querySelector('#event-date').value;
    const location = document.querySelector('#event-location').value.trim();
    const guests = document.querySelector('#guest-count').value;
    const notes = document.querySelector('#event-notes');
    const extra = notes ? notes.value.trim() : '';
    const formattedDate = date ? new Date(date + 'T12:00:00').toLocaleDateString(undefined, {
      day:'numeric', month:'long', year:'numeric'
    }) : 'Not specified';

    return [
      'Hello Home of Jumping Castles! I would like to request a quote.',
      '',
      '*Services requested*',
      ...names.map(item => '• ' + item),
      '',
      '*Event details*',
      'Name: ' + name,
      'Event date: ' + formattedDate,
      'Number of kids / guests: ' + (guests || 'Not specified'),
      'Location: ' + location,
      ...(extra ? ['', '*Additional details*', extra] : []),
      '',
      'Please share availability and pricing. Thank you!'
    ].join('\n');
  }

  const quoteForm = document.querySelector('#quote-form');
  if(quoteForm){
    quoteForm.addEventListener('submit', event => {
      event.preventDefault();
      const status = document.querySelector('#form-status');
      if(!selected.size){
        status.textContent = 'Please add at least one service from the catalogue before sending your quote request.';
        return;
      }

      const message = buildQuoteMessage();
      const phone = (document.body.dataset.whatsapp || '').replace(/\D/g,'');
      if(phone.length >= 8 && phone.length <= 15){
        const whatsappUrl = 'https://wa.me/' + phone + '?text=' + encodeURIComponent(message);
        const chatWindow = window.open(whatsappUrl, '_blank');
        if(chatWindow) chatWindow.opener = null;
        else window.location.assign(whatsappUrl);
        status.textContent = 'WhatsApp opened with your quote request. Review the message and tap Send to complete your enquiry.';
        return;
      }

      if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(message).then(() => {
          status.textContent = 'Your request was copied. To enable direct WhatsApp delivery, add BM Group’s WhatsApp number to _data/site.yml (digits only, including country code 255).';
        }).catch(() => {
          status.textContent = 'Direct WhatsApp is not configured yet. Add BM Group’s WhatsApp number to _data/site.yml (digits only, including country code 255).';
        });
      } else {
        status.textContent = 'Direct WhatsApp is not configured yet. Add BM Group’s WhatsApp number to _data/site.yml (digits only, including country code 255).';
      }
    });
  }

  const revealItems = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }), {threshold:.12});
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add('is-visible'));
})();
