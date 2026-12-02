import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { z } from 'zod'
import { controler } from '@/lib/securite'

// Mêmes règles que la validation côté client (components/Contact.tsx)
const facultatif = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((v) => v || undefined)

const contactSchema = z.object({
  // Besoin (pastilles, obligatoire) : sert aussi de paramètre à l'événement generate_lead
  besoin: z.enum(['seo-geo', 'google-ads', 'releve', 'formation', 'autre']),
  name: z.string().trim().min(2, 'Indiquez votre prénom et votre nom.').max(100),
  email: z.string().trim().max(200).email('Adresse e-mail invalide'),
  site: facultatif(200).refine((v) => !v || /^(https?:\/\/)?[^\s/.]+(\.[^\s/.]+)+(\/\S*)?$/i.test(v), {
    message: 'Adresse de site invalide',
  }),
  telephone: facultatif(30).refine(
    (v) => !v || (/^[0-9+().\s-]+$/.test(v) && v.replace(/\D/g, '').length >= 9 && v.replace(/\D/g, '').length <= 15),
    { message: 'Numéro invalide' }
  ),
  message: facultatif(5000),
  // « Comment m'avez-vous connu ? » (facultatif) : sert à compter les demandes venues des IA
  source: z.enum(['google', 'ia', 'linkedin', 'recommandation', 'autre']).optional(),
  // Source technique relevée par SourceTracker (après consentement, sinon en mémoire de navigation)
  referrer: z.string().max(2000).optional(),
  utmSource: z.string().max(200).optional(),
  landing: z.string().max(500).optional(),
  gclid: z.string().max(200).optional(),
})

const BESOIN_LABELS: Record<string, string> = {
  'seo-geo': 'Être mieux trouvé sur Google et les IA',
  'google-ads': 'Des demandes vite avec Google Ads',
  releve: 'Le relevé de visibilité à 390 €',
  formation: 'Former mon équipe',
  autre: 'Autre chose',
}

const SOURCE_LABELS: Record<string, string> = {
  google: 'Google',
  ia: 'Une IA (ChatGPT, Perplexity, Gemini, Claude…)',
  linkedin: 'LinkedIn',
  recommandation: 'Recommandation',
  autre: 'Autre',
}

// Évite l'injection de HTML dans le mail (les champs sont saisis par le visiteur)
const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export async function POST(request: NextRequest) {
  try {
    const resend = new Resend(process.env.RESEND_API_KEY)
    const body = await request.json()

    // Origine, limite d'envois, champ piège, durée, liste de blocage, Turnstile : voir lib/securite.ts
    const refus = await controler(request, body && typeof body === 'object' ? body : {}, 'contact')
    if (refus) return refus

    const result = contactSchema.safeParse(body)
    if (!result.success) {
      return NextResponse.json(
        { error: 'Données invalides', details: result.error.flatten() },
        { status: 400 }
      )
    }

    const { besoin, name, email, site, telephone, message, source, referrer, utmSource, landing, gclid } = result.data
    const techniqueParts = [
      referrer ? `référent : ${referrer}` : '',
      utmSource ? `utm_source : ${utmSource}` : '',
      landing ? `page d'entrée : ${landing}` : '',
      gclid ? `gclid : ${gclid}` : '',
    ].filter(Boolean)
    const technique = techniqueParts.length > 0 ? techniqueParts.join(' · ') : 'accès direct ou inconnu'
    const contactEmail =
      process.env.CONTACT_EMAIL ?? 'aurelienpage89@gmail.com'

    const timestamp = new Date().toLocaleString('fr-FR', {
      timeZone: 'Europe/Paris',
      dateStyle: 'full',
      timeStyle: 'short',
    })

    const besoinLabel = BESOIN_LABELS[besoin] ?? besoin
    const sourceLine = source === 'ia' ? ' [via IA]' : ''
    const adsLine = gclid ? ' [Google Ads]' : ''
    const lienSite = site ? (/^https?:\/\//i.test(site) ? site : `https://${site}`) : ''
    const telHref = telephone ? telephone.replace(/[^0-9+]/g, '') : ''

    // Ligne du tableau du mail (valeur déjà échappée)
    const ligne = (titre: string, valeur: string) => `<tr>
                    <td style="padding:12px 0;border-bottom:1px solid #eef2f7;">
                      <span style="display:block;font-size:11px;color:#8B9BB4;text-transform:uppercase;letter-spacing:0.8px;margin-bottom:4px;">${titre}</span>
                      ${valeur}
                    </td>
                  </tr>`

    const { error } = await resend.emails.send({
      from: 'contact@aurelienpage.fr',
      to: contactEmail,
      reply_to: email,
      subject: `[aurelienpage.fr] Demande de ${name} : ${besoinLabel}${sourceLine}${adsLine}`,
      html: `<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Nouvelle demande de contact</title>
  </head>
  <body style="margin:0;padding:0;background-color:#f4f6f9;font-family:Arial,sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f6f9;padding:40px 20px;">
      <tr>
        <td align="center">
          <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.08);">
            <!-- Header -->
            <tr>
              <td style="background-color:#0F1B2D;padding:32px 40px;text-align:center;">
                <h1 style="margin:0;color:#00B4D8;font-size:22px;font-weight:700;letter-spacing:-0.5px;">
                  Nouvelle demande de contact
                </h1>
                <p style="margin:8px 0 0;color:#8B9BB4;font-size:14px;">
                  Via aurelienpage.fr
                </p>
              </td>
            </tr>
            <!-- Body -->
            <tr>
              <td style="padding:36px 40px;">
                <table width="100%" cellpadding="0" cellspacing="0">
                  ${ligne('Besoin', `<span style="font-size:16px;color:#0F1B2D;font-weight:600;">${esc(besoinLabel)}</span>`)}
                  ${ligne('De', `<span style="font-size:16px;color:#0F1B2D;font-weight:600;">${esc(name)}</span>`)}
                  ${ligne('E-mail', `<a href="mailto:${esc(email)}" style="font-size:15px;color:#00B4D8;text-decoration:none;">${esc(email)}</a>`)}
                  ${site ? ligne('Site', `<a href="${esc(lienSite)}" style="font-size:15px;color:#00B4D8;text-decoration:none;">${esc(site)}</a>`) : ''}
                  ${telephone ? ligne('Téléphone', `<a href="tel:${esc(telHref)}" style="font-size:15px;color:#00B4D8;text-decoration:none;">${esc(telephone)}</a>`) : ''}
                  ${ligne("Comment m'a-t-il connu", `<span style="font-size:15px;color:#333;">${esc(source ? SOURCE_LABELS[source] ?? source : 'Non indiqué')}</span>`)}
                  ${ligne('Source technique', `<span style="font-size:13px;color:#666;">${esc(technique)}</span>`)}
                  <tr>
                    <td style="padding:16px 0;">
                      <span style="display:block;font-size:11px;color:#8B9BB4;text-transform:uppercase;letter-spacing:0.8px;margin-bottom:10px;">Message</span>
                      <div style="font-size:15px;color:#444;line-height:1.7;white-space:pre-wrap;">${message ? esc(message) : '(aucun message)'}</div>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <!-- Footer -->
            <tr>
              <td style="padding:20px 40px;background-color:#f8fafc;border-top:1px solid #eef2f7;">
                <p style="margin:0;font-size:12px;color:#aab4c4;">
                  aurelienpage.fr · Reçu le ${timestamp} · Cliquez sur &ldquo;Répondre&rdquo; pour répondre directement à ${esc(name)}.
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`,
    })

    if (error) {
      return NextResponse.json(
        { error: "Erreur lors de l'envoi de l'email" },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    )
  }
}
