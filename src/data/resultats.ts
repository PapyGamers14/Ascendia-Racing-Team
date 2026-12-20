import type { ImageMetadata } from 'astro';
import type { Pays } from './pays';

import indyComete from '../assets/resultats/indy-8h-comete.webp';
import indyAstra from '../assets/resultats/indy-8h-astra.webp';
import indyBlaze from '../assets/resultats/indy-8h-blaze.webp';
import indyDark from '../assets/resultats/indy-8h-dark.webp';
import indyAcademy1 from '../assets/resultats/indy-8h-academy-1.webp';
import indyAcademy2 from '../assets/resultats/indy-8h-academy-2.webp';
import leMansAcademy1 from '../assets/resultats/le-mans-24h-academy-1-lmu.png';
import leMansGalaxy from '../assets/resultats/le-mans-24h-galaxy-lmu.png';
import oxfordBaligant from '../assets/resultats/oxford-baligant.png';
import oxfordWuilmus from '../assets/resultats/oxford-wuilmus.png';
import oxfordRumen from '../assets/resultats/oxford-rumen.png';
import vlnBaligant from '../assets/resultats/vln-baligant.png';
import vlnWuilmus from '../assets/resultats/vln-wuilmus.png';
import vlnBertschy from '../assets/resultats/vln-bertschy.png';
import vlnLambrecq from '../assets/resultats/vln-lambrecq.png';
import bahrainEclipse from '../assets/resultats/bahrain-eclipse.png';
import bahrainAcademy3 from '../assets/resultats/bahrain-academy-3.png';
import bahrainAcademy1 from '../assets/resultats/bahrain-academy-1.png';
import bahrainNebula from '../assets/resultats/bahrain-nebula.png';
import porsche992Blaze from '../assets/resultats/porsche-992-blaze.png';
import porsche992Astra from '../assets/resultats/porsche-992-astra.png';
import porsche992Dark from '../assets/resultats/porsche-992-dark.png';
import porsche992Comete from '../assets/resultats/porsche-992-comete.png';
import monzaNebula2026 from '../assets/resultats/monza-nebula-2026.png';
import monzaAcademy12026 from '../assets/resultats/monza-academy-1-2026.png';
import silverstonePochonBonnier from '../assets/resultats/silverstone-2026-pochon-bonnier.png';
import silverstoneBarbosaMatzinger from '../assets/resultats/silverstone-2026-barbosa-matzinger.png';
import silverstoneNakazumaVandenbosch from '../assets/resultats/silverstone-2026-nakazuma-vandenbosch.png';
import silverstoneLegrandDumange from '../assets/resultats/silverstone-2026-legrand-dumange.png';
import silverstoneLapinBarnier from '../assets/resultats/silverstone-2026-lapin-barnier.png';
import watkinsNebula from '../assets/resultats/watkins-glen-2026-nebula.png';
import watkinsAcademy2 from '../assets/resultats/watkins-glen-2026-academy-2.png';
import watkinsAcademy3 from '../assets/resultats/watkins-glen-2026-academy-3.png';
import watkinsEclipse from '../assets/resultats/watkins-glen-2026-eclipse.png';

// Résultats de la team, regroupés par course (de la plus récente à la plus ancienne).
// La page Résultats affiche les 3 dernières courses ; les entrées plus anciennes restent
// ici pour conserver l'historique et alimenter les podiums du Palmarès.
// Pour ajouter un résultat : dépose l'affiche dans src/assets/resultats/,
// importe-la ci-dessus puis ajoute un équipage dans la bonne course (ou une nouvelle course).

export interface Pilote { nom: string; pays?: Pays }

export interface Equipage {
  equipe?: string;       // nom de l'équipage Ascendia : Astra, Blaze… (vide pour une course en solo)
  position: number | 'DNF'; // classement final, ou 'DNF' en cas d'abandon
  split?: string;        // split iRacing, ex. "8/15"
  voiture: string;
  categorie: string;     // GTP, GT3, NASCAR…
  pilotes?: Pilote[];    // facultatif si l'affiche ne les nomme pas ; en solo, le pilote sert de titre
  note?: string;         // mention propre à cette carte, ex. « Course de consolation »
  affiche: ImageMetadata;
}

export interface Course {
  nom: string;
  jeu?: 'iRacing' | 'LMU'; // iRacing par défaut (sert au palmarès)
  serie?: string;        // ex. "Global Endurance Series"
  note?: string;         // ex. "Course de consolation"
  debut: string;         // AAAA-MM-JJ
  fin: string;
  circuit: string;
  equipages: Equipage[];
}

export const courses: Course[] = [
  {
    nom: '6 Heures de Watkins Glen', jeu: 'LMU', serie: 'Le Mans Ultimate', debut: '2026-12-19', fin: '2026-12-19', circuit: 'Watkins Glen International',
    equipages: [
      { equipe: 'Eclipse', position: 2, split: '6/12', voiture: 'LMP2', categorie: 'LMP2', affiche: watkinsEclipse,
        pilotes: [{ nom: 'Antoine Barbosa', pays: 'FR' }, { nom: 'Mickael Nakazuma', pays: 'BE' }] },
      { equipe: 'Academy 3', position: 7, split: '8/12', voiture: 'Porsche 911 GT3 R (992)', categorie: 'LMGT3', affiche: watkinsAcademy3,
        pilotes: [{ nom: 'Pierre Matzinger', pays: 'FR' }, { nom: 'Louis Thomé', pays: 'BE' }] },
      { equipe: 'Academy 2', position: 12, split: '2/10', voiture: 'Porsche 911 GT3 R (992)', categorie: 'LMGT3', affiche: watkinsAcademy2,
        pilotes: [{ nom: 'Vivien Pochon', pays: 'FR' }, { nom: 'Sébastien Bonnier', pays: 'FR' }] },
      { equipe: 'Nebula', position: 'DNF', split: '1/10', voiture: 'LMP2', categorie: 'LMP2', affiche: watkinsNebula,
        pilotes: [{ nom: 'Dérick Lapin', pays: 'FR' }, { nom: 'Nicolas Barnier', pays: 'FR' }] },
    ],
  },
  {
    nom: '6 Heures de Silverstone', jeu: 'LMU', serie: 'Le Mans Ultimate', debut: '2026-12-05', fin: '2026-12-05', circuit: 'Silverstone Circuit',
    equipages: [
      { position: 4, split: '4/10', voiture: 'BMW M4 GT3', categorie: 'LMGT3', affiche: silverstonePochonBonnier,
        pilotes: [{ nom: 'Vivien Pochon', pays: 'FR' }, { nom: 'Sébastien Bonnier', pays: 'FR' }] },
      { position: 5, split: '1/4', voiture: 'BMW M Hybrid V8', categorie: 'Hypercar', affiche: silverstoneBarbosaMatzinger,
        pilotes: [{ nom: 'Antoine Barbosa', pays: 'FR' }, { nom: 'Pierre Matzinger', pays: 'FR' }] },
      { position: 7, split: '6/13', voiture: 'Peugeot 9X8', categorie: 'Hypercar', affiche: silverstoneNakazumaVandenbosch,
        pilotes: [{ nom: 'Mickael Nakazuma', pays: 'BE' }, { nom: 'Yohan Van den Bosch', pays: 'BE' }] },
      { position: 15, split: '6/13', voiture: 'Ford Mustang GT3', categorie: 'LMGT3', affiche: silverstoneLegrandDumange,
        pilotes: [{ nom: 'Eric Legrand', pays: 'FR' }, { nom: 'Matys Dumange', pays: 'FR' }] },
      { position: 18, split: '1/11', voiture: 'BMW M4 GT3', categorie: 'LMGT3', affiche: silverstoneLapinBarnier,
        pilotes: [{ nom: 'Dérick Lapin', pays: 'FR' }, { nom: 'Nicolas Barnier', pays: 'FR' }] },
    ],
  },
  {
    nom: '992 Endurance Cup', serie: 'iRacing', debut: '2026-11-27', fin: '2026-11-29', circuit: 'À confirmer',
    equipages: [
      { equipe: 'Dark', position: 4, split: '5/5', voiture: 'Porsche 911 GT3 Cup (992)', categorie: 'Porsche Cup', affiche: porsche992Dark,
        pilotes: [{ nom: 'Damien Wuilmus', pays: 'BE' }, { nom: 'Grégory Havaux', pays: 'BE' }] },
      { equipe: 'Astra', position: 11, split: '3/5', voiture: 'Porsche 911 GT3 Cup (992)', categorie: 'Porsche Cup', affiche: porsche992Astra,
        pilotes: [{ nom: 'Eddy Velez', pays: 'FR' }, { nom: 'Christophe Vannobel', pays: 'FR' }] },
      { equipe: 'Comète', position: 11, split: '4/5', voiture: 'Porsche 911 GT3 Cup (992)', categorie: 'Porsche Cup', affiche: porsche992Comete,
        pilotes: [{ nom: 'François Lambrecq', pays: 'FR' }, { nom: 'Alain Bertschy', pays: 'CH' }] },
      { equipe: 'Blaze', position: 17, split: '4/5', voiture: 'Porsche 911 GT3 Cup (992)', categorie: 'Porsche Cup', affiche: porsche992Blaze,
        pilotes: [{ nom: 'François Baligant', pays: 'BE' }, { nom: 'Bruno Marchica', pays: 'BE' }] },
    ],
  },
  {
    nom: '6 Heures de Monza', jeu: 'LMU', serie: 'Le Mans Ultimate', debut: '2026-11-21', fin: '2026-11-22', circuit: 'Autodromo Nazionale Monza',
    equipages: [
      { equipe: 'Nebula', position: 10, split: '1/10', voiture: 'Hypercar', categorie: 'Hypercar', affiche: monzaNebula2026,
        pilotes: [{ nom: 'Dérick Lapin', pays: 'FR' }] },
      { equipe: 'Academy 1', position: 13, split: '7/23', voiture: 'Lexus RC F GT3', categorie: 'LMGT3', affiche: monzaAcademy12026,
        pilotes: [{ nom: 'Kévin Souyri', pays: 'FR' }, { nom: 'Eric Legrand', pays: 'FR' }] },
    ],
  },
  {
    nom: '8 Heures de Bahreïn', jeu: 'LMU', serie: 'Le Mans Ultimate', debut: '2026-11-14', fin: '2026-11-14', circuit: 'Bahrain International Circuit',
    equipages: [
      { equipe: 'Academy 3', position: 1, split: '3/9', voiture: 'Hypercar', categorie: 'Hypercar', affiche: bahrainAcademy3,
        pilotes: [{ nom: 'Antoine Barbosa', pays: 'FR' }] },
      { equipe: 'Academy 1', position: 6, split: '3/9', voiture: 'Ford Mustang GT3', categorie: 'LMGT3', affiche: bahrainAcademy1,
        pilotes: [{ nom: 'Kévin Souyri', pays: 'FR' }, { nom: 'Vivien Pochon', pays: 'FR' }] },
      { equipe: 'Nebula', position: 8, split: '1/9', voiture: 'BMW M Hybrid V8', categorie: 'Hypercar', affiche: bahrainNebula,
        pilotes: [{ nom: 'Dérick Lapin', pays: 'FR' }, { nom: 'Nicolas Barnier', pays: 'FR' }] },
      { equipe: 'Eclipse', position: 14, split: '4/9', voiture: 'Mercedes-AMG GT3', categorie: 'LMGT3', affiche: bahrainEclipse,
        pilotes: [{ nom: 'Eric Legrand', pays: 'FR' }, { nom: 'Mickael Nakazuma', pays: 'BE' }] },
    ],
  },
  {
    nom: '4 Heures de la VLN', debut: '2026-11-07', fin: '2026-11-08', circuit: 'Nürburgring Nordschleife',
    equipages: [
      { position: 2, split: '11/15', voiture: 'Mercedes-AMG GT3', categorie: 'GT3', affiche: vlnWuilmus,
        pilotes: [{ nom: 'Damien Wuilmus', pays: 'BE' }] },
      { position: 6, split: '9/15', voiture: 'Aston Martin Vantage GT3', categorie: 'GT3', affiche: vlnLambrecq,
        pilotes: [{ nom: 'François Lambrecq', pays: 'FR' }] },
      { position: 'DNF', split: '6/15', voiture: 'Mercedes-AMG GT3', categorie: 'GT3', affiche: vlnBaligant,
        pilotes: [{ nom: 'François Baligant', pays: 'BE' }] },
      { position: 'DNF', split: '12/20', voiture: 'Aston Martin Vantage GT3', categorie: 'GT3', affiche: vlnBertschy,
        pilotes: [{ nom: 'Alain Bertschy', pays: 'CH' }] },
    ],
  },
  {
    nom: '24 Heures du Mans', jeu: 'LMU', serie: 'Le Mans Ultimate', debut: '2026-10-24', fin: '2026-10-25', circuit: 'Circuit de la Sarthe',
    equipages: [
      { equipe: 'Academy 1', position: 15, split: '9/34', voiture: 'Lexus RC F GT3', categorie: 'LMGT3', affiche: leMansAcademy1,
        pilotes: [{ nom: 'Vivien Pochon', pays: 'FR' }, { nom: 'Kévin Souyri', pays: 'FR' }, { nom: 'Mickaël Nakazuma', pays: 'BE' }] },
      { equipe: 'Galaxy', position: 6, split: '14/34', voiture: 'Hypercar', categorie: 'Hypercar', affiche: leMansGalaxy,
        pilotes: [{ nom: 'Antoine Barbosa', pays: 'FR' }, { nom: 'Nicolas Rigobert', pays: 'FR' }, { nom: 'Jules Castro', pays: 'FR' }, { nom: 'Yohan Van den Bosch', pays: 'BE' }] },
    ],
  },
  {
    nom: 'I-FRN · Oxford Speedway', serie: 'Rookie Series · Fall 2026', debut: '2026-10-22', fin: '2026-10-22', circuit: 'Oxford Speedway',
    equipages: [
      { position: 15, voiture: 'Ford Mustang NASCAR', categorie: 'NASCAR', affiche: oxfordWuilmus, note: 'Course principale',
        pilotes: [{ nom: 'Damien Wuilmus', pays: 'BE' }] },
      { position: 16, voiture: 'Ford Mustang NASCAR', categorie: 'NASCAR', affiche: oxfordRumen, note: 'Course principale',
        pilotes: [{ nom: 'Nicolas Rumen', pays: 'FR' }] },
      { position: 17, voiture: 'Ford Mustang NASCAR', categorie: 'NASCAR', affiche: oxfordBaligant, note: 'Course principale',
        pilotes: [{ nom: 'François Baligant', pays: 'BE' }] },
    ],
  },
  {
    nom: "8 Heures d'Indianapolis", serie: 'iRacing Special Event', debut: '2026-10-16', fin: '2026-10-18', circuit: 'Indianapolis Motor Speedway',
    equipages: [
      { equipe: 'Dark', position: 5, split: '5/6', voiture: 'Ferrari 296 GT3', categorie: 'GT3', affiche: indyDark,
        pilotes: [{ nom: 'François Lambrecq', pays: 'FR' }, { nom: 'Alain Bertschy', pays: 'CH' }] },
      { equipe: 'Astra', position: 7, split: '4/6', voiture: 'Chevrolet Corvette Z06 GT3.R', categorie: 'GT3', affiche: indyAstra,
        pilotes: [{ nom: 'Antoine Barbosa', pays: 'FR' }, { nom: 'Nicolas Rumen', pays: 'FR' }] },
      { equipe: 'Academy 2', position: 24, split: '6/6', voiture: 'Ferrari 296 GT3', categorie: 'GT3', affiche: indyAcademy2,
        pilotes: [{ nom: 'Vincent Coomans', pays: 'BE' }, { nom: 'François Mahé', pays: 'FR' }] },
      { equipe: 'Academy 1', position: 31, split: '5/6', voiture: 'Ferrari 296 GT3', categorie: 'GT3', affiche: indyAcademy1,
        pilotes: [{ nom: 'Bruno Marchica', pays: 'BE' }, { nom: 'Michaël Wieczorek', pays: 'FR' }] },
      { equipe: 'Blaze', position: 34, split: '2/6', voiture: 'Ferrari 296 GT3', categorie: 'GT3', affiche: indyBlaze,
        pilotes: [{ nom: 'Christophe Vannobel', pays: 'FR' }, { nom: 'Eddy Velez', pays: 'FR' }] },
      { equipe: 'Comète', position: 'DNF', voiture: 'Porsche 911 GT3 R (992)', categorie: 'GT3', affiche: indyComete,
        pilotes: [{ nom: 'Damien Wuilmus', pays: 'BE' }, { nom: 'Thomas Doyen', pays: 'BE' }] },
    ],
  },
];
