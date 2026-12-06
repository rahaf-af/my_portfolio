import sdaSoftwareEngineering from '../../../assets/images/certificates/sda-software-engineering.png';
import techwinFrontend from '../../../assets/images/certificates/techwin-frontend.jpg';
import tuwaiqBootcamp from '../../../assets/images/certificates/tuwaiq-bootcamp.png';
import tuwaiqReact from '../../../assets/images/certificates/tuwaiq-react.png';

/* ============================================================
   ADD A CERTIFICATE = add one object here (in order, oldest first)
   + its name and issuer in locales/ar|en/certificates.json → items.<id>.

   seal   2 or 3 letters for the round seal (the issuer's initials)
   date   'YYYY-MM'
   image  the real certificate: put the file in src/assets/images/certificates/,
          import it at the top of this file, and use it here.
          Leave '' to show the drawn certificate instead.
   ============================================================ */

export interface Certificate {
    id: 'tuwaiqBootcamp' | 'tuwaiqReact' | 'sda' | 'techwin';
    seal: string;
    date: string;
    image: string;
}

export const CERTIFICATES: Certificate[] = [
    { id: 'tuwaiqBootcamp', seal: 'TQ', date: '2025-05', image: tuwaiqBootcamp },
    { id: 'tuwaiqReact', seal: 'TQ', date: '2025-05', image: tuwaiqReact },
    { id: 'sda', seal: 'SDA', date: '2025-11', image: sdaSoftwareEngineering },
    { id: 'techwin', seal: 'TW', date: '2026-07', image: techwinFrontend },
];

/** small tilts so the row looks like real cards laid on a table */
export const TILTS = [-2.5, 1.8, -1.6, 2.4];

/** '2025-05' → '2025.05', printed at the bottom of each card */
export const stamp = (date: string) => date.replace('-', '.');
