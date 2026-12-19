import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArticleCtaBand,
  DoteraPackCard,
  DOTERA_PACK_SOMMEIL,
  SimpleSiteFooter,
  SimpleSiteNav,
} from '@/components/SimpleSiteChrome';

export const metadata: Metadata = {
  title: "Réveil à 4h du matin en (pré)ménopause : pourquoi et que faire | natura'bio by yas",
  description:
    'Tu te réveilles à 3h ou 4h du matin sans pouvoir te rendormir ? Comprendre le lien avec la périménopause, le cortisol et le système nerveux, et 7 gestes naturels pour retrouver des nuits complètes.',
  alternates: { canonical: 'https://naturabioyas.fr/blog/reveil-4h-du-matin-menopause' },
  openGraph: {
    title: 'Réveil à 4h du matin en (pré)ménopause : pourquoi et que faire',
    description:
      'Le lien entre hormones, cortisol et système nerveux — et 7 gestes naturels pour retrouver le sommeil.',
    locale: 'fr_FR',
    type: 'article',
  },
};

const h2 = 'text-xl font-semibold text-[#2A3A32] pt-2';
const strong = 'text-[#2A3A32]';

export default function Reveil4hArticlePage() {
  return (
    <div className="min-h-screen bg-[#F9F6F0] text-[#2A3A32]">
      <SimpleSiteNav />

      <article className="mx-auto max-w-3xl px-4 sm:px-6 py-10 sm:py-14">
        <p className="text-[#4A9B8C] text-xs tracking-[2px] font-medium uppercase mb-3">
          Sommeil &amp; ménopause
        </p>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-tight mb-4">
          Réveil à 4h du matin en (pré)ménopause : pourquoi, et comment retrouver tes nuits
        </h1>
        <p className="text-[#5A6B62] text-base sm:text-lg leading-relaxed mb-8">
          Ça t&apos;est déjà arrivé d&apos;ouvrir les yeux à 4h du matin, l&apos;esprit déjà en
          marche, et de regarder le plafond jusqu&apos;au réveil ? Tu n&apos;es pas seule, et ce
          n&apos;est pas « dans ta tête ».
        </p>

        <div className="card rounded-3xl p-5 sm:p-8 bg-white space-y-5 text-[15px] text-[#5A6B62] leading-relaxed">
          <p>
            Beaucoup de femmes autour de 40-50 ans décrivent exactement la même chose : elles
            s&apos;endorment sans trop de mal… puis se réveillent entre 3h et 5h, parfois en sueur,
            souvent avec la tête qui tourne déjà (la liste du lendemain, les enfants, le travail, les
            soucis). Et impossible de se rendormir.
          </p>

          <h2 className={h2}>Pourquoi ces réveils arrivent souvent à la quarantaine</h2>
          <p>
            Pendant la <strong className={strong}>périménopause</strong>{' '}(les années avant
            l&apos;arrêt des règles, qui peuvent commencer dès 40 ans), plusieurs choses changent en
            même temps :
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong className={strong}>La progestérone baisse.</strong>{' '}Elle a un effet naturellement
              apaisant sur le sommeil. Quand elle diminue, le sommeil devient plus léger et plus
              fragile.
            </li>
            <li>
              <strong className={strong}>Les œstrogènes fluctuent.</strong>{' '}Ces variations jouent sur
              la régulation de la température : bouffées de chaleur et sueurs nocturnes peuvent te
              réveiller sans que tu t&apos;en rendes compte.
            </li>
            <li>
              <strong className={strong}>Le cortisol remonte en fin de nuit.</strong>{' '}C&apos;est
              normal : c&apos;est l&apos;hormone qui prépare ton réveil. Mais si tu es stressée ou
              épuisée depuis longtemps, ce pic peut arriver plus tôt et plus fort, et te sortir du
              sommeil vers 3h-4h.
            </li>
            <li>
              <strong className={strong}>Ton système nerveux est en mode « alerte ».</strong>{' '}Quand tu
              portes beaucoup (charge mentale, mère solo, travail, inquiétudes), ton corps reste en
              vigilance, même la nuit. Le moindre signal (chaleur, bruit, envie d&apos;uriner) suffit
              alors à te réveiller complètement.
            </li>
          </ul>
          <p>
            Autrement dit : ce n&apos;est pas un manque de volonté. C&apos;est un corps qui change et
            un système nerveux fatigué. Et les deux s&apos;accompagnent.
          </p>

          <h2 className={h2}>7 gestes naturels pour retrouver des nuits plus complètes</h2>
          <ol className="list-decimal pl-5 space-y-3">
            <li>
              <strong className={strong}>Ne cherche pas à « forcer » le sommeil.</strong>{' '}Si tu es
              réveillée depuis plus de 20 minutes, lève-toi, lumière douce, et fais quelque chose de
              calme (lecture papier, respiration) jusqu&apos;à ce que le sommeil revienne. Rester à
              lutter dans le lit apprend au cerveau que le lit = stress.
            </li>
            <li>
              <strong className={strong}>Expire plus long que tu n&apos;inspires.</strong>{' '}Inspire sur
              4 temps, expire sur 6 à 8, pendant quelques minutes. L&apos;expiration longue envoie un
              signal de sécurité à ton système nerveux (c&apos;est le frein naturel du stress).
            </li>
            <li>
              <strong className={strong}>Vide ta tête avant de dormir.</strong>{' '}5 minutes le soir pour
              écrire tout ce qui tourne : tâches, inquiétudes, idées. Garde le carnet près du lit : si
              une pensée te réveille, tu la notes et tu la laisses au papier.
            </li>
            <li>
              <strong className={strong}>Garde la chambre fraîche.</strong>{' '}Une chambre autour de
              17-18 °C, des draps en coton ou en lin, et une couche facile à enlever limitent les
              réveils liés à la chaleur.
            </li>
            <li>
              <strong className={strong}>Allège le soir.</strong>{' '}Alcool, café après 14h, sucre et
              repas lourds tardifs fragilisent le sommeil de fin de nuit. Un dîner plus léger, avec
              une source de protéines, aide à éviter les réveils liés aux variations de glycémie.
            </li>
            <li>
              <strong className={strong}>Crée un rituel du soir apaisant.</strong>{' '}Lumière tamisée,
              écrans éteints 30 à 60 minutes avant, infusion (mélisse, verveine, tilleul) et une odeur
              douce comme la lavande en diffusion : ton corps apprend que c&apos;est l&apos;heure de
              descendre.
            </li>
            <li>
              <strong className={strong}>Prends la lumière du matin.</strong>{' '}10 à 20 minutes dehors
              en début de journée aident à recaler ton horloge interne, et donc ton sommeil du soir.
            </li>
          </ol>

          <DoteraPackCard
            title="Pour ton rituel du soir"
            description="Si tu aimes les huiles essentielles, voici le pack que j'utilise pour accompagner l'endormissement :"
            href={DOTERA_PACK_SOMMEIL}
            details={[
              '30 min avant le coucher : 3–4 gouttes dans le diffuseur.',
              'Au coucher : une petite application sous les pieds ou sur les poignets.',
              'Commence léger : une odeur douce suffit pour signaler à ton corps que la journée est finie.',
            ]}
          />

          <h2 className={h2}>Quand en parler à ton médecin</h2>
          <p>
            Ces gestes aident beaucoup de femmes, mais ils ne remplacent pas un avis médical. Parles-en
            à ton médecin ou à ta gynécologue si tes réveils durent depuis plusieurs semaines et
            t&apos;épuisent, si tu ronfles fort ou as des pauses respiratoires, si tu ressens une
            tristesse ou une anxiété qui ne passent pas, ou si tu te poses des questions sur un
            traitement hormonal. Un bilan permet aussi de vérifier d&apos;autres causes possibles
            (thyroïde, carences…).
          </p>

          <h2 className={h2}>Et si tu n&apos;avais pas à trouver toute seule ?</h2>
          <p>
            Lire des conseils, c&apos;est un début. Mais quand tu es épuisée, mettre tout ça en place
            seule, c&apos;est souvent la marche de trop. Dans mon accompagnement périménopause, on
            regarde ensemble <em>ton</em> sommeil, <em>ton</em> rythme et ce qui garde ton système
            nerveux en alerte, puis on construit un plan simple, adapté à ta vie. Avec un suivi entre
            les séances pour ne pas lâcher.
          </p>
          <p>
            La première étape, c&apos;est un{' '}
            <strong className={strong}>appel découverte gratuit et sans engagement</strong> : on fait
            le point ensemble, et tu repars avec de la clarté, quoi que tu décides ensuite.
          </p>

          <p className="text-xs text-[#8A9A92] border-t border-[#E6EDE9] pt-4">
            Contenu éducatif — ne remplace pas un avis médical. Les huiles essentielles ne conviennent
            pas à tout le monde (grossesse, épilepsie, certains traitements, enfants) : demande conseil
            en cas de doute.
          </p>
        </div>

        <ArticleCtaBand chatAgent="globale" />

        <p className="mt-8 text-sm text-[#5A6B62]">
          <Link href="/blog" className="text-[var(--sage-600)] font-medium hover:underline">
            ← Tous les articles
          </Link>
        </p>
      </article>

      <SimpleSiteFooter />
    </div>
  );
}
