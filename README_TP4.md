TP4 — Cycle de vie des composants
=================================

Ce mini-projet illustre l'utilisation des hooks Angular : `ngOnInit`, `ngOnChanges` et `ngOnDestroy`.

Fichiers clés:
- `src/app/app.ts` : composant racine qui pilote la démo.
- `src/app/lifecycle-panel/lifecycle-panel.ts` : composant enfant montrant les hooks.
- `zakariae_bakkari_tp4_angular.txt` : réponses du TP4.

Lancer le serveur de développement :

```bash
pnpm install
pnpm dev
```

Executer les tests unitaires :

```bash
pnpm test
```

Utilisation rapide :
- Ouvrir `http://localhost:4200` (si `ng serve` est utilisé).
- Cliquer sur "Changer la version" pour forcer `ngOnChanges`.
- Cliquer sur "Retirer le composant" pour déclencher `ngOnDestroy` et observer le journal.
