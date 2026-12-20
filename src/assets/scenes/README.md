# Images de fond des saisons

Le haut de la page d'accueil affiche l'image de la saison en cours. Chaque fichier porte le nom de sa saison :

| Saison    | Nom du fichier                            |
|-----------|-------------------------------------------|
| Printemps | `spring.png` (ou `.webp`, `.gif`, `.jpg`) |
| Été       | `summer.png`                              |
| Automne   | `autumn.png`                              |
| Hiver     | `winter.png`                              |

Pour changer une image, remplace simplement le fichier : aucune modification de code n'est nécessaire.
Si une saison n'a pas d'image, seul le fond dégradé du thème s'affiche.

Conseils :
- Format paysage 16:9, idéalement un multiple de **320×180** (640×360, 1280×720) pour garder des pixels nets.
- La carte de présentation recouvre un coin de l'image sur ordinateur ; sa position par saison se règle dans `src/styles/Component.css`.
- Un `.gif` animé fonctionne aussi.
