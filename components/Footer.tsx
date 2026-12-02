import Link from 'next/link'
import { GererCookies } from '@/components/Consentement'
import AvailabilityBadge from '@/components/AvailabilityBadge'
import styles from './Footer.module.css'

const FOOTER_LINKS = {
  prestations: [
    { href: '/prestations/consultant-seo-geo', label: 'Consultant SEO & GEO' },
    { href: '/prestations/traffic-manager-sea', label: 'Traffic Manager SEA' },
    { href: '/prestations/audit-geo', label: 'Audit GEO' },
    { href: '/prestations/chef-de-projet-digital', label: 'Chef de Projet Digital' },
    { href: '/redaction-web', label: 'Rédaction web SEO' },
    { href: '/formation-seo', label: 'Formation SEO' },
    { href: '/formation-geo', label: 'Formation GEO' },
    { href: 'https://www.audiaa.fr', label: 'IA et No Code : Audiaa' },
  ],
  ressources: [
    { href: '/ressources', label: 'Ressources SEO et GEO' },
    { href: '/ressources/checklist-geo', label: 'Checklist GEO en 25 points' },
    { href: '/accompagnement-seo', label: 'Accompagnement SEO mensuel' },
    { href: '/pourquoi-consultant-seo', label: 'Pourquoi un consultant SEO ?' },
    { href: '/cout-prestation-seo', label: 'Coût d\'une prestation SEO' },
    { href: '/consultant-seo-freelance', label: 'Consultant SEO freelance' },
    { href: '/blog/audit-seo', label: 'Audit SEO : méthode complète' },
    { href: '/a-propos', label: 'À propos' },
    { href: '/reponses', label: 'Réponses SEO et GEO' },
    { href: '/blog', label: 'Blog SEO & GEO' },
  ],
  villes: [
    { href: '/consultant-seo-rennes', label: 'Consultant SEO Rennes' },
    { href: '/consultant-geo-rennes', label: 'Consultant GEO Rennes' },
    { href: '/consultant-seo-laval', label: 'Consultant SEO Laval' },
    { href: '/consultant-geo-laval', label: 'Consultant GEO Laval' },
    { href: '/consultant-seo-nantes', label: 'Nantes' },
    { href: '/consultant-geo-nantes', label: 'GEO à Nantes' },
    { href: '/consultant-seo-angers', label: 'Angers' },
    { href: '/consultant-seo-le-mans', label: 'Le Mans' },
    { href: '/consultant-seo-saint-malo', label: 'Saint-Malo' },
    { href: '/consultant-seo-dinard', label: 'Dinard' },
    { href: '/consultant-seo-vitre', label: 'Vitré' },
    { href: '/consultant-seo-mayenne', label: 'Mayenne' },
    { href: '/consultant-seo-brest', label: 'Brest' },
    { href: '/consultant-seo-vannes', label: 'Vannes' },
    { href: '/consultant-seo-bretagne', label: 'Bretagne' },
    { href: '/consultant-seo-pays-de-la-loire', label: 'Pays de la Loire' },
    { href: '/consultant-seo-a-distance', label: 'À distance' },
    { href: '/zones-intervention', label: "Toutes les zones" },
  ],
}

export default function Footer() {
  return (
    <footer className={styles.pied}>
      <div className={styles.piedInner}>
        <div className={styles.piedGrille}>
          <nav aria-label="Prestations">
            <p className={styles.piedColTitre}>Prestations</p>
            <ul className={styles.piedListe}>
              {FOOTER_LINKS.prestations.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.piedLien}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Ressources SEO">
            <p className={styles.piedColTitre}>Ressources SEO</p>
            <ul className={styles.piedListe}>
              {FOOTER_LINKS.ressources.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.piedLien}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Consultant SEO par ville">
            <p className={styles.piedColTitre}>Consultant SEO par ville</p>
            <ul className={styles.piedVilles}>
              {FOOTER_LINKS.villes.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.piedLien}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className={styles.piedBas}>
          <div className={styles.piedCopyGroupe}>
            <p className={styles.piedCopy}>© 2026 Aurélien PAGE · aurelienpage.fr</p>
            <AvailabilityBadge />
          </div>
          <div className={styles.piedReseaux}>
            <a href="https://linkedin.com/in/aurelienpage" target="_blank" rel="noopener noreferrer" className={styles.piedLienBas}>
              LinkedIn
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
