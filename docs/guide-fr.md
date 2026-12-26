# Guide d’Estrade

## Ce qu’il faut

Un PC Windows et une télé Android sur le même réseau suffisent : l’assistant installe le reste.

|   |   |
| --- | --- |
| **PC** | Windows 10 ou 11, avec une carte graphique NVIDIA, AMD ou Intel récente. |
| **Télé** | Android TV ou Google TV : télé, Chromecast avec Google TV, box Android ou Fire TV. |
| **Manettes** | Xbox, PlayStation, Nintendo ou autre, branchées en USB ou associées en Bluetooth à la télé, pas au PC. |
| **Réseau** | Le PC en câble de préférence, la télé en câble ou en Wi-Fi 5 GHz. |

## Installer l’assistant sur le PC

L’assistant est un seul fichier, Estrade-PC.exe, sans installation.

1. Télécharge Estrade-PC.exe depuis la page d’accueil du site.
2. Lance-le. Si Windows affiche « Windows a protégé votre ordinateur », clique sur « Informations complémentaires », puis « Exécuter quand même ».
3. Suis l’écran « Préparons ce PC » : l’assistant installe et démarre Sunshine, le programme qui envoie l’image à la télé.
4. Choisis un identifiant et un mot de passe pour protéger l’accès à Sunshine. Ils restent sur ce PC.
5. Active les manettes quand l’assistant le propose : il installe le pilote gratuit ViGEmBus.

L’assistant a cinq pages : Ce PC (état, veille et arrêt, aide), Mes jeux, Émulateurs, Ma télé (association) et Plugins.

## Installer l’app sur la télé

L’app s’installe avec l’application gratuite Downloader et un code qui ne change jamais.

1. Sur la télé, installe Downloader (de AFTVnews) depuis le Play Store.
2. Ouvre Downloader et tape le code 8406945.
3. Android demande d’autoriser Downloader à installer des applications : accepte, une seule fois.
4. Installe Estrade, puis ouvre-la depuis l’écran d’accueil de la télé.

Le code donne toujours la dernière version. Ensuite, l’app se met à jour toute seule.

## Associer la télé et le PC

L’association se fait une seule fois, avec un code à 4 chiffres affiché sur la télé.

1. Ouvre Estrade sur la télé : elle cherche le PC sur le réseau.
2. Choisis le PC, puis « Afficher le code ».
3. Sur le PC, ouvre la page Ma télé de l’assistant, recopie les 4 chiffres et clique sur « Associer ».

Si la télé ne trouve pas le PC, choisis « Ajouter un PC par son adresse » et tape l’adresse indiquée dans la page Ma télé.

Si l’association échoue, clique sur « Débloquer » dans la page Ma télé, puis affiche un nouveau code.

## Ajouter des jeux PC

Les jeux Steam, Epic, GOG, Xbox, EA, Ubisoft, Battle.net et Amazon sont trouvés tout seuls : il suffit de choisir ceux à afficher sur la télé.

1. Ouvre la page Mes jeux de l’assistant.
2. Clique sur un jeu pour l’ajouter à la télé ou l’en retirer. Les jeux présents sur la télé sont entourés en jaune.
3. Pour un autre jeu, clique sur « Ajouter un .exe » et choisis son programme.

La télé relit la liste toutes les 30 secondes, ou quand tu la rouvres. Le menu d’options d’un jeu permet de l’épingler, de le masquer ou de lui donner sa propre image.

Beaucoup de jeux ? La loupe en haut de l’écran cherche par nom, et les logos à côté n’affichent qu’une console à la fois.

## Émulateurs

Plus de vingt-cinq émulateurs sont reconnus : Estrade connaît leurs types de fichiers et les options qui lancent un jeu en plein écran. Leur liste est sur la page d’accueil du site.

Pour les consoles les plus courantes, l’assistant installe l’émulateur et crée le dossier des jeux.

1. Dans la page Émulateurs, clique sur « Installer des émulateurs », coche tes consoles, puis « Installer ».
2. Mets tes jeux dans leur dossier : le bouton « Dossier » l’ouvre.
3. Clique sur « Ouvrir » une fois, et choisis le BIOS de ta propre console si l’émulateur en demande un. En revenant, Estrade règle ta manette.
4. Ajoute les jeux à la télé dans Mes jeux.

Tes jeux sont déjà rangés quelque part ? « Chercher dans un dossier » reconnaît les consoles et relie chaque dossier, sans déplacer tes fichiers.

Pour un émulateur que tu as déjà, ou qui n’est pas dans la liste :

1. Dans la page Émulateurs de l’assistant, clique sur « Ajouter un émulateur ».
2. Choisis le programme .exe de l’émulateur, puis le dossier de tes jeux. Pour RetroArch, choisis aussi un cœur.
3. Clique sur « Enregistrer », puis ajoute les jeux à la télé dans Mes jeux.

Les émulateurs PS4, PS5 et Xbox One sont expérimentaux : ils lancent encore peu de jeux. Pour un émulateur inconnu, indique ses types de fichiers et ses options dans « Réglages de lancement ».

Estrade règle la manette dans la plupart des émulateurs : page Émulateurs, « Régler les manettes ». Ouvre d’abord l’émulateur une fois, pour qu’il crée ses réglages. Préfère le mode « fenêtré sans bordure » au plein écran exclusif.

## Réglages et petits PC

L’assistant regarde le processeur, la mémoire et la carte graphique, puis choisit seul des réglages adaptés. Pour les changer, ouvre la page Ce PC et clique sur « Voir les réglages ».

- « Tout alléger » coupe ce qui n’est pas indispensable et demande moins de travail au PC.
- « Tout automatique » laisse de nouveau l’assistant choisir.
- « Écran pour la télé » ajoute un écran virtuel à la définition de ta télé, allumé seulement pendant la partie. Il faut Windows 10 version 2004 ou plus récent.

## Plugins

Des ajouts pour l’assistant Windows, à installer en un clic dans sa page Plugins. Chacun annonce ce qu’il peut faire, et n’a accès ni à tes fichiers ni à tes programmes.

Tu peux aussi installer un fichier .zip venu d’ailleurs, à tes risques et périls : Estrade ne contrôle que les plugins du catalogue.

[Voir le catalogue](https://estrade-gaming.duckdns.org/plugins-catalogue.html) · [Créer un plugin](https://estrade-gaming.duckdns.org/plugins.html)

## Jaquettes

L’assistant cherche seul une jaquette pour chaque jeu ajouté à la télé.

- Une image du même nom posée à côté du jeu passe en premier, par exemple Mario.png pour Mario.sfc.
- Pour les jeux de cartouche, l’empreinte du fichier trouve la bonne jaquette même si le fichier est mal nommé.
- Sinon, le nom du jeu est cherché dans les grandes bibliothèques de jaquettes, puis sur Steam.

Sans jaquette, passe la souris sur le jeu dans Mes jeux et clique sur le crayon pour choisir une image.

## Jouer à la manette

Dans les menus d’Estrade, le bouton du bas valide sur toutes les manettes, et l’aide en bas de l’écran montre les boutons d’une manette Xbox.

| Action | Xbox | PlayStation | Nintendo | Télécommande |
| --- | --- | --- | --- | --- |
| **Valider** | A | ✕ | B (en bas) | OK |
| **Retour** | B | ○ | A (à droite) | Retour |
| **Options du jeu** | Y | △ | X | Appui long sur OK |
| **Rechercher un jeu** | X | □ | Y | Loupe en haut |
| **Changer de console** | LB / RB | L1 / R1 | L / R | Logos en haut |
| **Menu Estrade en jeu** | Menu + Affichage | Options + Share | + et − | Retour |

Le menu Estrade en jeu s’ouvre en maintenant les deux boutons. Il permet de revenir à l’accueil sans fermer le jeu, de quitter le jeu, ou d’envoyer le bouton Xbox, Échap ou Alt + Tab au PC.

Le PC voit toutes les manettes comme des manettes Xbox : les jeux affichent donc les boutons Xbox, même avec une manette PlayStation ou Nintendo.

En jeu, c’est le jeu qui décide des boutons. « Inverser A/B et X/Y », dans les réglages de la télé, échange les boutons pour le jeu et pour les menus.

Chaque manette devient un joueur, quatre pour la plupart des jeux. « Essai des manettes », dans les réglages, vérifie les boutons ou les réattribue.

Le pilote de manette se choisit dans les réglages de l’assistant : ViGEmBus, le choix de départ, ou le pilote libre d’Estrade, encore expérimental. En cas de souci, remets ViGEmBus.

## Réglages et réseau

Dans les réglages de la télé, lance « Tester la connexion », puis « Appliquer » : Estrade choisit la définition et le débit qui restent fluides.

Pendant une partie, « Ça saccade ? » dans le menu du jeu dit si le problème vient du réseau, du PC ou de cet appareil, et propose un remède.

Le débit automatique baisse le débit si le réseau perd beaucoup d’images : l’image se coupe quelques secondes et le jeu continue. Il se désactive dans les réglages de la télé.

Les réglages proposent aussi le nombre d’images par seconde, le format vidéo, la priorité entre réactivité et fluidité, le HDR, la sortie audio, la musique et les sons de l’accueil.

L’accueil manque de fluidité sur un vieil appareil ? Coupe « Fond animé » dans les paramètres, catégorie Application.

Pour jouer hors de la maison : en bas de la page Ma télé, l’assistant installe Tailscale depuis son site officiel et affiche l’adresse à taper dans l’app. Installe aussi Tailscale sur ton téléphone ou ta télé, avec le même compte. Aucun port n’est à ouvrir dans ta box, mais le PC doit rester allumé.

Pour une image stable : le PC en câble réseau, la télé en câble ou en Wi-Fi 5 GHz, et pas de gros téléchargement pendant la partie.

## Piloter le PC

Le bouton marche/arrêt, en haut à droite de la télé, allume le PC, le met en veille ou l’éteint.

- Veille et arrêt : à activer une fois dans la page Ce PC de l’assistant.
- Allumer : le réveil par le réseau (Wake-on-LAN) doit être activé sur le PC.
- Mode PC : la même bibliothèque en plein écran sur le PC, pour y jouer à la manette.
- L’icône près de l’horloge de Windows ouvre le mode PC, coupe le streaming ou lance l’assistant avec Windows.
- Températures et performances, dans la page Ce PC : une fenêtre montre la température et la charge du processeur et de la carte graphique. Avec deux écrans, elle s’ouvre sur le deuxième, même en jeu ; avec un seul, quand aucun jeu n’est lancé. La température du processeur demande que MSI Afterburner soit ouvert. Un bouton l’installe et l’ouvre.

Pendant une partie lancée depuis la télé, un rideau cache le bureau Windows. Si un jeu tarde à s’ouvrir, par exemple sur un disque dur ancien, patiente : il passe devant dès que sa fenêtre s’ouvre.

## Mises à jour

L’app et l’assistant se mettent à jour seuls. Pour chercher à la main : « Rechercher une mise à jour » dans les réglages de la télé, ou sous le numéro de version dans l’assistant.

Envie d’essayer les nouveautés avant tout le monde ? Dans l’assistant, allume « Version bêta » sous le numéro de version, puis clique sur « Redémarrer maintenant ». Elle a parfois des bugs. Éteins l’interrupteur pour retrouver la version normale : tes jeux et ta télé associée restent en place. Sur la télé, l’interrupteur « Version bêta » est dans Paramètres, Application : la bêta s’installe à côté de l’app normale, à associer une fois au PC, puis il passe de l’une à l’autre. Change toujours le PC et la télé ensemble : tu évites des bugs et tu profites de toutes les fonctions.

## Batocera

Un PC sous Batocera peut remplacer le PC Windows. Cette version est nouvelle et encore expérimentale.

Il faut un PC classique, Internet pour l’installation et 400 Mo libres. Raspberry Pi et consoles portables ARM ne conviennent pas.

1. Sur Batocera, appuie sur F1 au clavier, ouvre Applications, puis xterm. Par le réseau, connecte-toi en SSH.
2. Tape cette ligne et attends la fin : `curl -sL https://estrade-gaming.duckdns.org/batocera.sh | bash`
3. Dans le navigateur d’un PC, d’une tablette ou d’un téléphone du même réseau, ouvre l’adresse affichée et entre le code d’accès à 6 chiffres.
4. Dans Mes jeux, choisis les jeux de la télé. Tes favoris de Batocera ont leur propre vue.
5. Dans Ma télé, recopie les 4 chiffres affichés par Estrade sur la télé.

La page de réglage ne sert qu’à choisir les jeux, associer la télé et faire les mises à jour. Pour jouer, tout se passe sur la télé.

- Code d’accès oublié : sur la page, clique sur « Montrer le code sur l’écran de Batocera ».
- Nouveaux jeux ajoutés dans Batocera : ouvre Mes jeux et clique sur Actualiser.
- La télé ne trouve pas Batocera : choisis « Ajouter un PC par son adresse » et tape l’adresse indiquée dans Ma télé.
- Image noire ou en retard : lance le jeu depuis la télé, puis clique sur Rapport dans Cette machine.

Laisse un écran branché au PC Batocera : c’est son image qui part vers la télé. Débranche aussi les manettes reliées à ce PC, sinon elles peuvent prendre la place du premier joueur.

Pour tout enlever, tape la même ligne en ajoutant `-s enlever` à la fin. Tes jeux ne sont pas touchés.

## Steam Deck

Estrade s’installe sur un Steam Deck ou un PC Linux 64 bits, pour y afficher les jeux de ton PC. Cette version est nouvelle et encore expérimentale.

1. Passe en mode Bureau, ouvre Konsole et colle cette ligne : `curl -fsSL https://estrade-gaming.duckdns.org/deck.sh | bash`
2. Attends la fin : la ligne installe aussi Moonlight, qui affiche l’image des jeux, et ajoute Estrade à Steam.
3. Reviens en mode Jeu : Estrade est dans la bibliothèque, rubrique Hors Steam.
4. Choisis ton PC et recopie les 4 chiffres dans la page Ma télé de l’assistant.

Pour revenir à Estrade pendant une partie, appuie sur L1 + R1 + Start + Select, tous ensemble.

## Nintendo Switch

Il faut une Switch de première génération qui ouvre déjà hbmenu. Cette version est nouvelle et encore expérimentale.

1. Télécharge [Estrade.nro](https://estrade-gaming.duckdns.org/Estrade.nro) et copie-le dans le dossier switch de la carte SD.
2. Ouvre hbmenu en maintenant R pendant l’ouverture d’un jeu de la console, puis lance Estrade. Depuis l’Album, la mémoire ne suffit pas.
3. Choisis ton PC et recopie les 4 chiffres dans la page Ma télé de l’assistant.

Pendant une partie, + et − ensemble ouvrent le menu : quitter, clavier, volume.

## Jouer sur un téléphone

La même app s’installe sur un téléphone Android. Elle reste en paysage et affiche une manette tactile pendant le jeu.

- Branche une vraie manette, en Bluetooth ou en USB : la manette tactile disparaît, et revient quand tu la débranches.
- L’engrenage en haut à gauche ouvre le menu du jeu. « Placer les boutons tactiles » permet de les déplacer et de changer leur taille.

## Dépannage

| Problème | Que faire |
| --- | --- |
| **La télé ne trouve pas le PC** | Vérifie que Sunshine tourne, dans la page Ce PC, et que les deux appareils sont sur le même réseau. Sinon, ajoute le PC par son adresse. |
| **L’association échoue** | Page Ma télé, « Débloquer », puis un nouveau code. |
| **Image noire ou en retard** | Passe le jeu en « fenêtré sans bordure » sur l’écran principal. Sinon, lance le jeu depuis la télé, puis « Copier le rapport » dans la page Ce PC. |
| **L’image saccade** | Ouvre « Ça saccade ? » dans le menu du jeu et suis son conseil. Sinon, « Tester la connexion » dans les réglages, puis « Appliquer ». |
| **Manette sans effet dans un jeu Steam** | Page Ce PC, « Voir les étapes ». |
| **Un nouveau jeu n’apparaît pas** | Mes jeux, « Actualiser », clique sur le jeu, puis attends 30 secondes. |
| **Un émulateur ne lance pas le jeu** | Page Émulateurs, « Modifier », puis vérifie les réglages de lancement. |
| **Le PC ne s’éteint pas depuis la télé** | Active « Veille et arrêt » dans la page Ce PC. |

Mon problème n’est pas dans la liste ? Décris-le sur GitHub, avec un compte gratuit : [Signaler un bug](https://github.com/mystery2312/estrade-app/issues/new/choose). Le message est public : n’y mets ni mot de passe ni information personnelle.
