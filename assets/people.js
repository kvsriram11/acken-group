/* Group roster. Edit this file to add or update members.

   Fields (only name and group are required):
     name    Full name as the person wants it shown
     group   'phd' | 'ms-thesis' | 'ms-nonthesis' | 'ug' | 'collab'
     topic   Research topic in a few words (shown on the tile)
     bio     Two or three sentences (shown when the tile is opened)
     email   Add only with the person's permission
     links   { linkedin, scholar, github, orcid, website } — any you have
     match   Text that identifies the person in author lists, so their papers appear
     tags    Short labels shown in the profile

   Members appear in the order listed here. */
window.PEOPLE = [
  /* ---------- PhD students ---------- */
  { name: 'Fatema Dalal Chikani', group: 'phd' },
  { name: 'Jean-Paul Mugisha', group: 'phd' },
  { name: 'John Galati', group: 'phd' },
  { name: 'Minoti Karkhanis', group: 'phd' },
  { name: 'Rakesh Reddy Kunduru', group: 'phd' },
  { name: 'Naveen Babu Vanamala', group: 'phd' },
  { name: 'Sandy Dash', group: 'phd', match: 'Dash',
    topic: 'Intrusion-detection metrics', tags: ['Network security'],
    bio: 'Works on how intrusion-detection systems are evaluated, arguing that detection latency is a neglected metric alongside accuracy.' },
  { name: 'Shahram Hesari', group: 'phd',
    links: { linkedin: 'https://www.linkedin.com/in/shahram-h-hesari-35a52216b/' } },

  /* ---------- Graduate students: thesis track ---------- */
  { name: 'Venkata Sriram Kamarajugadda', group: 'ms-thesis' },
  { name: 'Naga Vinayaka Sunnyhith Yadlapalli', group: 'ms-thesis' },

  /* ---------- Graduate students: non-thesis track ---------- */
  { name: 'Sathwik Bandi', group: 'ms-nonthesis' },
  { name: 'Vamshi Krishna Thallapally', group: 'ms-nonthesis' },

  /* ---------- Undergraduate students ---------- */
  { name: 'Eileen Karimi', group: 'ug' },

  /* ---------- Collaborators ---------- */
  { name: 'Aurelien T. Mozipo', group: 'collab', match: 'Mozipo',
    topic: 'Power side-channel attacks', tags: ['Hardware security'],
    bio: 'Attends Research Night. Co-author with Dr. Acken on power side-channel analysis: attacks on AES FPGA implementations, residual vulnerabilities in lightweight-cipher finalists, and countermeasures against remote and local attacks.',
    links: { linkedin: 'https://www.linkedin.com/in/aurelien-mozipo-1a9bb011/' } },
  { name: 'Naresh K. Sehgal', group: 'collab', match: 'Sehgal',
    topic: 'Industry · cloud computing & security', tags: ['Cloud', 'Books'],
    bio: 'Long-time co-author on cloud computing, security and trust metrics, and co-author of three textbooks with Dr. Acken.' },
  { name: 'Robert B. Bass', group: 'collab', match: 'Bass',
    topic: 'PSU ECE · Energy Grid of Things', tags: ['Energy grid'],
    bio: 'Collaborator on Energy Grid of Things research, including trust models, privacy-preserving security and grid-service incentives for distributed energy resources.' },
  { name: 'David C. Burnett', group: 'collab', match: 'Burnett',
    topic: 'PSU ECE · low-power sensors', tags: ['Sensors'],
    bio: 'Collaborator on low-power networked sensor platforms for gas, air-quality and water-activity monitoring, and single-chip motes.' },
  { name: 'Marek A. Perkowski', group: 'collab', match: 'Perkowski',
    topic: 'PSU ECE · logic & quantum circuits', tags: ['Emerging computing'],
    bio: 'Collaborator on memristive logic circuits and ternary quantum finite automata.' },
  { name: 'Pramod Gupta', group: 'collab', match: 'Pramod Gupta',
    topic: 'Co-author · ML with Security', tags: ['Books'],
    bio: 'Co-author of Introduction to Machine Learning with Security (Springer, 2024).' },
];
