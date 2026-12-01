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
  const serviceRequirements = document.querySelector('#service-requirements');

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
    'Service-specific requirements': 'Mahitaji mahususi ya huduma',
    'Additional information (optional)': 'Maelezo ya ziada (hiari)',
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
    renderServiceRequirementFields();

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
      'Share the requirements, preferred timing or any other details': 'Eleza mahitaji, muda unaopendelea au maelezo mengine',
      'Any other instructions or details the team should know': 'Maelekezo au maelezo mengine ambayo timu inapaswa kufahamu'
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
    renderServiceRequirementFields();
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


  const Q = function (label, placeholder, type) {
    return { label: label, placeholder: placeholder || ['', ''], type: type || 'text' };
  };

  // A customer sees only the questions relevant to each selected service.
  // Labels and examples are bilingual; all service-specific answers are optional.
  const serviceQuestions = {
    'mahema-tent-hire': [
      Q(['What is the tent or marquee for?', 'Hema / marquee itatumika kwa shughuli gani?'], ['e.g. wedding, market or conference', 'mf. harusi, soko au mkutano']),
      Q(['Required size or guest capacity', 'Ukubwa au uwezo wa wageni'], ['e.g. 10 × 20 m or 150 guests', 'mf. mita 10 × 20 au wageni 150']),
      Q(['Hire period', 'Kipindi cha kukodisha'], ['e.g. one day, weekend or one week', 'mf. siku moja, wikendi au wiki moja']),
      Q(['Setup / delivery timing', 'Muda wa maandalizi / kupeleka'], ['e.g. setup the evening before', 'mf. maandalizi jioni iliyotangulia'])
    ],
    'jumping-castles': [
      Q(['What is the occasion?', 'Tukio ni la aina gani?'], ['e.g. birthday, school fun day or family event', 'mf. siku ya kuzaliwa, hafla ya shule au familia']),
      Q(['Age group of the children', 'Umri wa watoto'], ['e.g. 3–6, 7–12 or mixed', 'mf. miaka 3–6, 7–12 au umri tofauti']),
      Q(['Expected number of children', 'Idadi ya watoto wanaotarajiwa'], ['Approximate number', 'Idadi kwa makadirio'], 'number'),
      Q(['Event date and duration', 'Tarehe na muda wa tukio'], ['e.g. 14 June, 4 hours', 'mf. tarehe 14 Juni, saa 4'])
    ],
    'trampolines': [
      Q(['What is the occasion?', 'Tukio ni la aina gani?'], ['e.g. birthday, school event or family day', 'mf. siku ya kuzaliwa, hafla ya shule au siku ya familia']),
      Q(['Age group / expected users', 'Umri / idadi ya watakaotumia'], ['e.g. children aged 6–12; about 20 users', 'mf. watoto wa miaka 6–12; takriban watu 20']),
      Q(['Event date', 'Tarehe ya tukio'], ['', ''], 'date'),
      Q(['Required hire duration', 'Muda wa kukodisha'], ['e.g. 3 hours, one day or weekend', 'mf. saa 3, siku moja au wikendi'])
    ],
    'go-kart-moving-cars': [
      Q(['What is the occasion?', 'Tukio ni la aina gani?'], ['e.g. birthday, school event or family day', 'mf. siku ya kuzaliwa, hafla ya shule au siku ya familia']),
      Q(['Participants and age group', 'Washiriki na umri wao'], ['e.g. 15 children aged 7–12', 'mf. watoto 15 wenye miaka 7–12']),
      Q(['Event date', 'Tarehe ya tukio'], ['', ''], 'date'),
      Q(['How long should the activity run?', 'Shughuli iendelee kwa muda gani?'], ['e.g. 2 hours or throughout the event', 'mf. saa 2 au muda wote wa hafla'])
    ],
    'face-painting': [
      Q(['Approximate number of children', 'Idadi ya watoto kwa makadirio'], ['Number expected to participate', 'Idadi inayotarajiwa'], 'number'),
      Q(['Age group', 'Umri wa watoto'], ['e.g. under 5, 5–10 or mixed', 'mf. chini ya miaka 5, miaka 5–10 au umri tofauti']),
      Q(['Event date and service hours', 'Tarehe na muda wa huduma'], ['e.g. 10 AM–2 PM', 'mf. saa 4 asubuhi–10 alasiri']),
      Q(['Preferred themes or designs', 'Mada au michoro unayopendelea'], ['e.g. superheroes, animals or flowers', 'mf. mashujaa, wanyama au maua'])
    ],
    'costumed-characters': [
      Q(['Which character or costume would you prefer?', 'Unapendelea mhusika au vazi gani?'], ['e.g. superhero, clown or a specific character', 'mf. shujaa, mcheshi au mhusika maalum']),
      Q(['Age group of the audience', 'Umri wa hadhira'], ['e.g. toddlers, school children or mixed', 'mf. watoto wadogo, wa shule au umri tofauti']),
      Q(['Event date and appearance time', 'Tarehe ya tukio na muda wa kuonekana'], ['e.g. 2:00 PM', 'mf. saa 8 alasiri']),
      Q(['How long should the character appear?', 'Mhusika aonekane kwa muda gani?'], ['e.g. 30 minutes, 1 hour or multiple appearances', 'mf. dakika 30, saa 1 au mara kadhaa'])
    ],
    'popcorn-live-kitchen': [
      Q(['Expected servings', 'Idadi ya mgao unaotarajiwa'], ['Approximate number of servings', 'Idadi ya mgao kwa makadirio'], 'number'),
      Q(['Event date', 'Tarehe ya tukio'], ['', ''], 'date'),
      Q(['Serving hours / duration', 'Muda wa kutoa huduma'], ['e.g. 11 AM–4 PM', 'mf. saa 5 asubuhi–10 alasiri']),
      Q(['Flavours or serving preferences', 'Ladha au mapendeleo ya utoaji'], ['Optional preferences', 'Mapendeleo ya hiari'])
    ],
    'cotton-candy-live-kitchen': [
      Q(['Expected servings', 'Idadi ya mgao unaotarajiwa'], ['Approximate number of servings', 'Idadi ya mgao kwa makadirio'], 'number'),
      Q(['Event date', 'Tarehe ya tukio'], ['', ''], 'date'),
      Q(['Serving hours / duration', 'Muda wa kutoa huduma'], ['e.g. 2 hours in the afternoon', 'mf. saa 2 wakati wa alasiri']),
      Q(['Colour, flavour or presentation preferences', 'Mapendeleo ya rangi, ladha au uwasilishaji'], ['Optional preferences', 'Mapendeleo ya hiari'])
    ],
    'ice-cream-live-kitchen': [
      Q(['Expected servings', 'Idadi ya mgao unaotarajiwa'], ['Approximate number of servings', 'Idadi ya mgao kwa makadirio'], 'number'),
      Q(['Event date', 'Tarehe ya tukio'], ['', ''], 'date'),
      Q(['Serving hours / duration', 'Muda wa kutoa huduma'], ['e.g. 1 PM–5 PM', 'mf. saa 7 mchana–11 jioni']),
      Q(['Flavours or serving preferences', 'Ladha au mapendeleo ya utoaji'], ['Optional preferences', 'Mapendeleo ya hiari'])
    ],
    'tables-and-tablecloths': [
      Q(['Number of tables required', 'Idadi ya meza zinazohitajika'], ['Approximate quantity', 'Idadi kwa makadirio'], 'number'),
      Q(['Table sizes or preferred arrangement', 'Ukubwa wa meza au mpangilio unaopendelea'], ['e.g. round tables or banquet style', 'mf. meza za duara au mpangilio wa karamu']),
      Q(['Event / delivery date', 'Tarehe ya tukio / kupeleka vifaa'], ['', ''], 'date'),
      Q(['Hire period', 'Kipindi cha kukodisha'], ['e.g. one day or weekend', 'mf. siku moja au wikendi'])
    ],
    'mobile-toilets': [
      Q(['Number of toilet units required', 'Idadi ya vyoo vinavyohitajika'], ['Approximate quantity', 'Idadi kwa makadirio'], 'number'),
      Q(['Expected number of users', 'Idadi ya watumiaji wanaotarajiwa'], ['Approximate attendance / users', 'Idadi ya watumiaji kwa makadirio'], 'number'),
      Q(['Delivery date and hire period', 'Tarehe ya kupeleka na kipindi cha kukodisha'], ['e.g. 20 June for 3 days', 'mf. tarehe 20 Juni kwa siku 3']),
      Q(['Cleaning / servicing frequency', 'Marudio ya usafi / huduma'], ['e.g. daily, twice daily or not sure', 'mf. kila siku, mara mbili kwa siku au sijui'])
    ],
    'chair-rentals': [
      Q(['Number of chairs required', 'Idadi ya viti vinavyohitajika'], ['Approximate quantity', 'Idadi kwa makadirio'], 'number'),
      Q(['Event type / seating arrangement', 'Aina ya tukio / mpangilio wa viti'], ['e.g. theatre, classroom or banquet', 'mf. ukumbi wa maonyesho, darasa au karamu']),
      Q(['Delivery / event date', 'Tarehe ya kupeleka vifaa / tukio'], ['', ''], 'date'),
      Q(['Hire period and setup time', 'Kipindi cha kukodisha na muda wa maandalizi'], ['e.g. one day; setup by 8 AM', 'mf. siku moja; maandalizi kufikia saa 2 asubuhi'])
    ],
    'commercial-cleaning': [
      Q(['Type of commercial premises', 'Aina ya jengo la biashara'], ['e.g. office, hotel, school, shop or warehouse', 'mf. ofisi, hoteli, shule, duka au ghala']),
      Q(['Approximate floor area / rooms', 'Ukubwa wa eneo / vyumba'], ['e.g. 500 m², 12 rooms or 3 floors', 'mf. mita za mraba 500, vyumba 12 au ghorofa 3']),
      Q(['Areas or tasks to be included', 'Maeneo au kazi zinazohitajika'], ['e.g. floors, windows, washrooms or waste', 'mf. sakafu, madirisha, vyoo au taka']),
      Q(['Preferred cleaning schedule', 'Ratiba ya usafi unayopendelea'], ['e.g. daily, weekly, monthly or one-off', 'mf. kila siku, wiki, mwezi au mara moja']),
      Q(['Preferred start date', 'Tarehe unayopendelea kuanza'], ['', ''], 'date')
    ],
    'domestic-cleaning': [
      Q(['Type and size of home', 'Aina na ukubwa wa nyumba'], ['e.g. apartment or 3-bedroom house', 'mf. nyumba ya kupanga au yenye vyumba 3 vya kulala']),
      Q(['Rooms / areas to be cleaned', 'Vyumba / maeneo yanayohitaji usafi'], ['e.g. bedrooms, kitchen, bathrooms or entire home', 'mf. vyumba, jiko, bafu au nyumba nzima']),
      Q(['Cleaning tasks required', 'Kazi za usafi zinazohitajika'], ['e.g. general cleaning, deep cleaning or windows', 'mf. usafi wa kawaida, usafi wa kina au madirisha']),
      Q(['How often is cleaning needed?', 'Usafi unahitajika mara ngapi?'], ['e.g. once, weekly or fortnightly', 'mf. mara moja, kila wiki au kila baada ya wiki mbili']),
      Q(['Preferred service date', 'Tarehe unayopendelea ya huduma'], ['', ''], 'date')
    ],
    'sanitary-services': [
      Q(['Type of facility', 'Aina ya kituo / jengo'], ['e.g. office, hotel, school or public facility', 'mf. ofisi, hoteli, shule au kituo cha umma']),
      Q(['Number of washrooms / facilities', 'Idadi ya vyoo / maeneo ya huduma'], ['Approximate number', 'Idadi kwa makadirio'], 'number'),
      Q(['Services required', 'Huduma zinazohitajika'], ['e.g. washroom cleaning, hygiene checks or consumables', 'mf. usafi wa vyoo, ukaguzi au vifaa vya usafi']),
      Q(['Service frequency', 'Marudio ya huduma'], ['e.g. daily, weekly or monthly', 'mf. kila siku, wiki au mwezi'])
    ],
    'pest-control': [
      Q(['Pest or issue observed', 'Mdudu au tatizo lililoonekana'], ['e.g. termites, cockroaches, rodents or mosquitoes', 'mf. mchwa, mende, panya au mbu']),
      Q(['Affected rooms / areas', 'Vyumba / maeneo yaliyoathirika'], ['e.g. kitchen, roof, garden or whole building', 'mf. jiko, paa, bustani au jengo zima']),
      Q(['How serious or widespread is the issue?', 'Tatizo limeenea kwa kiwango gani?'], ['e.g. occasional sightings or widespread activity', 'mf. kuonekana mara chache au kuenea sehemu nyingi']),
      Q(['Preferred inspection date', 'Tarehe unayopendelea ya ukaguzi'], ['', ''], 'date'),
      Q(['Any previous treatment?', 'Je, tiba yoyote ilishafanyika?'], ['Briefly describe, if known', 'Eleza kwa kifupi kama unajua'])
    ],
    'fumigation': [
      Q(['What pests or issue should be addressed?', 'Ni wadudu au tatizo gani lishughulikiwe?'], ['e.g. termites, stored-product pests or other infestation', 'mf. mchwa, wadudu wa bidhaa zilizohifadhiwa au tatizo jingine']),
      Q(['Type and approximate size of premises', 'Aina na ukubwa wa jengo / eneo'], ['e.g. warehouse, office, home or store', 'mf. ghala, ofisi, nyumba au stoo']),
      Q(['Areas / items that may be affected', 'Maeneo / vitu vinavyoweza kuathirika'], ['e.g. whole building, selected rooms or stored goods', 'mf. jengo lote, vyumba maalum au bidhaa zilizohifadhiwa']),
      Q(['Preferred inspection / treatment timing', 'Muda unaopendelea wa ukaguzi / matibabu'], ['e.g. urgent, this week or after inspection', 'mf. haraka, wiki hii au baada ya ukaguzi']),
      Q(['Access or occupancy considerations', 'Maelezo ya kufika eneo au matumizi ya jengo'], ['e.g. operating hours or whether occupied', 'mf. saa za kazi au kama jengo linatumika'])
    ],
    'hygiene-supplies': [
      Q(['Which products are required?', 'Ni bidhaa gani zinazohitajika?'], ['e.g. tissue, soap, disinfectant or bin liners', 'mf. tissue, sabuni, dawa ya kuua vijidudu au mifuko ya taka']),
      Q(['Brand / specification / pack size', 'Chapa / vipimo / ukubwa wa kifungashio'], ['Add specifications where known', 'Ongeza vipimo kama unavijua']),
      Q(['Quantities required', 'Idadi inayohitajika'], ['e.g. 20 cartons, 50 litres or 100 packs', 'mf. katoni 20, lita 50 au pakiti 100']),
      Q(['Delivery / replenishment schedule', 'Ratiba ya kupeleka / kujaza bidhaa'], ['e.g. once, weekly, monthly or on demand', 'mf. mara moja, kila wiki, mwezi au kwa mahitaji']),
      Q(['First delivery date', 'Tarehe ya kwanza ya kupeleka bidhaa'], ['', ''], 'date')
    ],
    'gardening-maintenance': [
      Q(['Type and size of grounds', 'Aina na ukubwa wa eneo'], ['e.g. office compound, home garden or hotel grounds', 'mf. kiwanja cha ofisi, bustani ya nyumbani au eneo la hoteli']),
      Q(['Work required', 'Kazi zinazohitajika'], ['e.g. lawn care, pruning, planting or weeding', 'mf. utunzaji wa nyasi, kupogoa, kupanda au palizi']),
      Q(['Current condition of the grounds', 'Hali ya sasa ya eneo'], ['Briefly describe the garden / grounds', 'Eleza kwa kifupi hali ya bustani / eneo']),
      Q(['Maintenance frequency', 'Marudio ya utunzaji'], ['e.g. weekly, twice monthly or one-off', 'mf. kila wiki, mara mbili kwa mwezi au mara moja']),
      Q(['Preferred start date', 'Tarehe unayopendelea kuanza'], ['', ''], 'date')
    ]
  };

  const generalInquiryQuestions = {
    'mahema-rentals': [
      Q(['What would you like to rent?', 'Ungependa kukodisha nini?'], ['Describe the tent or event setup', 'Eleza hema au mpangilio wa tukio']),
      Q(['Approximate size / capacity', 'Ukubwa / uwezo kwa makadirio'], ['e.g. guest count or covered area', 'mf. idadi ya wageni au eneo la kufunika']),
      Q(['Preferred date / hire period', 'Tarehe / kipindi cha kukodisha'], ['Share date and number of days', 'Taja tarehe na idadi ya siku'])
    ],
    'jumping-castles': [
      Q(['What kind of event are you planning?', 'Unaandaa tukio la aina gani?'], ['e.g. birthday, school event or family day', 'mf. siku ya kuzaliwa, hafla ya shule au familia']),
      Q(['Which activities or services interest you?', 'Ni michezo au huduma zipi zinakuvutia?'], ['List the activities you have in mind', 'Orodhesha shughuli unazofikiria']),
      Q(['Event date and expected guests', 'Tarehe ya tukio na wageni wanaotarajiwa'], ['Share date and approximate attendance', 'Taja tarehe na idadi ya wageni kwa makadirio'])
    ],
    'm-mobile': [
      Q(['What is the event or seating need?', 'Tukio au hitaji la viti ni lipi?'], ['e.g. wedding, meeting or ceremony', 'mf. harusi, kikao au sherehe']),
      Q(['Approximate number of chairs', 'Idadi ya viti kwa makadirio'], ['Number required', 'Idadi inayohitajika'], 'number'),
      Q(['Event date / hire period', 'Tarehe ya tukio / kipindi cha kukodisha'], ['Share date and duration', 'Taja tarehe na muda'])
    ],
    'gabriden-international': [
      Q(['What service or support do you need?', 'Unahitaji huduma au msaada gani?'], ['e.g. cleaning, hygiene, pest control or gardening', 'mf. usafi, afya ya mazingira, udhibiti wa wadudu au bustani']),
      Q(['Type and approximate size of premises', 'Aina na ukubwa wa eneo kwa makadirio'], ['e.g. home, office, hotel or warehouse', 'mf. nyumba, ofisi, hoteli au ghala']),
      Q(['Timing / frequency', 'Muda / marudio'], ['e.g. urgent, one-off, weekly or monthly', 'mf. haraka, mara moja, kila wiki au mwezi'])
    ],
    'six-stars': [
      Q(['Type of property enquiry', 'Aina ya swali la mali'], ['e.g. buying, selling, renting or management', 'mf. kununua, kuuza, kukodisha au usimamizi']),
      Q(['Property type / size / preferred area', 'Aina / ukubwa / eneo la mali unalopendelea'], ['Share the details you know', 'Taja maelezo unayoyajua']),
      Q(['Budget range or preferred timeline', 'Kiwango cha bajeti au muda unaopendelea'], ['Optional', 'Hiari'])
    ],
    'gi-marketing': [
      Q(['What marketing support do you need?', 'Unahitaji msaada gani wa masoko?'], ['e.g. branding, social media or campaign support', 'mf. utambulisho wa chapa, mitandao ya kijamii au kampeni']),
      Q(['Target audience / locations', 'Hadhira lengwa / maeneo'], ['Describe who or where you want to reach', 'Eleza watu au maeneo unayotaka kufikia']),
      Q(['Campaign timing / expected deliverables', 'Muda wa kampeni / matokeo unayotarajia'], ['Share timeline and expected output', 'Taja muda na matokeo unayotarajia'])
    ]
  };

  function safeFieldId(value) {
    return String(value || '').replace(/[^a-zA-Z0-9_-]/g, '-');
  }

  function renderQuestionField(questionItem, groupType, groupId, fieldIndex) {
    const languageIndex = language === 'sw' ? 1 : 0;
    const fieldKey = groupId + ':' + fieldIndex;
    const inputId = 'quote-field-' + safeFieldId(groupId) + '-' + fieldIndex;
    const label = questionItem.label[languageIndex];
    const placeholder = questionItem.placeholder[languageIndex];
    const attributes = 'id="' + escapeHtml(inputId) + '" data-quote-field="' +
      escapeHtml(fieldKey) + '" data-quote-group-type="' + escapeHtml(groupType) +
      '" data-quote-group-id="' + escapeHtml(groupId) + '" data-quote-label="' +
      escapeHtml(label) + '" placeholder="' + escapeHtml(placeholder) + '"';
    let control;
    if (questionItem.type === 'textarea') {
      control = '<textarea ' + attributes + ' rows="2"></textarea>';
    } else {
      const inputType = questionItem.type === 'date' ? 'date' : (questionItem.type === 'number' ? 'number' : 'text');
      control = '<input type="' + inputType + '" ' + attributes +
        (inputType === 'number' ? ' min="0" step="1" inputmode="numeric"' : '') + '>';
    }
    return '<div class="field"><label for="' + escapeHtml(inputId) + '">' +
      escapeHtml(label) + '</label>' + control + '</div>';
  }

  function renderServiceRequirementFields() {
    if (!serviceRequirements) return;
    const previousValues = new Map();
    serviceRequirements.querySelectorAll('[data-quote-field]').forEach(function (field) {
      previousValues.set(field.dataset.quoteField, field.value);
    });

    const items = Array.from(selected.values());
    let html = '';
    if (items.length) {
      html = items.map(function (item) {
        const questions = serviceQuestions[item.serviceId] || [
          Q(['What should the team know about this service?', 'Timu inapaswa kufahamu nini kuhusu huduma hii?'], ['Describe what you need', 'Eleza unachohitaji'], 'textarea')
        ];
        const title = language === 'sw' ? (item.nameSw || item.nameEn) : item.nameEn;
        return '<section class="service-question-group full"><h3>' + escapeHtml(title) +
          '</h3><div class="service-question-grid">' +
          questions.map(function (field, index) {
            return renderQuestionField(field, 'service', item.serviceId, index);
          }).join('') + '</div></section>';
      }).join('');
    } else if (generalInquiryBusinessId) {
      const questions = generalInquiryQuestions[generalInquiryBusinessId] || [
        Q(['What would you like to enquire about?', 'Ungependa kuulizia nini?'], ['Briefly describe your request', 'Eleza ombi lako kwa kifupi'], 'textarea')
      ];
      const name = getBusinessName(generalInquiryBusinessId);
      html = '<section class="service-question-group full"><h3>' +
        escapeHtml(language === 'sw' ? 'Maelezo ya swali kuhusu ' + name : 'A little more about your enquiry to ' + name) +
        '</h3><div class="service-question-grid">' +
        questions.map(function (field, index) {
          return renderQuestionField(field, 'general', generalInquiryBusinessId, index);
        }).join('') + '</div></section>';
    } else {
      html = '<p class="service-requirements-empty">' +
        (language === 'sw'
          ? 'Chagua huduma hapo juu ili kuona maswali yanayohusiana na ombi lako. Unaweza pia kuchagua biashara na kutuma swali la jumla.'
          : 'Choose one or more services above to see the questions relevant to your request. You can also select a business and make a general inquiry.') +
        '</p>';
    }

    serviceRequirements.innerHTML = html;
    serviceRequirements.querySelectorAll('[data-quote-field]').forEach(function (field) {
      if (previousValues.has(field.dataset.quoteField)) field.value = previousValues.get(field.dataset.quoteField);
      if (field.type === 'date') {
        const today = new Date();
        field.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
      }
    });
  }

  function formatRequirementValue(field) {
    const raw = String(field.value || '').trim();
    if (!raw) return '';
    if (field.type === 'date') {
      const date = new Date(raw + 'T12:00:00');
      if (!Number.isNaN(date.getTime())) {
        return date.toLocaleDateString(language === 'sw' ? 'sw-TZ' : 'en-TZ', {
          day: 'numeric', month: 'long', year: 'numeric'
        });
      }
    }
    return raw;
  }

  function buildQuoteMessage(businessName, routedThroughGroup) {
    function value(selector) {
      const element = document.querySelector(selector);
      return element ? String(element.value || '').trim() : '';
    }
    const name = value('#customer-name');
    const phone = value('#customer-phone');
    const email = value('#customer-email');
    const location = value('#request-location');
    const notes = value('#request-notes');
    const notProvided = language === 'sw' ? 'Haijabainishwa' : 'Not specified';
    const items = Array.from(selected.values());
    const groups = new Map();

    serviceRequirements.querySelectorAll('[data-quote-field]').forEach(function (field) {
      const answer = formatRequirementValue(field);
      if (!answer) return;
      const groupKey = field.dataset.quoteGroupType + ':' + field.dataset.quoteGroupId;
      if (!groups.has(groupKey)) groups.set(groupKey, []);
      groups.get(groupKey).push((field.dataset.quoteLabel || '') + ': ' + answer);
    });

    let requirementSections = [];
    if (items.length) {
      requirementSections = items.map(function (item) {
        const answers = groups.get('service:' + item.serviceId) || [];
        const title = language === 'sw' ? (item.nameSw || item.nameEn) : item.nameEn;
        return '*' + title + '*' + (answers.length
          ? '\n' + answers.map(function (answer) { return '• ' + answer; }).join('\n')
          : '\n' + (language === 'sw' ? '• Maelezo ya ziada hayajaongezwa.' : '• No extra details added yet.'));
      });
    } else if (generalInquiryBusinessId) {
      const answers = groups.get('general:' + generalInquiryBusinessId) || [];
      requirementSections = [
        (language === 'sw' ? '*Maelezo ya swali la jumla*' : '*General enquiry details*') +
        (answers.length
          ? '\n' + answers.map(function (answer) { return '• ' + answer; }).join('\n')
          : '\n' + (language === 'sw' ? '• Hakuna maelezo ya ziada yaliyoongezwa.' : '• No additional details added yet.'))
      ];
    }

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
        ...(items.length ? items.map(function (item) { return '• ' + (item.nameSw || item.nameEn); }) : ['• Swali la jumla kuhusu biashara hii']),
        '',
        '*Maelezo kulingana na huduma:*',
        ...requirementSections,
        '',
        '*Mahali / eneo:* ' + (location || notProvided),
        ...(notes ? ['', '*Maelezo ya ziada:*', notes] : []),
        '',
        '*Mawasiliano ya mteja:*',
        'Jina: ' + name,
        'Simu: ' + phone,
        'Barua pepe: ' + (email || 'Haijatolewa'),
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
      ...(items.length ? items.map(function (item) { return '• ' + item.nameEn; }) : ['• General inquiry about this business']),
      '',
      '*Service-specific requirements:*',
      ...requirementSections,
      '',
      '*Location / venue:* ' + (location || notProvided),
      ...(notes ? ['', '*Additional information:*', notes] : []),
      '',
      '*Customer contact:*',
      'Name: ' + name,
      'Phone: ' + phone,
      'Email: ' + (email || 'Not provided'),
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
