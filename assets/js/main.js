(function () {
  'use strict';

  const themeButton = document.querySelector('#theme-toggle');
  const languageButton = document.querySelector('#language-toggle');
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');
  const businessSelect = document.querySelector('#business-filter');
  const categorySelect = document.querySelector('#category-filter');
  const businessButtons = Array.from(document.querySelectorAll('option[data-business-filter]'));
  const categoryButtons = Array.from(document.querySelectorAll('option[data-category-filter]'));
  const businessDetails = document.querySelector('#business-details');
  const cards = Array.from(document.querySelectorAll('.service-card'));
  const search = document.querySelector('#service-search');
  const count = document.querySelector('#service-count');
  const emptyState = document.querySelector('#empty-state');
  const businessSummary = document.querySelector('#business-summary');
  const businessInquiry = document.querySelector('#business-inquiry');
  const selectedText = document.querySelector('#selected-items');
  const quoteBusinessLabel = document.querySelector('#quote-business-label');
  const fab = document.querySelector('.quote-fab');
  const fabCount = document.querySelector('#quote-count');
  const quoteForm = document.querySelector('#quote-form');
  const status = document.querySelector('#form-status');
  const catalogStatus = document.querySelector('#catalog-status');
  const requestContext = document.querySelector('#request-context');
  const requestContextLabel = document.querySelector('#request-context-label');
  const requestContextHint = document.querySelector('#request-context-hint');
  const requestDateLabel = document.querySelector('#request-date-label');
  const requestQuantityLabel = document.querySelector('#request-quantity-label');
  const requestFrequencyLabel = document.querySelector('#request-frequency-label');
  const requestFrequency = document.querySelector('#request-frequency');

  const translations = {
    'Skip to content': 'Ruka hadi kwenye maudhui',
    'Business areas': 'Maeneo ya biashara',
    'Services & products': 'Huduma na bidhaa',
    'About BM Group': 'Kuhusu BM Group',
    'Request a quote': 'Omba bei',
    'Established 2013': 'Ilianzishwa 2013',
    'One group.': 'Kundi moja.',
    'Many businesses.': 'Biashara nyingi.',
    'One place to connect.': 'Sehemu moja ya kuwasiliana.',
    'Explore the portfolio': 'Gundua kwingineko',
    'Browse services & products': 'Tazama huduma na bidhaa',
    'Part of our portfolio': 'Sehemu ya kwingineko yetu',
    'A diversified group': 'Kundi lenye shughuli mbalimbali',
    'Many businesses': 'Biashara nyingi',
    'One BM Group': 'BM Group moja',
    'A diversified BM Group portfolio': 'Kwingineko mbalimbali ya BM Group',
    'Explore the BM Group portfolio': 'Gundua kwingineko ya BM Group',
    'Rentals & events': 'Ukodishaji na hafla',
    'Cleaning & facilities': 'Usafi na huduma za majengo',
    'Marketing & more': 'Masoko na shughuli nyingine',
    'Our business areas': 'Maeneo yetu ya biashara',
    'Different capabilities.': 'Uwezo tofauti.',
    'One growing group.': 'Kundi moja linalokua.',
    'BM Group brings together distinct businesses. Explore the services currently outlined for each business, then send an inquiry or quotation request to the relevant team.': 'BM Group inajumuisha biashara tofauti. Angalia huduma zilizoainishwa kwa kila biashara, kisha tuma swali au ombi la bei kwa timu husika.',
    'Events & entertainment': 'Hafla na burudani',
    'Experiences and equipment for memorable occasions.': 'Burudani na vifaa kwa matukio ya kukumbukwa.',
    "Jumping Castles brings together inflatables, children's activities, character entertainment, live food stations and selected event equipment.": 'Jumping Castles inajumuisha vifaa vya kuruka, shughuli za watoto, burudani za wahusika, vituo vya vyakula na vifaa maalum vya hafla.',
    'Explore event services': 'Tazama huduma za hafla',
    'Rental solutions': 'Suluhisho za ukodishaji',
    'Tents, seating and event essentials.': 'Mahema, viti na mahitaji muhimu ya hafla.',
    'Cleaning & facility management': 'Usafi na usimamizi wa majengo',
    'Professional hygiene and facility support.': 'Huduma za kitaalamu za usafi na usimamizi wa majengo.',
    'BM Group service directory': 'Orodha ya huduma za BM Group',
    'Find the service you need.': 'Pata huduma unayohitaji.',
    'Choose a business to explore its current services. Add the services you need to a request, or make a general inquiry about that business.': 'Chagua biashara ili kuona huduma zake zilizopo. Ongeza huduma unazohitaji kwenye ombi, au tuma swali la jumla kuhusu biashara hiyo.',
    'Business': 'Biashara',
    'Service category': 'Aina ya huduma',
    'Search': 'Tafuta',
    'All businesses': 'Biashara zote',
    'Choose a BM Group business.': 'Chagua biashara ya BM Group.',
    'Its available services will appear here. Businesses with details still to come can receive a general inquiry.': 'Huduma zilizopo zitaonekana hapa. Unaweza pia kutuma swali la jumla kuhusu biashara ambayo maelezo yake bado hayajakamilika.',
    'Ask about this business': 'Uliza kuhusu biashara hii',
    'All categories': 'Makundi yote',
    'Search products and services': 'Tafuta bidhaa na huduma',
    'Search products and services…': 'Tafuta bidhaa na huduma…',
    'Showing services': 'Inaonyesha huduma',
    'Price on request': 'Bei kwa maombi',
    'Add to request +': 'Ongeza kwenye ombi +',
    'Added ✓': 'Imeongezwa ✓',
    'Photos are illustrative. Services, equipment and availability should be confirmed with the selected business.': 'Picha ni za mfano. Huduma, vifaa na upatikanaji uthibitishwe na biashara husika.',
    'No listed services match your selection. Try another business or search term.': 'Hakuna huduma zilizoorodheshwa zinazolingana na chaguo lako. Jaribu biashara au neno jingine.',
    'The parent company': 'Kampuni mama',
    'BM Group of Companies': 'BM Group of Companies',
    "Founded in 2013 as a distribution company, BM Group has diversified into a portfolio of business brands and registered companies. The portfolio currently includes rental divisions, event and entertainment services, cleaning, hygiene and facility management, and other business interests. BM Group holds majority shareholdings in the registered companies identified in the supplied company information.": 'BM Group ilianzishwa mwaka 2013 kama kampuni ya usambazaji na imepanuka kuwa kwingineko ya chapa za biashara na kampuni zilizosajiliwa. Kwingineko inajumuisha vitengo vya ukodishaji, huduma za hafla na burudani, usafi, afya ya mazingira, usimamizi wa majengo na shughuli nyingine za biashara. BM Group inamiliki hisa nyingi katika kampuni zilizosajiliwa zilizoainishwa kwenye taarifa zilizotolewa.',
    'Select any business below to view the services currently listed. Additional service details can be added as the group provides them.': 'Chagua biashara yoyote hapa chini kuona huduma zilizoorodheshwa. Maelezo mengine yataongezwa kadiri BM Group itakavyoyatoa.',
    'Parent company · Established 2013': 'Kampuni mama · Ilianzishwa 2013',
    'BM Group brand / division': 'Chapa / kitengo cha BM Group',
    'Registered company': 'Kampuni iliyosajiliwa',
    'Existing portfolio listing': 'Orodha ya biashara iliyopo',
    'BM Group enquiries': 'Maulizo ya BM Group',
    'Tell us what you need.': 'Tuambie unachohitaji.',
    'Your contact details': 'Taarifa zako za mawasiliano',
    'Request details': 'Maelezo ya ombi',
    'Prepare request in WhatsApp': 'Andaa ombi kwenye WhatsApp',
    'WhatsApp will open with your request ready to review. Check the details and tap Send to submit it to the business.': 'WhatsApp itafunguka na ombi lako tayari kwa ukaguzi. Hakiki maelezo kisha bonyeza Tuma ili kulifikisha kwa biashara husika.',
    'Location / venue *': 'Mahali / eneo la tukio *',
    'Additional instructions or requirements': 'Maelekezo au mahitaji ya ziada',
    'Select a business and its services above, share your requirements, and send a focused inquiry to the relevant business contact. Requests are prepared in WhatsApp for you to review and send.': 'Chagua biashara na huduma zake hapo juu, toa mahitaji yako, kisha tuma maulizo kwa mawasiliano ya biashara husika. Ombi litaandaliwa WhatsApp ili ulipitie na kulituma.',
    'Select a business and its services above. We’ll tailor the request details to the type of work, then prepare a clear message for the relevant team in WhatsApp.': 'Chagua biashara na huduma zake hapo juu. Tutaweka maelezo ya ombi kulingana na aina ya kazi, kisha kuandaa ujumbe ulio wazi kwa timu husika kwenye WhatsApp.',
    'No business selected yet. Start by choosing a business or service.': 'Bado hujachagua biashara. Anza kwa kuchagua biashara au huduma.',
    'Your selection:': 'Umechagua:',
    'No services selected yet. Choose a business and add the services you need, or make a general business inquiry.': 'Bado hujachagua huduma. Chagua biashara na uongeze huduma unazohitaji, au tuma swali la jumla.',
    'Your name *': 'Jina lako *',
    'Your phone number *': 'Nambari yako ya simu *',
    'Email address': 'Barua pepe',
    'Date required (optional)': 'Tarehe inayohitajika (hiari)',
    'Quantity, size or frequency': 'Idadi, ukubwa au marudio',
    'Location *': 'Mahali *',
    'Describe what you need (optional)': 'Eleza unachohitaji (hiari)',
    'Send quotation request on WhatsApp': 'Tuma ombi la bei WhatsApp',
    'Your request': 'Ombi lako',
    'BM Group brings together businesses across rentals, events, cleaning, hygiene, facility management and other areas. Explore each business and direct your inquiry to the relevant service team.': 'BM Group inajumuisha biashara za ukodishaji, hafla, usafi, afya ya mazingira, usimamizi wa majengo na maeneo mengine. Chunguza kila biashara na elekeza swali lako kwa timu husika.',
    'One group · Multiple businesses · Tanzania': 'Kundi moja · Biashara nyingi · Tanzania',
    'Business:': 'Biashara:',
    'Selected services:': 'Huduma zilizochaguliwa:',
    'General inquiry': 'Swali la jumla',
    'Customer details': 'Taarifa za mteja',
    'Name:': 'Jina:',
    'Phone:': 'Simu:',
    'Email:': 'Barua pepe:',
    'Date required:': 'Tarehe inayohitajika:',
    'Quantity / size / frequency:': 'Idadi / ukubwa / marudio:',
    'Location:': 'Mahali:',
    'Additional details:': 'Maelezo ya ziada:',
    'Please advise on availability, pricing and next steps. Thank you!': 'Tafadhali tujulishe upatikanaji, bei na hatua zinazofuata. Asante!',
    'A quotation request can include services from one business at a time. Remove the current selections before choosing another business.': 'Ombi moja la bei linaweza kujumuisha huduma za biashara moja kwa wakati. Ondoa huduma ulizochagua kabla ya kuchagua biashara nyingine.',
    'Choose a specific business before making a general inquiry.': 'Chagua biashara maalum kabla ya kutuma swali la jumla.',
    'Select at least one service or choose a business for a general inquiry.': 'Chagua angalau huduma moja au chagua biashara kwa swali la jumla.',
    'WhatsApp opened with your request. Review the message and tap Send to complete your inquiry.': 'WhatsApp imefunguliwa na ombi lako. Pitia ujumbe na ubonyeze Tuma ili kukamilisha maulizo yako.',
    'Your request was copied. Open WhatsApp for the selected business and paste the message.': 'Ombi lako limenakiliwa. Fungua WhatsApp ya biashara husika na ubandike ujumbe.',
    'The WhatsApp contact is not configured. Your request could not be opened automatically.': 'Mawasiliano ya WhatsApp hayajawekwa. Ombi lako halikuweza kufunguliwa moja kwa moja.',
    'Detailed service listings for this business will be added as information is provided. You can still send a general inquiry.': 'Orodha ya kina ya huduma za biashara hii itaongezwa maelezo yatakapopatikana. Bado unaweza kutuma swali la jumla.',
    'No services match your search. Try another term or choose another business.': 'Hakuna huduma zinazolingana na utafutaji wako. Jaribu neno jingine au chagua biashara nyingine.',
    'WhatsApp contact:': 'Mawasiliano ya WhatsApp:',
    'Website:': 'Tovuti:',
    'General BM Group contact': 'Mawasiliano ya jumla ya BM Group'
  };

  const originalTexts = new WeakMap();
  const selected = new Map();
  let language = 'en';
  let activeBusiness = 'all';
  let activeCategory = 'All';
  let quoteBusinessId = null;
  let generalInquiryBusinessId = null;

  function escapeHtml(value) {
    return String(value || '').replace(/[&<>"']/g, function (character) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[character];
    });
  }

  function setStatusMessage(message) {
    if (status) status.textContent = message;
    if (catalogStatus) catalogStatus.textContent = message;
  }

  function getBusinessButton(id) {
    return businessButtons.find(function (button) {
      return button.dataset.businessFilter === id;
    }) || null;
  }

  function getBusinessName(id) {
    const button = getBusinessButton(id);
    return button ? button.dataset.businessName : '';
  }

  function currentQuoteBusinessId() {
    if (selected.size) return quoteBusinessId;
    return generalInquiryBusinessId;
  }

  function updateBusinessSummary() {
    if (!businessSummary) return;

    const button = getBusinessButton(activeBusiness);
    if (!button || activeBusiness === 'all') {
      if (businessDetails) businessDetails.hidden = true;
      if (businessInquiry) businessInquiry.hidden = true;
      return;
    }
    if (businessDetails) businessDetails.hidden = false;

    const name = button.dataset.businessName || '';
    const summary = language === 'sw'
      ? (button.dataset.businessSummarySw || button.dataset.businessSummary || '')
      : (button.dataset.businessSummary || '');
    const type = language === 'sw'
      ? (button.dataset.businessTypeSw || button.dataset.businessType || '')
      : (button.dataset.businessType || '');
    const hasServices = button.dataset.businessHasServices === 'true';
    const email = button.dataset.businessEmail || '';
    const website = button.dataset.businessWebsite || '';
    const instagram = button.dataset.businessInstagram || '';
    const whatsapp = (button.dataset.businessWhatsapp || '').replace(/\D/g, '');

    let html = '<strong>' + escapeHtml(name) + '</strong>';
    if (type) html += ' · ' + escapeHtml(type);
    if (summary) html += '<br>' + escapeHtml(summary);
    if (!hasServices) {
      html += '<br><span>' + escapeHtml(language === 'sw'
        ? 'Orodha ya kina ya huduma itaongezwa maelezo yatakapopatikana. Unaweza kutuma swali la jumla kwa sasa.'
        : 'Detailed service listings will be added as information is provided. You can send a general inquiry in the meantime.') + '</span>';
    }
    if (whatsapp) {
      html += '<br>' + escapeHtml(language === 'sw' ? 'Mawasiliano ya WhatsApp:' : 'WhatsApp contact:') +
        ' <a href="https://wa.me/' + escapeHtml(whatsapp) + '" target="_blank" rel="noopener">+' + escapeHtml(whatsapp) + '</a>';
    } else {
      html += '<br>' + escapeHtml(language === 'sw' ? 'Mawasiliano ya jumla ya BM Group' : 'General BM Group contact');
    }
    if (email) {
      html += '<br>' + escapeHtml(language === 'sw' ? 'Barua pepe:' : 'Email:') +
        ' <a href="mailto:' + escapeHtml(email) + '">' + escapeHtml(email) + '</a>';
    }
    if (website) {
      html += '<br>' + escapeHtml(language === 'sw' ? 'Tovuti:' : 'Website:') +
        ' <a href="' + escapeHtml(website) + '" target="_blank" rel="noopener">' + escapeHtml(website.replace(/^https?:\/\//, '')) + '</a>';
    }
    if (instagram) {
      html += '<br><a href="https://instagram.com/' + escapeHtml(instagram.replace(/^@/, '')) + '" target="_blank" rel="noopener">@' + escapeHtml(instagram.replace(/^@/, '')) + '</a>';
    }
    businessSummary.innerHTML = html;

    if (businessInquiry) {
      businessInquiry.hidden = false;
      businessInquiry.textContent = language === 'sw'
        ? 'Uliza kuhusu ' + name
        : 'Ask about ' + name;
    }
  }

  function updateQuoteBusinessLabel() {
    if (!quoteBusinessLabel) return;
    const id = currentQuoteBusinessId();
    if (!id) {
      quoteBusinessLabel.textContent = language === 'sw'
        ? 'Bado hujachagua biashara. Anza kwa kuchagua biashara au huduma.'
        : 'No business selected yet. Start by choosing a business or service.';
      return;
    }
    quoteBusinessLabel.textContent = (language === 'sw' ? 'Ombi kwa: ' : 'Request for: ') + getBusinessName(id);
  }

  function renderSelection() {
    if (selectedText) {
      const entries = Array.from(selected.entries());
      if (entries.length) {
        const businessName = getBusinessName(quoteBusinessId);
        const chips = entries.map(function (entry) {
          const id = entry[0];
          const item = entry[1];
          const name = language === 'sw' ? (item.nameSw || item.nameEn) : item.nameEn;
          const category = language === 'sw' ? (item.categorySw || item.categoryEn) : item.categoryEn;
          return '<span class="selected-chip"><span>' + escapeHtml(name) +
            (category ? ' <small class="selected-category">· ' + escapeHtml(category) + '</small>' : '') +
            '</span><button class="remove-selected" type="button" data-remove="' + escapeHtml(id) +
            '" aria-label="' + escapeHtml(language === 'sw' ? 'Ondoa ' + name : 'Remove ' + name) + '">×</button></span>';
        }).join('');
        selectedText.innerHTML = '<strong>' + escapeHtml(language === 'sw' ? 'Umechagua:' : 'Your selection:') +
          '</strong> ' + escapeHtml(businessName) +
          '<div class="selected-chips">' + chips + '</div>';
        selectedText.querySelectorAll('[data-remove]').forEach(function (button) {
          button.addEventListener('click', function () {
            const id = button.dataset.remove;
            selected.delete(id);
            setCardButton(id, false);
            if (!selected.size) {
              quoteBusinessId = null;
              generalInquiryBusinessId = null;
            }
            renderSelection();
          });
        });
      } else if (generalInquiryBusinessId) {
        const name = getBusinessName(generalInquiryBusinessId);
        selectedText.innerHTML = '<strong>' +
          escapeHtml(language === 'sw' ? 'Swali la jumla:' : 'General inquiry:') +
          '</strong> ' + escapeHtml(name);
      } else {
        selectedText.innerHTML = '<strong>' +
          escapeHtml(language === 'sw' ? 'Umechagua:' : 'Your selection:') +
          '</strong> ' + escapeHtml(language === 'sw'
            ? 'Bado hujachagua huduma. Chagua biashara na uongeze huduma unazohitaji, au tuma swali la jumla.'
            : 'No services selected yet. Choose a business and add the services you need, or make a general business inquiry.');
      }
    }

    if (fabCount) fabCount.textContent = selected.size;
    if (fab) fab.classList.toggle('visible', selected.size > 0 || !!generalInquiryBusinessId);
    updateQuoteBusinessLabel();
    updateQuoteFormProfile();

    document.querySelectorAll('.add-btn').forEach(function (button) {
      setCardButton(button.dataset.id, selected.has(button.dataset.id));
    });
  }

  function setCardButton(id, isSelected) {
    const button = document.querySelector('.add-btn[data-id="' + CSS.escape(id) + '"]');
    if (!button) return;
    button.textContent = isSelected
      ? (language === 'sw' ? 'Imeongezwa ✓' : 'Added ✓')
      : (language === 'sw' ? 'Ongeza kwenye ombi +' : 'Add to request +');
    button.setAttribute('aria-pressed', String(isSelected));
  }

  function updateCount(visible) {
    if (!count) return;
    const total = cards.length;
    count.textContent = language === 'sw'
      ? 'Inaonyesha huduma ' + visible + ' kati ya ' + total
      : 'Showing ' + visible + ' of ' + total + ' services';
  }

  function filterCards() {
    const term = (search && search.value || '').trim().toLowerCase();
    let visible = 0;

    cards.forEach(function (card) {
      const matchesBusiness = activeBusiness === 'all' || card.dataset.business === activeBusiness;
      const matchesCategory = activeCategory === 'All' || card.dataset.category === activeCategory;
      const matchesSearch = !term || (card.dataset.search || '').toLowerCase().includes(term);
      const show = matchesBusiness && matchesCategory && matchesSearch;
      card.hidden = !show;
      if (show) visible += 1;
    });

    if (emptyState) {
      emptyState.hidden = visible !== 0;
      if (visible === 0) {
        const activeButton = getBusinessButton(activeBusiness);
        if (activeBusiness !== 'all' && activeButton && activeButton.dataset.businessHasServices !== 'true') {
          emptyState.textContent = language === 'sw'
            ? 'Orodha ya kina ya huduma za biashara hii itaongezwa maelezo yatakapopatikana. Bado unaweza kutuma swali la jumla.'
            : 'Detailed service listings for this business will be added as information is provided. You can still send a general inquiry.';
        } else {
          emptyState.textContent = language === 'sw'
            ? 'Hakuna huduma zinazolingana na utafutaji wako. Jaribu neno jingine au chagua biashara nyingine.'
            : 'No services match your search. Try another term or choose another business.';
        }
      }
    }
    updateCount(visible);
  }

  function setActiveBusiness(id) {
    activeBusiness = id || 'all';
    if (businessSelect) businessSelect.value = activeBusiness;
    activeCategory = 'All';
    if (categorySelect) categorySelect.value = 'All';
    updateBusinessSummary();
    filterCards();
  }

  function setLanguage(lang) {
    language = lang === 'sw' ? 'sw' : 'en';
    document.documentElement.lang = language;
    document.body.dataset.language = language;

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (!originalTexts.has(node)) originalTexts.set(node, node.nodeValue);
      const originalValue = originalTexts.get(node);
      const trimmed = originalValue.trim();
      const translated = language === 'sw' ? translations[trimmed] : null;
      if (translated) {
        node.nodeValue = originalValue.replace(trimmed, translated);
      } else if (language === 'en') {
        node.nodeValue = originalValue;
      }
    }

    const placeholders = {
      'e.g. Alex': 'mf. Asha',
      'e.g. 07xx xxx xxx': 'mf. 07xx xxx xxx',
      'name@example.com': 'jina@mfano.com',
      'e.g. 100 chairs, 3 offices, weekly': 'mf. viti 100, ofisi 3, kila wiki',
      'Area, town or venue': 'Eneo, mji au ukumbi',
      'Share the requirements, preferred timing or any other details': 'Eleza mahitaji, muda unaopendelea au maelezo mengine'
    };
    document.querySelectorAll('input, textarea').forEach(function (element) {
      if (!element.dataset.originalPlaceholder) element.dataset.originalPlaceholder = element.placeholder;
      element.placeholder = language === 'sw'
        ? (placeholders[element.dataset.originalPlaceholder] || element.dataset.originalPlaceholder)
        : element.dataset.originalPlaceholder;
    });

    businessButtons.forEach(function (option) {
      const label = language === 'sw' ? option.dataset.labelSw : option.dataset.labelEn;
      if (label) option.textContent = label;
    });
    categoryButtons.forEach(function (option) {
      const label = language === 'sw' ? option.dataset.labelSw : option.dataset.labelEn;
      if (label) option.textContent = label;
    });
    const siteDescription = document.querySelector('[data-site-description-en]');
    if (siteDescription) siteDescription.textContent = language === 'sw'
      ? (siteDescription.dataset.siteDescriptionSw || siteDescription.dataset.siteDescriptionEn)
      : siteDescription.dataset.siteDescriptionEn;

    document.querySelectorAll('.service-card').forEach(function (card) {
      const heading = card.querySelector('[data-service-name-en]');
      const description = card.querySelector('[data-service-description-en]');
      if (heading) heading.textContent = language === 'sw'
        ? (heading.dataset.serviceNameSw || heading.dataset.serviceNameEn)
        : heading.dataset.serviceNameEn;
      if (description) description.textContent = language === 'sw'
        ? (description.dataset.serviceDescriptionSw || description.dataset.serviceDescriptionEn)
        : description.dataset.serviceDescriptionEn;
    });

    if (languageButton) languageButton.textContent = language === 'sw' ? 'EN' : 'SW';
    updateBusinessSummary();
    renderSelection();
    filterCards();
    updateQuoteFormProfile();
    if (search) search.setAttribute('aria-label', language === 'sw' ? 'Tafuta bidhaa na huduma' : 'Search products and services');
    try {
      localStorage.setItem('bm-language', language);
    } catch (error) {
      /* Language still works for the current page when storage is unavailable. */
    }
  }

  const savedTheme = (function () {
    try { return localStorage.getItem('bm-theme') || 'light'; }
    catch (error) { return 'light'; }
  }());
  document.documentElement.dataset.theme = savedTheme;
  if (themeButton) {
    themeButton.textContent = savedTheme === 'dark' ? '☀' : '☾';
    themeButton.setAttribute('aria-label', savedTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    themeButton.addEventListener('click', function () {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem('bm-theme', next); } catch (error) { /* Ignore unavailable storage. */ }
      themeButton.textContent = next === 'dark' ? '☀' : '☾';
      themeButton.setAttribute('aria-label', next === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    });
  }

  if (menuButton && nav) {
    menuButton.addEventListener('click', function () {
      const open = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      document.body.classList.toggle('menu-open', open);
    });
    nav.querySelectorAll('a').forEach(function (anchor) {
      anchor.addEventListener('click', function () {
        nav.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open navigation');
        document.body.classList.remove('menu-open');
      });
    });
  }

  if (businessSelect) {
    businessSelect.addEventListener('change', function () {
      const nextBusiness = businessSelect.value;
      if (selected.size && quoteBusinessId && quoteBusinessId !== nextBusiness) {
        businessSelect.value = activeBusiness;
        setStatusMessage(language === 'sw'
          ? 'Ondoa huduma ulizochagua kabla ya kubadilisha biashara ya ombi hili.'
          : 'Remove the selected services before changing the business for this request.');
        return;
      }
      generalInquiryBusinessId = null;
      setActiveBusiness(nextBusiness);
      setStatusMessage('');
      renderSelection();
    });
  }

  if (categorySelect) {
    categorySelect.addEventListener('change', function () {
      activeCategory = categorySelect.value || 'All';
      filterCards();
    });
  }

  if (search) search.addEventListener('input', filterCards);

  document.querySelectorAll('[data-select-business]').forEach(function (element) {
    element.addEventListener('click', function () {
      setActiveBusiness(element.dataset.selectBusiness);
    });
  });

  if (businessInquiry) {
    businessInquiry.addEventListener('click', function (event) {
      if (activeBusiness === 'all') {
        event.preventDefault();
        setStatusMessage(language === 'sw'
          ? 'Chagua biashara maalum kabla ya kutuma swali la jumla.'
          : 'Choose a specific business before making a general inquiry.');
        return;
      }
      if (selected.size && quoteBusinessId !== activeBusiness) {
        event.preventDefault();
        setStatusMessage(language === 'sw'
          ? 'Ondoa huduma ulizochagua za biashara nyingine kabla ya kuendelea.'
          : 'Remove the selected services from the other business before continuing.');
        return;
      }
      generalInquiryBusinessId = activeBusiness;
      if (!selected.size) quoteBusinessId = null;
      renderSelection();
    });
  }

  document.querySelectorAll('.add-btn').forEach(function (button) {
    button.addEventListener('click', function () {
      const id = button.dataset.id;
      const businessId = button.dataset.business;

      if (selected.size && quoteBusinessId && quoteBusinessId !== businessId) {
        setStatusMessage(language === 'sw'
          ? 'Ombi moja la bei linaweza kujumuisha huduma za biashara moja kwa wakati. Ondoa huduma ulizochagua kabla ya kuchagua biashara nyingine.'
          : 'A quotation request can include services from one business at a time. Remove the current selections before choosing another business.');
        return;
      }

      if (!selected.size && generalInquiryBusinessId && generalInquiryBusinessId !== businessId) {
        generalInquiryBusinessId = null;
      }

      if (selected.has(id)) {
        selected.delete(id);
        if (!selected.size) {
          quoteBusinessId = null;
          generalInquiryBusinessId = null;
        }
      } else {
        quoteBusinessId = businessId;
        generalInquiryBusinessId = null;
        selected.set(id, {
          serviceId: id,
          businessId: businessId,
          businessName: button.dataset.businessName,
          nameEn: button.dataset.nameEn,
          nameSw: button.dataset.nameSw,
          categoryEn: button.dataset.categoryEn || '',
          categorySw: button.dataset.categorySw || ''
        });
        if (activeBusiness !== businessId) setActiveBusiness(businessId);
      }

      setStatusMessage('');
      renderSelection();
    });
  });

  if (fab) {
    fab.addEventListener('click', function () {
      const quote = document.querySelector('#quote');
      if (quote) quote.scrollIntoView({ behavior: 'smooth' });
    });
  }

  const dateInput = document.querySelector('#request-date');
  if (dateInput) {
    const today = new Date();
    const local = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    dateInput.min = local;
  }

  const quoteProfiles = {
    general: {
      contextLabel: ['Project / premises type', 'Aina ya mradi / eneo'],
      contextPlaceholder: ['e.g. event, office, home, property or campaign', 'mf. hafla, ofisi, nyumba, mali au kampeni'],
      contextHint: ['Tell the team what the request is for.', 'Eleza ombi lako linahusu nini.'],
      dateLabel: ['Preferred date (optional)', 'Tarehe unayopendelea (hiari)'],
      quantityLabel: ['Quantity, size or scope', 'Idadi, ukubwa au wigo wa kazi'],
      quantityPlaceholder: ['e.g. 100 items, 3 rooms, 500 m²', 'mf. bidhaa 100, vyumba 3, mita za mraba 500'],
      frequencyLabel: ['Timing, duration or frequency', 'Muda, kipindi au marudio'],
      frequencyPlaceholder: ['e.g. one day, weekly, monthly or ongoing', 'mf. siku moja, kila wiki, kila mwezi au endelevu'],
      notesPlaceholder: ['Add measurements, access details, preferred setup or anything else the team should know.', 'Ongeza vipimo, maelezo ya kufika eneo, mpangilio unaopendelea au taarifa nyingine muhimu.']
    },
    event: {
      contextLabel: ['Event / occasion', 'Hafla / tukio'],
      contextPlaceholder: ['e.g. birthday, school function, family day or corporate event', 'mf. siku ya kuzaliwa, hafla ya shule, siku ya familia au tukio la kampuni'],
      contextHint: ['Include the occasion and, where relevant, the age group or type of guests.', 'Taja aina ya tukio na, inapohusika, umri au aina ya wageni.'],
      dateLabel: ['Event date (optional)', 'Tarehe ya tukio (hiari)'],
      quantityLabel: ['Expected guests / equipment quantities', 'Idadi ya wageni / vifaa vinavyohitajika'],
      quantityPlaceholder: ['e.g. 80 guests, 2 castles, 1 trampoline', 'mf. wageni 80, majumba 2 ya kuruka, trampoline 1'],
      frequencyLabel: ['Event duration / setup time', 'Muda wa tukio / muda wa maandalizi'],
      frequencyPlaceholder: ['e.g. 4 hours; setup needed by 9:00 AM', 'mf. saa 4; maandalizi yahitajike kufikia saa 3 asubuhi'],
      notesPlaceholder: ['List the activities, food stations, characters, equipment or setup requirements you need.', 'Orodhesha michezo, vituo vya vyakula, wahusika, vifaa au mahitaji ya maandalizi.']
    },
    tent: {
      contextLabel: ['Event / site type', 'Aina ya tukio / eneo'],
      contextPlaceholder: ['e.g. wedding, outdoor event, market or conference', 'mf. harusi, tukio la nje, soko au mkutano'],
      contextHint: ['Tell us what the tent or marquee will be used for.', 'Eleza matumizi ya hema au marquee.'],
      dateLabel: ['Event / hire date (optional)', 'Tarehe ya tukio / kukodisha (hiari)'],
      quantityLabel: ['Tent size / guest capacity', 'Ukubwa wa hema / uwezo wa wageni'],
      quantityPlaceholder: ['e.g. 10 × 20 m, 150 guests or required coverage', 'mf. mita 10 × 20, wageni 150 au eneo linalohitajika'],
      frequencyLabel: ['Hire period / setup timing', 'Kipindi cha kukodisha / muda wa maandalizi'],
      frequencyPlaceholder: ['e.g. one day, weekend; setup the previous evening', 'mf. siku moja, wikendi; maandalizi jioni iliyotangulia'],
      notesPlaceholder: ['Mention ground conditions, access for delivery, side covers, flooring or other setup needs.', 'Taja hali ya eneo, njia ya kuingiza vifaa, kuta za hema, sakafu au mahitaji mengine ya maandalizi.']
    },
    seating: {
      contextLabel: ['Event / venue type', 'Aina ya tukio / ukumbi'],
      contextPlaceholder: ['e.g. wedding, meeting, conference or outdoor gathering', 'mf. harusi, kikao, mkutano au mkusanyiko wa nje'],
      contextHint: ['Tell us the type of event and how the seating will be arranged.', 'Eleza aina ya tukio na mpangilio wa viti unaohitajika.'],
      dateLabel: ['Event / delivery date (optional)', 'Tarehe ya tukio / kupeleka vifaa (hiari)'],
      quantityLabel: ['Chair / table quantities or capacity', 'Idadi ya viti / meza au uwezo'],
      quantityPlaceholder: ['e.g. 120 chairs, 10 tables, 8 tablecloths', 'mf. viti 120, meza 10, vitambaa 8'],
      frequencyLabel: ['Hire period / setup requirements', 'Kipindi cha kukodisha / maandalizi'],
      frequencyPlaceholder: ['e.g. one day; deliver by 7:00 AM and collect next day', 'mf. siku moja; peleka saa 1 asubuhi na chukua kesho'],
      notesPlaceholder: ['Include preferred chair or table arrangement, delivery access and collection instructions.', 'Taja mpangilio wa viti au meza, njia ya kupeleka vifaa na maelekezo ya kuvichukua.']
    },
    toilets: {
      contextLabel: ['Event / site type', 'Aina ya tukio / eneo'],
      contextPlaceholder: ['e.g. outdoor event, construction site or public gathering', 'mf. tukio la nje, eneo la ujenzi au mkusanyiko wa umma'],
      contextHint: ['Tell us where the mobile toilets will be placed and the type of use.', 'Eleza mahali vyoo vinavyohamishika vitawekwa na matumizi yake.'],
      dateLabel: ['Required delivery date (optional)', 'Tarehe ya kuhitaji kupelekewa (hiari)'],
      quantityLabel: ['Number of units / expected users', 'Idadi ya vyoo / watumiaji wanaotarajiwa'],
      quantityPlaceholder: ['e.g. 2 units for 150 guests', 'mf. vyoo 2 kwa wageni 150'],
      frequencyLabel: ['Hire period / servicing needs', 'Kipindi cha kukodisha / mahitaji ya usafi'],
      frequencyPlaceholder: ['e.g. 2 days; daily cleaning or servicing required', 'mf. siku 2; usafi au huduma ya kila siku inahitajika'],
      notesPlaceholder: ['Mention site access, placement area, water or servicing arrangements and any special requirements.', 'Taja njia ya kufika eneo, mahali pa kuweka vyoo, maji au mpango wa usafi na mahitaji maalum.']
    },
    cleaning: {
      contextLabel: ['Premises type / facility', 'Aina ya jengo / eneo'],
      contextPlaceholder: ['e.g. office, home, hotel, school, washroom or warehouse', 'mf. ofisi, nyumba, hoteli, shule, choo au ghala'],
      contextHint: ['Describe the premises and the areas that need cleaning or hygiene support.', 'Eleza jengo na maeneo yanayohitaji usafi au huduma za afya ya mazingira.'],
      dateLabel: ['Preferred service start date (optional)', 'Tarehe unayopendelea kuanza huduma (hiari)'],
      quantityLabel: ['Approx. floor area / rooms', 'Ukubwa wa eneo / idadi ya vyumba'],
      quantityPlaceholder: ['e.g. 500 m², 12 rooms, 3 floors', 'mf. mita za mraba 500, vyumba 12, ghorofa 3'],
      frequencyLabel: ['Cleaning frequency / service schedule', 'Marudio ya usafi / ratiba ya huduma'],
      frequencyPlaceholder: ['e.g. one-off, daily, 3 times weekly or monthly', 'mf. mara moja, kila siku, mara 3 kwa wiki au kila mwezi'],
      notesPlaceholder: ['Mention the areas involved, current condition, waste or washroom needs, preferred service hours and access arrangements.', 'Taja maeneo husika, hali yake, mahitaji ya taka au vyoo, muda unaopendelea na utaratibu wa kufika.']
    },
    pest: {
      contextLabel: ['Pest / issue to address', 'Mdudu / tatizo linalohitaji kushughulikiwa'],
      contextPlaceholder: ['e.g. termites, cockroaches, rodents, mosquitoes or unknown pests', 'mf. mchwa, mende, panya, mbu au wadudu wasiojulikana'],
      contextHint: ['Tell the team what you have noticed and where the problem occurs.', 'Eleza ulichoona na mahali tatizo linapotokea.'],
      dateLabel: ['Preferred inspection / treatment date (optional)', 'Tarehe unayopendelea ya ukaguzi / tiba (hiari)'],
      quantityLabel: ['Affected area / premises size', 'Eneo lililoathirika / ukubwa wa jengo'],
      quantityPlaceholder: ['e.g. 4 rooms, 800 m², indoor and outdoor areas', 'mf. vyumba 4, mita za mraba 800, ndani na nje'],
      frequencyLabel: ['Treatment timing / urgency', 'Muda wa tiba / uharaka'],
      frequencyPlaceholder: ['e.g. urgent, this week, after inspection or periodic treatment', 'mf. haraka, wiki hii, baada ya ukaguzi au tiba ya mara kwa mara'],
      notesPlaceholder: ['Describe signs of the pest, affected rooms or outdoor areas, previous treatment and any safety or access considerations.', 'Eleza dalili za wadudu, vyumba au maeneo ya nje yaliyoathirika, tiba zilizofanyika na masuala ya usalama au kufika eneo.']
    },
    supplies: {
      contextLabel: ['Products / supplies needed', 'Bidhaa / vifaa vinavyohitajika'],
      contextPlaceholder: ['e.g. tissue, soap, disinfectant, bin liners or cleaning chemicals', 'mf. tissue, sabuni, dawa ya kuua vijidudu, mifuko ya taka au kemikali za usafi'],
      contextHint: ['List the product types, brands or specifications where known.', 'Orodhesha aina za bidhaa, chapa au vipimo unapovijua.'],
      dateLabel: ['First delivery date (optional)', 'Tarehe ya kwanza ya kupeleka bidhaa (hiari)'],
      quantityLabel: ['Quantity / pack size', 'Idadi / ukubwa wa kifungashio'],
      quantityPlaceholder: ['e.g. 20 cartons, 50 litres, 100 packs', 'mf. katoni 20, lita 50, pakiti 100'],
      frequencyLabel: ['Delivery / replenishment schedule', 'Ratiba ya kupeleka / kujaza bidhaa'],
      frequencyPlaceholder: ['e.g. one delivery, weekly, monthly or on demand', 'mf. mzigo mmoja, kila wiki, kila mwezi au kwa mahitaji'],
      notesPlaceholder: ['Include preferred brands, specifications, packaging, delivery instructions or any product requirements.', 'Taja chapa unazopendelea, vipimo, vifungashio, maelekezo ya kupeleka au mahitaji ya bidhaa.']
    },
    garden: {
      contextLabel: ['Site / garden type', 'Aina ya eneo / bustani'],
      contextPlaceholder: ['e.g. office grounds, residential garden, hotel or compound', 'mf. eneo la ofisi, bustani ya makazi, hoteli au kiwanja'],
      contextHint: ['Describe the grounds and the kind of maintenance required.', 'Eleza eneo na aina ya utunzaji unaohitajika.'],
      dateLabel: ['Preferred maintenance start date (optional)', 'Tarehe unayopendelea kuanza utunzaji (hiari)'],
      quantityLabel: ['Approx. garden / grounds area', 'Ukubwa wa bustani / eneo'],
      quantityPlaceholder: ['e.g. 300 m², front and back garden, full compound', 'mf. mita za mraba 300, bustani ya mbele na nyuma, kiwanja kizima'],
      frequencyLabel: ['Maintenance frequency', 'Marudio ya utunzaji'],
      frequencyPlaceholder: ['e.g. weekly, twice monthly or seasonal', 'mf. kila wiki, mara mbili kwa mwezi au kwa msimu'],
      notesPlaceholder: ['Mention lawn care, pruning, planting, waste removal, irrigation or other requested work.', 'Taja utunzaji wa nyasi, kupogoa, kupanda, kuondoa taka, umwagiliaji au kazi nyingine.']
    },
    property: {
      contextLabel: ['Property / enquiry type', 'Aina ya mali / swali'],
      contextPlaceholder: ['e.g. property purchase, sale, lease or management enquiry', 'mf. kununua, kuuza, kukodisha au kusimamia mali'],
      contextHint: ['Briefly describe the property or real-estate enquiry.', 'Eleza kwa kifupi mali au swali lako la masuala ya mali isiyohamishika.'],
      dateLabel: ['Preferred contact / viewing date (optional)', 'Tarehe ya mawasiliano / kutembelea (hiari)'],
      quantityLabel: ['Property size / units', 'Ukubwa wa mali / idadi ya nyumba au vitengo'],
      quantityPlaceholder: ['e.g. plot size, number of units or property location', 'mf. ukubwa wa kiwanja, idadi ya nyumba au eneo la mali'],
      frequencyLabel: ['Preferred timeline', 'Muda unaopendelea'],
      frequencyPlaceholder: ['e.g. immediately, within 3 months or flexible', 'mf. mara moja, ndani ya miezi 3 au muda wowote'],
      notesPlaceholder: ['Share the property location, budget range, required features or other details relevant to the enquiry.', 'Taja eneo la mali, kiwango cha bajeti, sifa zinazohitajika au maelezo mengine ya swali lako.']
    },
    marketing: {
      contextLabel: ['Marketing / campaign need', 'Hitaji la masoko / kampeni'],
      contextPlaceholder: ['e.g. brand awareness, social media, promotion or campaign', 'mf. utambulisho wa chapa, mitandao ya kijamii, matangazo au kampeni'],
      contextHint: ['Describe the outcome or audience you want to reach.', 'Eleza matokeo au hadhira unayotaka kufikia.'],
      dateLabel: ['Campaign start date (optional)', 'Tarehe ya kuanza kampeni (hiari)'],
      quantityLabel: ['Audience / campaign scale', 'Ukubwa wa hadhira / kampeni'],
      quantityPlaceholder: ['e.g. target audience, platforms or number of locations', 'mf. hadhira lengwa, majukwaa au idadi ya maeneo'],
      frequencyLabel: ['Campaign period / deadline', 'Kipindi cha kampeni / tarehe ya mwisho'],
      frequencyPlaceholder: ['e.g. 2 weeks, 1 month or fixed launch date', 'mf. wiki 2, mwezi 1 au tarehe maalum ya uzinduzi'],
      notesPlaceholder: ['Share your brand, target audience, budget range, platforms and expected deliverables.', 'Taja chapa, hadhira lengwa, kiwango cha bajeti, majukwaa na matokeo unayotarajia.']
    },
    mixed: {
      contextLabel: ['Project / premises type', 'Aina ya mradi / jengo'],
      contextPlaceholder: ['e.g. event, office, home, commercial premises or outdoor site', 'mf. hafla, ofisi, nyumba, eneo la biashara au eneo la nje'],
      contextHint: ['You selected services with different requirements. Briefly describe the overall project.', 'Umechagua huduma zenye mahitaji tofauti. Eleza kwa kifupi mradi mzima.'],
      dateLabel: ['Preferred date / start date (optional)', 'Tarehe unayopendelea / kuanza (hiari)'],
      quantityLabel: ['Scope, quantities, capacity or area', 'Wigo, idadi, uwezo au ukubwa wa eneo'],
      quantityPlaceholder: ['Add quantities or measurements for each selected service.', 'Ongeza idadi au vipimo kwa kila huduma uliyochagua.'],
      frequencyLabel: ['Duration, schedule or frequency', 'Muda, ratiba au marudio'],
      frequencyPlaceholder: ['Include rental periods, service frequency or deadlines.', 'Taja vipindi vya kukodisha, marudio ya huduma au tarehe za mwisho.'],
      notesPlaceholder: ['Add any service-by-service requirements, measurements, access details or special instructions.', 'Ongeza mahitaji ya kila huduma, vipimo, maelezo ya kufika eneo au maelekezo maalum.']
    }
  };

  const serviceQuoteProfiles = {
    'mahema-tent-hire': 'tent',
    'jumping-castles': 'event',
    'trampolines': 'event',
    'go-kart-moving-cars': 'event',
    'face-painting': 'event',
    'costumed-characters': 'event',
    'popcorn-live-kitchen': 'event',
    'cotton-candy-live-kitchen': 'event',
    'ice-cream-live-kitchen': 'event',
    'tables-and-tablecloths': 'seating',
    'mobile-toilets': 'toilets',
    'chair-rentals': 'seating',
    'commercial-cleaning': 'cleaning',
    'domestic-cleaning': 'cleaning',
    'sanitary-services': 'cleaning',
    'pest-control': 'pest',
    'fumigation': 'pest',
    'hygiene-supplies': 'supplies',
    'gardening-maintenance': 'garden'
  };

  function getQuoteProfile() {
    const items = Array.from(selected.values());
    if (items.length) {
      const profiles = Array.from(new Set(items.map(function (item) {
        return serviceQuoteProfiles[item.serviceId] || 'general';
      })));
      return quoteProfiles[profiles.length === 1 ? profiles[0] : 'mixed'];
    }
    const businessProfiles = {
      'mahema-rentals': 'tent',
      'jumping-castles': 'event',
      'm-mobile': 'seating',
      'gabriden-international': 'mixed',
      'six-stars': 'property',
      'gi-marketing': 'marketing'
    };
    return quoteProfiles[businessProfiles[generalInquiryBusinessId || activeBusiness] || 'general'];
  }

  function updateQuoteFormProfile() {
    const profile = getQuoteProfile();
    if (!profile) return;
    const languageIndex = language === 'sw' ? 1 : 0;
    function setText(element, value) {
      if (element && value) element.textContent = value[languageIndex];
    }
    function setPlaceholder(element, value) {
      if (element && value) element.placeholder = value[languageIndex];
    }
    setText(requestContextLabel, profile.contextLabel);
    setText(requestContextHint, profile.contextHint);
    setText(requestDateLabel, profile.dateLabel);
    setText(requestQuantityLabel, profile.quantityLabel);
    setText(requestFrequencyLabel, profile.frequencyLabel);
    setPlaceholder(requestContext, profile.contextPlaceholder);
    setPlaceholder(requestFrequency, profile.frequencyPlaceholder);
    setPlaceholder(document.querySelector('#request-quantity'), profile.quantityPlaceholder);
    setPlaceholder(document.querySelector('#request-notes'), profile.notesPlaceholder);
  }

  function buildQuoteMessage(businessName, routedThroughGroup) {
    function value(id) {
      const element = document.querySelector(id);
      return element ? String(element.value || '').trim() : '';
    }
    const name = value('#customer-name');
    const phone = value('#customer-phone');
    const email = value('#customer-email');
    const date = value('#request-date');
    const context = value('#request-context');
    const quantity = value('#request-quantity');
    const frequency = value('#request-frequency');
    const location = value('#request-location');
    const notes = value('#request-notes');
    const profile = getQuoteProfile();
    const languageIndex = language === 'sw' ? 1 : 0;
    const services = Array.from(selected.values()).map(function (item) {
      const serviceName = language === 'sw' ? (item.nameSw || item.nameEn) : item.nameEn;
      const category = language === 'sw' ? (item.categorySw || item.categoryEn) : item.categoryEn;
      return '• ' + serviceName + (category ? ' — ' + category : '');
    });
    const formattedDate = date
      ? new Date(date + 'T12:00:00').toLocaleDateString(language === 'sw' ? 'sw-TZ' : 'en-TZ', {
          day: 'numeric', month: 'long', year: 'numeric'
        })
      : (language === 'sw' ? 'Haijabainishwa' : 'Not specified');
    const notProvided = language === 'sw' ? 'Haijabainishwa' : 'Not specified';
    const noEmail = language === 'sw' ? 'Haijatolewa' : 'Not provided';
    const contextLabel = profile.contextLabel[languageIndex];
    const dateLabel = profile.dateLabel[languageIndex].replace(/ \(hiari\)| \(optional\)/, '');
    const quantityLabel = profile.quantityLabel[languageIndex];
    const frequencyLabel = profile.frequencyLabel[languageIndex];

    if (language === 'sw') {
      return [
        '*BM GROUP OF COMPANIES*',
        '*OMBI LA BEI / HUDUMA*',
        '',
        'Habari ' + businessName + '! Naomba bei kupitia BM Group.',
        '',
        '*Biashara inayohusika:* ' + businessName,
        ...(routedThroughGroup ? ['*Uelekezaji:* Tafadhali elekeza ombi hili kwa timu ya ' + businessName + '. Ujumbe umetumwa kupitia mawasiliano ya jumla ya BM Group.'] : []),
        '',
        '*Huduma zilizoombwa:*',
        ...(services.length ? services : ['• Swali la jumla kuhusu biashara hii']),
        '',
        '*Maelezo ya mahitaji:*',
        contextLabel + ': ' + (context || notProvided),
        dateLabel + ': ' + formattedDate,
        quantityLabel + ': ' + (quantity || notProvided),
        frequencyLabel + ': ' + (frequency || notProvided),
        'Mahali / eneo: ' + (location || notProvided),
        ...(notes ? ['', '*Maelekezo ya ziada:*', notes] : []),
        '',
        '*Mawasiliano ya mteja:*',
        'Jina: ' + name,
        'Simu: ' + phone,
        'Barua pepe: ' + (email || noEmail),
        '',
        'Tafadhali thibitisha upatikanaji, gharama, wigo wa huduma na hatua zinazofuata. Asante!'
      ].join('\n');
    }

    return [
      '*BM GROUP OF COMPANIES*',
      '*QUOTATION / SERVICE REQUEST*',
      '',
      'Hello ' + businessName + '! I would like to request a quotation through BM Group.',
      '',
      '*Business / team:* ' + businessName,
      ...(routedThroughGroup ? ['*Routing note:* Please direct this request to the ' + businessName + ' team. It has been sent through BM Group’s general contact.'] : []),
      '',
      '*Services requested:*',
      ...(services.length ? services : ['• General inquiry about this business']),
      '',
      '*Requirements:*',
      contextLabel + ': ' + (context || notProvided),
      dateLabel + ': ' + formattedDate,
      quantityLabel + ': ' + (quantity || notProvided),
      frequencyLabel + ': ' + (frequency || notProvided),
      'Location / venue: ' + (location || notProvided),
      ...(notes ? ['', '*Additional instructions:*', notes] : []),
      '',
      '*Customer contact:*',
      'Name: ' + name,
      'Phone: ' + phone,
      'Email: ' + (email || noEmail),
      '',
      'Please confirm availability, pricing, scope and the next steps. Thank you!'
    ].join('\n');
  }

  if (quoteForm) {
    quoteForm.addEventListener('submit', function (event) {
      event.preventDefault();

      const businessId = currentQuoteBusinessId();
      if (!businessId || (!selected.size && !generalInquiryBusinessId)) {
        if (status) status.textContent = language === 'sw'
          ? 'Chagua angalau huduma moja au chagua biashara kwa swali la jumla.'
          : 'Select at least one service or choose a business for a general inquiry.';
        return;
      }

      const businessButton = getBusinessButton(businessId);
      const businessName = getBusinessName(businessId);
      if (!businessButton || !businessName) {
        if (status) status.textContent = language === 'sw'
          ? 'Chagua biashara kabla ya kutuma ombi.'
          : 'Choose a business before sending your request.';
        return;
      }

      const businessDestination = (businessButton.dataset.businessWhatsapp || '').replace(/\D/g, '');
      const groupDestination = (document.body.dataset.whatsapp || '').replace(/\D/g, '');
      const isValidNumber = function (number) { return number.length >= 8 && number.length <= 15; };
      const hasBusinessDestination = isValidNumber(businessDestination);
      const destination = hasBusinessDestination ? businessDestination : groupDestination;
      const routedThroughGroup = !hasBusinessDestination && isValidNumber(groupDestination);
      const message = buildQuoteMessage(businessName, routedThroughGroup);

      if (isValidNumber(destination)) {
        const whatsappUrl = 'https://wa.me/' + destination + '?text=' + encodeURIComponent(message);
        const chatWindow = window.open(whatsappUrl, '_blank');
        if (chatWindow) {
          chatWindow.opener = null;
          if (status) status.textContent = language === 'sw'
            ? 'WhatsApp imefunguliwa na ombi lako. Pitia ujumbe na ubonyeze Tuma ili kukamilisha maulizo yako.'
            : 'WhatsApp opened with your request. Review the message and tap Send to complete your inquiry.';
        } else {
          window.location.assign(whatsappUrl);
        }
        return;
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(message).then(function () {
          if (status) status.textContent = language === 'sw'
            ? 'Ombi lako limenakiliwa. Fungua WhatsApp ya biashara husika na ubandike ujumbe.'
            : 'Your request was copied. Open WhatsApp for the selected business and paste the message.';
        }).catch(function () {
          if (status) status.textContent = language === 'sw'
            ? 'Mawasiliano ya WhatsApp hayajawekwa. Ombi lako halikuweza kufunguliwa moja kwa moja.'
            : 'The WhatsApp contact is not configured. Your request could not be opened automatically.';
        });
      } else if (status) {
        status.textContent = language === 'sw'
          ? 'Mawasiliano ya WhatsApp hayajawekwa. Ombi lako halikuweza kufunguliwa moja kwa moja.'
          : 'The WhatsApp contact is not configured. Your request could not be opened automatically.';
      }
    });
  }

  const savedLanguage = (function () {
    try { return localStorage.getItem('bm-language') || 'en'; }
    catch (error) { return 'en'; }
  }());
  if (languageButton) {
    languageButton.addEventListener('click', function () {
      setLanguage(language === 'sw' ? 'en' : 'sw');
    });
  }
  setLanguage(savedLanguage);

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(function (item) { observer.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add('is-visible'); });
  }
}());
