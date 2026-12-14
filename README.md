# Pilotage Beyond The Track

Outil de pilotage (CRM, analytique, économique) pour les marques Beyond The Track, Sillage, UltraRide et Beyond Event.

## État actuel

Version de démonstration : pages statiques avec des **données d'exemple uniquement**.

Le code d'accès est un verrou provisoire côté navigateur. Il ne protège pas de vraies données. Aucun contact réel ne doit être importé avant la mise en place de la vraie connexion (code par e-mail et Google Authenticator, via Supabase).

## Règles

- Ne jamais écrire de clé secrète dans ce dépôt : il est public.
- Les tables Supabase restent fermées sans connexion.

## Pages

`index.html` (vue d'ensemble), `contacts.html`, `contact.html`, `course.html`, `partenaires.html`, `pipelines.html`, `analytique.html`, `economique.html`, `objectifs.html`, `reglages.html`.
