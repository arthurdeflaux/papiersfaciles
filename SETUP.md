# Papiers Faciles — Setup & Déploiement

Le site est construit en Next.js 14 (App Router), avec Framer Motion + GSAP pour les animations, Supabase pour la collecte d'emails, et CSS Modules pour le styling.

## 1. Lancer le site en local

```bash
cd C:\Users\hubde\papiersfaciles
npm install      # déjà fait
npm run dev      # démarre sur http://localhost:3000
```

Ouvre `http://localhost:3000` dans ton navigateur. Les pages présentes :

- `/` — Accueil
- `/comment-ca-marche`
- `/tarifs`
- `/faq`
- `/contact`
- `/mentions-legales`
- `/cgu`
- `/guide/comprendre-avis-imposition`
- `/guide/mise-en-demeure-que-faire`
- `/guide/remplir-declaration-caf`
- `/guide/comprendre-bulletin-de-paie`
- `/guide/comprendre-bail-habitation`
- `/guide/courrier-urssaf-que-faire`
- `/guide/releve-charges-copropriete`
- `/guide/contester-facture`
- `/guide/formulaire-mdph`
- `/guide/augmentation-loyer`

Le formulaire d'inscription répondra « service non configuré » tant que Supabase n'est pas branché (étape 2).

## 2. Configurer Supabase (inscription email fonctionnelle)

### Créer le projet

1. Va sur https://supabase.com et crée un compte.
2. Clique sur **New project**. Choisis :
   - **Name** : `papiersfaciles`
   - **Database Password** : génère un mot de passe fort et note-le dans un gestionnaire.
   - **Region** : `Europe West (Frankfurt)` ou `Europe (Paris)` si disponible.
3. Attends ~2 minutes que le projet soit provisionné.

### Créer la table `waitlist`

Dans l'onglet **SQL Editor** (icône base de données dans la barre gauche), colle et exécute :

```sql
CREATE TABLE waitlist (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  email text NOT NULL UNIQUE,
  created_at timestamp with time zone DEFAULT now(),
  source text DEFAULT 'landing_page'
);

-- Autoriser les inserts publics (clé anon)
ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public insert" ON waitlist
  FOR INSERT WITH CHECK (true);
```

> **Important** : La Row Level Security permet d'exposer la clé anon sans risque. Seules les insertions sont autorisées, pas les lectures publiques.

### Récupérer les credentials

Dans l'onglet **Project Settings → API** :

- Copie la **Project URL** (format `https://xxxx.supabase.co`).
- Copie la **anon public key** (commence par `eyJ...`).

### Créer `.env.local`

À la racine du projet, crée un fichier `.env.local` avec :

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
```

Relance `npm run dev`. Les inscriptions email tombent maintenant dans la table `waitlist`. Pour voir les inscrits, va dans **Table Editor → waitlist**.

## 3. Mettre le code sur GitHub

GitHub CLI (`gh`) n'étant pas installé sur ta machine, voici la procédure manuelle :

1. Va sur https://github.com/new
2. **Repository name** : `papiersfaciles`
3. Coche **Private** (ou Public, ton choix).
4. **Ne coche rien d'autre** (pas de README, pas de .gitignore, pas de licence — tout est déjà dans le projet).
5. Clique **Create repository**.

GitHub te donnera deux blocs de commandes. Utilise le bloc **"…or push an existing repository from the command line"**. Dans ton terminal, depuis `C:\Users\hubde\papiersfaciles` :

```bash
git remote add origin https://github.com/TON-USERNAME/papiersfaciles.git
git branch -M main
git push -u origin main
```

Remplace `TON-USERNAME` par ton vrai pseudo GitHub.

## 4. Déployer sur Vercel

1. Va sur https://vercel.com/new et connecte-toi avec ton compte GitHub.
2. **Import Git Repository** : sélectionne `papiersfaciles`.
3. **Framework Preset** : Next.js (détecté automatiquement).
4. Déplie **Environment Variables** et ajoute :
   - `NEXT_PUBLIC_SUPABASE_URL` = ton URL Supabase
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = ta clé anon
5. Clique **Deploy**. Attends ~2 minutes.

Tu obtiens une URL type `papiersfaciles-xxx.vercel.app`. Le site y est live.

## 5. Connecter le domaine papiersfaciles.com

1. Achète le domaine si pas encore fait (Gandi, OVH, Namecheap…).
2. Dans Vercel : **Project → Settings → Domains → Add** → `papiersfaciles.com` puis `www.papiersfaciles.com`.
3. Vercel te donne des enregistrements DNS à créer chez ton registrar :
   - Pour `papiersfaciles.com` → enregistrement **A** pointant vers `76.76.21.21`
   - Pour `www.papiersfaciles.com` → enregistrement **CNAME** pointant vers `cname.vercel-dns.com`
4. Chez ton registrar, va dans la gestion DNS et ajoute ces enregistrements.
5. Propagation DNS : de 15 minutes à 24h. Vercel affiche un badge vert quand c'est actif et gère automatiquement le certificat SSL.

## 6. Lire les inscriptions

Dans Supabase → **Table Editor → waitlist**, tu vois toutes les inscriptions en temps réel.

Pour exporter la liste : **SQL Editor** → `SELECT * FROM waitlist ORDER BY created_at DESC;` → bouton **Export** → CSV.

## Maintenance rapide

- **Modifier un texte** : les pages sont dans `app/`, les composants dans `components/`. Tout est éditable directement.
- **Mettre à jour un guide** : chaque guide est un fichier unique dans `app/guide/[slug]/page.js` avec ses sections.
- **Ajouter une page** : crée un dossier `app/ma-page/page.js` avec le metadata et le composant.
- **Redéployer** : tout `git push` sur `main` déclenche un redeploy automatique Vercel.

## Checklist rapide avant le lancement

- [ ] Tester toutes les pages en local (`npm run dev`).
- [ ] Brancher Supabase et tester une vraie inscription depuis `http://localhost:3000`.
- [ ] Pousser sur GitHub.
- [ ] Déployer sur Vercel avec les bonnes variables d'environnement.
- [ ] Connecter le domaine + vérifier HTTPS.
- [ ] Tester une inscription depuis la prod.
- [ ] Soumettre le sitemap à Google Search Console : `https://papiersfaciles.com/sitemap.xml`.
