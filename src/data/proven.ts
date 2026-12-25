// PROVEN TRUE: conspiracies that were called paranoid until official records confirmed them.
// Each entry gets a card on the homepage ticker and a full entry on /proven/.
// Only add an entry when an official record (government file, court ruling, archive) backs it up, and link that record.
export const proven = [
  {
    slug: 'mkultra',
    years: '1953–1973',
    name: 'MKUltra',
    claim: 'The CIA was secretly testing mind-altering drugs on people.',
    found: 'The CIA ran a program testing LSD and other drugs on people, some of whom never knew they had been dosed. Most files were destroyed in 1973, but surviving records turned up in 1977 and led to a Senate hearing that year.',
    source: { label: 'U.S. Senate hearing, 1977', url: 'https://www.intelligence.senate.gov/sites/default/files/hearings/95mkultra.pdf' },
  },
  {
    slug: 'cointelpro',
    years: '1956–1971',
    name: 'COINTELPRO',
    claim: 'The FBI was spying on and sabotaging American activists.',
    found: 'The FBI secretly surveilled, infiltrated and worked to discredit domestic political groups, civil-rights leaders included. It came out after activists took files from an FBI office in Media, Pennsylvania in 1971, and the Senate Church Committee confirmed it.',
    source: { label: 'Church Committee hearings, Vol. 6: the FBI', url: 'https://www.intelligence.senate.gov/sites/default/files/94intelligence_activities_VI.pdf' },
  },
  {
    slug: 'northwoods',
    years: '1962',
    name: 'Operation Northwoods',
    claim: 'Military leaders planned fake attacks to start a war.',
    found: 'The Joint Chiefs of Staff signed off on proposals to stage fake attacks and hijackings and blame them on Cuba, as a pretext for invading. The Kennedy administration rejected the plan. The papers were declassified in 1997.',
    source: { label: 'National Security Archive', url: 'https://nsarchive2.gwu.edu/news/20010430/' },
  },
  {
    slug: 'gulf-of-tonkin',
    years: '1964',
    name: 'Gulf of Tonkin',
    claim: 'The attack used to escalate the Vietnam War never happened.',
    found: 'The second attack on U.S. ships, reported on August 4, 1964 and used to pass the Gulf of Tonkin Resolution, did not take place, according to the NSA\u2019s own historian. The NSA declassified that history in 2005.',
    source: { label: 'NSA declassified documents', url: 'https://www.nsa.gov/News-Features/Declassified-Documents/Gulf-of-Tonkin/' },
  },
  {
    slug: 'tuskegee',
    years: '1932–1972',
    name: 'The Tuskegee Study',
    claim: 'The government let sick men go untreated to study them.',
    found: 'The U.S. Public Health Service tracked hundreds of Black men with syphilis without treating them, even after penicillin became the standard cure in the 1940s. A 1972 news report ended it.',
    source: { label: 'CDC timeline', url: 'https://www.cdc.gov/tuskegee/about/timeline.html' },
  },
  {
    slug: 'nsa-phone-records',
    years: '2001–2015',
    name: 'NSA Mass Phone Records',
    claim: 'The government is collecting everyone\u2019s phone records.',
    found: 'Officials denied it until 2013, when leaked documents showed the NSA was collecting Americans\u2019 phone records in bulk. In 2020 a federal appeals court ruled the program violated the law and was likely unconstitutional.',
    source: { label: 'U.S. Court of Appeals ruling, 2020', url: 'https://law.justia.com/cases/federal/appellate-courts/ca9/13-50572/13-50572-2020-09-02.html' },
  },
] as const;
