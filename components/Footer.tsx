import Link from 'next/link'
import { GererCookies } from '@/components/Consentement'
import AvailabilityBadge from '@/components/AvailabilityBadge'
import { CONTACT } from '@/config/contact'
import styles from './Footer.module.css'

// Pied de page de la refonte 2027 (refonte/04-ux.md, partie 3.3) : seules les pages gardées.
// Une page indexée ne lie jamais une page hors index ou redirigée.
const FOOTER_LINKS = {
  prestations: [
    { href: '/prestations/consultant-seo-geo', label: 'Consultant SEO et GEO' },
    { href: '/prestations/consultant-seo-geo#releve', label: 'Relevé de visibilité à 190 €' },
    { href: '/accompagnement-seo', label: 'Accompagnement SEO mensuel' },
    { href: '/redaction-web', label: 'Rédaction web SEO' },
    { href: '/netlinking-relations-presse', label: 'Netlinking : liens et citations IA' },
    { href: '/consultant-google-ads', label: 'Consultant Google Ads' },
    { href: '/formation-seo', label: 'Formation SEO et GEO' },
    { href: '/organismes-de-formation', label: 'Organismes de formation' },
    { href: '/prestations', label: 'Toutes les offres' },
    { href: '/cout-prestation-seo', label: 'Tarifs' },
  ],
  ressources: [
    { href: '/blog', label: 'Blog SEO et GEO' },
    { href: '/blog/audit-seo', label: 'Audit SEO : la méthode' },
    { href: '/reponses', label: 'Réponses courtes' },
    { href: '/ressources', label: 'Ressources gratuites' },
    { href: '/pourquoi-consultant-seo', label: 'Consultant SEO ou agence ?' },
    { href: '/a-propos', label: 'À propos' },
    { href: '/contact', label: 'Contact' },
  ],
  villes: [
    // Pages de lieu de la refonte (refonte/textes-lot-2b.md, partie C) : villes prioritaires visibles
    { href: '/consultant-seo-laval', label: 'Laval' },
    { href: '/consultant-seo-mayenne', label: 'Mayenne' },
    { href: '/consultant-seo-chateau-gontier', label: 'Château-Gontier' },
    { href: '/consultant-seo-rennes', label: 'Rennes' },
    { href: '/consultant-geo-rennes', label: 'GEO à Rennes' },
    { href: '/consultant-seo-vitre', label: 'Vitré' },
    { href: '/consultant-seo-fougeres', label: 'Fougères' },
    { href: '/consultant-seo-saint-malo', label: 'Saint-Malo' },
    { href: '/consultant-seo-dinard', label: 'Dinard' },
    { href: '/consultant-seo-bretagne', label: 'Bretagne' },
    { href: '/consultant-seo-a-distance', label: 'À distance' },
  ],
}

export default function Footer() {
  return (
    <footer className={styles.pied}>
      <div className={styles.piedInner}>
        <div className={styles.piedGrille}>
          <nav aria-label="Offres">
            <p className={styles.piedColTitre}>Offres</p>
            <ul className={styles.piedListe}>
              {FOOTER_LINKS.prestations.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.piedLien}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Ressources">
            <p className={styles.piedColTitre}>Ressources</p>
            <ul className={styles.piedListe}>
              {FOOTER_LINKS.ressources.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.piedLien}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Zones">
            <p className={styles.piedColTitre}>Où je travaille</p>
            <ul className={styles.piedVilles}>
              {FOOTER_LINKS.villes.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.piedLien}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className={styles.piedContact}>
          <p className={styles.piedColTitre}>Contact</p>
          <ul className={styles.piedContactListe}>
            <li>
              <a href={CONTACT.telHref} className={styles.piedLien}>{CONTACT.telAffiche}</a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`} className={styles.piedLien}>{CONTACT.email}</a>
            </li>
          </ul>
        </div>

        <div className={styles.piedBas}>
          <div className={styles.piedCopyGroupe}>
            <p className={styles.piedCopy}>© {new Date().getFullYear()} Aurélien Page · Basé entre Rennes et Laval, siège à Laval (Mayenne) · TVA non applicable, article 293 B du CGI</p>
            <p className={styles.piedCopy}>Aurélien Page, entrepreneur individuel · SIRET 823&nbsp;524&nbsp;731&nbsp;00036</p>
            <p className={styles.piedCopy}>
              Formation à Claude et agents IA :{' '}
              <a href="https://www.audiaa.fr" className={styles.piedLienBas}>Audiaa</a>, mon autre activité
            </p>
            <AvailabilityBadge />
          </div>
          <div className={styles.piedReseaux}>
            <a href="https://www.linkedin.com/in/aurelienpage" target="_blank" rel="noopener noreferrer" className={styles.piedLienBas}>
              LinkedIn
              <span className={styles.srOnly}> (nouvel onglet)</span>
            </a>
            <Link href="/mentions-legales" className={styles.piedLienBas}>Mentions légales</Link>
            <GererCookies className={styles.piedLienBas} />
            <a href="#" className={styles.piedLienBas}>Retour en haut ↑</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
