// Calendrier des iRacing Special Events 2027 (source : affiche Ascendia Racing fournie par la team)
// Pour signaler qu'Ascendia participe à une course : ajoute `ascendia: true`.
//
// Seules les courses d'une des catégories ci-dessous sont affichées sur le site ;
// les autres catégories sont retirées de l'affichage.
export const CATEGORIES_SUIVIES = ['NASCAR', 'IndyCar', 'GTP', 'LMP2', 'LMP3', 'GT3', 'GT4', 'Porsche Cup'];

export type TypeEvenement = 'team' | 'super' | 'standard';

export interface Evenement {
  debut: string;        // AAAA-MM-JJ
  fin: string;          // AAAA-MM-JJ
  nom: string;
  circuit: string;
  classes: string;
  type: TypeEvenement;  // team = Team Event, super = Super Session
  ascendia?: boolean;   // true = la team est engagée
}

const tousLesEvenements: Evenement[] = [
  { debut: '2027-01-22', fin: '2027-01-24', nom: 'Daytona 24', circuit: 'Daytona International Speedway', classes: 'GTP, LMP2, GT3', type: 'team' },
  { debut: '2027-02-17', fin: '2027-02-22', nom: 'Daytona 500', circuit: 'Daytona International Speedway', classes: 'NASCAR Cup', type: 'standard' },
  { debut: '2027-02-26', fin: '2027-02-28', nom: 'Bathurst 12', circuit: 'Mount Panorama Circuit', classes: 'GT3, GT4', type: 'team' },
  { debut: '2027-03-26', fin: '2027-03-28', nom: 'Sebring 12', circuit: 'Sebring International Raceway', classes: 'GTP, LMP2, GT3', type: 'team' },
  { debut: '2027-04-30', fin: '2027-05-02', nom: 'Texas 8 Hour', circuit: 'Circuit of the Americas', classes: 'GT3', type: 'team' },
  { debut: '2027-05-07', fin: '2027-05-09', nom: 'Nürburgring 24h', circuit: 'Nürburgring Gesamtstrecke 24h', classes: 'GT3, GT4, Porsche Cup', type: 'team' },
  { debut: '2027-05-11', fin: '2027-05-17', nom: 'Indy 500 — Fixed', circuit: 'Indianapolis Motor Speedway', classes: 'IndyCar (Dallara IR-18)', type: 'standard' },
  { debut: '2027-05-18', fin: '2027-05-24', nom: 'Indy 500 — Open', circuit: 'Indianapolis Motor Speedway', classes: 'IndyCar (Dallara IR-18)', type: 'standard' },
  { debut: '2027-05-26', fin: '2027-05-31', nom: 'World 600', circuit: 'Charlotte Motor Speedway', classes: 'NASCAR Cup', type: 'standard' },
  { debut: '2027-06-18', fin: '2027-06-20', nom: 'Watkins Glen 6 Hour', circuit: 'Watkins Glen International', classes: 'GTP, LMP2, GT3', type: 'team' },
  { debut: '2027-07-09', fin: '2027-07-11', nom: 'Spa 24', circuit: 'Circuit de Spa-Francorchamps', classes: 'GT3', type: 'team' },
  { debut: '2027-07-21', fin: '2027-07-26', nom: 'Brickyard 400', circuit: 'Indianapolis Motor Speedway', classes: 'NASCAR Cup', type: 'standard' },
  { debut: '2027-07-30', fin: '2027-08-01', nom: '6 Hours of Road America', circuit: 'Road America', classes: 'GTP, LMP2, GT3', type: 'team' },
  { debut: '2027-08-27', fin: '2027-08-29', nom: 'Suzuka 1000 km', circuit: 'Suzuka Circuit', classes: 'GT3', type: 'team' },
  { debut: '2027-09-01', fin: '2027-09-06', nom: 'Southern 500', circuit: 'Darlington Raceway', classes: 'NASCAR Cup', type: 'standard' },
  { debut: '2027-09-17', fin: '2027-09-19', nom: 'Silverstone 24 Hour', circuit: 'Silverstone', classes: 'GT3, GT4', type: 'team' },
  { debut: '2027-10-01', fin: '2027-10-03', nom: 'Petit Le Mans', circuit: 'Michelin Raceway Road Atlanta', classes: 'GTP, LMP2, GT3', type: 'team' },
  { debut: '2027-11-10', fin: '2027-11-15', nom: 'Homestead Championship', circuit: 'Homestead-Miami Speedway', classes: 'NASCAR Cup', type: 'standard' },
  { debut: '2027-11-26', fin: '2027-11-28', nom: 'Creventic 992 Endurance Cup', circuit: 'Circuit de Spa-Francorchamps', classes: 'Porsche Cup 992.2', type: 'team' },
];

/** Garde, dans "GT3, Pcup, GT4, Touring", uniquement les catégories suivies ("GT3, GT4") */
function categoriesSuivies(classes: string) {
  return classes
    .split(',')
    .map((c) => c.trim())
    .filter((c) => CATEGORIES_SUIVIES.some((cat) => new RegExp(`\\b${cat}\\b`, 'i').test(c)));
}

/** Les événements affichés sur le site : uniquement ceux des catégories suivies */
export const evenements: Evenement[] = tousLesEvenements
  .map((e) => ({ ...e, classes: e.ascendia ? e.classes : categoriesSuivies(e.classes).join(', ') }))
  .filter((e) => e.classes !== '');

// ================= CALENDRIER LMU (Le Mans Ultimate) =================
// Séparé du calendrier iRacing : jamais mélangé, affiché en rouge Ferrari, et PAS filtré
// par CATEGORIES_SUIVIES (toutes les catégories LMU sont gardées).
// Les dates LMU sont données par semaine (« w/c » = semaine commençant le …).

export interface EvenementLmu {
  semaine: string;   // lundi de la semaine de course, AAAA-MM-JJ
  nom: string;
  circuit: string;
  classes: string;
  ascendia?: string; // date de la course d'Ascendia (AAAA-MM-JJ) si la team est engagée → bloc mis en avant
  finAscendia?: string; // dernier jour si la course d'Ascendia dure plusieurs jours
}

export const evenementsLmu: EvenementLmu[] = [
  { semaine: '2026-09-29', nom: '6 Hours of Fuji', circuit: 'Fuji Speedway', classes: 'Hypercar, LMGT3', ascendia: '2026-10-03' },
  { semaine: '2026-10-06', nom: '10 Hours of Road Atlanta', circuit: 'Michelin Raceway Road Atlanta', classes: 'Hypercar, WEC LMP2, LMGT3', ascendia: '2026-10-10' },
  { semaine: '2026-10-13', nom: '4 Hours of Portimão', circuit: 'Algarve International Circuit', classes: 'ELMS LMP2, LMP3, LMGT3' },
  { semaine: '2026-10-20', nom: '24 Hours of Le Mans', circuit: 'Circuit de la Sarthe', classes: 'Hypercar, WEC LMP2, LMGT3', ascendia: '2026-10-24' },
  { semaine: '2026-11-09', nom: '8 Hours of Bahrain', circuit: 'Bahrain International Circuit', classes: 'Hypercar, LMGT3', ascendia: '2026-11-14' },
  { semaine: '2026-11-16', nom: '6 Hours of Monza', circuit: 'Autodromo Nazionale Monza', classes: 'Hypercar, LMGT3', ascendia: '2026-11-21', finAscendia: '2026-11-22' },
  { semaine: '2026-12-01', nom: '6 Hours of Silverstone', circuit: 'Silverstone', classes: 'Hypercar, LMGT3', ascendia: '2026-12-05' },
  { semaine: '2026-12-14', nom: '6 Hours of Watkins Glen', circuit: 'Watkins Glen International', classes: 'Hypercar, LMGT3', ascendia: '2026-12-19' },
];

/** dernier jour de la semaine de course (lundi + 6 jours) */
export const finDeSemaine = (lundi: string) => {
  const d = new Date(lundi + 'T12:00:00');
  d.setDate(d.getDate() + 6);
  return d.toISOString().slice(0, 10);
};

export const libelleType: Record<TypeEvenement, string> = {
  team: 'Team Event',
  super: 'Super Session',
  standard: 'Special Event',
};

const d = (iso: string) => new Date(iso + 'T12:00:00');
const mois = (iso: string) => d(iso).toLocaleDateString('fr-FR', { month: 'short' }).replace('.', '');

/** "25 – 27 sept", "30 juin – 6 juil", "28 janv" */
export function plage(debut: string, fin: string) {
  const j1 = d(debut).getDate();
  const j2 = d(fin).getDate();
  if (debut === fin) return `${j1} ${mois(debut)}`;
  if (mois(debut) === mois(fin)) return `${j1} – ${j2} ${mois(fin)}`;
  return `${j1} ${mois(debut)} – ${j2} ${mois(fin)}`;
}

export function moisLong(iso: string) {
  return d(iso).toLocaleDateString('fr-FR', { month: 'long' });
}
