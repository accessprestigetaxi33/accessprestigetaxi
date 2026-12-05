# Feuille de route — Espace chauffeur

## Vérification avis et appels
- [x] Vérifier les boutons d'avis et les appels sur écran iPhone : quatre réservations visibles, contrôles colorés de 48 px minimum
- [x] Vérifier les tables, fonctions SQL et stockages utilisés dans la base externe : sept RPC présents et stockages privés receipts/backups présents ; référence newsletter_unsubscribes absente dans une ancienne fonction newsletter sans appel dans le site (non modifiée)
- [x] Rechercher l'avis de Nadege Naud envoyé jeudi : aucun avis ni réservation à ce nom dans la base externe ; ancienne base indisponible ; envois publics réels vérifiés dans l'aperçu et en production (201, arrivée en attente), puis deux avis techniques classés refusés
- [ ] Rétablir l'avis de Nadege Naud — en attente d'un nouvel envoi depuis l'appareil utilisé jeudi ou du texte et de la note fournis par l'utilisateur
- [x] Tester l'envoi, la modération et l'affichage public d'un avis technique : envoi, acceptation, lecture publique, modification de date, refus et absence publique confirmés ; avis de test conservé refusé

## Terminé
- [x] Port complet de l'espace chauffeur Nova Taxi Prestige (7 onglets, même ordre) sur la base externe
- [x] Base externe : tables chauffeur + colonnes reservations + verify_driver_password + buckets receipts/backups
- [x] Comptes Alain / Patricia / admin créés (codes existants comme mots de passe initiaux)
- [x] Espace chauffeur unique sans mot de passe ni choix de prénom : ouverture automatique sur le compte partagé « equipe » (driverAutoEnter), écran de connexion, dialogue « Bonjour Alain ? » et sélecteur de prénom supprimés
- [x] Texte plus gros sur mobile dans tout l'espace chauffeur (bloc CSS final dans driver-shell-css.ts)
- [x] Formulaire de résa : numéros de rue conservés (viewbox Nominatim Charente-Maritime + le texte tapé est gardé si la suggestion ne contient pas le numéro)
- [x] Types régénérés : tables chauffeur + colonnes reservations réintégrées dans src/integrations/supabase/types.ts (fusion depuis /tmp/types-external.ts)
- [x] Build OK + tests navigateur : ouverture directe /driver sur mobile et desktop, 7 onglets, formulaire avec « 12 rue de Verdun Marennes »
- [x] Formulaire de résa CLIENT : numéros de rue conservés aussi (AddressAutocomplete partagé : le texte tapé est gardé si la suggestion ne contient pas le numéro) — couvre /reserver, devis et simulateur
- [x] Types base externe déplacés dans src/integrations/supabase/types-external.ts (types.ts est régénéré par Lovable Cloud et écrasait les ajouts) ; nova-supabase*.ts pointent dessus ; tsgo propre
