    // =========================================================================
    // 1. UNIFIED SVG ICONS & CINEMA POSTER ARTWORK (PINTEREST REFERENCE)
    // =========================================================================
    const SVG_ICONS = {
      ticket: '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/>',
      sparkles: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>',
      shieldCheck: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/>',
      mapPin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
      search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
      clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
      plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
      user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
      qrCode: '<rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/>',
      download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
      sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
      share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>',
      arrowLeft: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
      arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
      upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
      check: '<polyline points="20 6 9 17 4 12"/>',
      alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
      creditCard: '<rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/>',
      smartphone: '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
      chevronRight: '<path d="m9 18 6-6-6-6"/>',
      chevronDown: '<path d="m6 9 6 6 6-6"/>',
      x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
      lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
      camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
      film: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18"/><path d="M3 7.5h4"/><path d="M3 12h18"/><path d="M3 16.5h4"/><path d="M17 3v18"/><path d="M17 7.5h4"/><path d="M17 16.5h4"/>',
      star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="currentColor"/>'
    };

    function icon(name, cls = 'w-4 h-4') {
      const paths = SVG_ICONS[name] || SVG_ICONS.ticket;
      return `<svg class="${cls} shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
    }

    function renderAppLogo(cls = 'h-9 w-auto', isLightBg = false) {
      const toneCls = isLightBg ? 'brightness-0' : '';
      return `<img src="assets/logo.png" alt="ShowSwap logo" class="${cls} ${toneCls} object-contain shrink-0 select-none" />`;
    }

    const MOVIE_POSTER_THEMES = {
      vidaamuyarchi: {
        bg1: '#1E1B4B',
        bg2: '#090D16',
        glow: '#38BDF8',
        rating: '9.4',
        tagline: 'ACTION · THRILLER',
        motif: `
          <circle cx="88" cy="40" r="36" fill="#38BDF8" opacity="0.25"/>
          <circle cx="34" cy="34" r="22" fill="#E11D48" opacity="0.18"/>
          <path d="M0 104 L42 62 L64 78 L98 48 L120 72 L120 140 L0 140 Z" fill="#0F172A" opacity="0.9"/>
          <path d="M16 140 L54 88 L64 88 L88 140 Z" fill="#6366F1" opacity="0.5"/>
          <line x1="60" y1="92" x2="54" y2="138" stroke="#E0E7FF" stroke-width="2" stroke-dasharray="5 5"/>
        `
      },
      coolie: {
        bg1: '#5B0E18',
        bg2: '#0B0E17',
        glow: '#F59E0B',
        rating: '9.6',
        tagline: 'MASS · ACTION',
        motif: `
          <circle cx="60" cy="42" r="38" fill="#F59E0B" opacity="0.28"/>
          <path d="M0 96 H120 V140 H0 Z" fill="#090D16" opacity="0.82"/>
          <path d="M22 96 V46 L78 30 M78 30 V58 M44 96 V52 M86 96 L96 62 H114 V96" stroke="#FBBF24" stroke-width="3" fill="none" opacity="0.78"/>
          <rect x="14" y="84" width="38" height="14" rx="2" fill="#E11D48" opacity="0.82"/>
        `
      },
      'good bad ugly': {
        bg1: '#4C0519',
        bg2: '#0B0E17',
        glow: '#FBBF24',
        rating: '9.2',
        tagline: 'CRIME · COMEDY',
        motif: `
          <polygon points="60,12 108,128 12,128" fill="#E11D48" opacity="0.24"/>
          <circle cx="60" cy="54" r="24" stroke="#FBBF24" stroke-width="2.5" fill="#F59E0B" fill-opacity="0.22"/>
          <path d="M28 118 Q60 76 92 118" fill="#090D16" opacity="0.88"/>
          <rect x="20" y="20" width="80" height="4" rx="2" fill="#FDA4AF" opacity="0.55"/>
        `
      },
      retro: {
        bg1: '#064E3B',
        bg2: '#0B0E17',
        glow: '#FDE68A',
        rating: '9.1',
        tagline: 'ROMANCE · DRAMA',
        motif: `
          <circle cx="44" cy="52" r="22" stroke="#6EE7B7" stroke-width="3" fill="#10B981" fill-opacity="0.22"/>
          <circle cx="80" cy="46" r="16" stroke="#FDE68A" stroke-width="2.5" fill="#F59E0B" fill-opacity="0.18"/>
          <circle cx="44" cy="52" r="6" fill="#ECFDF5"/>
          <circle cx="80" cy="46" r="4.5" fill="#FEF3C7"/>
          <rect x="24" y="76" width="70" height="40" rx="6" fill="#0F172A" stroke="#34D399" stroke-width="1.5" opacity="0.9"/>
        `
      },
      'thug life': {
        bg1: '#3B0764',
        bg2: '#0B0E17',
        glow: '#F43F5E',
        rating: '9.5',
        tagline: 'GANGSTER · EPIC',
        motif: `
          <circle cx="60" cy="36" r="40" fill="#E11D48" opacity="0.26"/>
          <path d="M0 112 L18 76 L34 86 L50 56 L68 74 L86 48 L104 82 L120 70 V140 H0 Z" fill="#090D16" opacity="0.9"/>
          <line x1="16" y1="22" x2="104" y2="22" stroke="#F43F5E" stroke-width="2" opacity="0.6"/>
        `
      },
      chhaava: {
        bg1: '#7C2D12',
        bg2: '#0B0E17',
        glow: '#FB923C',
        rating: '9.3',
        tagline: 'HISTORICAL · EPIC',
        motif: `
          <circle cx="60" cy="44" r="34" fill="#EA580C" opacity="0.28"/>
          <path d="M10 120 L60 30 L110 120 Z" fill="#090D16" opacity="0.86"/>
          <line x1="60" y1="24" x2="60" y2="96" stroke="#FDBA74" stroke-width="2.5" opacity="0.7"/>
        `
      },
      'stree 2': {
        bg1: '#312E81',
        bg2: '#090D16',
        glow: '#A855F7',
        rating: '9.0',
        tagline: 'HORROR · COMEDY',
        motif: `
          <circle cx="60" cy="48" r="32" fill="#9333EA" opacity="0.28"/>
          <circle cx="60" cy="48" r="14" stroke="#E9D5FF" stroke-width="2" fill="none" opacity="0.7"/>
          <path d="M18 128 Q60 82 102 128" fill="#090D16" opacity="0.9"/>
        `
      },
      'pushpa 2': {
        bg1: '#7F1D1D',
        bg2: '#090D16',
        glow: '#F59E0B',
        rating: '9.2',
        tagline: 'PAN INDIA · MASS',
        motif: `
          <circle cx="60" cy="40" r="36" fill="#DC2626" opacity="0.28"/>
          <path d="M14 120 L46 56 L74 80 L106 42 L118 120 Z" fill="#090D16" opacity="0.88"/>
          <rect x="26" y="22" width="68" height="4" rx="2" fill="#FBBF24" opacity="0.65"/>
        `
      },
      'kalki 2898 ad': {
        bg1: '#0F172A',
        bg2: '#020617',
        glow: '#22D3EE',
        rating: '9.1',
        tagline: 'SCI-FI · EPIC',
        motif: `
          <circle cx="60" cy="44" r="34" fill="#06B6D4" opacity="0.26"/>
          <polygon points="60,18 98,96 22,96" stroke="#67E8F9" stroke-width="2" fill="#0F172A" fill-opacity="0.7"/>
        `
      },
      marco: {
        bg1: '#18181B',
        bg2: '#09090B',
        glow: '#EF4444',
        rating: '9.1',
        tagline: 'ACTION · NOIR',
        motif: `
          <circle cx="60" cy="44" r="34" fill="#EF4444" opacity="0.25"/>
          <path d="M18 118 L60 44 L102 118 Z" fill="#18181B" stroke="#F87171" stroke-width="1.5" opacity="0.8"/>
        `
      }
    };

    const MOVIE_POSTER_IMAGES = {
      'vidaamuyarchi': 'assets/posters/.webp',
      'coolie': 'assets/posters/.webp',
      'thug life': 'assets/posters/.webp',
      'good bad ugly': 'assets/posters/.webp',
      'retro': 'assets/posters/.webp'
    };

    function getPosterTheme(movieName) {
      const key = String(movieName || '').trim().toLowerCase();
      return (
        MOVIE_POSTER_THEMES[key] || {
          bg1: '#1E293B',
          bg2: '#0B0E17',
          glow: '#E11D48',
          rating: '9.0',
          tagline: 'CINEMA · U/A',
          motif: `
            <circle cx="60" cy="46" r="30" fill="#E11D48" opacity="0.25"/>
            <path d="M16 112 L60 44 L104 112 Z" fill="#6366F1" opacity="0.24"/>
          `
        }
      );
    }

    function renderMoviePosterSvg(movieName, uid = 'p') {
      const key = String(movieName || '').trim().toLowerCase();
      const posterSrc = MOVIE_POSTER_IMAGES[key];
      const theme = getPosterTheme(movieName);
      const gradId = `g_${uid}_${String(movieName).replace(/[^a-z0-9]/gi, '')}`;
      const fallbackSvg = `
        <svg viewBox="0 0 120 140" class="w-full h-full block" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="${gradId}" x1="0" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stop-color="${theme.bg1}"/>
              <stop offset="100%" stop-color="${theme.bg2}"/>
            </linearGradient>
          </defs>
          <rect width="120" height="140" fill="url(#${gradId})"/>
          ${theme.motif}
          <rect x="6" y="8" width="4" height="8" rx="1" fill="#FFFFFF" opacity="0.16"/>
          <rect x="6" y="22" width="4" height="8" rx="1" fill="#FFFFFF" opacity="0.16"/>
          <rect x="6" y="36" width="4" height="8" rx="1" fill="#FFFFFF" opacity="0.16"/>
          <rect x="110" y="8" width="4" height="8" rx="1" fill="#FFFFFF" opacity="0.16"/>
          <rect x="110" y="22" width="4" height="8" rx="1" fill="#FFFFFF" opacity="0.16"/>
          <rect x="110" y="36" width="4" height="8" rx="1" fill="#FFFFFF" opacity="0.16"/>
        </svg>
      `;
      if (!posterSrc) return fallbackSvg;
      return `
        <div class="relative w-full h-full">
          ${fallbackSvg}
          <img src="${posterSrc}" alt="${escapeHtml(movieName)} poster" width="160" height="240" loading="lazy" decoding="async" class="absolute inset-0 w-full h-full object-cover object-top block" onerror="this.remove()" />
        </div>
      `;
    }

    function renderCinemaBackdropSvg(movieName = 'Vidaamuyarchi') {
      const theme = getPosterTheme(movieName);
      return `
        <svg viewBox="0 0 390 844" class="w-full h-full block" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="passBg" x1="0.5" y1="0" x2="0.5" y2="1">
              <stop offset="0%" stop-color="${theme.bg1}"/>
              <stop offset="55%" stop-color="#0B0E17"/>
              <stop offset="100%" stop-color="#06080E"/>
            </linearGradient>
            <radialGradient id="passGlow" cx="0.5" cy="0.25" r="0.6">
              <stop offset="0%" stop-color="${theme.glow}" stop-opacity="0.32"/>
              <stop offset="55%" stop-color="#E11D48" stop-opacity="0.14"/>
              <stop offset="100%" stop-color="#0B0E17" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="390" height="844" fill="url(#passBg)"/>
          <rect width="390" height="844" fill="url(#passGlow)"/>
          <polygon points="195,0 380,440 10,440" fill="#FFFFFF" opacity="0.04"/>
        </svg>
      `;
    }

    // =========================================================================
    // 2. UTILITIES & PRE-LOADED TAMIL NADU INVENTORY
    // =========================================================================
    function escapeHtml(value) {
      return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function loadStoredGeminiKey() {
      try {
        return localStorage.getItem('showswap_gemini_api_key') || '';
      } catch (e) {
        return '';
      }
    }

    function saveStoredGeminiKey(key) {
      try {
        if (key) localStorage.setItem('showswap_gemini_api_key', key);
        else localStorage.removeItem('showswap_gemini_api_key');
      } catch (e) {}
    }

    const INITIAL_TICKETS = [
      {
        id: 'TKT-901',
        bookingId: 'BMS8841920',
        state: 'Tamil Nadu',
        city: 'Tiruppur',
        movie: 'Vidaamuyarchi',
        cert: 'U/A • Tamil',
        theater: 'Sri Sakthi Cinemas',
        screen: 'Screen 1',
        row: 'G',
        seats: 'G12, G13',
        seatCount: 2,
        dayTag: 'Today',
        showTime: 'Today, 7:00 PM',
        urgency: 'Starts in 1h 35m',
        urgentSoon: true,
        originalPrice: 190,
        sellerName: 'Karthik R.',
        sellerTransfers: 5,
        verifiedSeller: true,
        aiTrustScore: 98,
        aiSeatNote: 'Center-back acoustic sweet spot • 2 adjacent seats',
        status: 'AVAILABLE'
      },
      {
        id: 'TKT-902',
        bookingId: 'DST5510294',
        state: 'Tamil Nadu',
        city: 'Tiruppur',
        movie: 'Coolie',
        cert: 'U/A • Tamil',
        theater: 'Usha Multiplex',
        screen: 'Screen 2',
        row: 'E',
        seats: 'E8',
        seatCount: 1,
        dayTag: 'Today',
        showTime: 'Today, 9:45 PM',
        urgency: 'Starts in 4h 20m',
        urgentSoon: false,
        originalPrice: 190,
        sellerName: 'Pradeep S.',
        sellerTransfers: 2,
        verifiedSeller: true,
        aiTrustScore: 94,
        aiSeatNote: 'Mid-aisle solo seat • Easy entry & exit',
        status: 'AVAILABLE'
      },
      {
        id: 'TKT-903',
        bookingId: 'BMS7732018',
        state: 'Tamil Nadu',
        city: 'Coimbatore',
        movie: 'Good Bad Ugly',
        cert: 'U/A • Tamil',
        theater: 'KG Cinemas',
        screen: 'Screen 1',
        row: 'J',
        seats: 'J4, J5',
        seatCount: 2,
        dayTag: 'Today',
        showTime: 'Today, 6:45 PM',
        urgency: 'Starts in 1h 20m',
        urgentSoon: true,
        originalPrice: 190,
        sellerName: 'Aravind M.',
        sellerTransfers: 8,
        verifiedSeller: true,
        aiTrustScore: 99,
        aiSeatNote: 'Balcony-level elevation • Top-rated seller',
        status: 'AVAILABLE'
      },
      {
        id: 'TKT-904',
        bookingId: 'PVR4409182',
        state: 'Tamil Nadu',
        city: 'Coimbatore',
        movie: 'Retro',
        cert: 'U/A • Tamil',
        theater: 'Brookefields PVR',
        screen: 'Audi 3',
        row: 'H',
        seats: 'H10, H11',
        seatCount: 2,
        dayTag: 'Tomorrow',
        showTime: 'Tomorrow, 10:30 AM',
        urgency: 'Tomorrow Morning',
        urgentSoon: false,
        originalPrice: 250,
        sellerName: 'Divya K.',
        sellerTransfers: 0,
        verifiedSeller: false,
        aiTrustScore: 86,
        aiSeatNote: 'Premium recliner row • Escrow protected',
        status: 'AVAILABLE'
      },
      {
        id: 'TKT-905',
        bookingId: 'SPI6612093',
        state: 'Tamil Nadu',
        city: 'Chennai',
        movie: 'Thug Life',
        cert: 'U/A • Tamil',
        theater: 'Sathyam Cinemas',
        screen: 'Main Screen',
        row: 'K',
        seats: 'K14, K15',
        seatCount: 2,
        dayTag: 'Today',
        showTime: 'Today, 7:15 PM',
        urgency: 'Starts in 1h 50m',
        urgentSoon: true,
        originalPrice: 190,
        sellerName: 'Vignesh B.',
        sellerTransfers: 11,
        verifiedSeller: true,
        aiTrustScore: 99,
        aiSeatNote: 'Iconic Main Screen • Center balcony sightline',
        status: 'AVAILABLE'
      },
      {
        id: 'TKT-906',
        bookingId: 'BMS3390127',
        state: 'Tamil Nadu',
        city: 'Madurai',
        movie: 'Vidaamuyarchi',
        cert: 'U/A • Tamil',
        theater: 'Gopuram Cinemas',
        screen: 'Screen 1',
        row: 'F',
        seats: 'F6, F7',
        seatCount: 2,
        dayTag: 'Today',
        showTime: 'Today, 6:30 PM',
        urgency: 'Starts in 1h 05m',
        urgentSoon: true,
        originalPrice: 190,
        sellerName: 'Senthil N.',
        sellerTransfers: 3,
        verifiedSeller: true,
        aiTrustScore: 95,
        aiSeatNote: 'Middle row center • Starts soon discount',
        status: 'AVAILABLE'
      },
      {
        id: 'TKT-907',
        bookingId: 'PVR9104421',
        state: 'Maharashtra',
        city: 'Mumbai',
        movie: 'Chhaava',
        cert: 'U/A • Hindi',
        theater: 'PVR ICON Phoenix Palladium',
        screen: 'IMAX Laser',
        row: 'J',
        seats: 'J8, J9',
        seatCount: 2,
        dayTag: 'Today',
        showTime: 'Today, 8:15 PM',
        urgency: 'Starts in 2h 40m',
        urgentSoon: false,
        originalPrice: 380,
        sellerName: 'Rohan D.',
        sellerTransfers: 9,
        verifiedSeller: true,
        aiTrustScore: 98,
        aiSeatNote: 'Center IMAX sweet spot • Verified Mumbai seller',
        status: 'AVAILABLE'
      },
      {
        id: 'TKT-908',
        bookingId: 'BMS6620184',
        state: 'Delhi (NCT)',
        city: 'New Delhi',
        movie: 'Stree 2',
        cert: 'U/A • Hindi',
        theater: "PVR Director's Cut Ambience",
        screen: 'Audi 1',
        row: 'D',
        seats: 'D5, D6',
        seatCount: 2,
        dayTag: 'Today',
        showTime: 'Today, 7:30 PM',
        urgency: 'Starts in 1h 55m',
        urgentSoon: true,
        originalPrice: 320,
        sellerName: 'Ananya S.',
        sellerTransfers: 6,
        verifiedSeller: true,
        aiTrustScore: 97,
        aiSeatNote: 'Luxury lounge seating • Below-MRP escrow deal',
        status: 'AVAILABLE'
      },
      {
        id: 'TKT-909',
        bookingId: 'DST7840219',
        state: 'Karnataka',
        city: 'Bengaluru',
        movie: 'Pushpa 2',
        cert: 'U/A • Telugu / Hindi',
        theater: 'PVR Orion Mall',
        screen: '4DX Screen',
        row: 'H',
        seats: 'H12, H13',
        seatCount: 2,
        dayTag: 'Today',
        showTime: 'Today, 7:00 PM',
        urgency: 'Starts in 1h 25m',
        urgentSoon: true,
        originalPrice: 300,
        sellerName: 'Siddharth P.',
        sellerTransfers: 7,
        verifiedSeller: true,
        aiTrustScore: 96,
        aiSeatNote: 'Center 4DX row • Instant QR transfer',
        status: 'AVAILABLE'
      },
      {
        id: 'TKT-910',
        bookingId: 'BMS5120983',
        state: 'Telangana',
        city: 'Hyderabad',
        movie: 'Kalki 2898 AD',
        cert: 'U/A • Telugu',
        theater: 'AMB Cinemas',
        screen: 'Screen 1 Laser',
        row: 'L',
        seats: 'L10, L11',
        seatCount: 2,
        dayTag: 'Tomorrow',
        showTime: 'Tomorrow, 11:00 AM',
        urgency: 'Tomorrow Morning',
        urgentSoon: false,
        originalPrice: 295,
        sellerName: 'Sai Kiran T.',
        sellerTransfers: 12,
        verifiedSeller: true,
        aiTrustScore: 99,
        aiSeatNote: 'Dolby Atmos Screen 1 • Top-rated Hyderabad host',
        status: 'AVAILABLE'
      },
      {
        id: 'TKT-911',
        bookingId: 'BMS4019283',
        state: 'Kerala',
        city: 'Kochi',
        movie: 'Marco',
        cert: 'A • Malayalam',
        theater: 'PVR Lulu Mall',
        screen: 'P[XL] Screen',
        row: 'G',
        seats: 'G7',
        seatCount: 1,
        dayTag: 'Today',
        showTime: 'Today, 9:15 PM',
        urgency: 'Starts in 3h 45m',
        urgentSoon: false,
        originalPrice: 240,
        sellerName: 'Nikhil V.',
        sellerTransfers: 4,
        verifiedSeller: true,
        aiTrustScore: 95,
        aiSeatNote: 'Solo center seat • P[XL] large format',
        status: 'AVAILABLE'
      },
      {
        id: 'TKT-912',
        bookingId: 'INX2298410',
        state: 'West Bengal',
        city: 'Kolkata',
        movie: 'Pushpa 2',
        cert: 'U/A • Hindi',
        theater: 'INOX South City Mall',
        screen: 'Insignia 2',
        row: 'F',
        seats: 'F4, F5',
        seatCount: 2,
        dayTag: 'Today',
        showTime: 'Today, 6:50 PM',
        urgency: 'Starts in 1h 15m',
        urgentSoon: true,
        originalPrice: 260,
        sellerName: 'Subham R.',
        sellerTransfers: 5,
        verifiedSeller: true,
        aiTrustScore: 96,
        aiSeatNote: 'Prime center aisle • Urgent evening swap',
        status: 'AVAILABLE'
      },
      {
        id: 'TKT-913',
        bookingId: 'PVR3319402',
        state: 'Gujarat',
        city: 'Ahmedabad',
        movie: 'Stree 2',
        cert: 'U/A • Hindi',
        theater: 'PVR Acropolis',
        screen: 'Audi 2',
        row: 'E',
        seats: 'E9, E10',
        seatCount: 2,
        dayTag: 'Tomorrow',
        showTime: 'Tomorrow, 4:15 PM',
        urgency: 'Tomorrow Matinee',
        urgentSoon: false,
        originalPrice: 250,
        sellerName: 'Meet P.',
        sellerTransfers: 3,
        verifiedSeller: true,
        aiTrustScore: 94,
        aiSeatNote: 'Eye-level center pair • Escrow safe',
        status: 'AVAILABLE'
      },
      {
        id: 'TKT-914',
        bookingId: 'BMS8102934',
        state: 'Rajasthan',
        city: 'Jaipur',
        movie: 'Chhaava',
        cert: 'U/A • Hindi',
        theater: 'Raj Mandir Cinema',
        screen: 'Main Hall',
        row: 'M',
        seats: 'M14, M15',
        seatCount: 2,
        dayTag: 'Today',
        showTime: 'Today, 9:00 PM',
        urgency: 'Starts in 3h 30m',
        urgentSoon: false,
        originalPrice: 220,
        sellerName: 'Aarav R.',
        sellerTransfers: 6,
        verifiedSeller: true,
        aiTrustScore: 97,
        aiSeatNote: 'Heritage balcony seats • Iconic Jaipur hall',
        status: 'AVAILABLE'
      },
      {
        id: 'TKT-915',
        bookingId: 'PVR5590182',
        state: 'Chandigarh',
        city: 'Chandigarh',
        movie: 'Chhaava',
        cert: 'U/A • Hindi',
        theater: 'PVR Elante Mall',
        screen: 'Audi 4',
        row: 'H',
        seats: 'H5, H6',
        seatCount: 2,
        dayTag: 'Today',
        showTime: 'Today, 7:45 PM',
        urgency: 'Starts in 2h 15m',
        urgentSoon: false,
        originalPrice: 280,
        sellerName: 'Harpreet G.',
        sellerTransfers: 4,
        verifiedSeller: true,
        aiTrustScore: 95,
        aiSeatNote: 'Center row pair • Verified Elante pass',
        status: 'AVAILABLE'
      }
    ];

    const AI_PRESETS = [
      {
        label: 'BookMyShow · Tiruppur (₹190 × 2)',
        bookingId: 'BMS9920411',
        movie: 'Vidaamuyarchi',
        theater: 'Sri Sakthi Cinemas',
        state: 'Tamil Nadu',
        city: 'Tiruppur',
        screen: 'Screen 2',
        row: 'H',
        seats: 'H7, H8',
        seatCount: 2,
        showTime: 'Today, 9:30 PM',
        originalPrice: 190,
        fraudScore: 97,
        fraudFlags: ['QR boundary crisp & unedited', 'Valid BookMyShow BMS prefix', 'Zero duplicate hash match'],
        sourceTag: 'Demo Preset: BookMyShow'
      },
      {
        label: 'PVR ICON · Mumbai (₹380 × 2)',
        bookingId: 'DST4481029',
        movie: 'Chhaava',
        theater: 'PVR ICON Phoenix Palladium',
        state: 'Maharashtra',
        city: 'Mumbai',
        screen: 'IMAX Laser',
        row: 'F',
        seats: 'F11, F12',
        seatCount: 2,
        showTime: 'Today, 10:15 PM',
        originalPrice: 380,
        fraudScore: 96,
        fraudFlags: ['District DST metadata consistent', 'Uniform font kerning on seat block', 'Below-MRP cap verified'],
        sourceTag: 'Demo Preset: District App'
      },
      {
        label: 'AMB Cinemas · Hyderabad (₹295 × 1)',
        bookingId: 'SPI7721904',
        movie: 'Pushpa 2',
        theater: 'AMB Cinemas',
        state: 'Telangana',
        city: 'Hyderabad',
        screen: 'Screen 1 Laser',
        row: 'D',
        seats: 'D9',
        seatCount: 1,
        showTime: 'Today, 9:50 PM',
        originalPrice: 295,
        fraudScore: 98,
        fraudFlags: ['AMB Cinemas format verified', 'Clean QR quiet-zone margins', 'No prior listing collision'],
        sourceTag: 'Demo Preset: AMB Cinemas'
      }
    ];

    function calcPricing(originalPricePerTicket, seatCount = 1) {
      const p = Math.max(60, Number(originalPricePerTicket) || 190);
      const count = Math.max(1, Number(seatCount) || 1);
      const buyerUnit = p - 20;
      const commissionUnit = 20;
      const sellerUnit = p - 40;
      return {
        originalUnit: p,
        buyerUnit,
        commissionUnit,
        sellerUnit,
        originalTotal: p * count,
        buyerTotal: buyerUnit * count,
        commissionTotal: commissionUnit * count,
        sellerTotal: sellerUnit * count,
        savingsTotal: 20 * count
      };
    }

    const NATIONAL_THEATER_CHAINS = [
      'PVR Cinemas',
      'INOX Movies',
      'Cinépolis',
      'Miraj Cinemas',
      'Carnival Cinemas',
      'MovieMax Cinemas'
    ];

    const INDIA_LOCATION_DIRECTORY = [
      {
        state: 'Andhra Pradesh',
        cities: [
          { name: 'Visakhapatnam', theaters: ['INOX CMR Central', 'PVR Varun Beach', 'Jagadamba Theatre', 'Sangam Sarat'] },
          { name: 'Vijayawada', theaters: ['PVR Ripples Mall', 'INOX LEPL Centro', 'Capital Cinemas Trendset', 'Apsara Theatre'] },
          { name: 'Tirupati', theaters: ['PVR Tirupati', 'Sandhya Theatre', 'PGR Cinemas'] },
          { name: 'Guntur', theaters: ['CineSquare', 'Hollywood Bollywood Multiplex', 'Mythri Cinemas'] },
          { name: 'Rajahmundry', theaters: ['Geetha Apsara Multiplex', 'Swami Theatre', 'MYC Cinemas'] }
        ]
      },
      {
        state: 'Arunachal Pradesh',
        cities: [
          { name: 'Itanagar', theaters: ['Itanagar Cineplex', 'Ganga Cinema Hall'] },
          { name: 'Naharlagun', theaters: ['Naharlagun Multiplex', 'Donyi Polo Cinema'] }
        ]
      },
      {
        state: 'Assam',
        cities: [
          { name: 'Guwahati', theaters: ['PVR City Centre', 'INOX Aurus Mall', 'Cinépolis Central Mall', 'Anuradha Cineplex'] },
          { name: 'Dibrugarh', theaters: ['Galleria Cinemas', 'Jyoti Cinema'] },
          { name: 'Silchar', theaters: ['Gold Cinema Silchar', 'DevDoot Cinema'] },
          { name: 'Jorhat', theaters: ['INOX Jorhat', 'Eleye Cinema'] }
        ]
      },
      {
        state: 'Bihar',
        cities: [
          { name: 'Patna', theaters: ['Cinépolis P&M Mall', 'INOX City Centre', 'Mona Cinema', 'Regent Fun Cinema'] },
          { name: 'Gaya', theaters: ['APR Mall Cinema', 'Kisan Cinema Hall'] },
          { name: 'Muzaffarpur', theaters: ['Carnival Cinemas Grand Mall', 'Deepak Cinema'] },
          { name: 'Bhagalpur', theaters: ['Deep Prabha Cinema', 'Ajanta Talkies'] }
        ]
      },
      {
        state: 'Chhattisgarh',
        cities: [
          { name: 'Raipur', theaters: ['PVR Magneto Mall', 'INOX Ambuja City Centre', 'Cinépolis Colors Mall', 'Prabhat Talkies'] },
          { name: 'Bilaspur', theaters: ['PVR Rama Magneto', 'Glitz Cinemas'] },
          { name: 'Bhilai', theaters: ['PVR Surya Treasure Island', 'Mukta A2 Cinemas'] }
        ]
      },
      {
        state: 'Goa',
        cities: [
          { name: 'Panaji', theaters: ['INOX Panjim', 'Samrat Theatre'] },
          { name: 'Margao', theaters: ['INOX Osia Commercial', '1930 Vasco Cinema'] },
          { name: 'Porvorim', theaters: ['INOX Mall De Goa'] }
        ]
      },
      {
        state: 'Gujarat',
        cities: [
          { name: 'Ahmedabad', theaters: ['PVR Acropolis', 'Cinépolis AlphaOne', 'NY Cinemas', 'Rajhans Multiplex'] },
          { name: 'Surat', theaters: ['PVR RahulRaj Mall', 'INOX VR Surat', 'Rajhans Precia'] },
          { name: 'Vadodara', theaters: ['INOX Taksh Galaxy', 'PVR Eva Mall', 'Cinépolis Inorbit'] },
          { name: 'Rajkot', theaters: ['INOX Reliance Mall', 'Cosmoplex Cinema', 'R World Big Cinemas'] },
          { name: 'Gandhinagar', theaters: ['City Pulse Multiplex', 'PVR Infocity'] }
        ]
      },
      {
        state: 'Haryana',
        cities: [
          { name: 'Gurugram', theaters: ['PVR Ambience Mall', "PVR Director's Cut", 'INOX Ardee Mall', 'Cinépolis Airia'] },
          { name: 'Faridabad', theaters: ['PVR Crown Interiorz', 'INOX EF3 Mall', 'SRS Cinemas'] },
          { name: 'Panipat', theaters: ['PVR Mittal Mega Mall', 'Fun Cinemas'] },
          { name: 'Karnal', theaters: ['MovieTime Super Mall', 'Novelty Cinema'] }
        ]
      },
      {
        state: 'Himachal Pradesh',
        cities: [
          { name: 'Shimla', theaters: ['Shahi Theatre', 'Ritz Cineplex'] },
          { name: 'Dharamshala', theaters: ['Maximus Mall Cinema', 'Himalayan Cineplex'] },
          { name: 'Solan', theaters: ['Wave Cinemas Solan', 'Laxmi Talkies'] }
        ]
      },
      {
        state: 'Jharkhand',
        cities: [
          { name: 'Ranchi', theaters: ['PVR Nucleus Mall', 'SRS Cinemas', 'Sujata Picture Palace', 'Fun Cinemas Spring City'] },
          { name: 'Jamshedpur', theaters: ['PVR P&M Hi-Tech Mall', 'Payal Cinema'] },
          { name: 'Dhanbad', theaters: ['INOX Ozone Galleria', 'Deshbandhu Cinema'] }
        ]
      },
      {
        state: 'Karnataka',
        cities: [
          { name: 'Bengaluru', theaters: ['PVR Orion Mall', 'INOX Garuda Mall', 'Cinépolis Royal Meenakshi', 'Urvashi Cinema', 'PVR Forum Rex'] },
          { name: 'Mysuru', theaters: ['PVR Garuda Mall Mysuru', 'INOX Mall of Mysore', 'DRC Cinemas'] },
          { name: 'Mangaluru', theaters: ['PVR Forum Fiza', 'Cinépolis City Centre', 'Bharat Cinemas'] },
          { name: 'Hubballi', theaters: ['PVR Urban Oasis', 'Cinépolis Gokul Road'] },
          { name: 'Belagavi', theaters: ['INOX Chandan', 'Swaroop Nartaki'] }
        ]
      },
      {
        state: 'Kerala',
        cities: [
          { name: 'Kochi', theaters: ['PVR Lulu Mall', 'Cinépolis Centre Square', 'Shenoys Theatre', 'Vanitha Vineetha'] },
          { name: 'Thiruvananthapuram', theaters: ['PVR Kripa', 'Aries Plex SL Cinemas', 'New Theatre'] },
          { name: 'Kozhikode', theaters: ['Cinépolis Focus Mall', 'Crown Theatre', 'Apsara Theatre'] },
          { name: 'Thrissur', theaters: ['INOX Sobha City', 'Ragam Theatre', 'Jos Theatre'] }
        ]
      },
      {
        state: 'Madhya Pradesh',
        cities: [
          { name: 'Indore', theaters: ['PVR Treasure Island', 'INOX C21 Mall', 'Cinépolis Citadel', 'Kastur Talkies'] },
          { name: 'Bhopal', theaters: ['PVR Aura Mall', 'Cinépolis DB City', 'Bharat Talkies'] },
          { name: 'Gwalior', theaters: ['INOX DB Mall', 'Fun Cinemas'] },
          { name: 'Jabalpur', theaters: ['MovieMagic South Avenue', 'Samdariya Multiplex'] }
        ]
      },
      {
        state: 'Maharashtra',
        cities: [
          { name: 'Mumbai', theaters: ['PVR ICON Phoenix Palladium', 'INOX Nariman Point', 'Cinépolis Andheri', 'Gaiety Galaxy', 'Liberty Cinema'] },
          { name: 'Pune', theaters: ['Cinépolis Nexus Westend', 'PVR Pavilion Mall', 'INOX Bund Garden', 'City Pride Kothrud'] },
          { name: 'Nagpur', theaters: ['INOX Jaswant Tuli', 'Cinépolis VR Nagpur', 'Liberty Multiplex'] },
          { name: 'Nashik', theaters: ['PVR City Centre', 'INOX Regimental Plaza', 'Vijay Mamta Cinema'] },
          { name: 'Thane', theaters: ['Cinépolis Viviana Mall', 'INOX Korum Mall'] },
          { name: 'Navi Mumbai', theaters: ['INOX Inorbit Vashi', 'Cinépolis Seawoods Grand Central'] }
        ]
      },
      {
        state: 'Manipur',
        cities: [
          { name: 'Imphal', theaters: ['Friends Talkies', 'Usha Cinema', 'MFDC Auditorium'] }
        ]
      },
      {
        state: 'Meghalaya',
        cities: [
          { name: 'Shillong', theaters: ['Gold Cinema Shillong', 'Bijou Cinema', 'Anjalee Cinema'] }
        ]
      },
      {
        state: 'Mizoram',
        cities: [
          { name: 'Aizawl', theaters: ['Aizawl Cinema Hall', 'Zonet Cineplex'] }
        ]
      },
      {
        state: 'Nagaland',
        cities: [
          { name: 'Dimapur', theaters: ['Hillstar Digital Cinema', 'Eros Cinema'] },
          { name: 'Kohima', theaters: ['Kohima Cineplex'] }
        ]
      },
      {
        state: 'Odisha',
        cities: [
          { name: 'Bhubaneswar', theaters: ['INOX Esplanade One', 'Cinépolis Esplanade', 'Maharaja Picture Palace', 'Stutee Cineplex'] },
          { name: 'Cuttack', theaters: ['INOX SGBL Square', 'Brindaban Talkies'] },
          { name: 'Rourkela', theaters: ['PVR Plutone Mall', 'Deepak Cinema'] }
        ]
      },
      {
        state: 'Punjab',
        cities: [
          { name: 'Ludhiana', theaters: ['PVR Silver Arc', 'Cinépolis MBD Neopolis', 'Wave Cinemas'] },
          { name: 'Amritsar', theaters: ['PVR SCT Mall', 'INOX Trillium Mall', 'Cinépolis Nexus'] },
          { name: 'Jalandhar', theaters: ['PVR MBD Mall', 'PVR Curo High Street'] },
          { name: 'Mohali', theaters: ['PVR VR Punjab', 'PVR Walk Mall'] }
        ]
      },
      {
        state: 'Rajasthan',
        cities: [
          { name: 'Jaipur', theaters: ['Raj Mandir Cinema', 'PVR Mall of Jaipur', 'INOX GT Central', 'Cinépolis World Trade Park'] },
          { name: 'Udaipur', theaters: ['PVR Celebration Mall', 'INOX Lake City Mall', 'Ashoka Cinema'] },
          { name: 'Jodhpur', theaters: ['INOX Ansal Royal Plaza', 'Miraj Bioscope', 'Kohinoor Cinema'] },
          { name: 'Kota', theaters: ['INOX City Mall', 'Cinépolis Ahinsa Circle'] }
        ]
      },
      {
        state: 'Sikkim',
        cities: [
          { name: 'Gangtok', theaters: ['Vajra World Cinema', 'Denzong Cinema'] }
        ]
      },
      {
        state: 'Tamil Nadu',
        cities: [
          { name: 'Chennai', theaters: ['Sathyam Cinemas', 'PVR Palazzo Nexus', 'AGS Cinemas T. Nagar', 'Rohini Silver Screens', 'Escape Cinemas'] },
          { name: 'Coimbatore', theaters: ['KG Cinemas', 'Brookefields PVR', 'INOX Prozone Mall', 'Karpagam Theatres'] },
          { name: 'Tiruppur', theaters: ['Sri Sakthi Cinemas', 'Usha Multiplex', 'Srinivasa Theatre', 'Diamond Theatre'] },
          { name: 'Madurai', theaters: ['Gopuram Cinemas', 'Vetri Cinemas', 'INOX Vishal De Mall', 'Thangam Theatre'] },
          { name: 'Trichy', theaters: ['LA Cinema', 'Ramba Urvasi', 'Sona Mina Theatre'] },
          { name: 'Salem', theaters: ['ARR S Multiplex', 'INOX Reliance Mall', 'Kailash Prakash'] },
          { name: 'Erode', theaters: ['Abirami Mega Mall', 'Annamalai Theatre', 'Sri Lakshmi Theatre'] },
          { name: 'Vellore', theaters: ['PVR Velocity', 'Apsara Theatre', 'Alankar Cinemas'] }
        ]
      },
      {
        state: 'Telangana',
        cities: [
          { name: 'Hyderabad', theaters: ['AMB Cinemas', 'Prasads Multiplex', 'PVR Next Galleria', 'INOX GVK One', 'Sudarshan 35mm'] },
          { name: 'Warangal', theaters: ['Asian Sridevi Multiplex', 'PVR Warangal'] },
          { name: 'Nizamabad', theaters: ['Asian Vijay Multiplex', 'Lalitha Mahal'] }
        ]
      },
      {
        state: 'Tripura',
        cities: [
          { name: 'Agartala', theaters: ['Rupasi Cinema', 'Balaka Cinema', 'City Centre Cineplex'] }
        ]
      },
      {
        state: 'Uttar Pradesh',
        cities: [
          { name: 'Lucknow', theaters: ['PVR Lulu Lucknow', 'INOX Riverside Mall', 'Cinépolis One Awadh', 'Novelty Lalbagh'] },
          { name: 'Noida', theaters: ['PVR Superplex Logix', 'Wave Cinemas Sector 18', 'INOX Gaur City'] },
          { name: 'Kanpur', theaters: ['INOX Z Square', 'PVR Deep', 'Rave 3'] },
          { name: 'Varanasi', theaters: ['INOX JHV Mall', 'IP Vijaya Multiplex', 'PVR IP Sigra'] },
          { name: 'Agra', theaters: ['TDI Mall Cinemas', 'Sarv SRK Mall', 'Shree Talkies'] },
          { name: 'Prayagraj', theaters: ['PVR Vinayak City Centre', 'Payal Cinema'] }
        ]
      },
      {
        state: 'Uttarakhand',
        cities: [
          { name: 'Dehradun', theaters: ['PVR Pacific Mall', 'PVR Centrio', 'SilverCity Multiplex'] },
          { name: 'Haridwar', theaters: ['Wave Cinemas Pentagon Mall', 'Ganga Talkies'] },
          { name: 'Haldwani', theaters: ['Walkway Mall Cinemas', 'Lakshmi Talkies'] }
        ]
      },
      {
        state: 'West Bengal',
        cities: [
          { name: 'Kolkata', theaters: ['INOX South City Mall', 'INOX Quest Mall', 'PVR Mani Square', 'Nandan', 'Priya Cinema'] },
          { name: 'Siliguri', theaters: ['INOX City Centre', 'Carnival Vega Circle', 'Vishal Cinema'] },
          { name: 'Howrah', theaters: ['INOX Forum Rangoli', 'Avani Riverside Cinemas'] },
          { name: 'Durgapur', theaters: ['INOX Junction Mall', 'Cinépolis Dreamplex'] }
        ]
      },
      {
        state: 'Andaman & Nicobar Islands',
        cities: [
          { name: 'Port Blair', theaters: ['Anand Paradise Cinema', 'Diviyum Manor'] }
        ]
      },
      {
        state: 'Chandigarh',
        cities: [
          { name: 'Chandigarh', theaters: ['PVR Elante Mall', 'PVR Centra', 'Piccadily Square', 'Neelam Cinema'] }
        ]
      },
      {
        state: 'Dadra & Nagar Haveli and Daman & Diu',
        cities: [
          { name: 'Daman', theaters: ['Miraj Cinemas Daman', 'Rajhans Cinema'] },
          { name: 'Silvassa', theaters: ['Rajhans Cinemas Silvassa', 'Carnival Silvassa'] }
        ]
      },
      {
        state: 'Delhi (NCT)',
        cities: [
          { name: 'New Delhi', theaters: ["PVR Director's Cut Ambience", 'PVR Plaza Connaught Place', 'PVR Select Citywalk', 'Delite Cinema', 'Liberty Cinema'] },
          { name: 'Delhi', theaters: ['PVR Priya Vasant Vihar', 'INOX Nehru Place', 'Cinépolis Janakpuri', 'PVR Vegas Dwarka'] }
        ]
      },
      {
        state: 'Jammu & Kashmir',
        cities: [
          { name: 'Srinagar', theaters: ['INOX Shivpora Srinagar', 'Broadway Cinema'] },
          { name: 'Jammu', theaters: ['PVR KC Cineplex', 'Wave Cinemas Jammu', 'Apsara Theatre'] }
        ]
      },
      {
        state: 'Ladakh',
        cities: [
          { name: 'Leh', theaters: ['PictureTime Leh', 'Sindhu Sanskriti Cinema'] }
        ]
      },
      {
        state: 'Lakshadweep',
        cities: [
          { name: 'Kavaratti', theaters: ['Kavaratti Community Cinema'] }
        ]
      },
      {
        state: 'Puducherry',
        cities: [
          { name: 'Puducherry', theaters: ['PVR Providence Mall', 'Jeeva Rukmani Cinemas', 'Rathna Theatre'] }
        ]
      }
    ];

    function getStateOptions() {
      const base = INDIA_LOCATION_DIRECTORY.map((entry) => entry.state);
      const fromTickets = appState.tickets.map((t) => t.state).filter(Boolean);
      return [...new Set([...base, ...fromTickets])];
    }

    function findStateForCity(cityName) {
      const target = String(cityName || '').trim().toLowerCase();
      if (!target) return '';
      for (const entry of INDIA_LOCATION_DIRECTORY) {
        if (entry.cities.some((c) => c.name.toLowerCase() === target)) {
          return entry.state;
        }
      }
      const ticketMatch = appState.tickets.find((t) => (t.city || '').toLowerCase() === target && t.state);
      return ticketMatch ? ticketMatch.state : '';
    }

    function getCitiesForState(stateName = 'All') {
      const list = [];
      if (!stateName || stateName === 'All') {
        for (const entry of INDIA_LOCATION_DIRECTORY) {
          for (const c of entry.cities) list.push(c.name);
        }
        for (const t of appState.tickets) {
          if (t.city) list.push(t.city);
        }
      } else {
        const entry = INDIA_LOCATION_DIRECTORY.find((item) => item.state === stateName);
        if (entry) {
          for (const c of entry.cities) list.push(c.name);
        }
        for (const t of appState.tickets) {
          if (t.state === stateName && t.city) list.push(t.city);
        }
      }
      return [...new Set(list)];
    }

    const CITY_ALIASES = {
      Bengaluru: ['bangalore', 'blr'],
      Mysuru: ['mysore'],
      Mangaluru: ['mangalore'],
      Hubballi: ['hubli'],
      Belagavi: ['belgaum'],
      Mumbai: ['bombay'],
      Kolkata: ['calcutta'],
      Chennai: ['madras'],
      Thiruvananthapuram: ['trivandrum'],
      Kochi: ['cochin'],
      Kozhikode: ['calicut'],
      Vadodara: ['baroda'],
      Gurugram: ['gurgaon'],
      Prayagraj: ['allahabad'],
      Visakhapatnam: ['vizag', 'waltair'],
      Puducherry: ['pondicherry'],
      Trichy: ['tiruchirappalli', 'tiruchi'],
      Varanasi: ['banaras', 'benares']
    };

    function cityMatchesQuery(cityName, query) {
      const q = String(query || '').trim().toLowerCase();
      if (!q) return true;
      if (String(cityName || '').toLowerCase().includes(q)) return true;
      const aliases = CITY_ALIASES[cityName] || [];
      return aliases.some((a) => a.includes(q) || q.includes(a));
    }

    function getCityOptions() {
      return getCitiesForState('All');
    }

    function getTheatersForCity(cityName, stateName = '') {
      const target = String(cityName || '').trim().toLowerCase();
      const collected = [];
      for (const entry of INDIA_LOCATION_DIRECTORY) {
        if (stateName && entry.state !== stateName) continue;
        for (const c of entry.cities) {
          if (!target || c.name.toLowerCase() === target) {
            collected.push(...c.theaters);
          }
        }
      }
      for (const t of appState.tickets) {
        if (t.theater && (!target || (t.city || '').toLowerCase() === target)) {
          collected.push(t.theater);
        }
      }
      collected.push(...NATIONAL_THEATER_CHAINS);
      return [...new Set(collected)];
    }

    function renderLocationPickerButton({ kind, target, id = '', labelId = '', selectedValue, placeholder = 'Select' }) {
      const hiddenInput = id
        ? `<input type="hidden" id="${id}" value="${escapeHtml(selectedValue)}" />`
        : '';
      const spanIdAttr = labelId ? `id="${labelId}"` : '';
      return `
        ${hiddenInput}
        <button
          type="button"
          onclick="openLocationPickerModal('${kind}', '${target}')"
          class="w-full mt-1 h-10 px-3 rounded-xl border border-slate-200 bg-[#F6F7FB] text-xs font-semibold text-[#0D1117] flex items-center justify-between gap-2 focus:outline-none focus:ring-2 focus:ring-rose-500 cursor-pointer"
        >
          <span ${spanIdAttr} class="truncate">${escapeHtml(selectedValue || placeholder)}</span>
          ${icon('chevronDown', 'w-3.5 h-3.5 text-slate-500')}
        </button>
      `;
    }

    function getPickerTitle(kind) {
      if (kind === 'state') return 'Select State / UT';
      if (kind === 'theater') return 'Select Theater / Cinema';
      return 'Select City';
    }

    function getPickerItems(kind, target) {
      const available = appState.tickets.filter((t) => t.status === 'AVAILABLE');
      if (kind === 'state') {
        const items = getStateOptions().map((s) => ({
          id: s,
          label: s,
          meta: available.filter((t) => t.state === s).length
        }));
        if (target === 'feed') {
          items.unshift({ id: 'All', label: 'All States (Pan-India)', meta: available.length });
        }
        return items;
      }

      if (kind === 'city') {
        let activeState = 'All';
        if (target === 'feed') activeState = appState.selectedState;
        else if (target === 'sell') activeState = appState.sellForm.state;
        else if (target === 'profile') activeState = document.getElementById('profStateInput')?.value || appState.userProfile.state;

        const items = getCitiesForState(activeState).map((c) => ({
          id: c,
          label: c,
          sub: target === 'feed' && activeState === 'All' ? findStateForCity(c) : '',
          meta: available.filter((t) => t.city === c).length
        }));
        if (target === 'feed') {
          const stateCount = activeState === 'All' ? available.length : available.filter((t) => t.state === activeState).length;
          items.unshift({ id: 'All', label: activeState === 'All' ? 'All Cities' : `All in ${activeState}`, meta: stateCount });
        }
        return items;
      }

      const city = appState.sellForm.city;
      const state = appState.sellForm.state;
      return getTheatersForCity(city, state).map((th) => ({
        id: th,
        label: th,
        meta: 0
      }));
    }

    function buildLocationPickerListHtml(kind, target, selectedValue, query = '') {
      const rawQuery = (query || '').trim();
      const q = rawQuery.toLowerCase();
      const allItems = getPickerItems(kind, target);
      const filtered = allItems.filter(
        (item) =>
          !q ||
          item.label.toLowerCase().includes(q) ||
          (kind === 'city' && cityMatchesQuery(item.label, q)) ||
          (item.sub && item.sub.toLowerCase().includes(q))
      );

      const allowCustom = target !== 'feed' && rawQuery.length >= 2 && !allItems.some((item) => item.label.toLowerCase() === q);
      const customHtml = allowCustom
        ? `
          <button
            type="button"
            data-value="${escapeHtml(rawQuery)}"
            onclick="selectLocationFromModal('${kind}', '${target}', this.dataset.value)"
            class="w-full h-11 px-3.5 rounded-xl flex items-center justify-between text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 transition cursor-pointer"
          >
            <span class="inline-flex items-center gap-2 truncate">
              ${icon('plus', 'w-3.5 h-3.5')}
              <span class="truncate">Use "${escapeHtml(rawQuery)}"</span>
            </span>
            <span class="text-[10px] font-bold uppercase shrink-0">Custom</span>
          </button>
        `
        : '';

      if (!filtered.length && !customHtml) {
        return `<div class="py-6 text-center text-xs text-slate-500">No match for "${escapeHtml(rawQuery)}"</div>`;
      }

      const listHtml = filtered
        .map((item) => {
          const active = item.id === selectedValue;
          return `
            <button
              type="button"
              data-value="${escapeHtml(item.id)}"
              onclick="selectLocationFromModal('${kind}', '${target}', this.dataset.value)"
              class="w-full min-h-[44px] py-2 px-3.5 rounded-xl flex items-center justify-between gap-2 text-xs font-semibold transition cursor-pointer ${
                active
                  ? 'bg-rose-50 text-[#E11D48] border border-rose-200'
                  : 'bg-[#F6F7FB] text-[#0D1117] hover:bg-slate-100 border border-transparent'
              }"
            >
              <span class="inline-flex items-center gap-2 min-w-0">
                ${icon(kind === 'theater' ? 'film' : 'mapPin', `w-3.5 h-3.5 shrink-0 ${active ? 'text-[#E11D48]' : 'text-slate-400'}`)}
                <span class="truncate">${escapeHtml(item.label)}</span>
                ${item.sub ? `<span class="text-[10px] font-medium text-slate-400 shrink-0">${escapeHtml(item.sub)}</span>` : ''}
              </span>
              <span class="inline-flex items-center gap-1.5 shrink-0">
                ${target === 'feed' && item.meta > 0 ? `<span class="px-1.5 py-0.5 rounded-full text-[10px] tabular-nums ${active ? 'bg-rose-100 text-[#E11D48]' : 'bg-white text-slate-500'}">${item.meta}</span>` : ''}
                ${active ? icon('check', 'w-4 h-4 text-[#E11D48]') : ''}
              </span>
            </button>
          `;
        })
        .join('');

      return `${listHtml}${customHtml}`;
    }

    function openLocationPickerModal(kind, target) {
      let selectedValue = '';
      if (target === 'feed') {
        selectedValue = kind === 'state' ? appState.selectedState : appState.selectedCity;
      } else if (target === 'profile') {
        selectedValue =
          kind === 'state'
            ? document.getElementById('profStateInput')?.value || appState.userProfile.state
            : document.getElementById('profCityInput')?.value || appState.userProfile.city;
      } else {
        selectedValue = appState.sellForm[kind];
      }

      const placeholderText =
        kind === 'state'
          ? 'Search any Indian state or UT...'
          : kind === 'theater'
          ? 'Search theater or type custom name...'
          : target === 'feed'
          ? 'Search city...'
          : 'Search city or type town name...';

      openModal(`
        <div class="space-y-3">
          <div class="flex items-center justify-between">
            <h3 class="text-sm font-bold text-[#0D1117]">${getPickerTitle(kind)}</h3>
            <button type="button" onclick="closeModal()" class="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center cursor-pointer">${icon('x', 'w-4 h-4')}</button>
          </div>
          <div class="flex items-center gap-2 h-10 rounded-xl bg-[#F6F7FB] border border-slate-200 px-3 focus-within:ring-2 focus-within:ring-rose-500">
            <span class="text-slate-400">${icon('search', 'w-4 h-4')}</span>
            <input
              type="text"
              data-selected="${escapeHtml(selectedValue)}"
              oninput="document.getElementById('locationPickerList').innerHTML = buildLocationPickerListHtml('${kind}', '${target}', this.dataset.selected, this.value)"
              placeholder="${placeholderText}"
              class="flex-1 bg-transparent text-xs font-medium text-[#0D1117] placeholder:text-slate-400 focus:outline-none min-w-0"
            />
          </div>
          <div id="locationPickerList" class="space-y-1.5 max-h-64 overflow-y-auto no-scrollbar">
            ${buildLocationPickerListHtml(kind, target, selectedValue)}
          </div>
        </div>
      `);
    }

    function selectLocationFromModal(kind, target, value) {
      if (target === 'feed') {
        appState.aiSearchResult = null;
        if (kind === 'state') {
          selectState(value);
        } else {
          selectCity(value);
        }
        closeModal();
        return;
      }

      if (target === 'profile') {
        if (kind === 'state') {
          const stateHidden = document.getElementById('profStateInput');
          const stateLbl = document.getElementById('profStateLabel');
          if (stateHidden) stateHidden.value = value;
          if (stateLbl) stateLbl.textContent = value;

          const stateCities = getCitiesForState(value);
          const currentCity = document.getElementById('profCityInput')?.value || '';
          if (stateCities.length && !stateCities.includes(currentCity)) {
            const cityHidden = document.getElementById('profCityInput');
            const cityLbl = document.getElementById('profCityLabel');
            if (cityHidden) cityHidden.value = stateCities[0];
            if (cityLbl) cityLbl.textContent = stateCities[0];
          }
        } else {
          const cityHidden = document.getElementById('profCityInput');
          const cityLbl = document.getElementById('profCityLabel');
          if (cityHidden) cityHidden.value = value;
          if (cityLbl) cityLbl.textContent = value;
        }
        closeModal();
        return;
      }

      if (kind === 'state') {
        appState.sellForm.state = value;
        const stateLbl = document.getElementById('sellStateLabel');
        if (stateLbl) stateLbl.textContent = value;
        const stateCities = getCitiesForState(value);
        if (stateCities.length && !stateCities.includes(appState.sellForm.city)) {
          appState.sellForm.city = stateCities[0];
          const cityLbl = document.getElementById('sellCityLabel');
          if (cityLbl) cityLbl.textContent = stateCities[0];
          const theaters = getTheatersForCity(stateCities[0], value);
          if (theaters.length) {
            appState.sellForm.theater = theaters[0];
            const theaterLbl = document.getElementById('sellTheaterLabel');
            if (theaterLbl) theaterLbl.textContent = theaters[0];
          }
        }
      } else if (kind === 'city') {
        appState.sellForm.city = value;
        const cityLbl = document.getElementById('sellCityLabel');
        if (cityLbl) cityLbl.textContent = value;
        const matchedState = findStateForCity(value);
        if (matchedState && matchedState !== appState.sellForm.state) {
          appState.sellForm.state = matchedState;
          const stateLbl = document.getElementById('sellStateLabel');
          if (stateLbl) stateLbl.textContent = matchedState;
        }
        const theaters = getTheatersForCity(value, appState.sellForm.state);
        if (theaters.length && !theaters.includes(appState.sellForm.theater)) {
          appState.sellForm.theater = theaters[0];
          const theaterLbl = document.getElementById('sellTheaterLabel');
          if (theaterLbl) theaterLbl.textContent = theaters[0];
        }
      } else {
        appState.sellForm.theater = value;
        const theaterLbl = document.getElementById('sellTheaterLabel');
        if (theaterLbl) theaterLbl.textContent = value;
      }
      closeModal();
    }

    let appState = {
      isAuthenticated: false,
      googleConnected: false,
      authEmail: window.SHOWSWAP_DEV_MODE ? 'karthik.tn@gmail.com' : '',
      authPassword: window.SHOWSWAP_DEV_MODE ? 'showswap26' : '',
      showAuthPassword: false,
      pendingAction: null,

      activeTab: 'feed',
      subView: 'none',
      previewMode: window.innerWidth < 768 ? 'mobile' : 'web',
      selectedState: 'All',
      selectedCity: 'All',
      citySearchQuery: '',
      movieSearchQuery: '',
      selectedFilter: 'All',
      selectedMovieFilter: 'All',
      selectedTicketId: 'TKT-901',
      selectedOrderId: null,
      myTicketsSubTab: 'purchased',

      seatLockSeconds: 300,
      seatLockTimer: null,
      paymentMethod: 'gpay',
      buyerUpiId: '',
      brightnessBoost: false,

      geminiApiKey: loadStoredGeminiKey(),
      geminiModel: 'gemini-2.5-flash',

      aiSearchQuery: '',
      aiSearching: false,
      aiSearchResult: null,

      sellScanning: false,
      sellScanned: true,
      sellPreviewDataUrl: '',
      sellUploadFileName: '',
      sellAudit: {
        score: 97,
        verdict: 'AUTHENTIC',
        engineLabel: 'Smart Demo AI',
        flags: [
          'QR region crisp & unedited',
          'Valid BookMyShow BMS booking prefix',
          'Zero duplicate Booking ID collision'
        ]
      },
      sellForm: {
        bookingId: 'BMS9920411',
        movie: 'Vidaamuyarchi',
        state: 'Tamil Nadu',
        city: 'Tiruppur',
        theater: 'Sri Sakthi Cinemas',
        screen: 'Screen 2',
        row: 'H',
        seats: 'H7, H8',
        seatCount: 2,
        showTime: 'Today, 9:30 PM',
        showLeadMinutes: 120,
        originalPrice: 190,
        upiId: 'karthik.r@okicici',
        upiVerifiedName: 'KARTHIK RAJESH (ICICI Bank)',
        antiFraudAgreed: true
      },

      disputeReason: 'Already Scanned at Gate',
      disputeProofDataUrl: '',
      disputeProofName: '',
      disputeScanning: false,
      disputeAnalysis: null,

      currentUserId: 'user-karthik',
      userProfile: {
        name: 'Karthik Rajesh',
        email: 'karthik.tn@gmail.com',
        phone: '+91 98422 71045',
        state: 'Tamil Nadu',
        city: 'Tiruppur',
        upiId: 'karthik.r@okicici',
        completedSwaps: 5
      },

      tickets: [],
      myOrders: [],
      myListings: []
    };

    const engineState = ShowSwapEngine.createEngineState({ useRealClock: true });

    function computeInitialShowTimeMs(ticket, baseMs) {
      if (ticket.urgentSoon) return baseMs + 90 * 60 * 1000;
      if (ticket.dayTag === 'Today') return baseMs + 4 * 60 * 60 * 1000;
      return baseMs + 18 * 60 * 60 * 1000;
    }

    function bootstrapEngineData() {
      ShowSwapEngine.upsertUser(engineState, {
        uid: appState.currentUserId,
        name: appState.userProfile.name,
        phone: appState.userProfile.phone,
        email: appState.userProfile.email,
        state: appState.userProfile.state,
        city: appState.userProfile.city,
        upiId: appState.userProfile.upiId
      });

      const seededPublicTickets = [];
      INITIAL_TICKETS.forEach((raw, idx) => {
        const sellerUid = `seller-seed-${idx + 1}`;
        ShowSwapEngine.upsertUser(engineState, {
          uid: sellerUid,
          name: raw.sellerName,
          phone: `+91 98422 001${String(idx + 10).padStart(2, '0')}`,
          state: raw.state,
          city: raw.city,
          upiId: `${raw.sellerName.toLowerCase().replace(/[^a-z0-9]/g, '')}@okicici`
        });

        const showTimeMs = computeInitialShowTimeMs(raw, engineState.baseNowMs);
        const created = ShowSwapEngine.createListing(engineState, sellerUid, {
          id: raw.id,
          movieName: raw.movie,
          theaterName: raw.theater,
          state: raw.state,
          city: raw.city,
          screen: raw.screen,
          row: raw.row,
          seats: raw.seats,
          quantity: raw.seatCount,
          originalPrice: raw.originalPrice,
          showTime: raw.showTime,
          showTimeMs,
          bookingId: raw.bookingId,
          ticketFileUrl: `https://cdn.showswap.in/tickets/${raw.id}.png`
        });

        seededPublicTickets.push({
          ...raw,
          id: created.id,
          sellerId: sellerUid,
          showTimeMs,
          buyerPrice: created.buyerPrice,
          sellerPayout: created.sellerPayout,
          status: created.status,
          bookingId: undefined,
          ticketFileUrl: undefined
        });
      });

      appState.tickets = seededPublicTickets;
    }

    bootstrapEngineData();

    function syncUiFromEngine(tickResult) {
      appState.tickets.forEach((t) => {
        const engListing = engineState.listings.get(t.id);
        if (engListing) {
          t.status = engListing.status;
          t.lockExpiresAt = engListing.lockExpiresAt;
        }
      });

      appState.myOrders.forEach((o) => {
        const engOrder = engineState.orders.get(o.orderId);
        if (engOrder) {
          o.escrowStatus = engOrder.escrowStatus;
          o.cashfreePayoutId = engOrder.cashfreePayoutId;
          o.payoutCompletedAt = engOrder.payoutCompletedAt;
        }
      });

      if (tickResult) {
        if (tickResult.completedOrderIds.length > 0) {
          showToast(`+30m elapsed: UPI payout completed for ${tickResult.completedOrderIds.join(', ')}.`, 'success');
        }
        if (tickResult.expiredListingIds.length > 0 && appState.activeTab === 'feed') {
          showToast(`${tickResult.expiredListingIds.length} unsold show(s) auto-expired at showtime.`, 'warn');
        }
      }
    }

    window.ShowSwapDev = {
      engine: ShowSwapEngine,
      state: engineState,
      getNowMs: () => ShowSwapEngine.getNowMs(engineState),
      setOffsetMs: (ms) => {
        ShowSwapEngine.setSimulatedTimeOffsetMs(engineState, ms);
        const res = ShowSwapEngine.runScheduledTick(engineState);
        syncUiFromEngine(res);
        renderApp();
        return res;
      },
      advanceToMs: (ts) => {
        ShowSwapEngine.advanceTimeToMs(engineState, ts);
        const res = ShowSwapEngine.runScheduledTick(engineState);
        syncUiFromEngine(res);
        renderApp();
        return res;
      },
      tick: () => {
        const res = ShowSwapEngine.runScheduledTick(engineState);
        syncUiFromEngine(res);
        renderApp();
        return res;
      }
    };

    setInterval(() => {
      const res = ShowSwapEngine.runScheduledTick(engineState);
      const changed =
        res.unlockedListingIds.length > 0 ||
        res.expiredListingIds.length > 0 ||
        res.completedOrderIds.length > 0;
      if (changed) {
        syncUiFromEngine(res);
        renderApp();
      }
    }, 1000);

    // =========================================================================
    // 3. SHARED GEMINI API CLIENT
    // =========================================================================
    function isLiveAiEnabled() {
      return Boolean((appState.geminiApiKey || '').trim());
    }

    function readFileAsDataUrl(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Failed to read file'));
        reader.readAsDataURL(file);
      });
    }

    function parseDataUrlParts(dataUrl) {
      const match = String(dataUrl || '').match(/^data:([^;]+);base64,(.+)$/);
      if (!match) return null;
      return { mimeType: match[1], base64: match[2] };
    }

    async function callGeminiJson({ prompt, dataUrl = '' }) {
      const apiKey = (appState.geminiApiKey || '').trim();
      if (!apiKey) throw new Error('NO_API_KEY');

      const parts = [{ text: prompt }];
      if (dataUrl) {
        const parsed = parseDataUrlParts(dataUrl);
        if (parsed) {
          parts.push({ inlineData: { mimeType: parsed.mimeType, data: parsed.base64 } });
        }
      }

      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        appState.geminiModel
      )}:generateContent?key=${encodeURIComponent(apiKey)}`;

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ role: 'user', parts }],
          generationConfig: { temperature: 0.2, responseMimeType: 'application/json' }
        })
      });

      if (!response.ok) {
        const errText = await response.text().catch(() => '');
        throw new Error(`Gemini API ${response.status}: ${errText.slice(0, 120)}`);
      }

      const payload = await response.json();
      const rawText = payload?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
      const cleaned = rawText.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
      return JSON.parse(cleaned);
    }

    // =========================================================================
    // 4. TOAST, MODAL & COUNTDOWN HELPERS
    // =========================================================================
    let toastTimeout = null;

    function hideToast() {
      const banner = document.getElementById('toastBanner');
      if (banner) banner.classList.add('hidden');
    }

    function showToast(message, type = 'success') {
      const banner = document.getElementById('toastBanner');
      const wrap = document.getElementById('toastIconWrap');
      const text = document.getElementById('toastText');
      if (!banner || !wrap || !text) return;

      const palette = {
        success: { cls: 'bg-emerald-500/20 text-emerald-400', ico: 'check' },
        warn: { cls: 'bg-amber-500/20 text-amber-400', ico: 'alert' },
        error: { cls: 'bg-rose-500/20 text-rose-400', ico: 'x' }
      };
      const cfg = palette[type] || palette.success;
      wrap.className = `w-5 h-5 rounded-full ${cfg.cls} flex items-center justify-center shrink-0`;
      wrap.innerHTML = icon(cfg.ico, 'w-3.5 h-3.5');
      text.textContent = message;

      banner.classList.remove('hidden');
      clearTimeout(toastTimeout);
      toastTimeout = setTimeout(hideToast, 3400);
    }

    function openModal(htmlContent) {
      const overlay = document.getElementById('modalOverlay');
      const card = document.getElementById('modalCard');
      if (!overlay || !card) return;
      card.innerHTML = htmlContent;
      overlay.classList.remove('hidden');
      overlay.onclick = (e) => {
        if (e.target === overlay) closeModal();
      };
    }

    function closeModal() {
      const overlay = document.getElementById('modalOverlay');
      if (overlay) overlay.classList.add('hidden');
    }

    function formatSeconds(totalSeconds) {
      const s = Math.max(0, Number(totalSeconds) || 0);
      const mins = String(Math.floor(s / 60)).padStart(2, '0');
      const secs = String(s % 60).padStart(2, '0');
      return `${mins}:${secs}`;
    }

    function startSeatLockTimer() {
      clearInterval(appState.seatLockTimer);
      const getRemainingSecs = () => {
        const listing = engineState.listings.get(appState.selectedTicketId);
        if (!listing || !listing.lockExpiresAt) return 0;
        return Math.max(0, Math.ceil((listing.lockExpiresAt - ShowSwapEngine.getNowMs(engineState)) / 1000));
      };
      appState.seatLockSeconds = getRemainingSecs() || 300;
      appState.seatLockTimer = setInterval(() => {
        appState.seatLockSeconds = getRemainingSecs();
        const el = document.getElementById('lockCountdownText');
        if (el) el.textContent = formatSeconds(appState.seatLockSeconds);
        if (appState.seatLockSeconds <= 0) {
          clearInterval(appState.seatLockTimer);
          const res = ShowSwapEngine.runScheduledTick(engineState);
          syncUiFromEngine(res);
          showToast('5-minute seat lock expired. Reverted to AVAILABLE.', 'warn');
          appState.subView = 'details';
          renderApp();
        }
      }, 1000);
    }

    // =========================================================================
    // 5. DETERMINISTIC QR GENERATOR & ONE-TAP PNG EXPORT
    // =========================================================================
    function buildQrMatrix(seed, size = 21) {
      let hash = 2166136261;
      for (let i = 0; i < seed.length; i++) {
        hash ^= seed.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
      }

      const matrix = Array.from({ length: size }, () => Array(size).fill(0));
      const placeFinder = (r0, c0) => {
        for (let r = -1; r <= 7; r++) {
          for (let c = -1; c <= 7; c++) {
            const rr = r0 + r;
            const cc = c0 + c;
            if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
            const inOuter = r >= 0 && r <= 6 && c >= 0 && c <= 6;
            const onBorder = r === 0 || r === 6 || c === 0 || c === 6;
            const inCore = r >= 2 && r <= 4 && c >= 2 && c <= 4;
            matrix[rr][cc] = inOuter && (onBorder || inCore) ? 1 : 0;
          }
        }
      };

      placeFinder(0, 0);
      placeFinder(0, size - 7);
      placeFinder(size - 7, 0);

      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          const inTopLeft = r < 8 && c < 8;
          const inTopRight = r < 8 && c >= size - 8;
          const inBottomLeft = r >= size - 8 && c < 8;
          if (inTopLeft || inTopRight || inBottomLeft) continue;
          hash = (Math.imul(hash ^ (r * 31 + c), 1103515245) + 12345) >>> 0;
          matrix[r][c] = (hash & 1) === 1 ? 1 : 0;
        }
      }
      return matrix;
    }

    function renderQrSvg(seed, pxSize = 160) {
      const cells = 21;
      const matrix = buildQrMatrix(String(seed || 'SHOWSWAP'), cells);
      let rects = '';
      for (let r = 0; r < cells; r++) {
        for (let c = 0; c < cells; c++) {
          if (matrix[r][c] === 1) {
            rects += `<rect x="${c}" y="${r}" width="1" height="1" fill="#0D1117"/>`;
          }
        }
      }
      return `
        <svg width="${pxSize}" height="${pxSize}" viewBox="-1 -1 ${cells + 2} ${cells + 2}" xmlns="http://www.w3.org/2000/svg" class="block mx-auto">
          <rect x="-1" y="-1" width="${cells + 2}" height="${cells + 2}" fill="#FFFFFF"/>
          ${rects}
        </svg>
      `;
    }

    function downloadTicketPng(orderId) {
      try {
        const order = appState.myOrders.find((o) => o.orderId === orderId);
        if (!order) {
          showToast('Order not found for download.', 'error');
          return;
        }
        const t = order.ticket;
        const secret = ShowSwapEngine.getProtectedListingSecret(engineState, t.id, appState.currentUserId);
        const resolvedBookingId = secret ? secret.bookingId : (order.bookingId || t.id);
        const canvas = document.createElement('canvas');
        canvas.width = 720;
        canvas.height = 1040;
        const ctx = canvas.getContext('2d');

        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#E11D48';
        ctx.fillRect(0, 0, canvas.width, 130);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('SHOWSWAP • GATE ENTRY PASS', 44, 62);
        ctx.font = '600 20px sans-serif';
        ctx.fillStyle = '#FFE4E6';
        ctx.fillText(`Booking ID: ${resolvedBookingId}  •  Order: ${order.orderId}`, 44, 100);

        ctx.fillStyle = '#0D1117';
        ctx.font = 'bold 38px sans-serif';
        ctx.fillText(t.movie, 44, 198);

        ctx.fillStyle = '#475569';
        ctx.font = '600 22px sans-serif';
        ctx.fillText(`${t.theater}, ${t.city}`, 44, 240);
        ctx.fillText(`${t.showTime}  •  ${t.screen}`, 44, 276);

        ctx.fillStyle = '#F6F7FB';
        ctx.fillRect(44, 308, 632, 92);
        ctx.fillStyle = '#0D1117';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText(`ROW ${t.row}   |   SEATS: ${t.seats} (${t.seatCount} Ticket${t.seatCount > 1 ? 's' : ''})`, 68, 364);

        const cells = 21;
        const matrix = buildQrMatrix(resolvedBookingId + '_' + t.seats, cells);
        const qrSize = 378;
        const cellPx = qrSize / cells;
        const startX = (canvas.width - qrSize) / 2;
        const startY = 445;

        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(startX - 20, startY - 20, qrSize + 40, qrSize + 40);
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 3;
        ctx.strokeRect(startX - 20, startY - 20, qrSize + 40, qrSize + 40);

        ctx.fillStyle = '#0D1117';
        for (let r = 0; r < cells; r++) {
          for (let c = 0; c < cells; c++) {
            if (matrix[r][c] === 1) {
              ctx.fillRect(startX + c * cellPx, startY + r * cellPx, Math.ceil(cellPx), Math.ceil(cellPx));
            }
          }
        }

        ctx.fillStyle = '#334155';
        ctx.font = '600 20px sans-serif';
        ctx.fillText('Scan directly at the theater entrance gate scanner.', 118, 895);
        ctx.fillStyle = '#059669';
        ctx.font = 'bold 19px sans-serif';
        ctx.fillText('Escrow Protected by ShowSwap (showswap.in)', 132, 938);

        const link = document.createElement('a');
        link.download = `ShowSwap-${resolvedBookingId}.png`;
        link.href = canvas.toDataURL('image/png');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        showToast(`Downloaded ShowSwap-${resolvedBookingId}.png`, 'success');
      } catch (err) {
        showToast('Could not export PNG in this browser preview.', 'error');
      }
    }

    // =========================================================================
    // 6. AUTHENTICATION & AI SETTINGS
    // =========================================================================
    function completeSignIn(toastMessage) {
      appState.isAuthenticated = true;

      const next = appState.pendingAction;
      appState.pendingAction = null;

      showToast(toastMessage, 'success');

      if (next && next.type === 'sell') {
        appState.activeTab = 'sell';
        appState.subView = 'none';
      } else if (next && next.type === 'buy' && next.ticketId) {
        appState.selectedTicketId = next.ticketId;
        appState.subView = 'checkout';
        startSeatLockTimer();
      } else {
        appState.activeTab = 'feed';
        appState.subView = 'none';
      }
      renderApp();
    }

    async function loginWithGoogle() {
      const sb = window.ShowSwapSupabase;
      if (sb && typeof sb.signInWithGoogle === 'function' && sb.isConfigured()) {
        try {
          await sb.signInWithGoogle();
          setTimeout(() => {
            if (!appState.isAuthenticated) {
              showToast('Embedded preview blocks Google Sign-In. Use "Open in External Browser" or Email/Password.', 'warn');
            }
          }, 1500);
          return;
        } catch (err) {
          showToast(err && err.message ? err.message : 'Google sign-in failed.', 'warn');
          return;
        }
      }
      showToast('Supabase is still loading. Please refresh and try again.', 'warn');
    }

    function toggleAuthPasswordVisibility() {
      appState.showAuthPassword = !appState.showAuthPassword;
      renderApp();
    }

    async function signInWithExistingAccount() {
      if (typeof checkRateLimit === 'function' && !checkRateLimit('login', 5, 60000)) {
        showToast('Too many login attempts. Please wait a minute.', 'warn');
        return;
      }
      const email = (appState.authEmail || '').trim();
      const password = (appState.authPassword || '').trim();
      if (!email || !email.includes('@')) {
        showToast('Enter a valid account email address.', 'warn');
        return;
      }
      if (password.length < 6) {
        showToast('Password must be at least 6 characters.', 'warn');
        return;
      }

      const sb = window.ShowSwapSupabase;
      if (sb && typeof sb.signInWithEmail === 'function' && sb.isConfigured()) {
        try {
          await sb.signInWithEmail(email, password);
          appState.googleConnected = false;
          appState.userProfile.email = email;
          const localName = email.split('@')[0].replace(/[._-]+/g, ' ').trim();
          if (localName) {
            appState.userProfile.name = localName.replace(/\b\w/g, c => c.toUpperCase());
          }
          completeSignIn('Welcome back! Signed in to ShowSwap.');
          return;
        } catch (err) {
          showToast(err && err.message ? err.message : 'Invalid email or password.', 'warn');
          return;
        }
      }
      showToast('Supabase is still loading. Please refresh and try again.', 'warn');
    }

    function logoutUser() {
      clearInterval(appState.seatLockTimer);
      appState.isAuthenticated = false;
      appState.googleConnected = false;
      appState.showAuthPassword = false;
      appState.subView = 'none';
      appState.brightnessBoost = false;
      showToast('Signed out.', 'warn');
      renderApp();
    }

    function openAiSettingsModal() {
      const hasKey = isLiveAiEnabled();
      openModal(`
        <div class="space-y-3.5">
          <div class="flex items-center justify-between">
            <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full ${
              hasKey ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
            } text-xs font-semibold">
              ${icon('sparkles', 'w-3.5 h-3.5')}
              ${hasKey ? 'Live Gemini 2.5 Flash' : 'Smart Demo AI'}
            </span>
            <button onclick="closeModal()" class="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center cursor-pointer">${icon('x', 'w-4 h-4')}</button>
          </div>
          <div>
            <h3 class="text-base font-bold text-[#0D1117]">ShowSwap AI Engine</h3>
            <p class="text-xs text-slate-600 mt-1 leading-relaxed">
              Screenshot OCR, natural-language concierge search, and gate rejection verification run automatically in Demo AI mode. Add a Gemini API key to enable live <code>gemini-2.5-flash</code> inference.
            </p>
          </div>
          <div>
            <label class="text-xs font-semibold text-slate-700">Gemini API Key (Optional)</label>
            <input id="geminiKeyModalInput" type="password" placeholder="AIza..." value="${escapeHtml(appState.geminiApiKey)}" class="w-full mt-1.5 h-11 px-3.5 rounded-2xl border border-slate-200 bg-[#F6F7FB] text-xs font-semibold text-[#0D1117] focus:outline-none focus:ring-2 focus:ring-rose-500" />
            <p class="text-[11px] text-slate-500 mt-1">Stored locally in your browser only.</p>
          </div>
          <div class="flex gap-2">
            <button onclick="saveGeminiKeyFromModal()" class="flex-1 h-11 rounded-full bg-[#E11D48] text-white font-semibold text-xs cursor-pointer">
              Save AI Settings
            </button>
            ${
              hasKey
                ? `<button onclick="clearGeminiKeyFromModal()" class="px-4 h-11 rounded-full bg-slate-100 text-slate-700 font-semibold text-xs cursor-pointer">Use Demo</button>`
                : ''
            }
          </div>
        </div>
      `);
    }

    function saveGeminiKeyFromModal() {
      const input = document.getElementById('geminiKeyModalInput');
      const val = (input ? input.value : '').trim();
      appState.geminiApiKey = val;
      saveStoredGeminiKey(val);
      closeModal();
      showToast(val ? 'Live Gemini 2.5 Flash enabled.' : 'Switched to Smart Demo AI.', 'success');
      renderApp();
    }

    function clearGeminiKeyFromModal() {
      appState.geminiApiKey = '';
      saveStoredGeminiKey('');
      closeModal();
      showToast('Switched to Smart Demo AI.', 'warn');
      renderApp();
    }

    // =========================================================================
    // 7. AI FEATURES (CONCIERGE, SCREENSHOT VISION OCR, GATE VERIFIER)
    // =========================================================================
    function applyAiQuickPrompt(text) {
      appState.aiSearchQuery = text;
      const input = document.getElementById('aiSearchInput');
      if (input) input.value = text;
      runAiTicketAssistant();
    }

    function clearAiSearch() {
      appState.aiSearchQuery = '';
      appState.aiSearchResult = null;
      renderApp();
    }

    function runLocalAiTicketSearch(queryText) {
      const q = (queryText || '').toLowerCase();
      const available = appState.tickets.filter((t) => t.status === 'AVAILABLE');

      const stateMatches = getStateOptions()
        .map((s) => s.toLowerCase())
        .filter((s) => q.includes(s));
      const cityMatches = getCityOptions()
        .filter((c) => q.includes(c.toLowerCase()) || (CITY_ALIASES[c] || []).some((a) => q.includes(a)))
        .map((c) => c.toLowerCase());
      const wantsSolo = /\b(1|one|solo|single)\b/.test(q);
      const wantsTwo = /\b(2|two|pair|couple)\b/.test(q);
      const wantsUrgent = /\b(soon|urgent|hurry|fast|evening|now|tonight|today)\b/.test(q);
      const wantsTomorrow = /\b(tomorrow|morning)\b/.test(q);
      const priceMatch = q.match(/(?:under|below|less than|<|max|₹|rs\.?)\s*(\d{2,4})/);
      const maxBudget = priceMatch ? Number(priceMatch[1]) : null;

      const scored = available.map((t) => {
        const p = calcPricing(t.originalPrice, t.seatCount);
        let score = 0;

        if (cityMatches.length > 0) {
          if (cityMatches.includes(t.city.toLowerCase())) score += 40;
          else score -= 30;
        } else if (stateMatches.length > 0) {
          if (t.state && stateMatches.includes(t.state.toLowerCase())) score += 35;
          else score -= 25;
        } else if (appState.selectedCity !== 'All' && t.city === appState.selectedCity) {
          score += 12;
        } else if (appState.selectedState !== 'All' && t.state === appState.selectedState) {
          score += 10;
        }

        if (wantsSolo && t.seatCount === 1) score += 25;
        if (wantsTwo && t.seatCount >= 2) score += 25;
        if (wantsUrgent && t.urgentSoon) score += 20;
        if (wantsTomorrow && t.dayTag === 'Tomorrow') score += 25;

        if (maxBudget !== null) {
          if (p.buyerTotal <= maxBudget) score += 30;
          else score -= 35;
        }

        const keywords = q.split(/\s+/).filter((w) => w.length > 2);
        for (const word of keywords) {
          if (
            t.movie.toLowerCase().includes(word) ||
            t.theater.toLowerCase().includes(word) ||
            t.city.toLowerCase().includes(word) ||
            (t.state || '').toLowerCase().includes(word)
          ) {
            score += 30;
          }
        }

        score += Math.round((t.aiTrustScore || 90) / 10);
        return { ticket: t, pricing: p, score };
      });

      scored.sort((a, b) => b.score - a.score);
      const positive = scored.filter((item) => item.score > 10);
      const chosen = (positive.length ? positive : scored).slice(0, 3);
      const matchedIds = chosen.map((c) => c.ticket.id);
      const top = chosen[0];

      const summary = top
        ? `Top pick: ${top.ticket.movie} in ${top.ticket.city} (${top.ticket.seats}) for ₹${top.pricing.buyerTotal}, saving ₹${top.pricing.savingsTotal}.`
        : 'Showing top verified tickets across cities.';

      return { matchedIds, summary, engineLabel: 'Smart Demo AI' };
    }

    async function runAiTicketAssistant() {
      const input = document.getElementById('aiSearchInput');
      const query = (input ? input.value : appState.aiSearchQuery).trim();
      appState.aiSearchQuery = query;

      if (!query) {
        showToast('Try asking "2 seats tonight under 360".', 'warn');
        return;
      }

      appState.aiSearching = true;
      renderApp();

      if (isLiveAiEnabled()) {
        try {
          const inventorySummary = appState.tickets
            .filter((t) => t.status === 'AVAILABLE')
            .map((t) => {
              const p = calcPricing(t.originalPrice, t.seatCount);
              return {
                id: t.id, state: t.state || '', city: t.city, movie: t.movie, theater: t.theater,
                seats: t.seats, seatCount: t.seatCount, showTime: t.showTime,
                urgentSoon: t.urgentSoon, buyerTotal: p.buyerTotal, savingsTotal: p.savingsTotal
              };
            });

          const prompt = `You are ShowSwap AI, a helpful pan-India movie ticket concierge covering all Indian states, cities, and theaters.
User request: "${query}"
Available tickets JSON: ${JSON.stringify(inventorySummary)}
Return strict JSON with keys:
- "matchedIds": array of 1 to 3 matching ticket id strings ordered best-first
- "summary": concise 1-sentence recommendation highlighting movie, city, seats, and total price in INR`;

          const data = await callGeminiJson({ prompt });
          const validIds = Array.isArray(data.matchedIds)
            ? data.matchedIds.filter((id) => appState.tickets.some((t) => t.id === id && t.status === 'AVAILABLE'))
            : [];

          if (validIds.length > 0) {
            appState.aiSearchResult = {
              matchedIds: validIds,
              summary: data.summary || 'AI matched the best seats from live inventory.',
              engineLabel: 'Live Gemini 2.5 Flash'
            };
            appState.aiSearching = false;
            renderApp();
            return;
          }
        } catch (err) {
          showToast(`Live Gemini fallback: ${err.message}`, 'warn');
        }
      }

      setTimeout(() => {
        appState.aiSearchResult = runLocalAiTicketSearch(query);
        appState.aiSearching = false;
        renderApp();
      }, 420);
    }

    async function handleRealTicketUpload(event) {
      const file = event.target?.files?.[0];
      if (!file) return;

      try {
        const dataUrl = await readFileAsDataUrl(file);
        appState.sellPreviewDataUrl = dataUrl;
        appState.sellUploadFileName = file.name;
        appState.sellScanning = true;
        appState.sellScanned = false;
        renderApp();

        if (isLiveAiEnabled()) {
          try {
            const prompt = `Analyze this movie ticket screenshot (BookMyShow, District, PVR, SPI, etc.) for ShowSwap.
Extract ticket details and perform a fraud/tamper check.
Return strict JSON:
{
  "bookingId": "string",
  "movie": "string",
  "theater": "string",
  "state": "Indian State or Union Territory name",
  "city": "Indian City or Town name",
  "screen": "string",
  "row": "string",
  "seats": "string",
  "seatCount": number,
  "showTime": "string",
  "originalPrice": number,
  "fraudScore": number (0-100, higher is safer),
  "verdict": "AUTHENTIC" | "REVIEW_NEEDED",
  "flags": ["3 concise verification observations"]
}`;

            const parsed = await callGeminiJson({ prompt, dataUrl });
            appState.sellScanning = false;
            appState.sellScanned = true;
            const detectedCity = (parsed.city || '').trim() || appState.sellForm.city;
            const detectedState = (parsed.state || '').trim() || findStateForCity(detectedCity) || appState.sellForm.state;
            appState.sellForm = {
              ...appState.sellForm,
              bookingId: parsed.bookingId || appState.sellForm.bookingId,
              movie: parsed.movie || appState.sellForm.movie,
              theater: parsed.theater || appState.sellForm.theater,
              state: detectedState,
              city: detectedCity,
              screen: parsed.screen || appState.sellForm.screen,
              row: parsed.row || appState.sellForm.row,
              seats: parsed.seats || appState.sellForm.seats,
              seatCount: Math.max(1, Number(parsed.seatCount) || 1),
              showTime: parsed.showTime || appState.sellForm.showTime,
              originalPrice: Math.max(60, Number(parsed.originalPrice) || 190)
            };
            appState.sellAudit = {
              score: Math.min(100, Math.max(40, Number(parsed.fraudScore) || 92)),
              verdict: parsed.verdict || 'AUTHENTIC',
              engineLabel: 'Live Gemini 2.5 Flash Vision',
              flags: Array.isArray(parsed.flags) && parsed.flags.length
                ? parsed.flags.slice(0, 3)
                : ['Screenshot scanned by Gemini Vision', 'Ticket details extracted', 'Below-MRP cap enforced']
            };
            showToast(`Scanned "${file.name}" with Gemini Vision.`, 'success');
            renderApp();
            return;
          } catch (err) {
            showToast(`Live Vision fallback: ${err.message}`, 'warn');
          }
        }

        setTimeout(() => {
          const lower = file.name.toLowerCase();
          const presetIdx = lower.includes('pvr') || lower.includes('district') || lower.includes('mumbai')
            ? 1
            : lower.includes('amb') || lower.includes('hyderabad')
            ? 2
            : 0;
          const preset = AI_PRESETS[presetIdx];
          appState.sellScanning = false;
          appState.sellScanned = true;
          appState.sellForm = {
            ...appState.sellForm,
            bookingId: preset.bookingId,
            movie: preset.movie,
            theater: preset.theater,
            state: preset.state || findStateForCity(preset.city) || appState.sellForm.state,
            city: preset.city,
            screen: preset.screen,
            row: preset.row,
            seats: preset.seats,
            seatCount: preset.seatCount,
            showTime: preset.showTime,
            originalPrice: preset.originalPrice
          };
          appState.sellAudit = {
            score: 95,
            verdict: 'AUTHENTIC',
            engineLabel: 'Smart Demo Vision',
            flags: [
              `Image "${file.name}" analyzed`,
              'QR bounding box & seat text aligned',
              'No duplicate Booking ID in active pool'
            ]
          };
          showToast(`Extracted ticket details from "${file.name}".`, 'success');
          renderApp();
        }, 800);
      } catch (err) {
        appState.sellScanning = false;
        showToast('Could not read that image file.', 'error');
        renderApp();
      }
    }

    function triggerAiScan(presetIdx = 0) {
      const preset = AI_PRESETS[presetIdx] || AI_PRESETS[0];
      appState.sellPreviewDataUrl = '';
      appState.sellUploadFileName = preset.sourceTag;
      appState.sellScanning = true;
      appState.sellScanned = false;
      renderApp();

      setTimeout(() => {
        appState.sellScanning = false;
        appState.sellScanned = true;
        appState.sellForm = {
          ...appState.sellForm,
          bookingId: preset.bookingId,
          movie: preset.movie,
          theater: preset.theater,
          state: preset.state || findStateForCity(preset.city) || appState.sellForm.state,
          city: preset.city,
          screen: preset.screen,
          row: preset.row,
          seats: preset.seats,
          seatCount: preset.seatCount,
          showTime: preset.showTime,
          originalPrice: preset.originalPrice
        };
        appState.sellAudit = {
          score: preset.fraudScore,
          verdict: 'AUTHENTIC',
          engineLabel: 'Smart Demo Vision',
          flags: preset.flags
        };
        showToast(`Extracted ${preset.movie} (${preset.seats}).`, 'success');
        renderApp();
      }, 700);
    }

    // =========================================================================
    // 8. NAVIGATION, ESCROW CHECKOUT & GATE-PROOF VERIFIER
    // =========================================================================
    function isDesktopViewport() {
      return window.innerWidth >= 768;
    }

    function syncResponsiveMode() {
      const nextMode = isDesktopViewport() ? 'web' : 'mobile';
      if (appState.previewMode !== nextMode) {
        appState.previewMode = nextMode;
        return true;
      }
      return false;
    }

    function switchTab(tabName) {
      clearInterval(appState.seatLockTimer);
      appState.brightnessBoost = false;
      appState.activeTab = tabName;
      appState.subView = 'none';
      renderApp();
    }

    function selectState(state) {
      appState.selectedState = state;
      appState.selectedCity = 'All';
      appState.citySearchQuery = '';
      appState.selectedMovieFilter = 'All';
      renderApp();
    }

    function selectCity(city) {
      appState.selectedCity = city;
      if (city !== 'All') {
        const matchedState = findStateForCity(city);
        if (matchedState) appState.selectedState = matchedState;
      }
      appState.citySearchQuery = '';
      appState.selectedMovieFilter = 'All';
      renderApp();
    }

    function resetLocationFilter() {
      appState.selectedState = 'All';
      appState.selectedCity = 'All';
      appState.citySearchQuery = '';
      appState.movieSearchQuery = '';
      appState.selectedMovieFilter = 'All';
      appState.aiSearchResult = null;
      renderApp();
    }

    function getMatchingMovieEntries(query = appState.movieSearchQuery) {
      const q = (query || '').trim().toLowerCase();
      const available = appState.tickets.filter((t) => t.status === 'AVAILABLE');
      const movieNames = [...new Set(available.map((t) => t.movie))];
      return movieNames
        .filter((m) => {
          if (!q) return true;
          if (m.toLowerCase().includes(q)) return true;
          return available.some((t) => t.movie === m && (t.cert || '').toLowerCase().includes(q));
        })
        .map((m) => ({
          movie: m,
          count: available.filter((t) => t.movie === m).length
        }));
    }

    function buildMovieMatchPillsHtml(query = appState.movieSearchQuery) {
      const q = (query || '').trim();
      if (!q) return '';
      const matches = getMatchingMovieEntries(q);
      if (!matches.length) {
        return `
          <div class="flex items-center justify-between w-full px-3 py-2 rounded-2xl bg-white border border-[#E5E8F0] text-xs text-slate-500">
            <span>No movie matching "${escapeHtml(q)}"</span>
            <button onclick="clearMovieSearch()" class="font-semibold text-[#E11D48] hover:text-rose-700 cursor-pointer shrink-0 ml-2">Clear</button>
          </div>
        `;
      }
      return matches
        .map((item) => {
          const active = item.movie === appState.selectedMovieFilter;
          return `
            <button type="button" data-value="${escapeHtml(item.movie)}" onclick="selectMovieFromSearch(this.dataset.value)" class="inline-flex items-center gap-1.5 h-8 px-3 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
              active
                ? 'bg-[#E11D48] text-white shadow-xs'
                : 'bg-white text-[#0D1117] border border-[#E5E8F0] hover:bg-slate-50'
            }">
              ${icon('film', 'w-3.5 h-3.5 text-[#E11D48]')}
              <span>${escapeHtml(item.movie)}</span>
              <span class="text-[10px] px-1.5 py-0.5 rounded-full ${active ? 'bg-white/20 text-white' : 'bg-[#EEF1F6] text-slate-600'} tabular-nums">${item.count}</span>
            </button>
          `;
        })
        .join('');
    }

    function handleMovieSearchInput(value) {
      appState.movieSearchQuery = value;
      appState.aiSearchResult = null;
      const pillsRow = document.getElementById('movieMatchPillsRow');
      if (pillsRow) {
        pillsRow.innerHTML = buildMovieMatchPillsHtml(value);
        if (value.trim()) pillsRow.classList.remove('hidden');
        else pillsRow.classList.add('hidden');
      }
      const cardsContainer = document.getElementById('feedCardsContainer');
      if (cardsContainer) cardsContainer.innerHTML = buildFeedCardsHtml();
      const clearBtn = document.getElementById('movieSearchClearBtn');
      if (clearBtn) {
        if (value.trim()) clearBtn.classList.remove('hidden');
        else clearBtn.classList.add('hidden');
      }
    }

    function handleMovieSearchKeyDown(event) {
      if (event.key !== 'Enter') return;
      const matches = getMatchingMovieEntries(appState.movieSearchQuery);
      if (matches.length > 0) {
        selectMovieFromSearch(matches[0].movie);
      }
    }

    function selectMovieFromSearch(movie) {
      appState.aiSearchResult = null;
      appState.selectedMovieFilter = movie;
      appState.movieSearchQuery = '';
      renderApp();
    }

    function clearMovieSearch() {
      appState.movieSearchQuery = '';
      const input = document.getElementById('movieSearchInput');
      if (input) {
        input.value = '';
        input.focus();
      }
      const clearBtn = document.getElementById('movieSearchClearBtn');
      if (clearBtn) clearBtn.classList.add('hidden');
      const pillsRow = document.getElementById('movieMatchPillsRow');
      if (pillsRow) {
        pillsRow.innerHTML = '';
        pillsRow.classList.add('hidden');
      }
      const cardsContainer = document.getElementById('feedCardsContainer');
      if (cardsContainer) cardsContainer.innerHTML = buildFeedCardsHtml();
    }

    function getFilteredFeedLocationPills(query) {
      const q = (query || '').trim().toLowerCase();
      const available = appState.tickets.filter((t) => t.status === 'AVAILABLE');

      if (!q) {
        const cityList = getCitiesForState(appState.selectedState);
        const sortedCities = [...cityList].sort((a, b) => {
          const countDiff =
            available.filter((t) => t.city === b).length - available.filter((t) => t.city === a).length;
          return countDiff !== 0 ? countDiff : a.localeCompare(b);
        });
        const allLabel = appState.selectedState === 'All' ? 'All India' : `All in ${appState.selectedState}`;
        return [
          { type: 'city', id: 'All', label: allLabel, count: appState.selectedState === 'All' ? available.length : available.filter((t) => t.state === appState.selectedState).length },
          ...sortedCities.map((c) => ({
            type: 'city',
            id: c,
            label: c,
            count: available.filter((t) => t.city === c).length
          }))
        ];
      }

      const stateMatches = getStateOptions()
        .filter((s) => s.toLowerCase().includes(q))
        .map((s) => ({
          type: 'state',
          id: s,
          label: `${s} (State)`,
          count: available.filter((t) => t.state === s).length
        }));

      const cityMatches = getCitiesForState('All')
        .filter((c) => cityMatchesQuery(c, q))
        .map((c) => ({
          type: 'city',
          id: c,
          label: CITY_ALIASES[c]?.includes(q) || (c === 'Bengaluru' && 'bangalore'.includes(q)) ? `${c} (${CITY_ALIASES[c][0].replace(/\b\w/g, (ch) => ch.toUpperCase())})` : c,
          count: available.filter((t) => t.city === c).length
        }));

      return [...cityMatches, ...stateMatches];
    }

    function buildCityPillsHtml(query = appState.citySearchQuery) {
      const aiActive = Boolean(appState.aiSearchResult);
      const q = (query || '').trim().toLowerCase();
      const matches = getFilteredFeedLocationPills(query);
      const hasTheaterMatches =
        q.length > 0 &&
        appState.tickets.some((t) => t.status === 'AVAILABLE' && t.theater.toLowerCase().includes(q));

      if (!matches.length && !hasTheaterMatches) {
        return `
          <div class="flex items-center justify-between w-full px-3 py-2 rounded-2xl bg-white border border-[#E5E8F0] text-xs text-slate-500">
            <span>No state, city, or theater matching "${escapeHtml((query || '').trim())}"</span>
            <button onclick="clearCitySearch()" class="font-semibold text-[#E11D48] hover:text-rose-700 cursor-pointer shrink-0 ml-2">Show all</button>
          </div>
        `;
      }

      if (!matches.length && hasTheaterMatches) {
        return `
          <div class="flex items-center justify-between w-full px-3 py-2 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
            <span>Showing theaters matching "${escapeHtml((query || '').trim())}"</span>
            <button onclick="clearCitySearch()" class="font-semibold text-emerald-700 underline cursor-pointer shrink-0 ml-2">Clear</button>
          </div>
        `;
      }

      return matches
        .map((item) => {
          const active =
            !aiActive &&
            (item.type === 'state'
              ? item.id === appState.selectedState && appState.selectedCity === 'All'
              : item.id === appState.selectedCity);
          const onclickAttr =
            item.type === 'state'
              ? 'appState.aiSearchResult = null; selectState(this.dataset.value)'
              : 'appState.aiSearchResult = null; selectCity(this.dataset.value)';
          return `
            <button data-value="${escapeHtml(item.id)}" onclick="${onclickAttr}" class="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
              active
                ? 'bg-[#E11D48] text-white shadow-xs'
                : 'bg-white text-slate-600 border border-[#E5E8F0] hover:bg-slate-50'
            }">
              ${icon('mapPin', 'w-3.5 h-3.5')}
              <span>${escapeHtml(item.label)}</span>
              ${item.count > 0 ? `<span class="text-[10px] px-1.5 py-0.5 rounded-full ${active ? 'bg-white/20 text-white' : 'bg-[#EEF1F6] text-slate-600'} tabular-nums">${item.count}</span>` : ''}
            </button>
          `;
        })
        .join('');
    }

    function getFilteredFeedTickets() {
      const aiActive = Boolean(appState.aiSearchResult);
      if (aiActive) {
        return appState.aiSearchResult.matchedIds
          .map((id) => appState.tickets.find((t) => t.id === id && t.status === 'AVAILABLE'))
          .filter(Boolean);
      }

      const q = (appState.citySearchQuery || '').trim().toLowerCase();
      const mq = (appState.movieSearchQuery || '').trim().toLowerCase();
      return appState.tickets.filter((t) => {
        if (t.status !== 'AVAILABLE') return false;
        if (q) {
          const matchesQuery =
            (t.state || '').toLowerCase().includes(q) ||
            cityMatchesQuery(t.city, q) ||
            (t.theater || '').toLowerCase().includes(q);
          if (!matchesQuery) return false;
        } else {
          if (appState.selectedState !== 'All' && t.state !== appState.selectedState) return false;
          if (appState.selectedCity !== 'All' && t.city !== appState.selectedCity) return false;
        }
        if (mq) {
          const matchesMovie =
            (t.movie || '').toLowerCase().includes(mq) ||
            (t.cert || '').toLowerCase().includes(mq);
          if (!matchesMovie) return false;
        }
        if (appState.selectedMovieFilter !== 'All' && t.movie !== appState.selectedMovieFilter) return false;
        if (appState.selectedFilter === 'Today' && t.dayTag !== 'Today') return false;
        if (appState.selectedFilter === 'Tomorrow' && t.dayTag !== 'Tomorrow') return false;
        if (appState.selectedFilter === 'Urgent' && !t.urgentSoon) return false;
        return true;
      });
    }

    function buildFeedCardsHtml() {
      const aiActive = Boolean(appState.aiSearchResult);
      const filteredTickets = getFilteredFeedTickets();
      const showCityTag = aiActive || appState.selectedCity === 'All' || Boolean((appState.citySearchQuery || '').trim());
      if (filteredTickets.length) {
        return filteredTickets.map((t) => renderTicketCard(t, showCityTag)).join('');
      }
      const mq = (appState.movieSearchQuery || '').trim();
      const activeMovieLabel = mq ? `"${mq}"` : appState.selectedMovieFilter !== 'All' ? appState.selectedMovieFilter : '';
      const locationLabel = (appState.citySearchQuery || '').trim()
        ? `"${(appState.citySearchQuery || '').trim()}"`
        : appState.selectedCity !== 'All'
        ? appState.selectedCity
        : appState.selectedState !== 'All'
        ? appState.selectedState
        : 'India';
      return `
        <div class="bg-white rounded-[22px] border border-[#E5E8F0] p-7 text-center space-y-2.5">
          <div class="w-12 h-12 rounded-2xl bg-[#EEF1F6] text-slate-600 flex items-center justify-center mx-auto">
            ${icon('ticket', 'w-6 h-6')}
          </div>
          <div class="text-sm font-bold text-[#0D1117]">No ${activeMovieLabel ? `${escapeHtml(activeMovieLabel)} ` : ''}passes in ${escapeHtml(locationLabel)}</div>
          <p class="text-xs text-slate-500">Reset filters or list the first ticket for this show.</p>
          <div class="flex items-center justify-center gap-2 pt-1">
            <button onclick="resetLocationFilter()" class="h-10 px-4 rounded-full bg-[#EEF1F6] text-[#0D1117] text-xs font-semibold cursor-pointer">
              Reset Filters
            </button>
            <button onclick="switchTab('sell')" class="inline-flex items-center gap-1.5 h-10 px-5 rounded-full bg-[#E11D48] text-white text-xs font-semibold cursor-pointer">
              ${icon('plus', 'w-4 h-4')} List a Ticket
            </button>
          </div>
        </div>
      `;
    }

    function handleCitySearchInput(value) {
      appState.citySearchQuery = value;
      const pillsRow = document.getElementById('cityPillsRow');
      if (pillsRow) pillsRow.innerHTML = buildCityPillsHtml(value);
      const cardsContainer = document.getElementById('feedCardsContainer');
      if (cardsContainer) cardsContainer.innerHTML = buildFeedCardsHtml();
      const clearBtn = document.getElementById('citySearchClearBtn');
      if (clearBtn) {
        if (value.trim()) clearBtn.classList.remove('hidden');
        else clearBtn.classList.add('hidden');
      }
    }

    function handleCitySearchKeyDown(event) {
      if (event.key !== 'Enter') return;
      const matches = getFilteredFeedLocationPills(appState.citySearchQuery);
      if (matches.length > 0) {
        appState.aiSearchResult = null;
        if (matches[0].type === 'state') selectState(matches[0].id);
        else selectCity(matches[0].id);
      }
    }

    function clearCitySearch() {
      appState.citySearchQuery = '';
      const input = document.getElementById('citySearchInput');
      if (input) {
        input.value = '';
        input.focus();
      }
      const clearBtn = document.getElementById('citySearchClearBtn');
      if (clearBtn) clearBtn.classList.add('hidden');
      const pillsRow = document.getElementById('cityPillsRow');
      if (pillsRow) pillsRow.innerHTML = buildCityPillsHtml('');
      const cardsContainer = document.getElementById('feedCardsContainer');
      if (cardsContainer) cardsContainer.innerHTML = buildFeedCardsHtml();
    }

    function selectFilter(filter) {
      appState.selectedFilter = filter;
      renderApp();
    }

    function toggleMovieCarouselFilter(movie) {
      appState.selectedMovieFilter = appState.selectedMovieFilter === movie ? 'All' : movie;
      renderApp();
    }

    function openTicketDetails(ticketId) {
      appState.selectedTicketId = ticketId;
      appState.subView = 'details';
      renderApp();
    }

    function backToFeed() {
      clearInterval(appState.seatLockTimer);
      if (appState.subView === 'checkout' && appState.selectedTicketId) {
        ShowSwapEngine.releaseCheckoutLock(engineState, appState.selectedTicketId, appState.currentUserId);
        syncUiFromEngine();
      }
      appState.brightnessBoost = false;
      appState.subView = 'none';
      appState.activeTab = 'feed';
      renderApp();
    }

    function cancelCheckoutAndBack() {
      clearInterval(appState.seatLockTimer);
      if (appState.selectedTicketId) {
        ShowSwapEngine.releaseCheckoutLock(engineState, appState.selectedTicketId, appState.currentUserId);
        syncUiFromEngine();
      }
      appState.subView = 'details';
      renderApp();
    }

    function startCheckout(ticketId) {
      if (!appState.isAuthenticated) {
        appState.pendingAction = { type: 'buy', ticketId };
        renderApp();
        return;
      }
      try {
        ShowSwapEngine.initiateCheckoutLock(engineState, ticketId, appState.currentUserId);
        syncUiFromEngine();
        appState.selectedTicketId = ticketId;
        appState.subView = 'checkout';
        startSeatLockTimer();
        renderApp();
      } catch (err) {
        showToast(err.message || 'Unable to lock seats for checkout.', 'warn');
        renderApp();
      }
    }

    function setPaymentMethod(method) {
      appState.paymentMethod = method;
      renderApp();
    }

    function getPaymentMethodMeta(method) {
      const map = {
        gpay: { label: 'Google Pay', ctaPrefix: 'Pay', ctaSuffix: 'with Google Pay', hint: 'Opens Google Pay directly · No gateway popup' },
        phonepe: { label: 'PhonePe', ctaPrefix: 'Pay', ctaSuffix: 'with PhonePe', hint: 'Opens PhonePe directly · No gateway popup' },
        paytm: { label: 'Paytm UPI', ctaPrefix: 'Pay', ctaSuffix: 'with Paytm', hint: 'Opens Paytm directly · No gateway popup' },
        bhim: { label: 'BHIM / Other UPI', ctaPrefix: 'Pay', ctaSuffix: 'via UPI App', hint: 'Opens your default UPI app directly' },
        upi_id: { label: 'UPI ID', ctaPrefix: 'Pay', ctaSuffix: 'via UPI ID', hint: 'Best on desktop · Sends a collect request to your app' },
        rupay: { label: 'RuPay Debit Card', ctaPrefix: 'Pay', ctaSuffix: 'with RuPay', hint: 'Protected by ShowSwap Escrow' }
      };
      return map[method] || map.gpay;
    }

    function handleBuyerUpiInput(value) {
      appState.buyerUpiId = value;
    }

    function completeEscrowPayment() {
      const ticket = appState.tickets.find((t) => t.id === appState.selectedTicketId);
      if (!ticket) return;

      if (appState.paymentMethod === 'upi_id') {
        const upi = (appState.buyerUpiId || '').trim();
        if (!ShowSwapEngine.isValidUpiId(upi)) {
          showToast('Enter a valid UPI ID (e.g. name@okaxis) or pick an app.', 'warn');
          return;
        }
      }

      const methodMeta = getPaymentMethodMeta(appState.paymentMethod);
      clearInterval(appState.seatLockTimer);
      try {
        // Backend payment gateway (Razorpay Custom Checkout / UPI Intent) runs silently on the server.
        // On mobile live builds, this launches the selected UPI app directly via intent deep link.
        const result = ShowSwapEngine.confirmCashfreePaymentWebhook(engineState, {
          listingId: ticket.id,
          buyerUid: appState.currentUserId,
          cashfreeOrderId: `RZP_${appState.paymentMethod.toUpperCase()}_${Date.now()}`
        });
        syncUiFromEngine();

        const pricing = calcPricing(ticket.originalPrice, ticket.seatCount);
        const newOrder = {
          orderId: result.order.id,
          listingId: ticket.id,
          bookingId: result.secret ? result.secret.bookingId : '',
          ticketFileUrl: result.secret ? result.secret.ticketFileUrl : '',
          ticket: { ...ticket, status: 'SOLD' },
          pricing,
          escrowStatus: result.order.escrowStatus,
          showTimeMs: result.order.showTimeMs,
          disputeDeadline: result.order.disputeDeadline,
          payoutReleaseTime: result.order.payoutReleaseTime,
          cashfreeOrderId: result.order.cashfreeOrderId,
          cashfreePayoutId: null,
          paidAt: 'Just now'
        };

        appState.myOrders.unshift(newOrder);
        appState.selectedOrderId = newOrder.orderId;
        appState.subView = 'pass';
        appState.brightnessBoost = false;

        showToast(`₹${pricing.buyerTotal} paid via ${methodMeta.label}. Gate Pass unlocked.`, 'success');
        renderApp();
      } catch (err) {
        showToast(err.message || 'Payment confirmation failed.', 'error');
        appState.subView = 'details';
        renderApp();
      }
    }

    function openGatePass(orderId) {
      appState.selectedOrderId = orderId;
      appState.subView = 'pass';
      appState.brightnessBoost = false;
      renderApp();
    }

    function toggleBrightnessBoost() {
      appState.brightnessBoost = !appState.brightnessBoost;
      showToast(
        appState.brightnessBoost ? 'Max scanner brightness enabled.' : 'Standard brightness restored.',
        'success'
      );
      renderApp();
    }

    function simulatePostShowRelease(orderId) {
      const order = appState.myOrders.find((o) => o.orderId === orderId);
      if (!order) return;
      try {
        ShowSwapEngine.advanceTimeToMs(engineState, order.payoutReleaseTime + 1000);
        const tickRes = ShowSwapEngine.runScheduledTick(engineState);
        syncUiFromEngine(tickRes);
        renderApp();
      } catch (err) {
        showToast(err.message || 'Could not release payout.', 'warn');
      }
    }

    function getOrderDisputeWindowState(order) {
      const nowMs = ShowSwapEngine.getNowMs(engineState);
      if (order.escrowStatus !== 'IN_ESCROW') {
        return { allowed: false, reason: `Order status is ${order.escrowStatus}.` };
      }
      if (nowMs < order.showTimeMs) {
        const minsLeft = Math.ceil((order.showTimeMs - nowMs) / 60000);
        return { allowed: false, reason: `Opens at Showtime T+0 (in ${minsLeft}m).` };
      }
      if (nowMs > order.disputeDeadline) {
        return { allowed: false, reason: 'Locked: 20-minute gate dispute window closed.' };
      }
      const minsRemaining = Math.max(1, Math.ceil((order.disputeDeadline - nowMs) / 60000));
      return { allowed: true, reason: `Window open (${minsRemaining}m left until T+20m).` };
    }

    function openDisputeModal(orderId) {
      const order = appState.myOrders.find((o) => o.orderId === orderId);
      if (!order) return;

      const winState = getOrderDisputeWindowState(order);
      if (!winState.allowed) {
        showToast(winState.reason, 'warn');
        return;
      }

      appState.disputeReason = 'Already Scanned at Gate';
      appState.disputeProofDataUrl = '';
      appState.disputeProofName = '';
      appState.disputeScanning = false;
      appState.disputeAnalysis = null;
      renderDisputeModalBody(order);
    }

    function renderDisputeModalBody(order) {
      const a = appState.disputeAnalysis;
      const reasons = ['Already Scanned at Gate', 'Invalid / Tampered QR', 'Duplicate Seat Sold'];
      const reasonPillsHtml = reasons
        .map((r) => {
          const active = appState.disputeReason === r;
          return `
            <button type="button" onclick="appState.disputeReason = '${r}'; renderDisputeModalBody(appState.myOrders.find(o => o.orderId === '${order.orderId}'));" class="px-3 py-1.5 rounded-full text-[11px] font-semibold border transition cursor-pointer ${
              active ? 'bg-[#E11D48] text-white border-[#E11D48]' : 'bg-[#F6F7FB] text-slate-700 border-slate-200'
            }">${r}</button>
          `;
        })
        .join('');

      const proofPreview = appState.disputeProofDataUrl
        ? `<img src="${appState.disputeProofDataUrl}" alt="Uploaded rejection proof" class="w-full h-28 object-cover rounded-2xl border border-slate-200" />`
        : appState.disputeProofName
        ? `<div class="text-xs font-semibold text-rose-800">${escapeHtml(appState.disputeProofName)}</div>`
        : `<div class="w-10 h-10 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">${icon('camera', 'w-5 h-5')}</div><div class="text-xs font-semibold text-rose-900 mt-1.5">Upload Theater Scanner Photo</div>`;

      const aiVerdictHtml = appState.disputeScanning
        ? `<div class="rounded-2xl bg-indigo-50 border border-indigo-200 p-3 text-xs font-semibold text-indigo-800 flex items-center gap-2">${icon('sparkles', 'w-4 h-4')} Analyzing scanner screen & rejection status...</div>`
        : a
        ? `
          <div class="rounded-2xl ${
            a.verified ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-amber-50 border-amber-200 text-amber-900'
          } border p-3 space-y-1">
            <div class="flex items-center justify-between">
              <span class="text-[11px] font-bold inline-flex items-center gap-1">${icon('sparkles', 'w-3.5 h-3.5')} ${escapeHtml(a.engineLabel)}</span>
              <span class="text-[11px] font-bold tabular-nums">${a.confidence}% Match</span>
            </div>
            <div class="text-xs font-bold">${a.verified ? 'Gate rejection verified — refund unlocked' : 'Unclear scanner proof'}</div>
            <p class="text-[11px] leading-snug">${escapeHtml(a.reason)}</p>
          </div>
        `
        : '';

      openModal(`
        <div class="space-y-3.5">
          <div class="flex items-center justify-between">
            <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-semibold">
              ${icon('alert', 'w-3.5 h-3.5')} Gate Dispute Shield
            </span>
            <button onclick="closeModal()" class="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center cursor-pointer">${icon('x', 'w-4 h-4')}</button>
          </div>
          <div>
            <h3 class="text-base font-bold text-[#0D1117]">Report Gate Entry Denied</h3>
            <p class="text-xs text-slate-600 mt-1 leading-relaxed">
              Valid from T+0 to T+20m. Freezes ₹${order.pricing.sellerTotal} seller payout immediately and processes Cashfree refund.
            </p>
          </div>

          <div class="space-y-1.5">
            <div class="text-[11px] font-semibold text-slate-600">Select Reason</div>
            <div class="flex flex-wrap gap-1.5">${reasonPillsHtml}</div>
          </div>

          <label class="block border-2 border-dashed border-rose-200 bg-rose-50/50 rounded-2xl p-3.5 text-center cursor-pointer space-y-1.5 hover:bg-rose-50 transition">
            <input type="file" accept="image/*" class="hidden" onchange="handleDisputeProofUpload('${order.orderId}', event)" />
            ${proofPreview}
            <div class="text-[11px] text-rose-600">Tap to choose photo from camera or gallery</div>
          </label>

          <button onclick="useSampleDisputeProof('${order.orderId}')" class="w-full h-10 rounded-full bg-[#EEF1F6] text-slate-700 font-semibold text-xs cursor-pointer">
            Test with Sample Scanner Photo
          </button>

          ${aiVerdictHtml}

          <button onclick="submitGateDispute('${order.orderId}')" ${
            !a || !a.verified ? 'disabled' : ''
          } class="w-full h-11 rounded-full ${
            a && a.verified ? 'bg-rose-600 text-white shadow-md cursor-pointer' : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          } font-semibold text-xs">
            Freeze Payout & Refund (₹${order.pricing.buyerTotal})
          </button>
        </div>
      `);
    }

    async function handleDisputeProofUpload(orderId, event) {
      const order = appState.myOrders.find((o) => o.orderId === orderId);
      const file = event.target?.files?.[0];
      if (!order || !file) return;

      const dataUrl = await readFileAsDataUrl(file);
      appState.disputeProofDataUrl = dataUrl;
      appState.disputeProofName = file.name;
      appState.disputeScanning = true;
      appState.disputeAnalysis = null;
      renderDisputeModalBody(order);

      if (isLiveAiEnabled()) {
        try {
          const prompt = `You are ShowSwap's AI Gate Dispute Verifier.
The buyer claims gate entry was denied at ${order.ticket.theater} for ${order.ticket.movie} (${order.ticket.seats}).
Inspect this uploaded proof photo and return strict JSON:
{
  "verified": boolean,
  "confidence": number (0-100),
  "reason": "1 concise sentence explaining what the photo shows"
}`;
          const res = await callGeminiJson({ prompt, dataUrl });
          appState.disputeScanning = false;
          appState.disputeAnalysis = {
            verified: Boolean(res.verified),
            confidence: Math.min(100, Math.max(10, Number(res.confidence) || 88)),
            reason: res.reason || 'Gemini Vision inspected the uploaded gate rejection photo.',
            engineLabel: 'Live Gemini 2.5 Flash Vision'
          };
          renderDisputeModalBody(order);
          return;
        } catch (err) {
          showToast(`Live Vision fallback: ${err.message}`, 'warn');
        }
      }

      setTimeout(() => {
        appState.disputeScanning = false;
        appState.disputeAnalysis = {
          verified: true,
          confidence: 94,
          reason: `Photo "${file.name}" matches gate rejection criteria at ${order.ticket.theater}; seller payout frozen.`,
          engineLabel: 'Smart Demo Vision'
        };
        renderDisputeModalBody(order);
      }, 700);
    }

    function useSampleDisputeProof(orderId) {
      const order = appState.myOrders.find((o) => o.orderId === orderId);
      if (!order) return;

      appState.disputeProofDataUrl = '';
      appState.disputeProofName = 'Scanner_Rejection_Proof.jpg (Sample)';
      appState.disputeScanning = true;
      appState.disputeAnalysis = null;
      renderDisputeModalBody(order);

      setTimeout(() => {
        appState.disputeScanning = false;
        appState.disputeAnalysis = {
          verified: true,
          confidence: 97,
          reason: `Detected "TICKET ALREADY SCANNED" on cinema gate scanner at ${order.ticket.theater} within showtime window.`,
          engineLabel: 'Smart Demo Vision'
        };
        renderDisputeModalBody(order);
      }, 650);
    }

    function submitGateDispute(orderId) {
      const order = appState.myOrders.find((o) => o.orderId === orderId);
      if (!order || !appState.disputeAnalysis?.verified) return;

      try {
        const disputed = ShowSwapEngine.submitGateDenialDispute(engineState, {
          orderId,
          buyerUid: appState.currentUserId,
          reason: appState.disputeReason || 'Already Scanned at Gate',
          proofUrl: appState.disputeProofDataUrl || `https://cdn.showswap.in/disputes/${orderId}.jpg`
        });
        const refunded = ShowSwapEngine.executeCashfreeRefund(engineState, disputed.dispute.id);
        syncUiFromEngine();
        order.escrowStatus = refunded.order.escrowStatus;
        order.cashfreeRefundId = refunded.dispute.cashfreeRefundId;
        closeModal();
        showToast(`Dispute verified. Payout frozen & ₹${order.pricing.buyerTotal} refunded (${refunded.dispute.cashfreeRefundId}).`, 'warn');
        renderApp();
      } catch (err) {
        showToast(err.message || 'Dispute submission failed.', 'error');
      }
    }

    function updateSellPricingDom() {
      const f = appState.sellForm;
      const validPrice = Number(f.originalPrice) >= 60;
      const p = validPrice
        ? calcPricing(f.originalPrice, f.seatCount)
        : { buyerTotal: 0, commissionTotal: 0, sellerTotal: 0 };

      const buyerEl = document.getElementById('sellBuyerTotal');
      const commEl = document.getElementById('sellCommissionTotal');
      const sellerEl = document.getElementById('sellSellerTotal');
      const penaltyEl = document.getElementById('antiFraudPenaltyText');
      const publishBtn = document.getElementById('sellPublishBtn');

      if (buyerEl) buyerEl.textContent = validPrice ? `₹${p.buyerTotal}` : 'Min ₹60';
      if (commEl) commEl.textContent = validPrice ? `- ₹${p.commissionTotal}` : '—';
      if (sellerEl) sellerEl.textContent = validPrice ? `₹${p.sellerTotal}` : 'Min ₹20';
      if (penaltyEl) penaltyEl.textContent = `₹${p.sellerTotal}`;
      if (publishBtn) publishBtn.textContent = validPrice ? `Publish at ₹${p.buyerTotal}` : 'Original Price must be ≥ ₹60';
    }

    function updateSellField(field, value) {
      if (field === 'seatCount' || field === 'originalPrice') {
        if (value === '') {
          appState.sellForm[field] = '';
          return;
        }
        appState.sellForm[field] = Number(value) || 1;
        updateSellPricingDom();
      } else {
        appState.sellForm[field] = value;
      }
    }

    function toggleAntiFraudCheck(checked) {
      appState.sellForm.antiFraudAgreed = Boolean(checked);
    }

    function verifySellerUpi() {
      const upi = (appState.sellForm.upiId || '').trim();
      if (!ShowSwapEngine.isValidUpiId(upi)) {
        showToast('Enter a valid UPI ID (e.g. name@okicici).', 'warn');
        return;
      }
      appState.userProfile.upiId = upi;
      ShowSwapEngine.upsertUser(engineState, {
        uid: appState.currentUserId,
        upiId: upi
      });
      const upperName = appState.userProfile.name.toUpperCase();
      appState.sellForm.upiVerifiedName = `${upperName} (Saved to Profile)`;
      const badge = document.getElementById('sellUpiVerifiedText');
      if (badge) badge.textContent = appState.sellForm.upiVerifiedName;
      showToast('UPI VPA verified and saved to profile.', 'success');
      renderApp();
    }

    function publishNewTicket() {
      const f = appState.sellForm;
      if (!f.antiFraudAgreed) {
        showToast('Confirm the anti-fraud guarantee checkbox first.', 'warn');
        return;
      }

      if (!ShowSwapEngine.isValidUpiId(appState.userProfile.upiId)) {
        showToast('Save a valid UPI ID (name@bank) in your Profile before publishing.', 'error');
        return;
      }

      const origPrice = Number(f.originalPrice);
      if (!Number.isFinite(origPrice) || origPrice < 60) {
        showToast('Original ticket price must be at least ₹60.', 'error');
        return;
      }

      const nowMs = ShowSwapEngine.getNowMs(engineState);
      const leadMins = Number(f.showLeadMinutes ?? 120);
      const showTimeMs = nowMs + leadMins * 60 * 1000;
      const cleanBookingId = (f.bookingId || '').trim() || 'BMS' + Math.floor(1000000 + Math.random() * 8999999);
      const ticketFileUrl = appState.sellPreviewDataUrl || `https://cdn.showswap.in/tickets/${cleanBookingId}.png`;
      const showLabel = leadMins >= 720 ? 'Tomorrow, 10:30 AM' : `Today (+${Math.round(leadMins)}m)`;

      try {
        const created = ShowSwapEngine.createListing(engineState, appState.currentUserId, {
          id: 'TKT-' + Math.floor(100 + Math.random() * 899),
          movieName: (f.movie || '').trim() || 'Feature Film',
          theaterName: (f.theater || '').trim() || 'City Multiplex',
          state: f.state || findStateForCity(f.city) || 'Maharashtra',
          city: f.city,
          screen: (f.screen || '').trim() || 'Screen 1',
          row: (f.row || '').trim() || 'G',
          seats: (f.seats || '').trim() || 'G1, G2',
          quantity: Math.max(1, Number(f.seatCount) || 1),
          originalPrice: origPrice,
          showTime: showLabel,
          showTimeMs,
          bookingId: cleanBookingId,
          ticketFileUrl
        });

        const newTicket = {
          id: created.id,
          sellerId: appState.currentUserId,
          state: created.state,
          city: created.city,
          movie: created.movieName,
          cert: 'U/A • Cinema',
          theater: created.theaterName,
          screen: created.screen,
          row: created.row,
          seats: created.seats,
          seatCount: created.quantity,
          dayTag: leadMins >= 720 ? 'Tomorrow' : 'Today',
          showTime: created.showTime,
          showTimeMs: created.showTimeMs,
          urgency: leadMins <= 120 ? `Starts in ${leadMins}m` : 'Starts Tonight',
          urgentSoon: leadMins <= 120,
          originalPrice: created.originalPrice,
          buyerPrice: created.buyerPrice,
          sellerPayout: created.sellerPayout,
          sellerName: appState.userProfile.name,
          sellerTransfers: appState.userProfile.completedSwaps,
          verifiedSeller: true,
          aiTrustScore: appState.sellAudit.score || 95,
          aiSeatNote: `AI-verified listing (${appState.sellAudit.score || 95}% authenticity)`,
          status: created.status
        };

        appState.tickets.unshift(newTicket);
        appState.myListings.unshift(newTicket);
        appState.selectedState = newTicket.state;
        appState.selectedCity = newTicket.city;
        appState.citySearchQuery = '';
        appState.selectedMovieFilter = 'All';
        appState.aiSearchResult = null;
        appState.activeTab = 'feed';
        appState.subView = 'none';

        const p = calcPricing(newTicket.originalPrice, newTicket.seatCount);
        showToast(`Published at ₹${p.buyerTotal}. Payout ₹${p.sellerTotal} after show.`, 'success');
        renderApp();
      } catch (err) {
        showToast(err.message || 'Listing validation failed.', 'error');
      }
    }

    function saveProfileDetails() {
      const nameInput = document.getElementById('profNameInput');
      const emailInput = document.getElementById('profEmailInput');
      const stateInput = document.getElementById('profStateInput');
      const cityInput = document.getElementById('profCityInput');
      const upiInput = document.getElementById('profUpiInput');

      const rawUpi = upiInput ? upiInput.value.trim() : appState.userProfile.upiId;
      if (rawUpi && !ShowSwapEngine.isValidUpiId(rawUpi)) {
        showToast('Enter a valid UPI ID (e.g. name@bank) or leave blank.', 'warn');
        return;
      }

      if (nameInput) appState.userProfile.name = nameInput.value.trim() || 'Karthik Rajesh';
      if (emailInput) appState.userProfile.email = emailInput.value.trim() || 'karthik.tn@gmail.com';
      if (stateInput) appState.userProfile.state = stateInput.value;
      if (cityInput) appState.userProfile.city = cityInput.value;
      appState.userProfile.upiId = rawUpi;
      appState.sellForm.upiId = rawUpi;
      appState.sellForm.upiVerifiedName = rawUpi
        ? `${appState.userProfile.name.toUpperCase()} (Saved in Profile)`
        : 'Not set in Profile (Required to sell)';

      ShowSwapEngine.upsertUser(engineState, {
        uid: appState.currentUserId,
        name: appState.userProfile.name,
        email: appState.userProfile.email,
        state: appState.userProfile.state,
        city: appState.userProfile.city,
        upiId: rawUpi
      });

      showToast(rawUpi ? 'Profile saved.' : 'Profile saved (add UPI ID to sell tickets).', rawUpi ? 'success' : 'warn');
      renderApp();
    }

    function getReferenceShowTimeMs() {
      const activeOrder =
        appState.myOrders.find((o) => o.orderId === appState.selectedOrderId) || appState.myOrders[0];
      if (activeOrder) return activeOrder.showTimeMs;
      const selectedTicket = appState.tickets.find((t) => t.id === appState.selectedTicketId);
      if (selectedTicket && selectedTicket.showTimeMs) return selectedTicket.showTimeMs;
      const firstAvail = appState.tickets.find((t) => t.status === 'AVAILABLE');
      return firstAvail ? firstAvail.showTimeMs : ShowSwapEngine.getNowMs(engineState) + 90 * 60 * 1000;
    }

    function jumpDevClock(mode) {
      const refShow = getReferenceShowTimeMs();
      if (mode === 'live') {
        ShowSwapEngine.setSimulatedTimeOffsetMs(engineState, 0);
      } else if (mode === '+5m') {
        const currentOffset = engineState.simulatedTimeOffsetMs || 0;
        ShowSwapEngine.setSimulatedTimeOffsetMs(engineState, currentOffset + 5 * 60 * 1000);
      } else if (mode === 'T+0') {
        ShowSwapEngine.advanceTimeToMs(engineState, refShow);
      } else if (mode === 'T+15m') {
        ShowSwapEngine.advanceTimeToMs(engineState, refShow + 15 * 60 * 1000);
      } else if (mode === 'T+25m') {
        ShowSwapEngine.advanceTimeToMs(engineState, refShow + 25 * 60 * 1000);
      } else if (mode === 'T+35m') {
        ShowSwapEngine.advanceTimeToMs(engineState, refShow + 35 * 60 * 1000);
      }

      const tickRes = ShowSwapEngine.runScheduledTick(engineState);
      syncUiFromEngine(tickRes);
      openDevClockModal();
      renderApp();
    }

    function formatOffsetShort(ms) {
      if (!ms) return 'Live';
      const mins = Math.round(ms / 60000);
      return mins >= 0 ? `+${mins}m` : `${mins}m`;
    }

    function openDevClockModal() {
      const nowMs = ShowSwapEngine.getNowMs(engineState);
      const offsetMins = Math.round((engineState.simulatedTimeOffsetMs || 0) / 60000);
      const nowLabel = new Date(nowMs).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      const availCount = Array.from(engineState.listings.values()).filter((l) => l.status === 'AVAILABLE').length;
      const expCount = Array.from(engineState.listings.values()).filter((l) => l.status === 'EXPIRED').length;
      const escrowCount = Array.from(engineState.orders.values()).filter((o) => o.escrowStatus === 'IN_ESCROW').length;
      const disputedCount = Array.from(engineState.orders.values()).filter((o) => o.escrowStatus === 'DISPUTED').length;
      const completedCount = Array.from(engineState.orders.values()).filter((o) => o.escrowStatus === 'COMPLETED').length;

      openModal(`
        <div class="space-y-3.5">
          <div class="flex items-center justify-between">
            <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-semibold">
              ${icon('clock', 'w-3.5 h-3.5')} Dev Simulated Time Hook
            </span>
            <button onclick="closeModal()" class="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center cursor-pointer">${icon('x', 'w-4 h-4')}</button>
          </div>

          <div class="rounded-2xl bg-[#0B0E17] text-white p-3.5 flex items-center justify-between">
            <div>
              <div class="text-[11px] text-slate-400">System Clock</div>
              <div class="text-base font-bold tabular-nums mt-0.5">${escapeHtml(nowLabel)}</div>
            </div>
            <div class="text-right">
              <div class="text-[11px] text-slate-400">Offset</div>
              <div class="text-sm font-bold text-amber-300 tabular-nums mt-0.5">${offsetMins === 0 ? 'Live (0m)' : `+${offsetMins} mins`}</div>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-2 text-xs">
            <button type="button" onclick="jumpDevClock('T+0')" class="h-10 px-3 rounded-xl bg-[#F6F7FB] hover:bg-slate-100 border border-slate-200 font-semibold text-[#0D1117] cursor-pointer">Showtime (T+0)</button>
            <button type="button" onclick="jumpDevClock('T+15m')" class="h-10 px-3 rounded-xl bg-[#F6F7FB] hover:bg-slate-100 border border-slate-200 font-semibold text-[#0D1117] cursor-pointer">T+15m (Dispute Open)</button>
            <button type="button" onclick="jumpDevClock('T+25m')" class="h-10 px-3 rounded-xl bg-[#F6F7FB] hover:bg-slate-100 border border-slate-200 font-semibold text-[#0D1117] cursor-pointer">T+25m (Dispute Locked)</button>
            <button type="button" onclick="jumpDevClock('T+35m')" class="h-10 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 font-semibold text-emerald-800 cursor-pointer">T+35m (Payout Run)</button>
            <button type="button" onclick="jumpDevClock('+5m')" class="h-10 px-3 rounded-xl bg-[#F6F7FB] hover:bg-slate-100 border border-slate-200 font-semibold text-[#0D1117] cursor-pointer">+5m (Lock Expiry)</button>
            <button type="button" onclick="jumpDevClock('live')" class="h-10 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 font-semibold text-[#E11D48] cursor-pointer">Reset to Live</button>
          </div>

          <div class="rounded-2xl bg-[#F6F7FB] border border-slate-200 p-3 text-[11px] text-slate-600 grid grid-cols-2 gap-y-1">
            <span>Available listings: <strong class="text-[#0D1117]">${availCount}</strong></span>
            <span>Expired unsold: <strong class="text-[#0D1117]">${expCount}</strong></span>
            <span>In Escrow: <strong class="text-amber-700">${escrowCount}</strong></span>
            <span>Completed Payouts: <strong class="text-emerald-700">${completedCount}</strong></span>
            <span>Disputed Frozen: <strong class="text-rose-700">${disputedCount}</strong></span>
          </div>
        </div>
      `);
    }

    function openShareModal(ticketId) {
      const ticket = appState.tickets.find((t) => t.id === ticketId);
      if (!ticket) return;
      const p = calcPricing(ticket.originalPrice, ticket.seatCount);

      openModal(`
        <div class="space-y-3.5">
          <div class="flex items-center justify-between">
            <span class="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">${icon('share', 'w-4 h-4')} Share Ticket Link</span>
            <button onclick="closeModal()" class="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center cursor-pointer">${icon('x', 'w-4 h-4')}</button>
          </div>
          <div class="bg-[#0B0E17] text-white rounded-2xl p-4 space-y-1.5">
            <div class="text-[11px] font-semibold text-emerald-400">ShowSwap • Escrow Protected</div>
            <div class="text-sm font-bold">${escapeHtml(ticket.movie)} (${escapeHtml(ticket.city)})</div>
            <div class="text-xs text-slate-300">${escapeHtml(ticket.theater)} • ${escapeHtml(ticket.showTime)}</div>
            <div class="text-xs font-semibold text-amber-300 tabular-nums">Seats ${escapeHtml(ticket.seats)} • ₹${p.buyerTotal} (Save ₹${p.savingsTotal})</div>
          </div>
          <button onclick="copyShareLink('${ticket.id}')" class="w-full h-11 rounded-full bg-[#E11D48] text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-sm cursor-pointer">
            Copy Share Link
          </button>
        </div>
      `);
    }

    function copyShareLink(ticketId) {
      const text = `https://showswap.in/ticket/${ticketId.toLowerCase()}`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(() => {});
      } else {
        const el = document.createElement('textarea');
        el.value = text;
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
      }
      closeModal();
      showToast('Share link copied to clipboard.', 'success');
    }

    function openLegalModal(docType) {
      const tabs = [
        { id: 'terms', label: 'Terms' },
        { id: 'razorpay', label: 'Razorpay Rules' },
        { id: 'refund', label: 'Refund Policy' },
        { id: 'privacy', label: 'Privacy' },
        { id: 'contact', label: 'Contact' }
      ];
      const docs = {
        terms: {
          badge: 'Terms & Conditions',
          title: 'Terms & Conditions',
          sections: [
            {
              heading: '1. Platform Role & Anti-Scalping Rule',
              text: 'ShowSwap (showswap.in) operates strictly as a peer-to-peer movie ticket resale intermediary. Every listing is capped below original face value at (P − ₹20) per ticket to prevent scalping and comply with applicable cinema pricing norms. Minimum listing price is ₹60 per ticket.'
            },
            {
              heading: '2. Pricing & Platform Fee',
              text: 'For every ticket of Original Price (P) and Quantity (Q): Buyer pays (P − ₹20) × Q, ShowSwap retains a flat ₹20 × Q service fee (only on completed orders with no valid gate-denial refund), and the seller receives (P − ₹40) × Q after escrow clears.'
            },
            {
              heading: '3. Seller Obligations & Prohibited Conduct',
              text: 'Sellers must link a valid UPI ID (name@bank), list only genuine unused tickets for shows at least 30 minutes away, and must never resell, cancel, or scan a ticket already sold on ShowSwap. Duplicate listings, edited screenshots, or early gate entry result in immediate payout forfeiture and permanent account suspension.'
            },
            {
              heading: '4. Ticket Unlock & Independent Platform Disclaimer',
              text: 'Booking IDs and QR codes remain masked until payment confirmation. ShowSwap is an independent resale platform and is not affiliated with, endorsed by, or sponsored by BookMyShow, District, PVR INOX, Cinepolis, or any movie studio/theater chain.'
            }
          ]
        },
        razorpay: {
          badge: 'Payment Gateway Compliance',
          title: 'Razorpay Rules & Disclaimer',
          sections: [
            {
              heading: '1. Payment Processing & Security',
              text: 'Online payments and UPI collections are processed securely via Razorpay (RBI-regulated Payment Aggregator) using encrypted UPI Intent, UPI ID collect, or supported cards. ShowSwap never collects or stores your UPI PIN, card number, CVV, or netbanking password.'
            },
            {
              heading: '2. Gateway Disclaimer',
              text: 'Razorpay acts solely as the payment processor and is not responsible for ticket authenticity, theater entry, show cancellations, or disputes between buyers and sellers. All resale protection and refund decisions are handled by ShowSwap.'
            },
            {
              heading: '3. Marketplace & Settlement Compliance',
              text: 'Funds are held in escrow until the showtime verification window passes. Seller payouts ((P − ₹40) × Q) are released at showTime + 30 minutes to the seller’s verified UPI ID (via RazorpayX Payouts in live production). High-risk, duplicate, or fraudulent transactions may be paused for manual KYC/compliance verification.'
            },
            {
              heading: '4. Chargebacks & Failed Payments',
              text: 'If a payment is debited but the order is not confirmed due to a network timeout, Razorpay automatically reverses the amount to your original payment source within 5–7 business days. Initiating false bank chargebacks after valid ticket delivery may lead to permanent account restriction.'
            }
          ]
        },
        refund: {
          badge: 'Escrow & Refund Policy',
          title: 'Escrow & Refund Policy',
          sections: [
            {
              heading: '1. No Voluntary Cancellations',
              text: 'Because original QR codes and Booking IDs unlock immediately after payment, all confirmed purchases are final and cannot be cancelled due to change of plans. You may relist an unused ticket before showTime − 30 minutes.'
            },
            {
              heading: '2. 20-Minute Gate-Denial Protection (T+0 to T+20 mins)',
              text: 'If a theater denies entry because the ticket was already scanned, cancelled, or invalid, the buyer may raise a Gate-Denial Dispute from showtime (T+0) until 20 minutes after showtime (T+20 mins) with a reason and live gate photo/video proof. Once T+20 mins passes, disputes lock permanently.'
            },
            {
              heading: '3. Payout Freeze & Refund Timeline',
              text: 'Filing a dispute immediately freezes the seller’s T+30 minute payout (status: DISPUTED). Upon verification of valid gate-denial proof, ShowSwap initiates a 100% refund of the buyer’s paid amount ((P − ₹20) × Q) back to the original payment method within 5–7 business days via Razorpay.'
            }
          ]
        },
        privacy: {
          badge: 'Privacy Policy',
          title: 'Privacy Policy',
          sections: [
            {
              heading: '1. Data We Collect',
              text: 'We collect your Google account/sign-in email, display name, city preference, uploaded ticket proof, Booking ID (masked from public listings), and seller UPI ID solely to verify listings, prevent fraud, and release payouts.'
            },
            {
              heading: '2. Ticket Privacy & Masking',
              text: 'Public browsing feeds never expose raw QR codes, PDF files, or Booking IDs. Sensitive ticket credentials are unlocked exclusively for the paying buyer after confirmed payment.'
            },
            {
              heading: '3. Third-Party Sharing',
              text: 'Necessary transaction details are shared securely only with payment partners (Razorpay / RazorpayX) to process collections, refunds, and UPI payouts, or when required by law.'
            }
          ]
        },
        contact: {
          badge: 'Support & Grievance',
          title: 'Contact & Grievance Redressal',
          sections: [
            {
              heading: 'Customer Support',
              text: 'Email: support@showswap.in • Phone: +91 98422 00190 • Hours: 9:00 AM – 11:00 PM IST (Daily).'
            },
            {
              heading: 'Grievance Officer (Payment & Dispute Escalations)',
              text: 'Name: ShowSwap Compliance Desk • Email: grievance@showswap.in • First response within 24 hours; resolution target within 5 business days.'
            },
            {
              heading: 'Pre-Launch Note',
              text: 'Replace placeholder contact, entity name, and registered business address details with your official company information before submitting for live Razorpay activation.'
            }
          ]
        }
      };

      const activeId = docs[docType] ? docType : 'terms';
      const doc = docs[activeId];
      openModal(`
        <div class="space-y-3.5 max-h-[75vh] flex flex-col">
          <div class="flex items-center justify-between shrink-0">
            <span class="px-2.5 py-1 rounded-full bg-[#EEF1F6] text-slate-700 text-[11px] font-semibold">${doc.badge}</span>
            <button onclick="closeModal()" class="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center cursor-pointer">${icon('x', 'w-4 h-4')}</button>
          </div>
          <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 shrink-0">
            ${tabs.map((tab) => `
              <button type="button" onclick="openLegalModal('${tab.id}')" class="px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap cursor-pointer transition ${
                tab.id === activeId
                  ? 'bg-[#E11D48] text-white'
                  : 'bg-[#EEF1F6] text-slate-600 hover:bg-slate-200'
              }">${tab.label}</button>
            `).join('')}
          </div>
          <div class="overflow-y-auto pr-1 space-y-3 flex-1">
            <h3 class="text-base font-bold text-[#0D1117]">${doc.title}</h3>
            ${doc.sections.map((s) => `
              <div class="space-y-1">
                <div class="text-xs font-bold text-[#0D1117]">${s.heading}</div>
                <p class="text-[11.5px] text-slate-600 leading-relaxed">${s.text}</p>
              </div>
            `).join('')}
          </div>
          <button onclick="closeModal()" class="w-full h-10 rounded-full bg-[#0B0E17] text-white font-semibold text-xs cursor-pointer shrink-0">Close</button>
        </div>
      `);
    }

    // =========================================================================
    // 9. PINTEREST HYBRID CINEMA VIEWS (LOGIN / BROWSE / DETAILS / PASS)
    // =========================================================================
    function renderLoginView() {
      const isWeb = appState.previewMode === 'web';
      const heroPosters = [
        { movie: 'Coolie', rotate: '-rotate-6', shift: 'translate-y-2' },
        { movie: 'Vidaamuyarchi', rotate: 'rotate-0', shift: 'z-10 scale-105' },
        { movie: 'Thug Life', rotate: 'rotate-6', shift: 'translate-y-2' }
      ];

      return `
        <div class="min-h-full flex flex-col bg-[#0B0E17]">
          <div class="${isWeb ? 'flex-1 w-full grid grid-cols-1 lg:grid-cols-12 min-h-[calc(100vh-61px)] bg-[#0B0E17]' : 'flex-1 flex flex-col'}">
            <!-- Upper / Left Full-Bleed Movie Poster Showcase -->
            <div class="relative ${isWeb ? 'lg:col-span-7 px-10 py-14 flex flex-col items-center justify-center' : 'pt-2 pb-6 px-4'} overflow-hidden">
              <div class="absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(225,29,72,0.34),rgba(79,70,229,0.18),transparent_70%)] pointer-events-none"></div>

              <!-- 3-Poster Collage -->
              <div class="relative flex items-center justify-center ${isWeb ? 'gap-5 pt-2' : 'gap-2.5 pt-2'}">
                ${heroPosters
                  .map((hp, i) => {
                    const theme = getPosterTheme(hp.movie);
                    return `
                      <div class="relative ${isWeb ? 'w-[152px] h-[214px] xl:w-[172px] xl:h-[242px]' : 'w-[96px] h-[132px]'} rounded-2xl overflow-hidden border border-white/20 shadow-2xl ${hp.rotate} ${hp.shift}">
                        ${renderMoviePosterSvg(hp.movie, 'login_' + i)}
                        <div class="absolute inset-0 bg-gradient-to-t from-[#0B0E17] via-transparent to-transparent"></div>
                        <span class="absolute top-2.5 left-2.5 inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-black/65 text-[#F5C518] ${isWeb ? 'text-[11px]' : 'text-[10px]'} font-bold">
                          ${icon('star', 'w-2.5 h-2.5')} ${theme.rating}
                        </span>
                        <div class="absolute bottom-2.5 left-2.5 right-2.5 ${isWeb ? 'text-xs' : 'text-[10px]'} font-bold text-white truncate">${hp.movie}</div>
                      </div>
                    `;
                  })
                  .join('')}
              </div>

              <div class="relative z-10 text-center ${isWeb ? 'mt-8 space-y-3 max-w-lg' : 'mt-5 space-y-2'}">
                <div class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#F5C518] ${isWeb ? 'text-xs' : 'text-[11px]'} font-semibold">
                  ${icon('shieldCheck', 'w-3.5 h-3.5 text-emerald-400')} Always ₹20 Off · Escrow Safe
                </div>
                <h1 class="${isWeb ? 'text-3xl xl:text-4xl' : 'text-[22px]'} font-bold tracking-tight text-white leading-tight">
                  Swap tonight's cinema pass
                </h1>
                ${isWeb ? '<p class="text-sm text-slate-300 leading-relaxed max-w-md mx-auto">Buy &amp; sell verified movie tickets across all 28 States &amp; 8 UTs with 20-minute gate protection.</p>' : ''}
              </div>
            </div>

            <!-- Crisp White Sign-In Card -->
            <div class="flex-1 bg-white ${isWeb ? 'lg:col-span-5 px-8 sm:px-12 py-12 flex flex-col justify-center' : 'rounded-t-[30px] px-4 pt-5 pb-6 shadow-[0_-12px_32px_rgba(0,0,0,0.35)]'}">
              <div class="${isWeb ? 'w-full max-w-sm mx-auto space-y-4' : 'space-y-3.5'}">
            <button onclick="loginWithGoogle()" class="w-full h-12 px-4 rounded-full border border-slate-200 bg-[#F6F7FB] hover:bg-slate-100 active:scale-[0.98] flex items-center justify-center gap-2.5 text-sm font-semibold text-[#0D1117] transition cursor-pointer">
              <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"/>
                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"/>
                <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"/>
                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.91 6.72-4.91z"/>
              </svg>
              <span>Continue with Google</span>
            </button>

            <div class="flex items-center gap-2.5 pt-0.5">
              <div class="h-px flex-1 bg-slate-200"></div>
              <span class="text-[11px] font-medium text-slate-400">Already have an account?</span>
              <div class="h-px flex-1 bg-slate-200"></div>
            </div>

            <div class="space-y-2.5">
              <div>
                <label for="authEmailInput" class="block text-[11px] font-semibold text-slate-500 mb-1 pl-1">Email</label>
                <input
                  id="authEmailInput"
                  type="email"
                  value="${escapeHtml(appState.authEmail)}"
                  oninput="appState.authEmail = this.value"
                  placeholder="you@example.com"
                  class="w-full h-11 px-3.5 rounded-2xl border border-slate-200 bg-[#F6F7FB] text-xs font-semibold text-[#0D1117] focus:outline-none focus:ring-2 focus:ring-rose-500 transition"
                />
              </div>

              <div>
                <label for="authPasswordInput" class="block text-[11px] font-semibold text-slate-500 mb-1 pl-1">Password</label>
                <div class="flex items-center h-11 rounded-2xl border border-slate-200 bg-[#F6F7FB] px-3.5 focus-within:ring-2 focus-within:ring-rose-500 transition">
                  <input
                    id="authPasswordInput"
                    type="${appState.showAuthPassword ? 'text' : 'password'}"
                    value="${escapeHtml(appState.authPassword)}"
                    oninput="appState.authPassword = this.value"
                    onkeydown="if (event.key === 'Enter') signInWithExistingAccount()"
                    placeholder="Enter password"
                    class="w-full bg-transparent text-xs font-semibold text-[#0D1117] focus:outline-none"
                  />
                  <button
                    type="button"
                    onclick="toggleAuthPasswordVisibility()"
                    class="text-[11px] font-semibold text-slate-500 hover:text-[#0D1117] pl-2 shrink-0 cursor-pointer"
                  >
                    ${appState.showAuthPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>
            </div>

            <button onclick="signInWithExistingAccount()" class="w-full h-12 rounded-full bg-[#E11D48] hover:bg-rose-700 active:scale-[0.98] text-white font-semibold text-sm shadow-lg shadow-rose-600/25 flex items-center justify-center gap-2 transition cursor-pointer">
              <span>Sign In</span>
              ${icon('arrowRight', 'w-4 h-4')}
            </button>

              <div class="flex items-center justify-center gap-4 text-[11px] font-medium text-slate-500 pt-1">
                <button onclick="openLegalModal('terms')" class="hover:text-[#0D1117] cursor-pointer">Terms</button>
                <button onclick="openLegalModal('privacy')" class="hover:text-[#0D1117] cursor-pointer">Privacy</button>
                <button onclick="openLegalModal('refund')" class="hover:text-[#0D1117] cursor-pointer">Escrow Policy</button>
              </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function renderTicketCard(t, showCityTag = false) {
      const p = calcPricing(t.originalPrice, t.seatCount);
      const theme = getPosterTheme(t.movie);
      return `
        <article onclick="openTicketDetails('${t.id}')" class="ticket-stub p-4 cursor-pointer">
          <div class="flex items-start gap-3">
            <div class="relative w-14 h-[70px] rounded-2xl overflow-hidden shrink-0 shadow-xs border border-black/10">
              ${renderMoviePosterSvg(t.movie, t.id)}
              <span class="absolute top-1 left-1 inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-black/70 text-[#F5C518] text-[9px] font-bold">
                ${icon('star', 'w-2.5 h-2.5')} ${theme.rating}
              </span>
              <span class="absolute bottom-1 right-1 px-1.5 py-0.5 rounded-md bg-[#E11D48] text-white text-[10px] font-bold tabular-nums">
                ${t.seatCount}x
              </span>
            </div>

            <div class="flex-1 min-w-0">
              <div class="flex items-center justify-between gap-2">
                <h3 class="text-[15px] font-bold text-[#0D1117] truncate">${escapeHtml(t.movie)}</h3>
                <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold shrink-0 tabular-nums">
                  ${icon('shieldCheck', 'w-3 h-3')} ${t.aiTrustScore || 95}%
                </span>
              </div>
              <p class="text-xs text-slate-500 truncate mt-0.5">
                ${escapeHtml(t.theater)}${showCityTag ? ` · ${escapeHtml(t.city)}` : ''} · ${escapeHtml(t.screen)}
              </p>

              <div class="flex items-center gap-2 mt-2 flex-wrap">
                <span class="px-2.5 py-0.5 rounded-full bg-[#EEF1F6] text-slate-800 text-[11px] font-semibold">
                  Row ${escapeHtml(t.row)} · ${escapeHtml(t.seats)}
                </span>
                <span class="inline-flex items-center gap-1 text-[11px] font-medium ${t.urgentSoon ? 'text-[#E11D48]' : 'text-slate-500'}">
                  ${icon('clock', 'w-3 h-3')} ${escapeHtml(t.urgency)}
                </span>
              </div>
            </div>
          </div>

          <div class="ticket-divider"></div>

          <div class="flex items-center justify-between gap-2">
            <div class="flex items-baseline gap-2">
              <span class="text-lg font-bold text-[#0D1117] tabular-nums">₹${p.buyerTotal}</span>
              <span class="text-xs text-slate-400 line-through tabular-nums">₹${p.originalTotal}</span>
              <span class="text-[11px] font-semibold text-emerald-600">Save ₹${p.savingsTotal}</span>
            </div>
            <span class="inline-flex items-center gap-1 h-9 px-4 rounded-full bg-[#0B0E17] text-white text-xs font-semibold">
              Lock
              ${icon('arrowRight', 'w-3.5 h-3.5')}
            </span>
          </div>
        </article>
      `;
    }

    function renderFeedView() {
      const filters = [
        { id: 'All', label: 'All shows' },
        { id: 'Today', label: 'Today' },
        { id: 'Tomorrow', label: 'Tomorrow' },
        { id: 'Urgent', label: 'Under 2h' }
      ];

      const aiActive = Boolean(appState.aiSearchResult);

      const cityTickets = appState.tickets.filter(
        (t) =>
          t.status === 'AVAILABLE' &&
          (appState.selectedState === 'All' || t.state === appState.selectedState) &&
          (appState.selectedCity === 'All' || t.city === appState.selectedCity)
      );
      const uniqueMovies = [...new Set(
        (cityTickets.length ? cityTickets : appState.tickets.filter((t) => t.status === 'AVAILABLE')).map(
          (t) => t.movie
        )
      )];

      // Numbered Movie Poster Carousel (Pinterest Pin 618400592630986258)
      const posterCarouselHtml = uniqueMovies
        .map((movie, idx) => {
          const theme = getPosterTheme(movie);
          const selected = appState.selectedMovieFilter === movie;
          return `
            <button onclick="toggleMovieCarouselFilter('${escapeHtml(movie)}')" class="shrink-0 w-[96px] text-left group cursor-pointer focus:outline-none">
              <div class="relative w-[96px] h-[130px] rounded-2xl overflow-hidden border-2 transition ${
                selected ? 'border-[#E11D48] shadow-lg shadow-rose-600/30' : 'border-white/15'
              }">
                ${renderMoviePosterSvg(movie, 'car_' + idx)}
                <div class="absolute inset-0 bg-gradient-to-t from-[#0B0E17] via-transparent to-transparent"></div>
                <span class="absolute top-1.5 left-1.5 w-5 h-5 rounded-full ${
                  selected ? 'bg-[#E11D48] text-white' : 'bg-black/65 text-white'
                } text-[10px] font-bold flex items-center justify-center tabular-nums">
                  ${idx + 1}
                </span>
                <span class="absolute top-1.5 right-1.5 inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-black/65 text-[#F5C518] text-[9px] font-bold">
                  ${icon('star', 'w-2.5 h-2.5')} ${theme.rating}
                </span>
                <div class="absolute bottom-2 left-2 right-2">
                  <div class="text-[11px] font-bold text-white truncate leading-tight">${escapeHtml(movie)}</div>
                </div>
              </div>
            </button>
          `;
        })
        .join('');

      const cityPillsHtml = buildCityPillsHtml();

      const filterChipsHtml = filters
        .map((f) => {
          const active = !aiActive && f.id === appState.selectedFilter;
          return `
            <button onclick="appState.aiSearchResult = null; selectFilter('${f.id}')" class="h-8 px-3 rounded-full text-xs font-medium whitespace-nowrap transition cursor-pointer ${
              active
                ? 'bg-[#0B0E17] text-white'
                : 'bg-[#EEF1F6] text-slate-700 hover:bg-slate-200/80'
            }">
              ${f.label}
            </button>
          `;
        })
        .join('');

      const aiSuggestions = [
        '2 seats tonight under 750',
        'Solo ticket today',
        'Best deal in Mumbai'
      ];

      const aiResponseCard = aiActive
        ? `
          <div class="rounded-2xl bg-[#0B0E17] text-white p-3.5 space-y-1.5 shadow-sm">
            <div class="flex items-center justify-between">
              <span class="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-400">
                ${icon('sparkles', 'w-3.5 h-3.5')} ${escapeHtml(appState.aiSearchResult.engineLabel)}
              </span>
              <button onclick="clearAiSearch()" class="text-[11px] font-semibold text-slate-300 hover:text-white underline cursor-pointer">Reset</button>
            </div>
            <p class="text-xs text-slate-200 leading-relaxed">${escapeHtml(appState.aiSearchResult.summary)}</p>
          </div>
        `
        : '';

      const isWeb = appState.previewMode === 'web';
      const cardsHtml = buildFeedCardsHtml();

      return `
        <div class="bg-[#0B0E17] min-h-full">
          <!-- Dark Cinema Top Stage -->
          <div class="px-4 pt-1 pb-6 bg-[radial-gradient(100%_180px_at_50%_0%,rgba(225,29,72,0.22),transparent_80%)]">
            <div class="${isWeb ? 'w-full px-6 lg:px-10 pt-4' : ''} space-y-3">
              <div class="${isWeb ? 'grid grid-cols-12 gap-4 items-center' : 'space-y-3'}">
                <div class="${isWeb ? 'col-span-7 space-y-2.5' : 'space-y-3'}">
                  <!-- AI Pill Search Bar -->
                  <div class="flex items-center gap-2 h-11 rounded-full bg-white/10 border border-white/15 pl-3.5 pr-1.5 backdrop-blur-md">
                    <span class="text-[#F5C518]">${icon('sparkles', 'w-4 h-4')}</span>
                    <input
                      id="aiSearchInput"
                      type="text"
                      value="${escapeHtml(appState.aiSearchQuery)}"
                      oninput="appState.aiSearchQuery = this.value"
                      onkeydown="if (event.key === 'Enter') runAiTicketAssistant()"
                      placeholder="Ask AI: 2 seats tonight under ₹360"
                      class="flex-1 bg-transparent text-xs font-medium text-white placeholder:text-slate-400 focus:outline-none min-w-0"
                    />
                    <button onclick="runAiTicketAssistant()" class="h-8 px-3.5 rounded-full bg-[#E11D48] hover:bg-rose-700 text-white text-xs font-semibold shrink-0 cursor-pointer transition">
                      ${appState.aiSearching ? '...' : 'Ask AI'}
                    </button>
                  </div>

                  <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                    ${aiSuggestions
                      .map(
                        (s) =>
                          `<button onclick="applyAiQuickPrompt('${s}')" class="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-slate-200 text-[11px] font-medium whitespace-nowrap cursor-pointer transition">${s}</button>`
                      )
                      .join('')}
                  </div>
                </div>

                ${isWeb ? `
                  <div class="col-span-5 rounded-2xl bg-white/5 border border-white/10 px-4 py-3 flex items-center justify-between gap-3">
                    <div>
                      <div class="text-xs font-bold text-white">Pan-India Escrow Exchange</div>
                      <div class="text-[11px] text-slate-300 mt-0.5">28 States & 8 UTs · Flat ₹20 off every ticket · 20m gate shield</div>
                    </div>
                    <button onclick="switchTab('sell')" class="h-9 px-4 rounded-full bg-[#E11D48] hover:bg-rose-700 text-white text-xs font-semibold shrink-0 cursor-pointer transition">
                      + Sell Pass
                    </button>
                  </div>
                ` : ''}
              </div>

              <!-- Numbered Movie Poster Carousel -->
              <div class="space-y-2 pt-0.5">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-semibold text-white">Now Swapping</span>
                  ${
                    appState.selectedMovieFilter !== 'All'
                      ? `<button onclick="toggleMovieCarouselFilter('${escapeHtml(appState.selectedMovieFilter)}')" class="text-[11px] font-semibold text-rose-400 cursor-pointer">Show all</button>`
                      : `<span class="text-[11px] text-slate-400">Tap poster to filter</span>`
                  }
                </div>
                <div class="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1">
                  ${posterCarouselHtml}
                </div>
              </div>
            </div>
          </div>

          <!-- Crisp White Rounded Bottom Sheet -->
          <div class="bg-[#F6F7FB] rounded-t-[28px] -mt-3 px-4 pt-4 ${isWeb ? 'pb-12' : 'pb-28'} shadow-[0_-10px_28px_rgba(0,0,0,0.22)]">
            <div class="${isWeb ? 'w-full px-6 lg:px-10 pt-2' : ''} space-y-3">
              ${aiResponseCard}

              <div class="${isWeb ? 'grid grid-cols-12 gap-3 items-start' : 'space-y-3'}">
                <!-- Movie Search Bar -->
                <div class="${isWeb ? 'col-span-5' : ''} space-y-2">
                  <div class="flex items-center gap-2 h-10 rounded-2xl bg-white border border-[#E5E8F0] px-3 focus-within:ring-2 focus-within:ring-rose-500 transition">
                    <span class="text-[#E11D48]">${icon('film', 'w-4 h-4')}</span>
                    <input
                      id="movieSearchInput"
                      type="text"
                      value="${escapeHtml(appState.movieSearchQuery)}"
                      oninput="handleMovieSearchInput(this.value)"
                      onkeydown="handleMovieSearchKeyDown(event)"
                      placeholder="Search movie (e.g. Pushpa 2, Chhaava, Coolie)..."
                      aria-label="Search movie"
                      class="flex-1 bg-transparent text-xs font-medium text-[#0D1117] placeholder:text-slate-400 focus:outline-none min-w-0"
                    />
                    <button
                      id="movieSearchClearBtn"
                      type="button"
                      onclick="clearMovieSearch()"
                      aria-label="Clear movie search"
                      class="${appState.movieSearchQuery.trim() ? '' : 'hidden'} w-6 h-6 rounded-full bg-[#EEF1F6] hover:bg-slate-200 text-slate-600 flex items-center justify-center shrink-0 cursor-pointer transition"
                    >
                      ${icon('x', 'w-3.5 h-3.5')}
                    </button>
                  </div>
                  <div id="movieMatchPillsRow" class="${appState.movieSearchQuery.trim() ? '' : 'hidden'} flex items-center gap-2 overflow-x-auto no-scrollbar">
                    ${buildMovieMatchPillsHtml()}
                  </div>
                </div>

                <!-- Pan-India State, City & Theater Search Bar -->
                <div class="${isWeb ? 'col-span-7' : ''} space-y-2">
                  <div class="flex items-center gap-2 h-10 rounded-2xl bg-white border border-[#E5E8F0] px-3 focus-within:ring-2 focus-within:ring-rose-500 transition">
                    <span class="text-slate-400">${icon('search', 'w-4 h-4')}</span>
                    <input
                      id="citySearchInput"
                      type="text"
                      value="${escapeHtml(appState.citySearchQuery)}"
                      oninput="handleCitySearchInput(this.value)"
                      onkeydown="handleCitySearchKeyDown(event)"
                      placeholder="Find State, City, or Theater (e.g. Bangalore, Mumbai, PVR)..."
                      aria-label="Search state, city, or theater"
                      class="flex-1 bg-transparent text-xs font-medium text-[#0D1117] placeholder:text-slate-400 focus:outline-none min-w-0"
                    />
                    <button
                      id="citySearchClearBtn"
                      type="button"
                      onclick="clearCitySearch()"
                      aria-label="Clear location search"
                      class="${appState.citySearchQuery.trim() ? '' : 'hidden'} w-6 h-6 rounded-full bg-[#EEF1F6] hover:bg-slate-200 text-slate-600 flex items-center justify-center shrink-0 cursor-pointer transition"
                    >
                      ${icon('x', 'w-3.5 h-3.5')}
                    </button>
                  </div>
                </div>
              </div>

              <div class="${isWeb ? 'flex flex-wrap items-center justify-between gap-2' : 'space-y-2'}">
                <div class="${isWeb ? 'flex items-center gap-2' : 'grid grid-cols-2 gap-2'}">
                  <button
                    type="button"
                    onclick="openLocationPickerModal('state', 'feed')"
                    class="h-9 px-3 rounded-xl bg-white border border-[#E5E8F0] hover:bg-slate-50 text-xs font-semibold text-[#0D1117] flex items-center justify-between gap-1.5 cursor-pointer transition"
                  >
                    <span class="inline-flex items-center gap-1.5 min-w-0">
                      ${icon('mapPin', 'w-3.5 h-3.5 text-[#E11D48]')}
                      <span class="truncate">${escapeHtml(appState.selectedState === 'All' ? 'All States' : appState.selectedState)}</span>
                    </span>
                    ${icon('chevronDown', 'w-3.5 h-3.5 text-slate-400')}
                  </button>
                  <button
                    type="button"
                    onclick="openLocationPickerModal('city', 'feed')"
                    class="h-9 px-3 rounded-xl bg-white border border-[#E5E8F0] hover:bg-slate-50 text-xs font-semibold text-[#0D1117] flex items-center justify-between gap-1.5 cursor-pointer transition"
                  >
                    <span class="truncate">${escapeHtml(appState.selectedCity === 'All' ? 'All Cities' : appState.selectedCity)}</span>
                    ${icon('chevronDown', 'w-3.5 h-3.5 text-slate-400')}
                  </button>
                </div>

                <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                  ${filterChipsHtml}
                </div>
              </div>

              <div id="cityPillsRow" class="flex items-center gap-2 overflow-x-auto no-scrollbar">
                ${cityPillsHtml}
              </div>

              <div id="feedCardsContainer" class="${isWeb ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 pt-1' : 'space-y-3'}">
                ${cardsHtml}
              </div>

              <!-- Compliance & Razorpay Policy Footer -->
              <footer class="pt-5 pb-2 border-t border-[#E5E8F0] mt-6 text-center space-y-2">
                <div class="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] font-semibold text-slate-600">
                  <button type="button" onclick="openLegalModal('terms')" class="hover:text-[#E11D48] cursor-pointer">Terms & Conditions</button>
                  <button type="button" onclick="openLegalModal('razorpay')" class="hover:text-[#E11D48] cursor-pointer">Razorpay Rules & Disclaimer</button>
                  <button type="button" onclick="openLegalModal('refund')" class="hover:text-[#E11D48] cursor-pointer">Refund Policy</button>
                  <button type="button" onclick="openLegalModal('privacy')" class="hover:text-[#E11D48] cursor-pointer">Privacy Policy</button>
                  <button type="button" onclick="openLegalModal('contact')" class="hover:text-[#E11D48] cursor-pointer">Contact</button>
                </div>
                <p class="text-[10.5px] text-slate-500 max-w-2xl mx-auto leading-relaxed">
                  ShowSwap is an independent peer-to-peer movie ticket resale platform capped at ₹20 below face value (not affiliated with any cinema chain or booking app). Payments are secured by Razorpay in the background.
                </p>
              </footer>
            </div>
          </div>
        </div>
      `;
    }

    function renderDetailsView() {
      const t = appState.tickets.find((item) => item.id === appState.selectedTicketId) || appState.tickets[0];
      const p = calcPricing(t.originalPrice, t.seatCount);
      const theme = getPosterTheme(t.movie);

      return `
        <div class="bg-[#0B0E17] min-h-full">
          <!-- Full-Bleed Movie Hero (Pinterest Pin 410320216053748655) -->
          <div class="relative h-48 text-white overflow-hidden">
            <div class="absolute inset-0">
              ${renderMoviePosterSvg(t.movie, 'detail')}
            </div>
            <div class="absolute inset-0 bg-gradient-to-t from-[#0B0E17] via-[#0B0E17]/40 to-transparent"></div>
            <button onclick="openShareModal('${t.id}')" aria-label="Share ticket" class="absolute top-3 right-4 w-9 h-9 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white flex items-center justify-center cursor-pointer hover:bg-white/25">
              ${icon('share', 'w-4 h-4')}
            </button>
            <div class="absolute bottom-5 left-4 right-4 space-y-1">
              <div class="flex items-center gap-2">
                <span class="inline-flex items-center gap-1 text-[#F5C518] text-xs font-bold">
                  ${icon('star', 'w-3.5 h-3.5')} ${theme.rating}
                </span>
                <span class="px-2 py-0.5 rounded-full bg-white/15 text-[10px] font-semibold text-white">
                  ${escapeHtml(t.cert)}
                </span>
                <span class="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-300">
                  ${icon('clock', 'w-3 h-3')} ${escapeHtml(t.urgency)}
                </span>
              </div>
              <h2 class="text-[22px] font-bold text-white leading-tight">${escapeHtml(t.movie)}</h2>
              <p class="text-xs text-slate-300">${escapeHtml(t.theater)}, ${escapeHtml(t.city)} · ${escapeHtml(t.screen)}</p>
            </div>
          </div>

          <!-- White Details Sheet -->
          <div class="bg-[#F6F7FB] rounded-t-[28px] -mt-3 px-4 pt-4 pb-28 space-y-3.5">
            <div class="bg-white rounded-[22px] border border-[#E5E8F0] p-4 space-y-3.5">
              <div class="grid grid-cols-3 gap-2 bg-[#F6F7FB] rounded-2xl p-3 text-center">
                <div>
                  <div class="text-[11px] font-medium text-slate-500">Showtime</div>
                  <div class="text-xs font-bold text-[#0D1117] mt-0.5">${escapeHtml(t.showTime.replace('Today, ', ''))}</div>
                </div>
                <div class="border-x border-slate-200">
                  <div class="text-[11px] font-medium text-slate-500">Seats</div>
                  <div class="text-xs font-bold text-[#E11D48] mt-0.5">${escapeHtml(t.seats)}</div>
                </div>
                <div>
                  <div class="text-[11px] font-medium text-slate-500">Quantity</div>
                  <div class="text-xs font-bold text-[#0D1117] mt-0.5">${t.seatCount} Ticket${t.seatCount > 1 ? 's' : ''}</div>
                </div>
              </div>

              <div class="rounded-2xl bg-emerald-50/70 border border-emerald-200/80 p-3 space-y-1">
                <div class="flex items-center justify-between">
                  <span class="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                    ${icon('shieldCheck', 'w-4 h-4')} AI Seat & Fraud Check
                  </span>
                  <span class="text-xs font-bold text-emerald-700 tabular-nums">${t.aiTrustScore || 95}% Safe</span>
                </div>
                <p class="text-xs text-emerald-900/90">${escapeHtml(t.aiSeatNote || 'Verified QR region & unique booking hash.')}</p>
              </div>

              <div class="rounded-2xl bg-[#0B0E17] text-white p-3.5 flex items-center justify-between gap-3">
                <div class="space-y-1">
                  <div class="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                    ${icon('lock', 'w-3.5 h-3.5')} Booking ID & QR Masked
                  </div>
                  <div class="text-xs font-semibold text-slate-200 tabular-nums">
                    ${
                      ShowSwapEngine.getProtectedListingSecret(engineState, t.id, appState.currentUserId)
                        ? `ID: ${escapeHtml(ShowSwapEngine.getProtectedListingSecret(engineState, t.id, appState.currentUserId).bookingId)}`
                        : 'ID: •••••••• (Protected)'
                    }
                  </div>
                  <p class="text-[11px] text-slate-400 leading-snug">Unlocks exclusively for the paying buyer after Cashfree escrow payment.</p>
                </div>
                <div class="w-14 h-14 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-slate-300 shrink-0">
                  ${icon('qrCode', 'w-7 h-7')}
                </div>
              </div>
            </div>

            <div class="bg-white rounded-[22px] border border-[#E5E8F0] p-4 space-y-2.5">
              <div class="text-xs font-bold text-[#0D1117]">Below-MRP Breakdown</div>
              <div class="flex justify-between text-xs text-slate-600">
                <span>Original price (₹${p.originalUnit} × ${t.seatCount})</span>
                <span class="line-through tabular-nums">₹${p.originalTotal}</span>
              </div>
              <div class="flex justify-between text-xs font-semibold text-emerald-600">
                <span>Instant discount (₹20/ticket)</span>
                <span class="tabular-nums">- ₹${p.savingsTotal}</span>
              </div>
              <div class="flex justify-between text-xs text-slate-500">
                <span>Convenience fee</span>
                <span class="font-semibold text-emerald-600">Free</span>
              </div>
              <div class="border-t border-slate-100 pt-2.5 flex justify-between items-center">
                <span class="text-xs font-bold text-[#0D1117]">Total payable</span>
                <span class="text-xl font-bold text-[#0D1117] tabular-nums">₹${p.buyerTotal}</span>
              </div>
            </div>

            <div class="bg-white rounded-[20px] border border-[#E5E8F0] p-3.5 flex items-center justify-between">
              <div>
                <div class="text-xs font-bold text-[#0D1117]">Seller · ${escapeHtml(t.sellerName)}</div>
                <div class="text-[11px] text-slate-500">${t.sellerTransfers} completed swaps · Payout held till +30m</div>
              </div>
              <span class="px-2.5 py-1 rounded-full bg-[#EEF1F6] text-slate-700 text-[11px] font-semibold">Escrow</span>
            </div>

            <button onclick="startCheckout('${t.id}')" class="w-full h-12 rounded-full bg-[#E11D48] hover:bg-rose-700 active:scale-[0.98] text-white font-semibold text-sm shadow-lg shadow-rose-600/25 flex items-center justify-center gap-2 transition cursor-pointer">
              <span>Lock Seats & Pay ₹${p.buyerTotal}</span>
              ${icon('arrowRight', 'w-4 h-4')}
            </button>
          </div>
        </div>
      `;
    }

    function renderCheckoutView() {
      const t = appState.tickets.find((item) => item.id === appState.selectedTicketId) || appState.tickets[0];
      const p = calcPricing(t.originalPrice, t.seatCount);
      const selected = appState.paymentMethod || 'gpay';
      const meta = getPaymentMethodMeta(selected);
      const upiApps = [
        { id: 'gpay', name: 'Google Pay', short: 'G', bg: 'bg-blue-50 text-blue-700 border-blue-200', sub: 'Fastest · Direct' },
        { id: 'phonepe', name: 'PhonePe', short: 'P', bg: 'bg-violet-50 text-violet-700 border-violet-200', sub: 'Direct UPI' },
        { id: 'paytm', name: 'Paytm', short: 'PT', bg: 'bg-sky-50 text-sky-700 border-sky-200', sub: 'Direct UPI' },
        { id: 'bhim', name: 'BHIM / UPI', short: '₹', bg: 'bg-emerald-50 text-emerald-700 border-emerald-200', sub: 'Any UPI app' }
      ];

      return `
        <div class="space-y-3.5 max-w-2xl mx-auto">
          <div class="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 flex items-center justify-between">
            <div class="flex items-center gap-2.5">
              <div class="w-9 h-9 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                ${icon('clock', 'w-4 h-4')}
              </div>
              <div>
                <div class="text-xs font-bold text-amber-950">Seats Reserved</div>
                <div class="text-[11px] text-amber-800">Exclusive 5-minute hold for ${escapeHtml(t.seats)}</div>
              </div>
            </div>
            <div id="lockCountdownText" class="px-3 py-1.5 rounded-full bg-amber-500 text-white font-bold text-xs tabular-nums">
              ${formatSeconds(appState.seatLockSeconds)}
            </div>
          </div>

          <div class="bg-white rounded-[22px] border border-[#E5E8F0] p-4 space-y-2">
            <div class="flex items-center justify-between gap-2">
              <span class="text-sm font-bold text-[#0D1117] truncate">${escapeHtml(t.movie)}</span>
              <span class="px-2.5 py-0.5 rounded-full bg-[#EEF1F6] text-xs font-semibold text-[#0D1117] shrink-0">${escapeHtml(t.seats)}</span>
            </div>
            <div class="text-xs text-slate-500">${escapeHtml(t.theater)}, ${escapeHtml(t.city)} · ${escapeHtml(t.showTime)}</div>
            <div class="border-t border-slate-100 pt-2.5 flex items-center justify-between">
              <span class="text-xs font-medium text-slate-600">Total payable</span>
              <span class="text-lg font-bold text-[#0D1117] tabular-nums">₹${p.buyerTotal}</span>
            </div>
          </div>

          <div class="bg-white rounded-[22px] border border-[#E5E8F0] p-4 space-y-3">
            <div class="flex items-center justify-between">
              <div class="text-xs font-bold text-[#0D1117]">Pay directly with UPI</div>
              <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">No popup · ₹0 fee</span>
            </div>

            <div class="grid grid-cols-2 gap-2.5">
              ${upiApps.map((app) => {
                const isActive = selected === app.id;
                return `
                  <button type="button" onclick="setPaymentMethod('${app.id}')" class="flex items-center gap-2.5 p-3 rounded-2xl border text-left transition cursor-pointer ${
                    isActive
                      ? 'border-[#E11D48] bg-rose-50/50 ring-2 ring-[#E11D48]/15'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }">
                    <div class="w-9 h-9 rounded-xl border font-extrabold text-xs flex items-center justify-center shrink-0 ${app.bg}">
                      ${app.short}
                    </div>
                    <div class="min-w-0 flex-1">
                      <div class="text-xs font-bold text-[#0D1117] truncate">${app.name}</div>
                      <div class="text-[10px] text-slate-500 truncate">${app.sub}</div>
                    </div>
                  </button>
                `;
              }).join('')}
            </div>

            <div class="border-t border-slate-100 pt-2.5 space-y-2">
              <button type="button" onclick="setPaymentMethod('upi_id')" class="w-full flex items-center justify-between p-3 rounded-2xl border text-left transition cursor-pointer ${
                selected === 'upi_id' ? 'border-[#E11D48] bg-rose-50/40' : 'border-slate-200 hover:border-slate-300'
              }">
                <div class="flex items-center gap-3">
                  <div class="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#0D1117]">
                    ${icon('smartphone', 'w-4 h-4')}
                  </div>
                  <div>
                    <div class="text-xs font-bold text-[#0D1117]">Enter UPI ID</div>
                    <div class="text-[11px] text-slate-500">Recommended on desktop browsers</div>
                  </div>
                </div>
                <span class="w-4 h-4 rounded-full border-2 ${
                  selected === 'upi_id' ? 'border-[#E11D48] bg-[#E11D48]' : 'border-slate-300'
                }"></span>
              </button>

              ${selected === 'upi_id' ? `
                <div class="px-1">
                  <input
                    id="buyerUpiIdInput"
                    type="text"
                    value="${escapeHtml(appState.buyerUpiId || '')}"
                    oninput="handleBuyerUpiInput(this.value)"
                    placeholder="yourname@okaxis"
                    class="w-full h-11 px-3.5 rounded-xl border border-slate-300 bg-white text-xs font-medium text-[#0D1117] focus:outline-none focus:ring-2 focus:ring-[#E11D48]/30 focus:border-[#E11D48]"
                  />
                </div>
              ` : ''}

              <button type="button" onclick="setPaymentMethod('rupay')" class="w-full flex items-center justify-between p-3 rounded-2xl border text-left transition cursor-pointer ${
                selected === 'rupay' ? 'border-[#E11D48] bg-rose-50/40' : 'border-slate-200 hover:border-slate-300'
              }">
                <div class="flex items-center gap-3">
                  <div class="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#0D1117]">
                    ${icon('creditCard', 'w-4 h-4')}
                  </div>
                  <div>
                    <div class="text-xs font-bold text-[#0D1117]">RuPay Debit Card</div>
                    <div class="text-[11px] text-slate-500">Protected by ShowSwap Escrow</div>
                  </div>
                </div>
                <span class="w-4 h-4 rounded-full border-2 ${
                  selected === 'rupay' ? 'border-[#E11D48] bg-[#E11D48]' : 'border-slate-300'
                }"></span>
              </button>
            </div>
          </div>

          <div class="bg-[#0B0E17] text-white rounded-[22px] p-4 space-y-1.5 text-xs">
            <div class="inline-flex items-center gap-1.5 font-bold text-emerald-400">
              ${icon('shieldCheck', 'w-4 h-4')} How ₹${p.buyerTotal} is protected
            </div>
            <div class="text-slate-300">1. Original QR unlocks immediately after payment.</div>
            <div class="text-slate-300">2. Seller receives payout 30 mins after showtime starts.</div>
            <div class="text-slate-300">3. Gate rejection proof triggers an AI-verified 100% refund.</div>
          </div>

          <div class="space-y-1.5">
            <button onclick="completeEscrowPayment()" class="w-full h-12 rounded-full bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white font-semibold text-sm shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 transition cursor-pointer">
              <span>${meta.ctaPrefix} ₹${p.buyerTotal} ${meta.ctaSuffix}</span>
              ${icon('arrowRight', 'w-4 h-4')}
            </button>
            <div class="text-center text-[11px] text-slate-500">${escapeHtml(meta.hint)}</div>
            <div class="text-center text-[10.5px] text-slate-500 pt-0.5 leading-relaxed">
              By paying, you agree to our
              <button type="button" onclick="openLegalModal('terms')" class="underline font-semibold text-slate-700 hover:text-[#E11D48] cursor-pointer">Terms</button>,
              <button type="button" onclick="openLegalModal('refund')" class="underline font-semibold text-slate-700 hover:text-[#E11D48] cursor-pointer">Refund Policy</button> &
              <button type="button" onclick="openLegalModal('razorpay')" class="underline font-semibold text-slate-700 hover:text-[#E11D48] cursor-pointer">Razorpay Disclaimer</button>.
            </div>
          </div>
        </div>
      `;
    }

    function renderGatePassView() {
      const order =
        appState.myOrders.find((o) => o.orderId === appState.selectedOrderId) || appState.myOrders[0];
      if (!order) return renderFeedView();
      const t = order.ticket;
      const p = order.pricing;
      const secret = ShowSwapEngine.getProtectedListingSecret(engineState, t.id, appState.currentUserId);
      const unlockedBookingId = secret ? secret.bookingId : (order.bookingId || '');
      const qrSvg = renderQrSvg(unlockedBookingId + '_' + t.seats, 164);
      const winState = getOrderDisputeWindowState(order);

      const statusBanner =
        order.escrowStatus === 'COMPLETED' || order.escrowStatus === 'PAYOUT_RELEASED'
          ? `<div class="rounded-2xl bg-emerald-500/15 border border-emerald-400/30 p-3.5 text-xs text-emerald-200 font-semibold flex items-center gap-2 backdrop-blur-md">
              ${icon('check', 'w-4 h-4 shrink-0')}
              <span>Completed (+30m): ₹${p.sellerTotal} paid to ${escapeHtml(t.sellerName)} (${escapeHtml(order.cashfreePayoutId || 'UPI')}).</span>
            </div>`
          : order.escrowStatus === 'REFUNDED'
          ? `<div class="rounded-2xl bg-rose-500/15 border border-rose-400/30 p-3.5 text-xs text-rose-200 font-semibold flex items-center gap-2 backdrop-blur-md">
              ${icon('shieldCheck', 'w-4 h-4 shrink-0')}
              <span>Dispute Verified: Payout frozen & ₹${p.buyerTotal} refunded (${escapeHtml(order.cashfreeRefundId || 'Cashfree')}).</span>
            </div>`
          : order.escrowStatus === 'DISPUTED'
          ? `<div class="rounded-2xl bg-amber-500/15 border border-amber-400/30 p-3.5 text-xs text-amber-200 font-semibold flex items-center gap-2 backdrop-blur-md">
              ${icon('alert', 'w-4 h-4 shrink-0')}
              <span>DISPUTED: Seller payout frozen pending refund execution.</span>
            </div>`
          : `<div class="rounded-2xl bg-white/10 border border-white/15 p-3.5 text-xs text-slate-200 flex items-center gap-2 backdrop-blur-md">
              ${icon('clock', 'w-4 h-4 text-amber-400 shrink-0')}
              <span><strong>IN_ESCROW:</strong> ₹${p.sellerTotal} held until T+30m. Gate dispute: ${escapeHtml(winState.reason)}</span>
            </div>`;

      return `
        <div class="space-y-4 pb-6 text-white">
          <!-- Floating Coral-Crimson Dual-Tone Ticket Pass (Pinterest Pin 691724824049836911) -->
          <div class="relative rounded-[26px] overflow-hidden shadow-2xl z-30">
            <!-- Crimson Top Pass Card -->
            <div class="bg-gradient-to-br from-[#E63946] to-[#BE123C] text-white p-5">
              <div class="flex items-center justify-between">
                <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-white text-[11px] font-semibold">
                  ${icon('ticket', 'w-3.5 h-3.5')} ${t.seatCount} Ticket${t.seatCount > 1 ? 's' : ''}
                </span>
                <button onclick="toggleBrightnessBoost()" class="inline-flex items-center gap-1.5 h-8 px-3 rounded-full ${
                  appState.brightnessBoost ? 'bg-amber-300 text-[#0D1117]' : 'bg-white/15 text-white'
                } text-[11px] font-semibold cursor-pointer transition">
                  ${icon('sun', 'w-3.5 h-3.5')}
                  ${appState.brightnessBoost ? 'Max On' : 'Brightness'}
                </button>
              </div>

              <!-- Inset Movie Poster + Title -->
              <div class="mt-4 flex items-center gap-3.5">
                <div class="w-16 h-20 rounded-2xl overflow-hidden shrink-0 border-2 border-white/25 shadow-md">
                  ${renderMoviePosterSvg(t.movie, 'pass')}
                </div>
                <div class="min-w-0">
                  <h2 class="text-lg font-bold text-white leading-tight truncate">${escapeHtml(t.movie)}</h2>
                  <p class="text-xs text-rose-100 mt-1 truncate">${escapeHtml(t.theater)}, ${escapeHtml(t.city)}</p>
                  <p class="text-xs font-semibold text-white/95 mt-1">${escapeHtml(t.showTime)}</p>
                </div>
              </div>

              <!-- 3-Column Metadata Grid (Screen, Row, Seat) -->
              <div class="grid grid-cols-3 gap-2 mt-4 pt-3.5 border-t border-white/20 text-center">
                <div>
                  <div class="text-[10px] text-rose-100/80 font-medium">Screen</div>
                  <div class="text-sm font-bold text-white mt-0.5 truncate">${escapeHtml(t.screen)}</div>
                </div>
                <div>
                  <div class="text-[10px] text-rose-100/80 font-medium">Row</div>
                  <div class="text-sm font-bold text-white mt-0.5">${escapeHtml(t.row)}</div>
                </div>
                <div>
                  <div class="text-[10px] text-rose-100/80 font-medium">Seats</div>
                  <div class="text-sm font-bold text-white mt-0.5 truncate">${escapeHtml(t.seats)}</div>
                </div>
              </div>
            </div>

            <!-- Semicircular Side Cutout Notches & Tear Line -->
            <div class="relative bg-white">
              <span class="pass-notch-left"></span>
              <span class="pass-notch-right"></span>
              <div class="bg-[#BE123C] px-4">
                <div class="pass-tear-line"></div>
              </div>
            </div>

            <!-- Pure White High-Contrast QR Scan Zone -->
            <div class="bg-white text-[#0D1117] px-5 pt-4 pb-5 text-center">
              <div class="inline-block p-3 rounded-2xl border border-slate-200 bg-white">
                ${qrSvg}
              </div>
              <div class="text-xs font-bold text-[#0D1117] mt-2 tracking-wider tabular-nums">
                ID · ${escapeHtml(unlockedBookingId)}
              </div>
              <div class="text-[11px] text-slate-500 mt-0.5">Scan directly at the theater gate</div>

              <button onclick="downloadTicketPng('${order.orderId}')" class="mt-3.5 w-full h-11 rounded-full bg-[#0B0E17] hover:bg-slate-800 active:scale-[0.98] text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-sm cursor-pointer transition">
                ${icon('download', 'w-4 h-4')}
                <span>Download Gate Pass (PNG)</span>
              </button>
            </div>
          </div>

          ${statusBanner}

          ${
            order.escrowStatus === 'IN_ESCROW'
              ? `
              <div class="rounded-[22px] bg-white/10 backdrop-blur-md border border-white/15 p-4 space-y-2.5">
                <div class="flex items-center justify-between text-[11px] font-semibold text-slate-300">
                  <span>Gate-Denial Protection (T+0 to T+20m)</span>
                  <button type="button" onclick="openDevClockModal()" class="text-amber-300 underline cursor-pointer">Dev Clock</button>
                </div>
                <button onclick="openDisputeModal('${order.orderId}')" ${
                  winState.allowed ? '' : 'disabled'
                } class="w-full h-11 rounded-full ${
                  winState.allowed
                    ? 'bg-rose-500/25 border border-rose-400/60 text-rose-100 cursor-pointer hover:bg-rose-500/35'
                    : 'bg-white/5 border border-white/10 text-slate-400 cursor-not-allowed'
                } text-xs font-semibold flex items-center justify-center gap-2 transition">
                  ${icon('alert', 'w-4 h-4')}
                  <span>${winState.allowed ? 'Report Gate Entry Denied (AI Dispute)' : winState.reason}</span>
                </button>
                <button onclick="simulatePostShowRelease('${order.orderId}')" class="w-full h-11 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition">
                  ${icon('check', 'w-4 h-4')}
                  <span>Jump to T+30m & Release Payout (₹${p.sellerTotal})</span>
                </button>
              </div>
            `
              : ''
          }
        </div>
      `;
    }

    function renderSellView() {
      const f = appState.sellForm;
      const validPrice = Number(f.originalPrice) >= 60;
      const p = validPrice
        ? calcPricing(f.originalPrice, f.seatCount)
        : { buyerTotal: 0, commissionTotal: 0, sellerTotal: 0 };
      const audit = appState.sellAudit;
      const hasValidProfileUpi = ShowSwapEngine.isValidUpiId(appState.userProfile.upiId);
      const showLeadOptions = [
        { mins: 15, label: 'In 15m (Blocked <30m)' },
        { mins: 120, label: 'Today (+2h)' },
        { mins: 240, label: 'Tonight (+4h)' },
        { mins: 1080, label: 'Tomorrow (+18h)' }
      ];

      const presetButtonsHtml = AI_PRESETS.map(
        (item, idx) => `
          <button onclick="triggerAiScan(${idx})" class="h-8 px-3 rounded-full bg-[#EEF1F6] hover:bg-slate-200 text-slate-700 text-[11px] font-semibold whitespace-nowrap cursor-pointer transition">
            ${item.label}
          </button>
        `
      ).join('');

      const uploadVisualHtml = appState.sellPreviewDataUrl
        ? `<img src="${appState.sellPreviewDataUrl}" alt="Ticket screenshot" class="w-20 h-20 object-cover rounded-2xl mx-auto border border-slate-200 shadow-xs" />`
        : `<div class="w-11 h-11 rounded-2xl bg-rose-50 text-[#E11D48] flex items-center justify-center mx-auto">${icon(
            appState.sellScanning ? 'sparkles' : 'upload',
            'w-5 h-5'
          )}</div>`;

      return `
        <div class="space-y-3.5">
          ${
            !hasValidProfileUpi
              ? `<div class="rounded-[20px] bg-rose-50 border border-rose-200 p-3.5 flex items-center justify-between gap-2">
                  <div class="text-xs text-rose-800 font-semibold">
                    Seller Prerequisite: Save a valid UPI ID (<code>name@bank</code>) in Profile before publishing.
                  </div>
                  <button onclick="switchTab('profile')" class="px-3 h-8 rounded-full bg-[#E11D48] text-white text-[11px] font-semibold shrink-0 cursor-pointer">
                    Set UPI
                  </button>
                </div>`
              : ''
          }
          <div class="bg-white rounded-[24px] border border-[#E5E8F0] p-4 shadow-xs space-y-3">
            <div class="flex items-center justify-between">
              <span class="inline-flex items-center gap-1.5 text-xs font-bold text-[#0D1117]">
                ${icon('sparkles', 'w-4 h-4 text-[#E11D48]')} AI Vision Ticket Scan
              </span>
              <button onclick="openAiSettingsModal()" class="text-[11px] font-semibold text-[#E11D48] cursor-pointer">
                ${isLiveAiEnabled() ? 'Live Gemini' : 'Demo AI'}
              </button>
            </div>

            <label class="block relative overflow-hidden rounded-2xl border-2 border-dashed border-slate-200 bg-[#F6F7FB] hover:bg-slate-100/80 p-4 text-center cursor-pointer transition">
              <input type="file" accept="image/*" class="hidden" onchange="handleRealTicketUpload(event)" />
              ${appState.sellScanning ? '<div class="scan-beam"></div>' : ''}
              ${uploadVisualHtml}
              <div class="text-xs font-bold text-[#0D1117] mt-2">
                ${
                  appState.sellScanning
                    ? 'Scanning QR, seats & tamper signals...'
                    : appState.sellUploadFileName
                    ? `Scanned: ${escapeHtml(appState.sellUploadFileName)}`
                    : 'Upload BookMyShow or District screenshot'
                }
              </div>
              <div class="text-[11px] text-slate-500 mt-0.5">
                Auto-fills seat details & locks below-MRP price
              </div>
            </label>

            <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              ${presetButtonsHtml}
            </div>
          </div>

          <div class="rounded-[20px] bg-emerald-50/70 border border-emerald-200/90 p-3.5 space-y-1.5">
            <div class="flex items-center justify-between">
              <span class="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-900">
                ${icon('shieldCheck', 'w-4 h-4 text-emerald-600')} ${escapeHtml(audit.engineLabel)}
              </span>
              <span class="px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[11px] font-bold tabular-nums">${audit.score}/100</span>
            </div>
            <ul class="space-y-0.5 text-[11px] text-emerald-900/90">
              ${audit.flags.map((flag) => `<li>· ${escapeHtml(flag)}</li>`).join('')}
            </ul>
          </div>

          <div class="bg-white rounded-[22px] border border-[#E5E8F0] p-4 space-y-3">
            <div class="text-xs font-bold text-[#0D1117]">Ticket Details</div>

            <div>
              <label class="text-[11px] font-medium text-slate-500">Booking ID</label>
              <input type="text" value="${escapeHtml(f.bookingId)}" oninput="updateSellField('bookingId', this.value)" class="w-full mt-1 h-10 px-3 rounded-xl border border-slate-200 bg-[#F6F7FB] text-xs font-semibold text-[#0D1117] tabular-nums focus:outline-none focus:ring-2 focus:ring-rose-500" />
            </div>

            <div class="grid grid-cols-2 gap-2.5">
              <div>
                <label class="block text-[11px] font-medium text-slate-500">Movie</label>
                <input type="text" value="${escapeHtml(f.movie)}" oninput="updateSellField('movie', this.value)" class="block w-full mt-1 h-10 px-3 rounded-xl border border-slate-200 bg-[#F6F7FB] text-xs font-semibold text-[#0D1117] focus:outline-none focus:ring-2 focus:ring-rose-500" />
              </div>
              <div>
                <label class="block text-[11px] font-medium text-slate-500">State / UT</label>
                ${renderLocationPickerButton({ kind: 'state', target: 'sell', labelId: 'sellStateLabel', selectedValue: f.state })}
              </div>
            </div>

            <div class="grid grid-cols-2 gap-2.5">
              <div>
                <label class="block text-[11px] font-medium text-slate-500">City</label>
                ${renderLocationPickerButton({ kind: 'city', target: 'sell', labelId: 'sellCityLabel', selectedValue: f.city })}
              </div>
              <div>
                <label class="block text-[11px] font-medium text-slate-500">Seats</label>
                <input type="text" value="${escapeHtml(f.seats)}" oninput="updateSellField('seats', this.value)" class="block w-full mt-1 h-10 px-3 rounded-xl border border-slate-200 bg-[#F6F7FB] text-xs font-semibold text-[#0D1117] focus:outline-none focus:ring-2 focus:ring-rose-500" />
              </div>
            </div>

            <div>
              <label class="block text-[11px] font-medium text-slate-500">Theater / Cinema</label>
              ${renderLocationPickerButton({ kind: 'theater', target: 'sell', labelId: 'sellTheaterLabel', selectedValue: f.theater })}
            </div>

            <div>
              <label class="block text-[11px] font-medium text-slate-500 mb-1">Showtime Schedule (Must be ≥ 30m ahead)</label>
              <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                ${showLeadOptions
                  .map((opt) => {
                    const active = Number(f.showLeadMinutes ?? 120) === opt.mins;
                    return `<button type="button" onclick="appState.sellForm.showLeadMinutes = ${opt.mins}; renderApp();" class="h-8 px-3 rounded-full text-[11px] font-semibold whitespace-nowrap border transition cursor-pointer ${
                      active
                        ? 'bg-[#0B0E17] text-white border-[#0B0E17]'
                        : 'bg-[#F6F7FB] text-slate-600 border-slate-200'
                    }">${opt.label}</button>`;
                  })
                  .join('')}
              </div>
            </div>

            <div class="grid grid-cols-2 gap-2.5">
              <div>
                <label class="text-[11px] font-medium text-slate-500">Original Price (Min ₹60)</label>
                <input type="number" min="60" max="1500" value="${escapeHtml(f.originalPrice)}" oninput="updateSellField('originalPrice', this.value)" class="w-full mt-1 h-10 px-3 rounded-xl border border-slate-200 bg-[#F6F7FB] text-xs font-bold text-[#0D1117] tabular-nums focus:outline-none focus:ring-2 focus:ring-rose-500" />
              </div>
              <div>
                <label class="text-[11px] font-medium text-slate-500">Quantity</label>
                <input type="number" min="1" max="6" value="${escapeHtml(f.seatCount)}" oninput="updateSellField('seatCount', this.value)" class="w-full mt-1 h-10 px-3 rounded-xl border border-slate-200 bg-[#F6F7FB] text-xs font-bold text-[#0D1117] tabular-nums focus:outline-none focus:ring-2 focus:ring-rose-500" />
              </div>
            </div>
          </div>

          <div id="sellPricingCard" class="bg-[#0B0E17] text-white rounded-[22px] p-4 space-y-2">
            <div class="flex justify-between text-xs text-slate-300">
              <span>Buyer pays (Original − ₹20)</span>
              <span id="sellBuyerTotal" class="font-bold text-white tabular-nums">₹${p.buyerTotal}</span>
            </div>
            <div class="flex justify-between text-xs text-slate-400">
              <span>Escrow commission</span>
              <span id="sellCommissionTotal" class="tabular-nums">- ₹${p.commissionTotal}</span>
            </div>
            <div class="border-t border-white/10 pt-2 flex justify-between items-center">
              <span class="text-xs font-semibold text-emerald-400">Your payout (30m post-show)</span>
              <span id="sellSellerTotal" class="text-base font-bold text-emerald-400 tabular-nums">₹${p.sellerTotal}</span>
            </div>
          </div>

          <div class="bg-white rounded-[22px] border border-[#E5E8F0] p-4 space-y-3">
            <label class="text-[11px] font-medium text-slate-500 block">Payout UPI ID</label>
            <div class="flex gap-2">
              <input type="text" value="${escapeHtml(f.upiId)}" oninput="updateSellField('upiId', this.value)" class="flex-1 h-10 px-3 rounded-xl border border-slate-200 bg-[#F6F7FB] text-xs font-semibold text-[#0D1117] focus:outline-none focus:ring-2 focus:ring-rose-500" />
              <button onclick="verifySellerUpi()" class="px-3.5 h-10 rounded-full bg-[#0B0E17] text-white text-xs font-semibold cursor-pointer">
                Verify
              </button>
            </div>
            <div class="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
              ${icon('check', 'w-3.5 h-3.5')}
              <span id="sellUpiVerifiedText">${escapeHtml(f.upiVerifiedName)}</span>
            </div>

            <label class="flex items-start gap-2.5 pt-1 cursor-pointer">
              <input type="checkbox" ${f.antiFraudAgreed ? 'checked' : ''} onchange="toggleAntiFraudCheck(this.checked)" class="mt-0.5 rounded text-[#E11D48]" />
              <span class="text-[11px] text-slate-600 leading-snug">
                I have not shared this QR elsewhere. Early gate entry forfeits <span id="antiFraudPenaltyText">₹${p.sellerTotal}</span> and bans my account.
              </span>
            </label>
          </div>

          <button id="sellPublishBtn" onclick="publishNewTicket()" class="w-full h-12 rounded-full bg-[#E11D48] hover:bg-rose-700 active:scale-[0.98] text-white font-semibold text-sm shadow-lg shadow-rose-600/25 transition cursor-pointer">
            Publish at ₹${p.buyerTotal}
          </button>
        </div>
      `;
    }

    function renderMyTicketsView() {
      const isPurchased = appState.myTicketsSubTab === 'purchased';

      const purchasedHtml = appState.myOrders.length
        ? appState.myOrders
            .map((o) => {
              const badge =
                o.escrowStatus === 'COMPLETED' || o.escrowStatus === 'PAYOUT_RELEASED'
                  ? '<span class="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold">Completed</span>'
                  : o.escrowStatus === 'DISPUTED'
                  ? '<span class="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[11px] font-semibold">Disputed</span>'
                  : o.escrowStatus === 'REFUNDED'
                  ? '<span class="px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 text-[11px] font-semibold">Refunded</span>'
                  : '<span class="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[11px] font-semibold">In Escrow</span>';

              return `
                <div class="bg-white rounded-[22px] border border-[#E5E8F0] p-4 shadow-xs space-y-3">
                  <div class="flex items-start gap-3">
                    <div class="w-11 h-14 rounded-xl overflow-hidden shrink-0 border border-black/10">
                      ${renderMoviePosterSvg(o.ticket.movie, o.orderId)}
                    </div>
                    <div class="flex-1 min-w-0">
                      <div class="flex items-start justify-between gap-2">
                        <h3 class="text-sm font-bold text-[#0D1117] truncate">${escapeHtml(o.ticket.movie)}</h3>
                        ${badge}
                      </div>
                      <p class="text-xs text-slate-500 mt-0.5 truncate">${escapeHtml(o.ticket.theater)} · ${escapeHtml(o.ticket.seats)}</p>
                      <p class="text-xs font-semibold text-[#E11D48] mt-0.5">${escapeHtml(o.ticket.showTime)}</p>
                    </div>
                  </div>
                  <div class="flex gap-2">
                    <button onclick="openGatePass('${o.orderId}')" class="flex-1 h-10 rounded-full bg-[#E11D48] text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer">
                      ${icon('qrCode', 'w-3.5 h-3.5')} Open Gate Pass
                    </button>
                    <button onclick="downloadTicketPng('${o.orderId}')" class="px-4 h-10 rounded-full bg-[#EEF1F6] text-[#0D1117] text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer">
                      ${icon('download', 'w-3.5 h-3.5')} PNG
                    </button>
                  </div>
                </div>
              `;
            })
            .join('')
        : `
          <div class="bg-white rounded-[22px] border border-[#E5E8F0] p-7 text-center space-y-2.5">
            <div class="w-12 h-12 rounded-2xl bg-[#EEF1F6] text-slate-600 flex items-center justify-center mx-auto">
              ${icon('ticket', 'w-6 h-6')}
            </div>
            <div class="text-sm font-bold text-[#0D1117]">No purchased passes yet</div>
            <p class="text-xs text-slate-500">Buy any ticket at ₹20 off to unlock your Gate Entry Pass here.</p>
            <button onclick="switchTab('feed')" class="mt-1 h-10 px-5 rounded-full bg-[#E11D48] text-white text-xs font-semibold cursor-pointer">
              Browse Passes
            </button>
          </div>
        `;

      const listedHtml = appState.myListings.length
        ? appState.myListings
            .map((t) => {
              const p = calcPricing(t.originalPrice, t.seatCount);
              return `
                <div class="bg-white rounded-[22px] border border-[#E5E8F0] p-4 shadow-xs space-y-2.5">
                  <div class="flex items-start justify-between">
                    <div>
                      <h3 class="text-sm font-bold text-[#0D1117]">${escapeHtml(t.movie)} · ${escapeHtml(t.city)}</h3>
                      <p class="text-xs text-slate-500 mt-0.5">${escapeHtml(t.theater)} · Seats ${escapeHtml(t.seats)}</p>
                    </div>
                    <span class="px-2.5 py-0.5 rounded-full ${
                      t.status === 'SOLD' ? 'bg-amber-50 text-amber-700' : 'bg-emerald-50 text-emerald-700'
                    } text-[11px] font-semibold">
                      ${t.status === 'SOLD' ? 'Sold' : 'Active'}
                    </span>
                  </div>
                  <div class="flex items-center justify-between pt-2 border-t border-slate-100">
                    <span class="text-xs text-slate-600">Payout <strong class="text-emerald-600 tabular-nums">₹${p.sellerTotal}</strong></span>
                    <button onclick="openShareModal('${t.id}')" class="inline-flex items-center gap-1 h-8 px-3 rounded-full bg-[#EEF1F6] text-[#0D1117] text-xs font-semibold cursor-pointer">
                      ${icon('share', 'w-3.5 h-3.5')} Share
                    </button>
                  </div>
                </div>
              `;
            })
            .join('')
        : `
          <div class="bg-white rounded-[22px] border border-[#E5E8F0] p-7 text-center space-y-2.5">
            <div class="w-12 h-12 rounded-2xl bg-[#EEF1F6] text-slate-600 flex items-center justify-center mx-auto">
              ${icon('upload', 'w-6 h-6')}
            </div>
            <div class="text-sm font-bold text-[#0D1117]">No active listings</div>
            <p class="text-xs text-slate-500">Upload a ticket screenshot to list in 15 seconds.</p>
            <button onclick="switchTab('sell')" class="mt-1 h-10 px-5 rounded-full bg-[#E11D48] text-white text-xs font-semibold cursor-pointer">
              Sell a Ticket
            </button>
          </div>
        `;

      return `
        <div class="space-y-3.5">
          <div class="grid grid-cols-2 gap-1 bg-[#E7EAF1] p-1 rounded-full">
            <button onclick="appState.myTicketsSubTab = 'purchased'; renderApp();" class="h-9 rounded-full text-xs font-semibold transition cursor-pointer ${
              isPurchased ? 'bg-white text-[#0D1117] shadow-xs' : 'text-slate-600'
            }">
              Purchased (${appState.myOrders.length})
            </button>
            <button onclick="appState.myTicketsSubTab = 'listed'; renderApp();" class="h-9 rounded-full text-xs font-semibold transition cursor-pointer ${
              !isPurchased ? 'bg-white text-[#0D1117] shadow-xs' : 'text-slate-600'
            }">
              My Listings (${appState.myListings.length})
            </button>
          </div>

          <div class="space-y-3">
            ${isPurchased ? purchasedHtml : listedHtml}
          </div>
        </div>
      `;
    }

    function renderProfileView() {
      const u = appState.userProfile;
      return `
        <div class="space-y-3.5">
          <div class="relative overflow-hidden rounded-[24px] bg-[#0B0E17] text-white p-4 flex items-center justify-between">
            <div class="absolute inset-0 opacity-40 pointer-events-none">
              ${renderMoviePosterSvg('Vidaamuyarchi', 'prof')}
            </div>
            <div class="relative z-10 flex items-center gap-3">
              <div class="relative w-12 h-12 rounded-full bg-[#E11D48] flex items-center justify-center text-base font-bold">
                ${escapeHtml(u.name.charAt(0).toUpperCase())}
                <span class="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-[#0B0E17]"></span>
              </div>
              <div>
                <div class="text-sm font-bold">${escapeHtml(u.name)}</div>
                <div class="text-xs text-slate-300 mt-0.5">${escapeHtml(u.email)} · Verified</div>
              </div>
            </div>
            <span class="relative z-10 px-2.5 py-1 rounded-full bg-white/10 text-emerald-300 text-[11px] font-semibold">Trust 100%</span>
          </div>

          <div class="grid grid-cols-2 gap-2.5">
            <div class="bg-white rounded-[20px] border border-[#E5E8F0] p-3.5">
              <div class="text-[11px] font-medium text-slate-500">Completed Swaps</div>
              <div class="text-xl font-bold text-[#0D1117] mt-1 tabular-nums">${u.completedSwaps}</div>
              <div class="text-[11px] font-semibold text-emerald-600 mt-0.5">Zero disputes</div>
            </div>
            <button onclick="openAiSettingsModal()" class="bg-white rounded-[20px] border border-[#E5E8F0] p-3.5 text-left hover:border-rose-300 transition cursor-pointer">
              <div class="flex items-center justify-between text-[11px] font-medium text-slate-500">
                <span>AI Engine</span>
                ${icon('sparkles', 'w-3.5 h-3.5 text-[#E11D48]')}
              </div>
              <div class="text-sm font-bold text-[#0D1117] mt-1.5">
                ${isLiveAiEnabled() ? 'Gemini 2.5' : 'Demo AI'}
              </div>
              <div class="text-[11px] font-semibold text-[#E11D48] mt-0.5">Configure</div>
            </button>
          </div>

          <div class="bg-white rounded-[22px] border border-[#E5E8F0] p-4 space-y-3">
            <div class="text-xs font-bold text-[#0D1117]">Account & Payout</div>

            <div>
              <label class="text-[11px] font-medium text-slate-500">Full Name</label>
              <input id="profNameInput" type="text" value="${escapeHtml(u.name)}" class="w-full mt-1 h-10 px-3 rounded-xl border border-slate-200 bg-[#F6F7FB] text-xs font-semibold text-[#0D1117] focus:outline-none focus:ring-2 focus:ring-rose-500" />
            </div>

            <div>
              <label class="text-[11px] font-medium text-slate-500">Email</label>
              <input id="profEmailInput" type="email" value="${escapeHtml(u.email)}" class="w-full mt-1 h-10 px-3 rounded-xl border border-slate-200 bg-[#F6F7FB] text-xs font-semibold text-[#0D1117] focus:outline-none focus:ring-2 focus:ring-rose-500" />
            </div>

            <div class="grid grid-cols-2 gap-2.5">
              <div>
                <label class="block text-[11px] font-medium text-slate-500">State / UT</label>
                ${renderLocationPickerButton({ kind: 'state', target: 'profile', id: 'profStateInput', labelId: 'profStateLabel', selectedValue: u.state })}
              </div>
              <div>
                <label class="block text-[11px] font-medium text-slate-500">City</label>
                ${renderLocationPickerButton({ kind: 'city', target: 'profile', id: 'profCityInput', labelId: 'profCityLabel', selectedValue: u.city })}
              </div>
            </div>

            <div>
              <label class="block text-[11px] font-medium text-slate-500">UPI ID</label>
              <input id="profUpiInput" type="text" value="${escapeHtml(u.upiId)}" class="block w-full mt-1 h-10 px-3 rounded-xl border border-slate-200 bg-[#F6F7FB] text-xs font-semibold text-[#0D1117] focus:outline-none focus:ring-2 focus:ring-rose-500" />
            </div>

            <button onclick="saveProfileDetails()" class="w-full h-11 rounded-full bg-[#0B0E17] hover:bg-slate-800 text-white font-semibold text-xs cursor-pointer transition">
              Save Changes
            </button>
          </div>

          <div class="bg-white rounded-[22px] border border-[#E5E8F0] divide-y divide-slate-100 overflow-hidden">
            <button onclick="openLegalModal('terms')" class="w-full px-4 h-12 flex items-center justify-between text-xs font-semibold text-[#0D1117] hover:bg-slate-50 cursor-pointer">
              <span>Terms & Conditions</span>
              ${icon('chevronRight', 'w-4 h-4 text-slate-400')}
            </button>
            <button onclick="openLegalModal('razorpay')" class="w-full px-4 h-12 flex items-center justify-between text-xs font-semibold text-[#0D1117] hover:bg-slate-50 cursor-pointer">
              <span>Razorpay Rules & Disclaimer</span>
              ${icon('chevronRight', 'w-4 h-4 text-slate-400')}
            </button>
            <button onclick="openLegalModal('refund')" class="w-full px-4 h-12 flex items-center justify-between text-xs font-semibold text-[#0D1117] hover:bg-slate-50 cursor-pointer">
              <span>Escrow & Refund Policy</span>
              ${icon('chevronRight', 'w-4 h-4 text-slate-400')}
            </button>
            <button onclick="openLegalModal('privacy')" class="w-full px-4 h-12 flex items-center justify-between text-xs font-semibold text-[#0D1117] hover:bg-slate-50 cursor-pointer">
              <span>Privacy Policy</span>
              ${icon('chevronRight', 'w-4 h-4 text-slate-400')}
            </button>
            <button onclick="openLegalModal('contact')" class="w-full px-4 h-12 flex items-center justify-between text-xs font-semibold text-[#0D1117] hover:bg-slate-50 cursor-pointer">
              <span>Contact & Grievance</span>
              ${icon('chevronRight', 'w-4 h-4 text-slate-400')}
            </button>
          </div>

          <button onclick="logoutUser()" class="w-full h-11 rounded-full border border-rose-200 bg-rose-50 text-rose-700 font-semibold text-xs cursor-pointer hover:bg-rose-100 transition">
            Sign Out
          </button>
        </div>
      `;
    }

    // =========================================================================
    // 10. MASTER SHELL RENDERER
    // =========================================================================
    function renderWebNavLinks(isDark) {
      if (appState.previewMode !== 'web') return '';
      const navItems = [
        { id: 'feed', ico: 'ticket', label: 'Browse' },
        { id: 'sell', ico: 'plus', label: 'Sell' },
        { id: 'tickets', ico: 'qrCode', label: 'Passes' },
        { id: 'profile', ico: 'user', label: 'Profile' }
      ];
      return `
        <nav aria-label="Web Navigation" class="hidden sm:flex items-center gap-1 p-1 rounded-full ${
          isDark ? 'bg-white/10 border border-white/10' : 'bg-white border border-[#E5E8F0]'
        }">
          ${navItems
            .map((item) => {
              const active = appState.subView === 'none' && appState.activeTab === item.id;
              return `
                <button type="button" onclick="switchTab('${item.id}')" class="h-8 px-3.5 rounded-full inline-flex items-center gap-1.5 text-xs font-semibold transition cursor-pointer ${
                  active
                    ? 'bg-[#E11D48] text-white shadow-xs'
                    : isDark
                    ? 'text-slate-200 hover:text-white hover:bg-white/10'
                    : 'text-slate-600 hover:text-[#0D1117] hover:bg-slate-100'
                }">
                  ${icon(item.ico, 'w-3.5 h-3.5')}
                  <span>${item.label}</span>
                </button>
              `;
            })
            .join('')}
        </nav>
      `;
    }

    function renderApp() {
      syncResponsiveMode();
      const isWeb = appState.previewMode === 'web';
      const phoneScreen = document.getElementById('phoneScreen');
      const header = document.getElementById('appHeader');
      const viewport = document.getElementById('appViewport');
      const bottomNav = document.getElementById('bottomNav');
      const backdrop = document.getElementById('brightnessBackdrop');
      const sceneLayer = document.getElementById('cinemaSceneLayer');

      const isAuthGate = !appState.isAuthenticated;
      const isFeedStage = appState.isAuthenticated && appState.subView === 'none' && appState.activeTab === 'feed';
      const isDetailsStage = appState.isAuthenticated && appState.subView === 'details';
      const isDarkGatePass = appState.isAuthenticated && appState.subView === 'pass';

      if (backdrop) {
        if (isDarkGatePass && appState.brightnessBoost) backdrop.classList.remove('hidden');
        else backdrop.classList.add('hidden');
      }

      if (sceneLayer) {
        if (isDarkGatePass) {
          const currentOrder = appState.myOrders.find((o) => o.orderId === appState.selectedOrderId) || appState.myOrders[0];
          sceneLayer.classList.remove('hidden');
          sceneLayer.innerHTML = renderCinemaBackdropSvg(currentOrder?.ticket?.movie || 'Vidaamuyarchi');
        } else {
          sceneLayer.classList.add('hidden');
          sceneLayer.innerHTML = '';
        }
      }

      // Viewport Edge-to-Edge vs Padded Layout
      const webPad = isWeb ? 'px-6 pt-5 pb-10' : 'px-4 pt-2 pb-28';
      if (isAuthGate || isFeedStage || isDetailsStage) {
        if (phoneScreen) phoneScreen.style.background = '#0B0E17';
        viewport.className = 'app-scroll relative z-20 px-0 pt-0 pb-0 bg-[#0B0E17]';
      } else if (isDarkGatePass) {
        if (phoneScreen) phoneScreen.style.background = '#0B0E17';
        viewport.className = `app-scroll relative z-20 ${isWeb ? 'px-6 pt-4 pb-10' : 'px-4 pt-2 pb-10'} bg-transparent`;
      } else {
        if (phoneScreen) phoneScreen.style.background = '#F6F7FB';
        viewport.className = `app-scroll relative z-20 ${webPad} bg-[#F6F7FB]`;
      }

      // Header
      if (isAuthGate) {
        header.className = `relative z-30 ${isWeb ? 'px-8 py-3 border-b border-white/10' : 'px-4 py-2'} bg-[#0B0E17] flex items-center justify-between sticky top-0 text-white`;
        header.innerHTML = `
          <div class="flex items-center gap-2">
            ${renderAppLogo('h-9 w-auto', false)}
            <span class="text-sm font-bold tracking-tight text-white">ShowSwap</span>
          </div>
          <div class="flex items-center gap-1.5">
            <button type="button" onclick="startSplashSequence()" class="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-slate-200 text-[11px] font-semibold cursor-pointer transition">Replay Intro</button>
            <span class="px-2.5 py-1 rounded-full bg-white/10 text-slate-200 text-[11px] font-semibold">Cinema Pass</span>
          </div>
        `;
      } else if (isDetailsStage) {
        header.className = `relative z-30 ${isWeb ? 'px-8 py-3 border-b border-white/10' : 'px-4 py-2'} bg-[#0B0E17] flex items-center justify-between sticky top-0 text-white`;
        header.innerHTML = `
          <button onclick="backToFeed()" class="inline-flex items-center gap-1.5 h-9 px-3 rounded-full bg-white/15 border border-white/15 text-xs font-semibold text-white cursor-pointer">
            ${icon('arrowLeft', 'w-3.5 h-3.5')} Back
          </button>
          <span class="text-xs font-bold text-white">Pass Details</span>
          <span class="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-semibold">Escrow</span>
        `;
      } else if (appState.subView === 'checkout') {
        header.className = `relative z-30 ${isWeb ? 'px-8 py-3 border-b border-slate-200' : 'px-4 py-2.5'} bg-[#F6F7FB]/95 backdrop-blur-md flex items-center justify-between sticky top-0`;
        header.innerHTML = `
          <button onclick="cancelCheckoutAndBack()" class="inline-flex items-center gap-1.5 h-9 px-3 rounded-full bg-white border border-[#E5E8F0] text-xs font-semibold text-[#0D1117] cursor-pointer">
            ${icon('arrowLeft', 'w-3.5 h-3.5')} Back
          </button>
          <span class="text-xs font-bold text-[#0D1117]">Escrow Checkout</span>
          <span class="px-2.5 py-1 rounded-full bg-white border border-[#E5E8F0] text-slate-600 text-[11px] font-semibold">UPI</span>
        `;
      } else if (isDarkGatePass) {
        header.className = `relative z-30 ${isWeb ? 'px-8 py-3' : 'px-4 py-2.5'} bg-transparent flex items-center justify-between sticky top-0 text-white`;
        header.innerHTML = `
          <button onclick="backToFeed()" class="inline-flex items-center gap-1.5 h-9 px-3 rounded-full bg-white/15 backdrop-blur-md border border-white/15 text-xs font-semibold text-white cursor-pointer">
            ${icon('arrowLeft', 'w-3.5 h-3.5')} Done
          </button>
          <span class="text-xs font-bold text-white">My Tickets</span>
          <span class="px-2.5 py-1 rounded-full bg-white/10 text-slate-200 text-[11px] font-medium">Offline</span>
        `;
      } else if (isFeedStage) {
        header.className = `relative z-30 ${isWeb ? 'px-8 py-3 border-b border-white/10' : 'px-4 py-2'} bg-[#0B0E17] flex items-center justify-between gap-3 sticky top-0 text-white`;
        header.innerHTML = `
          <div class="flex items-center gap-2.5">
            ${renderAppLogo('h-9 w-auto', false)}
            <div>
              <div class="text-[15px] font-bold tracking-tight text-white leading-none">ShowSwap</div>
              <div class="text-[11px] text-slate-400 mt-0.5">Always ₹20 off · Escrow</div>
            </div>
          </div>
          ${renderWebNavLinks(true)}
          <div class="flex items-center gap-1.5">
            <button onclick="openDevClockModal()" title="Dev Simulated Time Offset" class="inline-flex items-center gap-1 h-8 px-2.5 rounded-full ${
              engineState.simulatedTimeOffsetMs ? 'bg-amber-400 text-[#0D1117]' : 'bg-white/10 border border-white/15 text-slate-200'
            } text-[11px] font-semibold cursor-pointer tabular-nums">
              ${icon('clock', 'w-3.5 h-3.5')}
              <span>${formatOffsetShort(engineState.simulatedTimeOffsetMs)}</span>
            </button>
            <button onclick="openAiSettingsModal()" class="inline-flex items-center gap-1 h-8 px-2.5 rounded-full ${
              isLiveAiEnabled() ? 'bg-[#E11D48] text-white' : 'bg-white/10 border border-white/15 text-amber-300'
            } text-[11px] font-semibold cursor-pointer">
              ${icon('sparkles', 'w-3.5 h-3.5')}
              <span>${isLiveAiEnabled() ? 'Gemini' : 'AI'}</span>
            </button>
            <button onclick="switchTab('profile')" aria-label="Profile" class="relative w-8 h-8 rounded-full bg-white/15 border border-white/20 text-white text-xs font-bold flex items-center justify-center cursor-pointer">
              ${escapeHtml(appState.userProfile.name.charAt(0).toUpperCase())}
              <span class="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#0B0E17]"></span>
            </button>
          </div>
        `;
      } else {
        header.className = `relative z-30 ${isWeb ? 'px-8 py-3 border-b border-slate-200' : 'px-4 py-2.5'} bg-[#F6F7FB]/95 backdrop-blur-md flex items-center justify-between gap-3 sticky top-0`;
        header.innerHTML = `
          <div class="flex items-center gap-2.5">
            ${renderAppLogo('h-9 w-auto', true)}
            <div>
              <div class="text-[15px] font-bold tracking-tight text-[#0D1117] leading-none">ShowSwap</div>
              <div class="text-[11px] text-slate-500 mt-0.5">Always ₹20 off · Escrow</div>
            </div>
          </div>
          ${renderWebNavLinks(false)}
          <div class="flex items-center gap-1.5">
            <button onclick="openDevClockModal()" title="Dev Simulated Time Offset" class="inline-flex items-center gap-1 h-8 px-2.5 rounded-full ${
              engineState.simulatedTimeOffsetMs ? 'bg-amber-400 text-[#0D1117]' : 'bg-white border border-[#E5E8F0] text-slate-700'
            } text-[11px] font-semibold cursor-pointer tabular-nums">
              ${icon('clock', 'w-3.5 h-3.5')}
              <span>${formatOffsetShort(engineState.simulatedTimeOffsetMs)}</span>
            </button>
            <button onclick="openAiSettingsModal()" class="inline-flex items-center gap-1 h-8 px-2.5 rounded-full ${
              isLiveAiEnabled() ? 'bg-[#E11D48] text-white' : 'bg-white border border-[#E5E8F0] text-[#E11D48]'
            } text-[11px] font-semibold cursor-pointer">
              ${icon('sparkles', 'w-3.5 h-3.5')}
              <span>${isLiveAiEnabled() ? 'Gemini' : 'AI'}</span>
            </button>
            <button onclick="switchTab('profile')" aria-label="Profile" class="relative w-8 h-8 rounded-full bg-[#0B0E17] text-white text-xs font-bold flex items-center justify-center cursor-pointer">
              ${escapeHtml(appState.userProfile.name.charAt(0).toUpperCase())}
              <span class="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#F6F7FB]"></span>
            </button>
          </div>
        `;
      }

      const wrapWebCentered = (html, maxW = 'max-w-6xl') =>
        isWeb ? `<div class="w-full ${maxW} mx-auto px-2 lg:px-6">${html}</div>` : html;

      if (isAuthGate) {
        viewport.innerHTML = renderLoginView();
      } else if (isDetailsStage) {
        viewport.innerHTML = wrapWebCentered(renderDetailsView(), 'max-w-5xl');
      } else if (appState.subView === 'checkout') {
        viewport.innerHTML = wrapWebCentered(renderCheckoutView(), 'max-w-4xl');
      } else if (isDarkGatePass) {
        viewport.innerHTML = wrapWebCentered(renderGatePassView(), 'max-w-2xl');
      } else if (appState.activeTab === 'sell') {
        viewport.innerHTML = wrapWebCentered(renderSellView(), 'max-w-5xl');
      } else if (appState.activeTab === 'tickets') {
        viewport.innerHTML = wrapWebCentered(renderMyTicketsView(), 'max-w-6xl');
      } else if (appState.activeTab === 'profile') {
        viewport.innerHTML = wrapWebCentered(renderProfileView(), 'max-w-4xl');
      } else {
        viewport.innerHTML = renderFeedView();
      }

      if (isAuthGate || appState.subView === 'checkout' || isDarkGatePass) {
        bottomNav.classList.add('hidden');
      } else {
        bottomNav.classList.remove('hidden');
        const navItems = [
          { id: 'feed', ico: 'ticket', label: 'Browse' },
          { id: 'sell', ico: 'plus', label: 'Sell' },
          { id: 'tickets', ico: 'qrCode', label: 'Passes' },
          { id: 'profile', ico: 'user', label: 'Profile' }
        ];
        bottomNav.innerHTML = navItems
          .map((item) => {
            const isActive = appState.subView === 'none' && appState.activeTab === item.id;
            return `
              <button onclick="switchTab('${item.id}')" class="min-w-[68px] h-12 px-3 rounded-full flex items-center justify-center gap-1.5 transition cursor-pointer ${
                isActive
                  ? 'bg-[#E11D48] text-white shadow-sm'
                  : 'text-slate-500 hover:text-[#0D1117] hover:bg-slate-100/80'
              }">
                ${icon(item.ico, 'w-4 h-4')}
                ${isActive ? `<span class="text-xs font-semibold">${item.label}</span>` : ''}
              </button>
            `;
          })
          .join('');
      }
    }

    let splashTimer = null;
    let splashHideTimer = null;

    function startSplashSequence() {
      const el = document.getElementById('splashScreen');
      if (!el) return;
      clearTimeout(splashTimer);
      clearTimeout(splashHideTimer);

      el.classList.remove('hidden', 'splash-exit');
      // Restart CSS animations cleanly on replay
      el.querySelectorAll('.splash-glow, .splash-ring, .splash-logo-wrap, .splash-sheen, .splash-title, .splash-subtitle, .splash-progress-fill').forEach((node) => {
        node.style.animation = 'none';
        void node.offsetWidth;
        node.style.animation = '';
      });

      splashTimer = setTimeout(dismissSplash, 2500);
    }

    function dismissSplash() {
      const el = document.getElementById('splashScreen');
      if (!el || el.classList.contains('hidden')) return;
      clearTimeout(splashTimer);
      clearTimeout(splashHideTimer);
      el.classList.add('splash-exit');
      splashHideTimer = setTimeout(() => {
        el.classList.add('hidden');
        el.classList.remove('splash-exit');
      }, 560);
    }

    let resizeRaf = null;
    window.addEventListener('resize', () => {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        if (syncResponsiveMode()) renderApp();
      });
    });

    function initShowSwapApp() {
      syncResponsiveMode();
      renderApp();
      startSplashSequence();
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initShowSwapApp);
    } else {
      initShowSwapApp();
    }

// Lazy-load Razorpay checkout script only when payment is initiated
let razorpayScriptPromise = null;
function loadRazorpayScript() {
  if (window.Razorpay) return Promise.resolve();
  if (razorpayScriptPromise) return razorpayScriptPromise;
  razorpayScriptPromise = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://checkout.razorpay.com/v1/checkout.js';
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error('Failed to load Razorpay'));
    document.head.appendChild(s);
  });
  return razorpayScriptPromise;
}

// Client-side rate limiting for login and listing creation
const rateLimitStore = {};
function checkRateLimit(action, maxAttempts = 5, windowMs = 60000) {
  const now = Date.now();
  const list = (rateLimitStore[action] || []).filter((t) => now - t < windowMs);
  if (list.length >= maxAttempts) return false;
  list.push(now);
  rateLimitStore[action] = list;
  return true;
}

// Close modals on Escape key and trap focus inside #modalCard
document.addEventListener('keydown', (e) => {
  const overlay = document.getElementById('modalOverlay');
  if (!overlay || overlay.classList.contains('hidden')) return;
  if (e.key === 'Escape') {
    if (typeof closeModal === 'function') closeModal();
    return;
  }
  if (e.key === 'Tab') {
    const card = document.getElementById('modalCard') || overlay;
    const focusables = card.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])');
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});

// Restore Supabase Auth session on page load (handles Google OAuth redirect callback)
async function initSupabaseAuth() {
  const sb = window.ShowSwapSupabase;
  if (!sb || !sb.isConfigured()) return;
  try {
    const session = await sb.getSession();
    if (session && session.user && !appState.isAuthenticated) {
      appState.googleConnected = session.user.app_metadata?.provider === 'google';
      appState.userProfile.email = session.user.email || '';
      const metaName = session.user.user_metadata?.full_name || session.user.user_metadata?.name;
      if (metaName) appState.userProfile.name = metaName;
      completeSignIn('Signed in.');
    }
    const client = sb.getClient();
    if (client && client.auth) {
      client.auth.onAuthStateChange((_event, nextSession) => {
        if (nextSession && nextSession.user && !appState.isAuthenticated) {
          appState.googleConnected = nextSession.user.app_metadata?.provider === 'google';
          appState.userProfile.email = nextSession.user.email || '';
          const metaName = nextSession.user.user_metadata?.full_name || nextSession.user.user_metadata?.name;
          if (metaName) appState.userProfile.name = metaName;
          completeSignIn('Signed in.');
        }
      });
    }
  } catch (_) {}
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSupabaseAuth);
} else {
  initSupabaseAuth();
}
