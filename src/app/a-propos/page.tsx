import type { Metadata } from 'next';
import Link from 'next/link';
import {
  HiOutlineShieldCheck,
  HiOutlineLockClosed,
  HiOutlineKey,
  HiOutlineFingerPrint,
} from 'react-icons/hi';
import { AtelierMap } from '@/components/home/AboutSection';
import WovenLabel from '@/components/atelier/WovenLabel';
import { FrenchFlag } from '@/components/atelier/Illustrations';
import Logo from '@/components/atelier/Logo';

export const metadata: Metadata = {
  title: 'À propos',
  description:
    'L’histoire, les valeurs et l’atelier derrière les créations. Page de ' +
    'démonstration : l’atelier présenté ici est fictif.',
};

const values = [
  {
    title: 'Faites avec soin',
    text: 'Chaque création est confectionnée à la main, avec patience et minutie, en privilégiant une fabrication en petites quantités.',
    note: 'à la main',
  },
  {
    title: 'Tissus choisis avec attention',
    text: 'Une majorité de tissus certifiés Oeko-Tex, sélectionnés pour leur qualité, leur douceur, leurs motifs et leur caractère.',
    note: 'Oeko-Tex',
  },
  {
    title: 'Démarche responsable',
    text: 'Produire moins, mais mieux : limiter les stocks et éviter le gaspillage. La plupart des pièces sont cousues à la commande.',
    note: 'sur commande',
  },
];

const security = [
  {
    Icon: HiOutlineShieldCheck,
    title: 'Chiffrement AES-256-GCM',
    text: (
      <>
        Dès que vous passez commande, vos données personnelles (nom, adresse,
        téléphone, email) sont chiffrées avec l’algorithme AES-256-GCM{' '}
        <em>avant</em> d’être enregistrées. Sans la clé secrète, qui ne vit que
        sur notre serveur, elles restent illisibles.
      </>
    ),
  },
  {
    Icon: HiOutlineLockClosed,
    title: 'Paiement sécurisé par Stripe',
    text: (
      <>
        Vos coordonnées bancaires ne transitent <em>jamais</em> par nos
        serveurs. Le paiement est géré par Stripe sur une page sécurisée, sans
        que nous voyions le numéro complet de votre carte.
      </>
    ),
  },
  {
    Icon: HiOutlineFingerPrint,
    title: '3D Secure et authentification forte',
    text: (
      <>
        Chaque paiement par carte est protégé par 3D Secure (DSP2) : votre
        banque vous demande une confirmation (code SMS, application…) avant de
        valider la transaction.
      </>
    ),
  },
  {
    Icon: HiOutlineKey,
    title: 'HTTPS et compte sécurisé',
    text: (
      <>
        Les échanges avec le site sont chiffrés en HTTPS. Votre mot de passe est
        haché avec bcrypt : nous ne le connaissons pas. Vous pouvez aussi
        activer la double authentification depuis votre espace client.
      </>
    ),
  },
];

export default function AProposPage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="tex-patron border-b border-encre/15">
        <div className="max-w-[76rem] mx-auto px-4 sm:px-6 py-16 sm:py-24 grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <WovenLabel className="mb-8">
              L’artisane
              <FrenchFlag className="w-4 h-3 rounded-[1px]" />
            </WovenLabel>
            <h1 className="text-[clamp(2.8rem,7vw,5.8rem)] leading-[0.98] tracking-[-0.025em] text-fil">
              La passion de la couture, depuis toujours
            </h1>
            <p className="mt-7 max-w-[36rem] text-lg leading-relaxed text-text-muted">
              Derrière chaque création, il y a surtout une passion : celle de
              coudre, de créer et de faire naître de jolies choses à partir d’un
              simple morceau de tissu.
            </p>
          </div>
          <div className="lg:col-span-4 hidden lg:flex justify-end">
            <Logo size={280} className="w-64 h-64 rotate-[-4deg]" />
          </div>
        </div>
      </section>

      {/* ── Histoire ─────────────────────────────────────────────── */}
      <section className="py-20 sm:py-28">
        <div className="max-w-[76rem] mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-12">
          <h2 className="lg:col-span-4 text-[clamp(2.2rem,4.6vw,3.6rem)] text-fil">
            Un défi devenu passion
          </h2>
          <div className="lg:col-span-7 lg:col-start-6 space-y-5 text-lg leading-relaxed text-text-muted max-w-[40rem]">
            <p>
              Je suis passionnée de couture depuis toujours, mais je n’aurais
              jamais imaginé me lancer un jour dans cette aventure. Un jour, mes
              enfants m’ont lancé un défi… Et ce qui n’était au départ qu’un
              simple challenge est peu à peu devenu une véritable passion.
            </p>
            <p>
              Depuis, j’aime créer, imaginer et donner vie à mes idées au fil
              des tissus. La couture est devenue bien plus qu’un loisir : c’est
              un plaisir quotidien, une façon de laisser libre cours à ma
              créativité et de prendre le temps de réaliser des pièces avec soin
              et attention.
            </p>
            <p>
              J’aime particulièrement partir d’un tissu, imaginer ce qu’il
              pourrait devenir, puis le transformer petit à petit en une
              création unique.
            </p>
            <blockquote className="pt-4 font-hand text-encre text-[34px] leading-tight -rotate-1 origin-left">
              « Chaque création est pensée comme une pièce que l’on prend
              plaisir à choisir, à porter ou à offrir. »
            </blockquote>
          </div>
        </div>
      </section>

      {/* ── Valeurs ──────────────────────────────────────────────── */}
      <section className="tex-lin py-20 sm:py-28">
        <div className="max-w-[76rem] mx-auto px-4 sm:px-6">
          <h2 className="text-[clamp(2.2rem,4.6vw,3.6rem)] text-fil mb-14">
            Ce qui me guide
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <div
                key={v.title}
                className={`stitched bg-[#fbf7ee] p-8 pt-9 shadow-[0_14px_30px_-18px_rgb(51_36_27/0.5)] ${
                  [
                    '-rotate-[0.8deg]',
                    'rotate-[0.6deg] md:mt-8',
                    '-rotate-[0.4deg] md:mt-3',
                  ][i]
                }`}
              >
                <h3 className="text-2xl text-fil mb-3">{v.title}</h3>
                <p className="text-text-muted leading-relaxed">{v.text}</p>
                <p className="mt-4 font-hand text-encre text-[26px] -rotate-2 origin-left">
                  {v.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── L'atelier ────────────────────────────────────────────── */}
      <section className="py-20 sm:py-28">
        <div className="max-w-[76rem] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-6 stitched p-4 sm:p-8 tex-patron">
            <AtelierMap />
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <h2 className="text-[clamp(2.2rem,4.6vw,3.6rem)] text-fil">
              Un petit atelier à la maison
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-text-muted">
              <p>
                Je travaille depuis une pièce de la maison, à la campagne, à une
                demi-heure de la ville. Chaque création est confectionnée à la
                main, avec patience et minutie.
              </p>
              <p>
                La plupart de mes créations sont réalisées sur commande. Comptez
                environ 2 semaines de fabrication avant expédition, hors
                articles en stock. Cette façon de travailler me permet de
                proposer régulièrement de nouveaux modèles, sans produire en
                grande quantité.
              </p>
            </div>
            <Link
              href="/boutique"
              className="link-stitch mt-8 inline-block font-medium text-fil"
            >
              Découvrir les créations
            </Link>
          </div>
        </div>
      </section>

      {/* ── Sécurité & confidentialité ───────────────────────────── */}
      <section className="py-20 sm:py-28 relative">
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 stitch-line text-fil/20"
        />
        <div className="max-w-[76rem] mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-6 mb-14">
            <h2 className="lg:col-span-6 text-[clamp(2rem,4vw,3rem)] text-fil">
              Vos données, protégées avec le même soin
            </h2>
            <p className="lg:col-span-5 lg:col-start-8 self-end text-text-muted text-lg leading-relaxed">
              Commander en ligne demande de la confiance. Voici comment sont
              protégées les informations confiées à la boutique — sur le site
              livré à la cliente, car cette démonstration, elle, ne demande et
              n’enregistre rien.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {security.map(({ Icon, title, text }) => (
              <div key={title} className="flex gap-5">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-[1.5px] border-dashed border-encre/50 text-encre">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl text-fil mb-2">{title}</h3>
                  <p className="text-text-muted leading-relaxed">{text}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-sm text-text-light mt-12 max-w-2xl leading-relaxed">
            Conformément au RGPD, la cliente peut demander la suppression de ses
            données à tout moment depuis son espace personnel ; elles ne sont ni
            revendues ni partagées à des fins commerciales. Sur cette
            démonstration, la question ne se pose pas : il n’y a ni compte, ni
            commande, ni base de données.
          </p>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <section className="bg-encre text-papier">
        <div className="max-w-[76rem] mx-auto px-4 sm:px-6 py-20 grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <h2 className="text-[clamp(2.2rem,4.6vw,3.6rem)]">
              Une pièce vous attend peut-être déjà
            </h2>
            <p className="mt-4 text-papier/75 text-lg max-w-[34rem]">
              Parcourez les créations disponibles, ou écrivez-moi pour une pièce
              cousue sur mesure.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap items-center gap-6 lg:justify-end">
            <Link
              href="/boutique"
              className="btn-secondary !border-papier !text-papier hover:!bg-papier hover:!text-fil"
            >
              Voir la boutique
            </Link>
            <Link
              href="/contact"
              className="link-stitch text-papier font-medium hover:!text-peche"
            >
              M’écrire
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
