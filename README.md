<!-- Fabriqué automatiquement à chaque version. -->
# Estrade

**Tes jeux PC sur ta télé, comme sur une console.** Français · [English](README.en.md)

![L'accueil d'Estrade sur la télé](img/fr/accueil.webp)

Estrade réunit tes jeux Steam, Epic, GOG, Xbox, EA, Ubisoft, Battle.net, Amazon et tes émulateurs sur une télé Android, et les lance à la manette. Le jeu tourne sur ton PC, la télé affiche l'image. C'est gratuit, sans compte et en six langues.

## Télécharger

| Appareil | Fichier |
| --- | --- |
| Android TV, Google TV, Fire TV, téléphone Android | [estrade.apk](https://github.com/mystery2312/estrade-app/releases/latest/download/estrade.apk) |
| PC Windows 10 ou 11 | [Estrade-PC.exe](https://github.com/mystery2312/estrade-app/releases/latest/download/Estrade-PC.exe) |
| PC Batocera | `curl -sL https://estrade-gaming.duckdns.org/batocera.sh \| bash` |
| Steam Deck, PC Linux 64 bits (expérimental) | `curl -fsSL https://estrade-gaming.duckdns.org/deck.sh \| bash` |
| Nintendo Switch avec hbmenu (expérimental) | [Estrade.nro](https://github.com/mystery2312/estrade-app/releases/latest/download/Estrade.nro) |

Sur la télé, le plus simple est l'app **Downloader** avec le code **8406945**.

## Démarrer

1. Sur le PC, ouvre `Estrade-PC.exe` et suis les étapes. Windows peut afficher un avertissement, car le programme n'est pas signé : « Informations complémentaires », puis « Exécuter quand même ».
2. Sur la télé, installe `estrade.apk` et ouvre Estrade.
3. Choisis « Afficher le code » et recopie les 4 chiffres sur le PC.

Les mises à jour arrivent ensuite toutes seules.

## Documentation

Guide complet : [Français](docs/guide-fr.md) · [English](docs/guide-en.md) · [Nederlands](docs/guide-nl.md) · [Deutsch](docs/guide-de.md) · [Español](docs/guide-es.md) · [Italiano](docs/guide-it.md)

[Plugins : en trouver, en créer](docs/plugins-fr.md) · [Nouveautés](NOUVEAUTES.md) · [Site](https://estrade-gaming.duckdns.org) · [Signaler un problème](https://github.com/mystery2312/estrade-app/issues/new/choose)

![Les jeux dans l'assistant Windows](img/fr/pc-jeux.webp)

## Licence

Estrade est un logiciel libre, sous licence [GNU GPL version 3](LICENSE), sans garantie. L'app est fondée sur [Moonlight pour Android](https://github.com/moonlight-stream/moonlight-android) et utilise [Sunshine](https://github.com/SunshineStream/Sunshine) sur le PC. La version Switch est fondée sur [Moonlight-Switch](https://github.com/XITRIX/Moonlight-Switch).

Ce dépôt ne contient que les versions et la documentation. [Le code source se télécharge sur le site](https://estrade-gaming.duckdns.org/estrade-source.tar.gz), et [celui de la version Switch aussi](https://estrade-gaming.duckdns.org/estrade-switch-source.tar.xz).

Aucun jeu, BIOS ni clé n'est fourni. Les noms et logos des consoles appartiennent à leurs propriétaires.
