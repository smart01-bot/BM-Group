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
    'Your contact and request details are used by BM Group to respond to your enquiry and prepare a quotation.': 'Taarifa zako za mawasiliano na ombi zitatumiwa na BM Group kujibu maulizo yako na kuandaa bei.',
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
    'Choose a specific business before making a general inquiry.': 'Chagua biashara maalum kabla ya kutuma swali la jumla.',
    'Select at least one service or choose a business for a general inquiry.': 'Chagua angalau huduma moja au chagua biashara kwa swali la jumla.',
    'WhatsApp opened with your request. Review the message and tap Send to complete your inquiry.': 'WhatsApp imefunguliwa na ombi lako. Pitia ujumbe na ubonyeze Tuma ili kukamilisha maulizo yako.',
    'Your request was copied. Open WhatsApp for the selected business and paste the message.': 'Ombi lako limenakiliwa. Fungua WhatsApp ya biashara husika na ubandike ujumbe.',
    'The WhatsApp contact is not configured. Your request could not be opened automatically.': 'Mawasiliano ya WhatsApp hayajawekwa. Ombi lako halikuweza kufunguliwa moja kwa moja.',
    'Detailed service listings for this business will be added as information is provided. You can still send a general inquiry.': 'Orodha ya kina ya huduma za biashara hii itaongezwa maelezo yatakapopatikana. Bado unaweza kutuma swali la jumla.',
    'No services match your search. Try another term or choose another business.': 'Hakuna huduma zinazolingana na utafutaji wako. Jaribu neno jingine au chagua biashara nyingine.',
    'WhatsApp contact:': 'Mawasiliano ya WhatsApp:',
    'Website:': 'Tovuti:',
    'General BM Group contact': 'Mawasiliano ya jumla ya BM Group',
    'Our portfolio': 'Kwingineko yetu',
    'Jumping Castles Instagram ↗': 'Instagram ya Jumping Castles ↗',
    'Leave this field empty': 'Acha sehemu hii wazi'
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

  function getSelectedBusinessIds() {
    return Array.from(new Set(Array.from(selected.values()).map(function (item) {
      return item.businessId;
    })));
  }

  function currentQuoteBusinessId() {
    if (selected.size) return getSelectedBusinessIds()[0] || quoteBusinessId;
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
    const ids = selected.size ? getSelectedBusinessIds() : (generalInquiryBusinessId ? [generalInquiryBusinessId] : []);
    if (!ids.length) {
      quoteBusinessLabel.textContent = language === 'sw'
        ? 'Bado hujachagua biashara. Anza kwa kuchagua biashara au huduma.'
        : 'No business selected yet. Start by choosing a business or service.';
      return;
    }
    const names = ids.map(getBusinessName).filter(Boolean);
    quoteBusinessLabel.textContent = (language === 'sw' ? 'Ombi kwa biashara: ' : 'Request across: ') + names.join(' · ');
  }

  function renderSelection() {
    if (selectedText) {
      const entries = Array.from(selected.entries());
      if (entries.length) {
        const businessNames = getSelectedBusinessIds().map(getBusinessName).filter(Boolean);
        const businessSummary = businessNames.join(' · ');
        const seenLogoBusinesses = new Set();
        const businessLogos = [];
        entries.forEach(function (entry) {
          const item = entry[1];
          if (seenLogoBusinesses.has(item.businessId)) return;
          seenLogoBusinesses.add(item.businessId);
          if (!item.businessLogo) return;
          const logoName = item.businessName || getBusinessName(item.businessId);
          businessLogos.push(
            '<span class="selected-business-logo"><img src="' + escapeHtml(item.businessLogo) +
            '" alt="' + escapeHtml(logoName + ' logo') + '" loading="lazy" decoding="async"></span>'
          );
        });
        const businessLogoMarkup = businessLogos.length
          ? '<div class="selected-business-logos" aria-label="' +
            escapeHtml(language === 'sw' ? 'Nembo za biashara zilizochaguliwa' : 'Selected business logos') +
            '">' + businessLogos.join('') + '</div>'
          : '';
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
          '</strong> ' + escapeHtml(businessSummary) +
          businessLogoMarkup +
          '<div class="selected-chips">' + chips + '</div>';
        selectedText.querySelectorAll('[data-remove]').forEach(function (button) {
          button.addEventListener('click', function () {
            const id = button.dataset.remove;
            selected.delete(id);
            setCardButton(id, false);
            quoteBusinessId = selected.size ? getSelectedBusinessIds()[0] : null;
            if (!selected.size) generalInquiryBusinessId = null;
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

    // Show the verified business logo on this service card only while selected.
    const card = button.closest('.service-card');
    if (!card) return;
    let logoBadge = card.querySelector('.service-selected-logo');
    const logoUrl = button.dataset.businessLogo || '';
    if (isSelected && logoUrl) {
      if (!logoBadge) {
        logoBadge = document.createElement('span');
        logoBadge.className = 'service-selected-logo';
        const image = document.createElement('img');
        image.src = logoUrl;
        image.alt = (button.dataset.businessName || 'Business') + ' logo';
        image.loading = 'lazy';
        image.decoding = 'async';
        logoBadge.appendChild(image);
        const content = card.querySelector('.service-content');
        const bottom = card.querySelector('.service-bottom');
        if (content && bottom) content.insertBefore(logoBadge, bottom);
      }
    } else if (logoBadge) {
      logoBadge.remove();
    }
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
    document.querySelectorAll('[data-text-en]').forEach(function (element) {
      element.textContent = language === 'sw'
        ? (element.dataset.textSw || element.dataset.textEn)
        : element.dataset.textEn;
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

  function applyTheme(theme, persist) {
    const nextTheme = theme === 'dark' ? 'dark' : 'light';
    const root = document.documentElement;
    root.dataset.theme = nextTheme;
    root.style.colorScheme = nextTheme;

    if (themeButton) {
      const isDark = nextTheme === 'dark';
      themeButton.textContent = isDark ? '☀' : '☾';
      themeButton.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
      themeButton.setAttribute('title', isDark ? 'Switch to light theme' : 'Switch to dark theme');
      themeButton.setAttribute('aria-pressed', String(isDark));
    }

    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.setAttribute('content', nextTheme === 'dark' ? '#0b1424' : '#fffefa');

    if (persist) {
      try {
        localStorage.setItem('bm-theme', nextTheme);
      } catch (error) {
        /* The theme still applies for this visit when storage is unavailable. */
      }
    }
  }

  const initialTheme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  applyTheme(initialTheme, false);
  if (themeButton) {
    themeButton.addEventListener('click', function () {
      const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme, true);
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
      // Directory filtering must not reset an in-progress multi-business request.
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
      const selectedBusinessId = element.dataset.selectBusiness;
      document.querySelectorAll('[data-select-business].is-active').forEach(function (card) {
        card.classList.toggle('is-active', card.dataset.selectBusiness === selectedBusinessId);
      });
      element.classList.add('is-active');
      setActiveBusiness(selectedBusinessId);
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
      if (selected.size) {
        event.preventDefault();
        setStatusMessage(language === 'sw'
          ? 'Tayari umechagua huduma maalum. Unaweza kuongeza huduma nyingine kutoka biashara yoyote, au ondoa huduma zote kabla ya swali la jumla.'
          : 'You already have specific services in this request. You can add services from any business, or remove them all before starting a general inquiry.');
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

      // Services can be combined across BM Group businesses and categories.
      // The final WhatsApp message groups their requirements by service.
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
        generalInquiryBusinessId = null;
        selected.set(id, {
          serviceId: id,
          businessId: businessId,
          businessName: button.dataset.businessName,
          nameEn: button.dataset.nameEn,
          nameSw: button.dataset.nameSw,
          categoryEn: button.dataset.categoryEn || '',
          categorySw: button.dataset.categorySw || '',
          businessLogo: button.dataset.businessLogo || ''
        });
        quoteBusinessId = getSelectedBusinessIds()[0] || businessId;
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
      Q(['Hire period', 'Kipindi cha kukodisha'], ['Choose the first and last hire dates', 'Chagua tarehe ya kuanza na kumaliza kukodisha'], 'date-range'),
      Q(['Setup / delivery timing', 'Muda wa maandalizi / kupeleka'], ['e.g. setup the evening before', 'mf. maandalizi jioni iliyotangulia'])
    ],
    'jumping-castles': [
      Q(['What is the occasion?', 'Tukio ni la aina gani?'], ['e.g. birthday, school fun day or family event', 'mf. siku ya kuzaliwa, hafla ya shule au familia']),
      Q(['Expected number of children', 'Idadi ya watoto wanaotarajiwa'], ['Approximate number', 'Idadi kwa makadirio'], 'number'),
      Q(['Event date and duration', 'Tarehe na muda wa tukio'], ['Choose the date and event start / finish times', 'Chagua tarehe na muda wa kuanza / kumaliza tukio'], 'event')
    ],
    'trampolines': [
      Q(['What is the occasion?', 'Tukio ni la aina gani?'], ['e.g. birthday, school event or family day', 'mf. siku ya kuzaliwa, hafla ya shule au siku ya familia']),
      Q(['Age group / expected users', 'Umri / idadi ya watakaotumia'], ['e.g. children aged 6–12; about 20 users', 'mf. watoto wa miaka 6–12; takriban watu 20']),
      Q(['Event date and duration', 'Tarehe na muda wa tukio'], ['Choose the date and event start / finish times', 'Chagua tarehe na muda wa kuanza / kumaliza tukio'], 'event'),
    ],
    'go-kart-moving-cars': [
      Q(['What is the occasion?', 'Tukio ni la aina gani?'], ['e.g. birthday, school event or family day', 'mf. siku ya kuzaliwa, hafla ya shule au siku ya familia']),
      Q(['Participants and age group', 'Washiriki na umri wao'], ['e.g. 15 children aged 7–12', 'mf. watoto 15 wenye miaka 7–12']),
      Q(['Event date and duration', 'Tarehe na muda wa tukio'], ['Choose the date and service start / finish times', 'Chagua tarehe na muda wa kuanza / kumaliza huduma'], 'event'),
    ],
    'face-painting': [
      Q(['Approximate number of children', 'Idadi ya watoto kwa makadirio'], ['Number expected to participate', 'Idadi inayotarajiwa'], 'number'),
      Q(['Age group', 'Umri wa watoto'], ['e.g. under 5, 5–10 or mixed', 'mf. chini ya miaka 5, miaka 5–10 au umri tofauti']),
      Q(['Event date and service hours', 'Tarehe na muda wa huduma'], ['Choose the date and service start / finish times', 'Chagua tarehe na muda wa kuanza / kumaliza huduma'], 'event'),
    ],
    'costumed-characters': [
      Q(['Which character or costume would you prefer?', 'Unapendelea mhusika au vazi gani?'], ['e.g. superhero, clown or a specific character', 'mf. shujaa, mcheshi au mhusika maalum']),
      Q(['Age group of the audience', 'Umri wa hadhira'], ['e.g. toddlers, school children or mixed', 'mf. watoto wadogo, wa shule au umri tofauti']),
      Q(['Event date and appearance time', 'Tarehe ya tukio na muda wa kuonekana'], ['Choose the date and appearance start / finish times', 'Chagua tarehe na muda wa kuanza / kumaliza'], 'event'),
    ],
    'popcorn-live-kitchen': [
      Q(['Expected servings', 'Idadi ya mgao unaotarajiwa'], ['Approximate number of servings', 'Idadi ya mgao kwa makadirio'], 'number'),
      Q(['Event date and serving hours', 'Tarehe ya tukio na muda wa kutoa huduma'], ['Choose the date and service start / finish times', 'Chagua tarehe na muda wa kuanza / kumaliza huduma'], 'event'),
    ],
    'cotton-candy-live-kitchen': [
      Q(['Expected servings', 'Idadi ya mgao unaotarajiwa'], ['Approximate number of servings', 'Idadi ya mgao kwa makadirio'], 'number'),
      Q(['Event date and serving hours', 'Tarehe ya tukio na muda wa kutoa huduma'], ['Choose the date and service start / finish times', 'Chagua tarehe na muda wa kuanza / kumaliza huduma'], 'event'),
    ],
    'ice-cream-live-kitchen': [
      Q(['Expected servings', 'Idadi ya mgao unaotarajiwa'], ['Approximate number of servings', 'Idadi ya mgao kwa makadirio'], 'number'),
      Q(['Event date and serving hours', 'Tarehe ya tukio na muda wa kutoa huduma'], ['Choose the date and service start / finish times', 'Chagua tarehe na muda wa kuanza / kumaliza huduma'], 'event'),
    ],
    'tables-and-tablecloths': [
      Q(['Number of tables required', 'Idadi ya meza zinazohitajika'], ['Approximate quantity', 'Idadi kwa makadirio'], 'number'),
      Q(['Table sizes or preferred arrangement', 'Ukubwa wa meza au mpangilio unaopendelea'], ['e.g. round tables or banquet style', 'mf. meza za duara au mpangilio wa karamu']),
      Q(['Event / delivery and collection dates', 'Tarehe za tukio / kupeleka na kuchukua vifaa'], ['Choose the first and last dates needed', 'Chagua tarehe ya kwanza na ya mwisho ya matumizi'], 'date-range'),
    ],
    'mobile-toilets': [
      Q(['Number of toilet units required', 'Idadi ya vyoo vinavyohitajika'], ['Approximate quantity', 'Idadi kwa makadirio'], 'number'),
      Q(['Expected number of users', 'Idadi ya watumiaji wanaotarajiwa'], ['Approximate attendance / users', 'Idadi ya watumiaji kwa makadirio'], 'number'),
      Q(['Delivery date and hire period', 'Tarehe ya kupeleka na kipindi cha kukodisha'], ['Choose the delivery date and final hire date', 'Chagua tarehe ya kupeleka na tarehe ya mwisho ya kukodisha'], 'date-range'),
      Q(['Cleaning / servicing frequency', 'Marudio ya usafi / huduma'], ['e.g. daily, twice daily or not sure', 'mf. kila siku, mara mbili kwa siku au sijui'])
    ],
    'chair-rentals': [
      Q(['Number of chairs required', 'Idadi ya viti vinavyohitajika'], ['Approximate quantity', 'Idadi kwa makadirio'], 'number'),
      Q(['Event type / seating arrangement', 'Aina ya tukio / mpangilio wa viti'], ['e.g. theatre, classroom or banquet', 'mf. ukumbi wa maonyesho, darasa au karamu']),
      Q(['Delivery / collection dates', 'Tarehe za kupeleka / kuchukua vifaa'], ['Choose the first and last dates needed', 'Chagua tarehe za kuanza na kumaliza matumizi'], 'date-range'),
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
      Q(['Preferred date / hire period', 'Tarehe / kipindi cha kukodisha'], ['Choose the first and last hire dates', 'Chagua tarehe ya kuanza na kumaliza kukodisha'], 'date-range')
    ],
    'jumping-castles': [
      Q(['What kind of event are you planning?', 'Unaandaa tukio la aina gani?'], ['e.g. birthday, school event or family day', 'mf. siku ya kuzaliwa, hafla ya shule au familia']),
      Q(['Which activities or services interest you?', 'Ni michezo au huduma zipi zinakuvutia?'], ['List the activities you have in mind', 'Orodhesha shughuli unazofikiria']),
      Q(['Event date and duration', 'Tarehe na muda wa tukio'], ['Choose the date and event start / finish times', 'Chagua tarehe na muda wa kuanza / kumaliza tukio'], 'event'),
      Q(['Expected number of guests', 'Idadi ya wageni wanaotarajiwa'], ['Approximate attendance', 'Idadi ya wageni kwa makadirio'], 'number')
    ],
    'm-mobile': [
      Q(['What is the event or seating need?', 'Tukio au hitaji la viti ni lipi?'], ['e.g. wedding, meeting or ceremony', 'mf. harusi, kikao au sherehe']),
      Q(['Approximate number of chairs', 'Idadi ya viti kwa makadirio'], ['Number required', 'Idadi inayohitajika'], 'number'),
      Q(['Event date / hire period', 'Tarehe ya tukio / kipindi cha kukodisha'], ['Choose the first and last hire dates', 'Chagua tarehe ya kuanza na kumaliza kukodisha'], 'date-range')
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

  const calendarCopy = {
    en: {
      chooseDate: 'Choose a date',
      chooseRange: 'Choose a start and end date',
      chooseEnd: 'Now choose the end date',
      pickEvent: 'Choose your event date',
      smart: 'SMART CALENDAR',
      today: 'Today',
      start: 'Start time',
      finish: 'Finish time',
      pickTimes: 'Choose start and finish times to calculate the duration',
      duration: 'Duration',
      day: 'day',
      days: 'days',
      hour: 'hour',
      hours: 'hours',
      clear: 'Clear',
      close: 'Close calendar',
      open: 'Open calendar',
      weekdays: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']
    },
    sw: {
      chooseDate: 'Chagua tarehe',
      chooseRange: 'Chagua tarehe ya kuanza na kumaliza',
      chooseEnd: 'Sasa chagua tarehe ya mwisho',
      pickEvent: 'Chagua tarehe ya tukio',
      smart: 'KALENDA MAHIRI',
      today: 'Leo',
      start: 'Muda wa kuanza',
      finish: 'Muda wa kumaliza',
      pickTimes: 'Chagua muda wa kuanza na kumaliza ili kuhesabu muda wa huduma',
      duration: 'Muda',
      day: 'siku',
      days: 'siku',
      hour: 'saa',
      hours: 'saa',
      clear: 'Futa',
      close: 'Funga kalenda',
      open: 'Fungua kalenda',
      weekdays: ['Jmt', 'Jnn', 'Jtn', 'Alh', 'Iju', 'Jms', 'Jpl']
    }
  };

  function calendarLanguage() {
    return calendarCopy[language === 'sw' ? 'sw' : 'en'];
  }

  function localDateISO(date) {
    return date.getFullYear() + '-' +
      String(date.getMonth() + 1).padStart(2, '0') + '-' +
      String(date.getDate()).padStart(2, '0');
  }

  function parseLocalDate(iso) {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
    const parts = iso.split('-').map(Number);
    return new Date(parts[0], parts[1] - 1, parts[2], 12, 0, 0, 0);
  }

  function formatCalendarDate(iso) {
    const date = parseLocalDate(iso);
    if (!date) return '';
    return date.toLocaleDateString(language === 'sw' ? 'sw-TZ' : 'en-TZ', {
      day: 'numeric', month: 'short', year: 'numeric'
    });
  }

  function parseCalendarValue(value, type) {
    const parts = String(value || '').split('|');
    if (type === 'date-range') {
      return { start: parts[0] || '', end: parts[1] || '', startTime: '', endTime: '' };
    }
    if (type === 'event') {
      return { start: parts[0] || '', end: '', startTime: parts[1] || '', endTime: parts[2] || '' };
    }
    return { start: parts[0] || '', end: '', startTime: '', endTime: '' };
  }

  function calendarDurationText(minutes) {
    const copy = calendarLanguage();
    if (minutes <= 0) return '';
    const hours = Math.floor(minutes / 60);
    const remainder = minutes % 60;
    if (language === 'sw') {
      return (hours ? hours + ' saa' : '') +
        (hours && remainder ? ' ' : '') +
        (remainder ? remainder + ' dakika' : '');
    }
    if (!remainder) return hours + ' ' + (hours === 1 ? copy.hour : copy.hours);
    if (remainder === 30) return hours + '.5 ' + copy.hours;
    return (hours ? hours + 'h ' : '') + remainder + 'm';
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
    } else if (questionItem.type === 'date' || questionItem.type === 'date-range' || questionItem.type === 'event') {
      const type = questionItem.type;
      const copy = calendarLanguage();
      const initialLabel = type === 'date-range' ? copy.chooseRange : (type === 'event' ? copy.pickEvent : copy.chooseDate);
      const timeControls = type === 'event'
        ? '<div class="calendar-time-grid">' +
            '<div><label for="' + escapeHtml(inputId) + '-start">' + escapeHtml(copy.start) + '</label>' +
            '<input type="time" id="' + escapeHtml(inputId) + '-start" data-calendar-start-time></div>' +
            '<div><label for="' + escapeHtml(inputId) + '-finish">' + escapeHtml(copy.finish) + '</label>' +
            '<input type="time" id="' + escapeHtml(inputId) + '-finish" data-calendar-end-time></div>' +
          '</div>'
        : '';
      const hiddenAttributes = attributes.replace('id="' + escapeHtml(inputId) + '" ', '');
      control = '<div class="smart-calendar" data-calendar-root data-calendar-type="' + type + '">' +
        '<input type="hidden" ' + hiddenAttributes + ' data-quote-type="' + type + '">' +
        '<div class="calendar-selection-row">' +
          '<button type="button" class="calendar-trigger" id="' + escapeHtml(inputId) + '" data-calendar-toggle aria-expanded="false">' +
            '<span class="calendar-trigger-icon" aria-hidden="true">▦</span>' +
            '<span class="calendar-trigger-copy"><strong data-calendar-summary>' + escapeHtml(initialLabel) + '</strong>' +
            '<small data-calendar-subtitle>' + escapeHtml(copy.smart) + '</small></span>' +
            '<span class="calendar-trigger-arrow" aria-hidden="true">⌄</span>' +
          '</button>' +
          '<button type="button" class="calendar-clear" data-calendar-clear>' + escapeHtml(copy.clear) + '</button>' +
        '</div>' +
        '<div class="calendar-panel" data-calendar-panel hidden>' +
          '<div class="calendar-panel-heading"><span>' + escapeHtml(copy.smart) + '</span>' +
            '<div class="calendar-month-nav"><button type="button" data-calendar-prev aria-label="Previous month">‹</button>' +
            '<strong data-calendar-month-label></strong>' +
            '<button type="button" data-calendar-next aria-label="Next month">›</button></div>' +
          '</div>' +
          '<div class="calendar-weekdays" data-calendar-weekdays></div>' +
          '<div class="calendar-days" data-calendar-days></div>' +
          '<p class="calendar-instruction" data-calendar-instruction></p>' +
        '</div>' +
        timeControls +
        '<div class="calendar-duration" data-calendar-duration aria-live="polite"></div>' +
      '</div>';
    } else {
      const inputType = questionItem.type === 'number' ? 'number' : 'text';
      control = '<input type="' + inputType + '" ' + attributes +
        (inputType === 'number' ? ' min="0" step="1" inputmode="numeric"' : '') + '>';
    }
    return '<div class="field"><label for="' + escapeHtml(inputId) + '">' +
      escapeHtml(label) + '</label>' + control + '</div>';
  }

  function updateCalendarSummary(widget) {
    const type = widget.dataset.calendarType;
    const hidden = widget.querySelector('[data-quote-field]');
    const values = parseCalendarValue(hidden.value, type);
    const copy = calendarLanguage();
    const summary = widget.querySelector('[data-calendar-summary]');
    const subtitle = widget.querySelector('[data-calendar-subtitle]');
    const duration = widget.querySelector('[data-calendar-duration]');
    const instruction = widget.querySelector('[data-calendar-instruction]');
    const startTime = widget.querySelector('[data-calendar-start-time]');
    const endTime = widget.querySelector('[data-calendar-end-time]');

    if (startTime) startTime.value = values.startTime;
    if (endTime) endTime.value = values.endTime;

    if (type === 'date-range') {
      summary.textContent = values.start
        ? (formatCalendarDate(values.start) + (values.end ? ' – ' + formatCalendarDate(values.end) : ''))
        : copy.chooseRange;
      subtitle.textContent = values.end ? copy.smart : (values.start ? copy.chooseEnd : copy.smart);
      if (instruction) instruction.textContent = values.end ? '' : (values.start ? copy.chooseEnd : copy.chooseRange);
      if (duration) {
        if (values.start && values.end) {
          const first = parseLocalDate(values.start);
          const last = parseLocalDate(values.end);
          const days = Math.round((last.getTime() - first.getTime()) / 86400000) + 1;
          duration.textContent = copy.duration + ': ' + days + ' ' + (days === 1 ? copy.day : copy.days);
        } else {
          duration.textContent = values.start ? copy.chooseEnd : '';
        }
      }
    } else if (type === 'event') {
      summary.textContent = values.start ? formatCalendarDate(values.start) : copy.pickEvent;
      subtitle.textContent = values.start ? copy.smart : copy.smart;
      if (instruction) instruction.textContent = values.start ? '' : copy.pickEvent;
      if (duration) {
        if (values.startTime && values.endTime) {
          const startParts = values.startTime.split(':').map(Number);
          const endParts = values.endTime.split(':').map(Number);
          let minutes = (endParts[0] * 60 + endParts[1]) - (startParts[0] * 60 + startParts[1]);
          if (minutes <= 0) minutes += 1440;
          duration.textContent = copy.duration + ': ' + calendarDurationText(minutes);
        } else {
          duration.textContent = copy.pickTimes;
        }
      }
    } else {
      summary.textContent = values.start ? formatCalendarDate(values.start) : copy.chooseDate;
      subtitle.textContent = values.start ? copy.smart : copy.smart;
      if (instruction) instruction.textContent = values.start ? '' : copy.chooseDate;
      if (duration) duration.textContent = '';
    }
  }

  function renderCalendarMonth(widget) {
    const type = widget.dataset.calendarType;
    const hidden = widget.querySelector('[data-quote-field]');
    const values = parseCalendarValue(hidden.value, type);
    const copy = calendarLanguage();
    const monthLabel = widget.querySelector('[data-calendar-month-label]');
    const weekdays = widget.querySelector('[data-calendar-weekdays]');
    const daysGrid = widget.querySelector('[data-calendar-days]');
    const monthParts = (widget.dataset.calendarMonth || localDateISO(new Date()).slice(0, 7)).split('-').map(Number);
    const year = monthParts[0];
    const month = monthParts[1] - 1;
    const firstDay = new Date(year, month, 1).getDay();
    const offset = (firstDay + 6) % 7;
    const dayCount = new Date(year, month + 1, 0).getDate();
    const today = localDateISO(new Date());
    const currentMonth = today.slice(0, 7);

    monthLabel.textContent = new Date(year, month, 1).toLocaleDateString(language === 'sw' ? 'sw-TZ' : 'en-TZ', {
      month: 'long', year: 'numeric'
    });
    weekdays.innerHTML = copy.weekdays.map(function (day) {
      return '<span>' + escapeHtml(day) + '</span>';
    }).join('');

    let markup = '';
    for (let blank = 0; blank < offset; blank += 1) markup += '<span class="calendar-day-spacer" aria-hidden="true"></span>';
    for (let day = 1; day <= dayCount; day += 1) {
      const date = localDateISO(new Date(year, month, day));
      const disabled = date < today;
      const isStart = date === values.start;
      const isEnd = date === values.end;
      const inRange = type === 'date-range' && values.start && values.end && date > values.start && date < values.end;
      const classes = ['calendar-day'];
      if (isStart) classes.push('is-start');
      if (isEnd) classes.push('is-end');
      if (inRange) classes.push('is-in-range');
      if (date === today) classes.push('is-today');
      markup += '<button type="button" class="' + classes.join(' ') + '" data-calendar-day="' + date + '"' +
        (disabled ? ' disabled' : '') + ' aria-pressed="' + String(isStart || isEnd) + '">' + day + '</button>';
    }
    daysGrid.innerHTML = markup;

    const previous = widget.querySelector('[data-calendar-prev]');
    previous.disabled = (year + '-' + String(month + 1).padStart(2, '0')) <= currentMonth;
  }

  function initializeSmartCalendar(widget) {
    if (!widget || widget.dataset.calendarInitialized === 'true') return;
    widget.dataset.calendarInitialized = 'true';
    const type = widget.dataset.calendarType;
    const hidden = widget.querySelector('[data-quote-field]');
    const copy = calendarLanguage();
    const values = parseCalendarValue(hidden.value, type);
    widget.dataset.calendarMonth = (values.start || localDateISO(new Date())).slice(0, 7);

    const toggle = widget.querySelector('[data-calendar-toggle]');
    const panel = widget.querySelector('[data-calendar-panel]');
    const startTime = widget.querySelector('[data-calendar-start-time]');
    const endTime = widget.querySelector('[data-calendar-end-time]');

    toggle.addEventListener('click', function () {
      const opening = panel.hidden;
      panel.hidden = !opening;
      toggle.setAttribute('aria-expanded', String(opening));
      renderCalendarMonth(widget);
    });

    widget.querySelector('[data-calendar-prev]').addEventListener('click', function () {
      const parts = widget.dataset.calendarMonth.split('-').map(Number);
      const date = new Date(parts[0], parts[1] - 2, 1);
      widget.dataset.calendarMonth = localDateISO(date).slice(0, 7);
      renderCalendarMonth(widget);
    });
    widget.querySelector('[data-calendar-next]').addEventListener('click', function () {
      const parts = widget.dataset.calendarMonth.split('-').map(Number);
      const date = new Date(parts[0], parts[1], 1);
      widget.dataset.calendarMonth = localDateISO(date).slice(0, 7);
      renderCalendarMonth(widget);
    });

    widget.querySelector('[data-calendar-days]').addEventListener('click', function (event) {
      const dayButton = event.target.closest('[data-calendar-day]');
      if (!dayButton || dayButton.disabled) return;
      const selectedDate = dayButton.dataset.calendarDay;
      const values = parseCalendarValue(hidden.value, type);

      if (type === 'date-range') {
        if (!values.start || values.end) {
          values.start = selectedDate;
          values.end = '';
        } else if (selectedDate < values.start) {
          values.start = selectedDate;
          values.end = '';
        } else {
          values.end = selectedDate;
        }
        hidden.value = values.start + '|' + values.end;
        if (values.end) {
          panel.hidden = true;
          toggle.setAttribute('aria-expanded', 'false');
        }
      } else if (type === 'event') {
        values.start = selectedDate;
        hidden.value = values.start + '|' + (values.startTime || '') + '|' + (values.endTime || '');
        panel.hidden = true;
        toggle.setAttribute('aria-expanded', 'false');
      } else {
        hidden.value = selectedDate;
        panel.hidden = true;
        toggle.setAttribute('aria-expanded', 'false');
      }
      widget.dataset.calendarMonth = selectedDate.slice(0, 7);
      renderCalendarMonth(widget);
      updateCalendarSummary(widget);
    });

    widget.querySelector('[data-calendar-clear]').addEventListener('click', function () {
      hidden.value = '';
      if (startTime) startTime.value = '';
      if (endTime) endTime.value = '';
      widget.dataset.calendarMonth = localDateISO(new Date()).slice(0, 7);
      renderCalendarMonth(widget);
      updateCalendarSummary(widget);
    });

    [startTime, endTime].filter(Boolean).forEach(function (input) {
      input.addEventListener('change', function () {
        const values = parseCalendarValue(hidden.value, type);
        hidden.value = (values.start || '') + '|' +
          (startTime ? startTime.value : '') + '|' +
          (endTime ? endTime.value : '');
        updateCalendarSummary(widget);
      });
    });

    renderCalendarMonth(widget);
    updateCalendarSummary(widget);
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
    serviceRequirements.querySelectorAll('[data-calendar-root]').forEach(initializeSmartCalendar);
  }

  function formatRequirementValue(field) {
    const raw = String(field.value || '').trim();
    if (!raw) return '';
    const quoteType = field.dataset.quoteType;
    if (quoteType === 'date' || quoteType === 'date-range' || quoteType === 'event') {
      const values = parseCalendarValue(raw, quoteType);
      if (quoteType === 'date') return formatCalendarDate(values.start);
      if (quoteType === 'date-range') {
        if (!values.start) return '';
        if (!values.end) return formatCalendarDate(values.start) + ' (' + calendarLanguage().chooseEnd.toLowerCase() + ')';
        const first = parseLocalDate(values.start);
        const last = parseLocalDate(values.end);
        const days = Math.round((last.getTime() - first.getTime()) / 86400000) + 1;
        return formatCalendarDate(values.start) + ' – ' + formatCalendarDate(values.end) +
          ' (' + days + ' ' + (days === 1 ? calendarLanguage().day : calendarLanguage().days) + ')';
      }
      if (!values.start) return '';
      let result = formatCalendarDate(values.start);
      if (values.startTime || values.endTime) {
        result += ' · ' + (values.startTime || '—') + '–' + (values.endTime || '—');
        if (values.startTime && values.endTime) {
          const a = values.startTime.split(':').map(Number);
          const b = values.endTime.split(':').map(Number);
          let minutes = (b[0] * 60 + b[1]) - (a[0] * 60 + a[1]);
          if (minutes <= 0) minutes += 1440;
          result += ' (' + calendarDurationText(minutes) + ')';
        }
      }
      return result;
    }
    if (field.type === 'date') return formatCalendarDate(raw);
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
        const serviceBusiness = getBusinessName(item.businessId);
        return '*' + serviceBusiness + ' — ' + title + '*' + (answers.length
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
        '*Biashara zinazohusika:*',
        ...(getSelectedBusinessIds().length
          ? getSelectedBusinessIds().map(function (id) { return '• ' + getBusinessName(id); })
          : ['• ' + businessName]),
        ...(routedThroughGroup ? [getSelectedBusinessIds().length > 1
          ? '*Uelekezaji:* Ombi hili linahusisha biashara kadhaa za BM Group. Tafadhali elekeza kila huduma na maelezo yake kwa timu husika na uratibu majibu.'
          : '*Uelekezaji:* Tafadhali elekeza ombi hili kwa timu ya ' + businessName + '. Ujumbe umetumwa kupitia mawasiliano ya jumla ya BM Group.'] : []),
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
      '*Businesses / teams involved:*',
      ...(getSelectedBusinessIds().length
        ? getSelectedBusinessIds().map(function (id) { return '• ' + getBusinessName(id); })
        : ['• ' + businessName]),
      ...(routedThroughGroup ? [getSelectedBusinessIds().length > 1
        ? '*Routing note:* This request covers multiple BM Group businesses. Please forward each service and its requirements to the relevant team and coordinate the response.'
        : '*Routing note:* Please direct this request to the ' + businessName + ' team. It has been sent through BM Group’s general contact.'] : []),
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

  function buildOrderRegisterPayload(businessIds, message) {
    const customer = {
      name: (document.querySelector('#customer-name') || {}).value || '',
      phone: (document.querySelector('#customer-phone') || {}).value || '',
      email: (document.querySelector('#customer-email') || {}).value || ''
    };
    const services = Array.from(selected.values()).map(function (item) {
      return {
        business: getBusinessName(item.businessId),
        name: language === 'sw' ? (item.nameSw || item.nameEn) : item.nameEn,
        category: language === 'sw' ? (item.categorySw || item.categoryEn) : item.categoryEn
      };
    });
    const requirements = serviceRequirements
      ? Array.from(serviceRequirements.querySelectorAll('[data-quote-field]')).map(function (field) {
          const item = field.dataset.quoteGroupType === 'service'
            ? selected.get(field.dataset.quoteGroupId)
            : null;
          const answer = formatRequirementValue(field);
          if (!answer) return null;
          return {
            business: item ? getBusinessName(item.businessId) : getBusinessName(generalInquiryBusinessId),
            service: item ? (language === 'sw' ? (item.nameSw || item.nameEn) : item.nameEn) : 'General inquiry',
            label: field.dataset.quoteLabel || '',
            value: answer,
            type: field.dataset.quoteType || field.type || 'text'
          };
        }).filter(Boolean)
      : [];
    return {
      customer: customer,
      businesses: businessIds.map(getBusinessName),
      services: services,
      requirements: requirements,
      location: (document.querySelector('#request-location') || {}).value || '',
      additionalNotes: (document.querySelector('#request-notes') || {}).value || '',
      language: language,
      whatsappMessage: message,
      whatsappHandoff: 'Prepared — customer must still tap Send in WhatsApp',
      website: (document.querySelector('#company-website') || {}).value || ''
    };
  }

  function sendOrderRegisterRecord(payload) {
    const endpoint = String(document.body.dataset.orderRegisterUrl || '').trim();
    if (!endpoint) return false;
    if (!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec(?:\?.*)?$/.test(endpoint)) return false;

    try {
      const body = JSON.stringify(payload);
      const data = new Blob([body], { type: 'text/plain;charset=UTF-8' });
      if (navigator.sendBeacon && navigator.sendBeacon(endpoint, data)) return true;

      if (window.fetch) {
        window.fetch(endpoint, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
          body: body,
          keepalive: true
        }).catch(function () {
          /* WhatsApp remains available even if the optional register cannot be reached. */
        });
        return true;
      }
    } catch (error) {
      /* The optional register must never prevent the quotation from opening. */
    }
    return false;
  }

  if (quoteForm) {
    quoteForm.addEventListener('submit', function (event) {
      event.preventDefault();

      const businessIds = selected.size ? getSelectedBusinessIds() : (generalInquiryBusinessId ? [generalInquiryBusinessId] : []);
      if (!businessIds.length) {
        if (status) status.textContent = language === 'sw'
          ? 'Chagua angalau huduma moja au chagua biashara kwa swali la jumla.'
          : 'Select at least one service or choose a business for a general inquiry.';
        return;
      }

      const businessNames = businessIds.map(getBusinessName);
      if (businessNames.some(function (name) { return !name; })) {
        if (status) status.textContent = language === 'sw'
          ? 'Chagua biashara kabla ya kutuma ombi.'
          : 'Choose a business before sending your request.';
        return;
      }

      const groupDestination = (document.body.dataset.whatsapp || '').replace(/\D/g, '');
      const isValidNumber = function (number) { return number.length >= 8 && number.length <= 15; };
      const businessDestinations = businessIds.map(function (id) {
        const button = getBusinessButton(id);
        return button ? (button.dataset.businessWhatsapp || '').replace(/\D/g, '') : '';
      });
      const uniqueDestinations = Array.from(new Set(businessDestinations.filter(isValidNumber)));
      const oneBusiness = businessIds.length === 1;
      const hasDirectBusinessDestination = oneBusiness && uniqueDestinations.length === 1;
      // A combined request always goes to BM Group central contact for internal routing.
      const useGroupContact = !hasDirectBusinessDestination;
      const destination = hasDirectBusinessDestination ? uniqueDestinations[0] : groupDestination;
      const routedThroughGroup = useGroupContact && isValidNumber(groupDestination);
      const businessName = businessNames.join(' · ');
      const message = buildQuoteMessage(businessName, routedThroughGroup);
      sendOrderRegisterRecord(buildOrderRegisterPayload(businessIds, message));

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
