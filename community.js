(() => {
  'use strict';

  const copy = {
    en: {
      eyebrow: 'EXPLORE OUR COMMUNITIES',
      headline: 'More than a home.',
      headlineAccent: 'A place to belong.',
      intro: 'Discover Louisville and the surrounding communities.',
      neighborhoods: 'Explore neighborhoods',
      neighborhoodHeading: 'Find your neighborhood.',
      homes: 'View homes',
      homesIn: 'View homes in',
      resources: 'Local resources.',
      resourceIntro: 'Schools, public libraries and city services around Louisville and New Albany.',
      credits: 'Photo credits',
      changes: 'WebP versions resized for the web and cropped to fit.',
      publicDomain: 'Public domain'
    },
    es: {
      eyebrow: 'EXPLORA NUESTRAS COMUNIDADES',
      headline: 'Más que una casa.',
      headlineAccent: 'Un lugar para sentirte en casa.',
      intro: 'Descubre Louisville y las comunidades cercanas.',
      neighborhoods: 'Explorar vecindarios',
      neighborhoodHeading: 'Encuentra tu vecindario.',
      homes: 'Ver viviendas',
      homesIn: 'Ver viviendas en',
      resources: 'Recursos locales.',
      resourceIntro: 'Escuelas, bibliotecas públicas y servicios municipales de Louisville y New Albany.',
      credits: 'Créditos de las fotografías',
      changes: 'Versiones WebP redimensionadas para la web y recortadas para ajustarse al diseño.',
      publicDomain: 'Dominio público'
    }
  };

  const neighborhoods = [
    {
      name: 'St. Matthews', image: 'st-matthews',
      subject: ['James Brown House', 'Casa James Brown'],
      description: [
        'Brown Park has walking paths on land donated to the city by the James Graham Brown family.',
        'Brown Park tiene senderos en terrenos que la familia de James Graham Brown donó a la ciudad.'
      ],
      author: 'w.marsh', source: 'James_Brown_House_Louisville_KY_Flickr.jpg', license: 'CC BY 2.0'
    },
    {
      name: 'Cherokee Triangle', image: 'cherokee-triangle',
      subject: ['Highland Presbyterian Church', 'Iglesia Presbiteriana de Highland'],
      description: [
        'This historic residential district sits between Bardstown Road and Cherokee Park.',
        'Este distrito residencial histórico está entre Bardstown Road y Cherokee Park.'
      ],
      author: 'Nyttend', source: 'Highlands_Presbyterian_Church,_Louisville.jpg', license: 'PD'
    },
    {
      name: 'Okolona', image: 'okolona',
      subject: ['South Central Regional Library', 'Biblioteca Regional South Central'],
      description: [
        'In southern Louisville, Okolona is home to the South Central Regional Library near Jefferson Mall.',
        'En el sur de Louisville, Okolona alberga la Biblioteca Regional South Central, cerca de Jefferson Mall.'
      ],
      author: 'Bpluke01', source: 'South_Central_Regional_Library_April_2024.jpg', license: 'CC BY 4.0'
    },
    {
      name: 'Russell', image: 'russell',
      subject: ['Western Library', 'Biblioteca Western'],
      description: [
        'This West Louisville neighborhood is home to the historic Western Library and Central High School.',
        'En este vecindario del oeste de Louisville se encuentran la histórica Biblioteca Western y Central High School.'
      ],
      author: 'Nyttend', source: 'Louisville_Free_Public_Library,_Western_Colored_Branch.jpg', license: 'PD'
    },
    {
      name: 'New Albany', image: 'new-albany',
      subject: ['Culbertson Mansion', 'Mansión Culbertson'],
      description: [
        'Across the Ohio River from Louisville, New Albany is home to the Culbertson Mansion State Historic Site.',
        'Al otro lado del río Ohio, frente a Louisville, New Albany alberga el sitio histórico estatal de la Mansión Culbertson.'
      ],
      author: 'j_m_d_imagery', source: 'Culbertson_Mansion.jpg', license: 'CC BY-SA 4.0'
    },
    {
      name: 'Fern Creek', image: 'fern-creek',
      subject: ['Jacob Johnson House, archival photo', 'Casa Jacob Johnson, foto de archivo'],
      description: [
        'Along Bardstown Road in southeast Louisville, Fern Creek has a public park with walking trails and sports courts.',
        'Junto a Bardstown Road, en el sureste de Louisville, Fern Creek cuenta con un parque público con senderos y canchas deportivas.'
      ],
      author: 'Historic American Buildings Survey / Library of Congress',
      source: 'https://loc.getarchive.net/media/jacob-johnson-house-7300-bardstown-road-louisville-jefferson-county-ky-6',
      license: 'HABS'
    }
  ];
  const skyline = {
    subject: ['Louisville, Kentucky', 'Louisville, Kentucky'],
    alt: ['The Louisville skyline across the Ohio River', 'Vista del centro de Louisville desde el otro lado del río Ohio'],
    author: 'Matt Ashworth', source: 'https://www.pexels.com/photo/skyscrapers-of-louisville-in-usa-19148164/',
    license: 'Pexels License'
  };
  const licenses = {
    'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0/',
    'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0/',
    'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
    HABS: 'https://www.loc.gov/rr/print/res/114_habs.html',
    'Pexels License': 'https://www.pexels.com/license/'
  };
  const resources = [
    ['school', 'https://www.jefferson.kyschools.us/', 'Jefferson County Public Schools', 'Escuelas públicas de Jefferson County'],
    ['city', 'https://louisvilleky.gov/', 'City of Louisville', 'Ciudad de Louisville'],
    ['map', 'https://www.gotolouisville.com/', 'Louisville Visitor Guide', 'Guía turística de Louisville'],
    ['book', 'https://www.lfpl.org/', 'Louisville Public Library', 'Biblioteca pública de Louisville'],
    ['city', 'https://cityofnewalbany.com/', 'City of New Albany', 'Ciudad de New Albany'],
    ['book', 'https://floydlibrary.org/', 'Floyd County Library', 'Biblioteca del condado de Floyd']
  ];
  const icons = {
    arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
    down: '<path d="M12 4v16m-6-6 6 6 6-6"/>',
    external: '<path d="M6 18 18 6M6 6h12v12"/>',
    school: '<path d="m3 9 9-5 9 5-9 5-9-5Zm4 3v6c2.6 2.7 7.4 2.7 10 0v-6m4-3v8"/>',
    city: '<path d="m3 9 9-5 9 5H3Zm2 11h14M4 17h16M7 9v8m5-8v8m5-8v8"/>',
    map: '<circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>',
    book: '<path d="M12 6c-2.8-2.3-6-2.7-9-2v14c3-.7 6.2-.3 9 2 2.8-2.3 6-2.7 9-2V4c-3-.7-6.2-.3-9 2Zm0 0v14"/>'
  };
  const icon = name => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${icons[name]}</svg>`;

  function render(language) {
    const index = language === 'es' ? 1 : 0;
    const text = copy[language];
    const cards = neighborhoods.map(({name, image, subject, description}) => `
      <li class="community-card reveal">
        <a href="#homes?neighborhood=${encodeURIComponent(name)}">
          <figure class="community-card-photo">
            <img src="./assets/community/${image}.webp" alt="" loading="lazy" decoding="async">
            <figcaption>${subject[index]}</figcaption>
          </figure>
          <h3>${name}</h3>
          <p>${description[index]}</p>
          <span class="community-card-action"><span aria-hidden="true">${text.homes}</span>
            <span class="community-sr-only">${text.homesIn} ${name}</span>${icon('arrow')}</span>
        </a>
      </li>`).join('');
    const resourceLinks = resources.map(([symbol, url, en, es]) => `
      <li><a href="${url}" target="_blank" rel="noopener noreferrer">
        <span class="community-resource-symbol">${icon(symbol)}</span>
        <span>${index ? es : en}</span>${icon('external')}
      </a></li>`).join('');
    const photoCredits = [skyline, ...neighborhoods].map(({subject, author, source, license}) => {
      const url = source.startsWith('https://') ? source : 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(source);
      const licenseText = license === 'PD' || license === 'HABS' ? text.publicDomain : license;
      return `<li><a href="${url}">${subject[index]}</a> · ${author} · ${licenses[license]
        ? `<a href="${licenses[license]}">${licenseText}</a>` : licenseText}</li>`;
    }).join('');

    return `
      <section class="community-opening" id="community" aria-labelledby="community-title">
        <div class="community-frame community-opening-layout">
          <div class="community-opening-copy">
            <p class="eyebrow">${text.eyebrow}</p>
            <h1 id="community-title">${text.headline} <em>${text.headlineAccent}</em></h1>
            <p class="community-lead">${text.intro}</p>
            <a class="community-discover" href="#community-neighborhoods">${text.neighborhoods}${icon('down')}</a>
          </div>
          <figure class="community-skyline">
            <img src="./assets/community/louisville.webp" width="1440" height="1080" alt="${skyline.alt[index]}" fetchpriority="high" decoding="async">
            <figcaption>${skyline.subject[index]}</figcaption>
          </figure>
        </div>
      </section>
      <section class="community-neighborhoods" id="community-neighborhoods" aria-labelledby="community-neighborhoods-title">
        <div class="community-frame">
          <h2 class="community-heading reveal" id="community-neighborhoods-title">${text.neighborhoodHeading}</h2>
          <ul class="community-card-list" role="list">${cards}</ul>
        </div>
      </section>
      <section class="community-local-resources" aria-labelledby="community-resources-title">
        <div class="community-frame community-resource-layout">
          <div class="reveal">
            <h2 class="community-heading" id="community-resources-title">${text.resources}</h2>
            <p>${text.resourceIntro}</p>
          </div>
          <ul class="community-resource-list reveal" role="list">${resourceLinks}</ul>
          <details class="community-credits">
            <summary>${text.credits}</summary>
            <p>${text.changes}</p>
            <ul>${photoCredits}</ul>
          </details>
        </div>
      </section>`;
  }

  window.OaktownCommunity = { render };
})();
