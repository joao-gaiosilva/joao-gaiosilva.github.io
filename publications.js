const PUBLICATIONS = [
  // --- JOURNAL ARTICLES ---
  {
    year: 2026,
    type: "Journal Articles",
    title: "Democracy On the Ballot: Populist Parties and the Politics of Referendums on Democracy Reforms",
    authors: "João Gaio e Silva",
    venue: "Politics",
    keywords: "populism, referendums, democratic reforms",
    url: ""
  },
  {
    year: 2025,
    type: "Journal Articles",
    title: "The Beliefs of Young Parliamentary Candidates on Democracy and the Moderation Role of Populism",
    authors: "Marco Lisi and João Gaio e Silva",
    venue: "Political Research Exchange",
    keywords: "youth representation, parliamentary candidates, populism",
    url: ""
  },
  {
    year: 2024,
    type: "Journal Articles",
    title: "Populism and Democratic Attitudes: Comparing Populist and Non-populist Candidates' Views on Democracy and its Alternatives",
    authors: "João Gaio e Silva and Marco Lisi",
    venue: "Party Politics",
    keywords: "democratic attitudes, political elites, populism",
    url: ""
  },
  {
    year: 2024,
    type: "Journal Articles",
    title: "Populist Parties and Democracy Reforms: A Quest for Transforming Representative Democracies?",
    authors: "João Gaio e Silva",
    venue: "Acta Politica",
    keywords: "populist parties, institutional reform, representative democracy",
    url: ""
  },
  {
    year: 2024,
    type: "Journal Articles",
    title: "Empowering the People: The Evolution and Impact of Portugal's Citizens Legislative Initiatives in a Comparative Perspective",
    authors: "Sofia Serra-Silva and João Gaio e Silva",
    venue: "Parliamentary Affairs",
    keywords: "citizens' initiatives, direct democracy, Portugal",
    url: ""
  },
  {
    year: 2024,
    type: "Journal Articles",
    title: "Calling a Spade a Spade: The Concept of Populism in the Portuguese Press (2012–2021)",
    authors: "João Gaio e Silva and André Marinha",
    venue: "Análise Social",
    keywords: "populism, media analysis, Portuguese press",
    url: ""
  },
  {
    year: 2023,
    type: "Journal Articles",
    title: "Campaigns without Civil Society? The Involvement of Organized Interests in Electoral Politics",
    authors: "Marco Lisi and João Gaio e Silva",
    venue: "Journal of Civil Society",
    keywords: "interest groups, electoral campaigns, civil society",
    url: ""
  },
  {
    year: 2022,
    type: "Journal Articles",
    title: "A Emergência de Novos Partidos Em Portugal: A Década de 2010",
    authors: "João Gaio e Silva",
    venue: "Relações Internacionais",
    keywords: "new parties, party system, Portugal",
    url: ""
  },
  {
    year: 2020,
    type: "Journal Articles",
    title: "Saving Representative Democracies? Institutional Reforms and Populist Agenda",
    authors: "Marco Lisi and João Gaio e Silva",
    venue: "Relações Internacionais",
    keywords: "institutional reforms, populism, representation",
    url: ""
  },

  // --- BOOK CHAPTERS & ENCYCLOPEDIA ENTRIES ---
  {
    year: 2026,
    type: "Book Chapters & Encyclopedia Entries",
    title: "Political Attitudes",
    authors: "José Santana Pereira and João Gaio e Silva",
    venue: "IPSA Companion to Political Science",
    keywords: "political attitudes, public opinion",
    url: ""
  },
  {
    year: 2026,
    type: "Book Chapters & Encyclopedia Entries",
    title: "Youth Representation in South Africa: From University Walls to Parliamentary Halls",
    authors: "André Marinha, João G. Conduto, and João Gaio e Silva",
    venue: "Youth Political Representation: A Global Perspective",
    keywords: "youth representation, South Africa, parliament",
    url: ""
  },
  {
    year: 2023,
    type: "Book Chapters & Encyclopedia Entries",
    title: "Portuguese Interest Groups and the European Union",
    authors: "Marco Lisi and João Gaio e Silva",
    venue: "Interest Groups and Political Representation in Portugal and Beyond",
    keywords: "interest groups, European Union, Portugal",
    url: ""
  },
  {
    year: 2023,
    type: "Book Chapters & Encyclopedia Entries",
    title: "Interest Groups in the Media",
    authors: "João Loureiro and João Gaio e Silva",
    venue: "Interest Groups and Political Representation in Portugal and Beyond",
    keywords: "interest groups, media coverage",
    url: ""
  },
  {
    year: 2022,
    type: "Book Chapters & Encyclopedia Entries",
    title: "A Ação Dos Grupos de Interesse No Processo Legislativo: Estudos de Caso",
    authors: "Pedro Nunes, João Gaio e Silva, and Marco Lisi",
    venue: "Os Grupos de Interesse No Sistema Político Português",
    keywords: "interest groups, legislative process, case studies",
    url: ""
  },
  {
    year: 2022,
    type: "Book Chapters & Encyclopedia Entries",
    title: "Os Grupos de Interesse Na Imprensa Portuguesa (1990–2019)",
    authors: "João Gaio e Silva and João Loureiro",
    venue: "Os Grupos de Interesse No Sistema Político Português",
    keywords: "interest groups, Portuguese press",
    url: ""
  }
];

// --- Automatic rendering (you don't need to edit below this line) ---
function createPubItem(pub, interactive = false) {
  const titleHtml = pub.url
    ? `<a href="${pub.url}" target="_blank" rel="noopener">${pub.title}</a>`
    : pub.title;

  let keywordsHtml = "";
  if (pub.keywords) {
    if (interactive) {
      const clickable = pub.keywords
        .split(",")
        .map(k => k.trim())
        .map(k => `<button type="button" class="kw-link" data-kw="${k}">${k}</button>`)
        .join(", ");
      keywordsHtml = `<div class="pub-keywords">Keywords: ${clickable}</div>`;
    } else {
      keywordsHtml = `<div class="pub-keywords">Keywords: ${pub.keywords}</div>`;
    }
  }

  return `
    <li class="pub-item">
      <span class="pub-year">${pub.year}</span>
      <div>
        <div class="pub-title">${titleHtml}</div>
        <div class="pub-meta">${pub.authors} <span class="pub-dot">·</span> ${pub.venue}</div>
        ${keywordsHtml}
      </div>
    </li>
  `;
}

// Homepage: mixes all types and shows the most recent items
function renderRecentPublications(containerId, limit = 5) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const sorted = [...PUBLICATIONS].sort((a, b) => b.year - a.year);
  const recent = sorted.slice(0, limit);

  container.innerHTML = `<ul class="pub-list">${recent.map(p => createPubItem(p, false)).join("")}</ul>`;
}

// Filter helper: searches title, authors, venue, keywords, and year
function filterPublications(query) {
  const q = (query || "").trim().toLowerCase();
  if (!q) return PUBLICATIONS;

  return PUBLICATIONS.filter(p => {
    const haystack = `${p.title} ${p.authors} ${p.venue} ${p.keywords} ${p.year}`.toLowerCase();
    return haystack.includes(q);
  });
}

// Publications tab: renders filtered list by Type or by Year
function renderPublications(containerId, mode = "type", query = "") {
  const container = document.getElementById(containerId);
  if (!container) return 0;

  const filtered = filterPublications(query);

  if (filtered.length === 0) {
    container.innerHTML = `<p class="pub-empty">No publications match "${query}".</p>`;
    return 0;
  }

  if (mode === "year") {
    const years = [...new Set(filtered.map(p => p.year))].sort((a, b) => b - a);
    container.innerHTML = years.map(year => {
      const items = filtered.filter(p => p.year === year);
      return `
        <h3 class="pub-group-title">${year}</h3>
        <ul class="pub-list">${items.map(p => createPubItem(p, true)).join("")}</ul>
      `;
    }).join("");
  } else {
    const types = [...new Set(filtered.map(p => p.type))];
    container.innerHTML = types.map(type => {
      const items = filtered
        .filter(p => p.type === type)
        .sort((a, b) => b.year - a.year);
      return `
        <h3 class="pub-group-title">${type}</h3>
        <ul class="pub-list">${items.map(p => createPubItem(p, true)).join("")}</ul>
      `;
    }).join("");
  }

  return filtered.length;
}
