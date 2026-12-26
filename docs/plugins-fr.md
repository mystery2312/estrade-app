# Créer un plugin Estrade

Un plugin ajoute quelque chose à l'assistant Estrade pour Windows : des jaquettes venues d'un autre site, ta propre bibliothèque de jeux sur un serveur, un bouton utile. C'est un petit dossier avec un fichier `plugin.json` et du JavaScript. Rien à installer, rien à compiler.

Il faut l'assistant Estrade **2.14.0** ou plus récent, qui se met à jour tout seul. Version de l'API : **1**.

**Tu crées avec une IA ?** Donne-lui [ce fichier](https://estrade-gaming.duckdns.org/plugins/estrade-plugins-ia.md) et décris ton idée : il contient toute l'API, les règles et des modèles qui marchent.

## Ton premier plugin

Crée un dossier avec deux fichiers.

`plugin.json`

```json
{
  "api": 1,
  "id": "mon-plugin",
  "name": "Mon plugin",
  "version": "1.0.0",
  "author": "Toi",
  "description": "Compte mes jeux.",
  "permissions": ["games"]
}
```

`main.js`

```js
estrade.action('count', 'Compter mes jeux', async () => {
  const games = await estrade.games.list();
  return `Tu as ${games.length} jeux`;
});
```

Dans l'assistant, ouvre **Plugins**, puis **Pour les développeurs**, **Charger un dossier**, et choisis ton dossier. Un bouton « Compter mes jeux » apparaît. Après chaque changement, clique sur **Recharger**. **Voir le journal** montre tes `console.log` et tes erreurs, **Outils** ouvre les outils de développement du navigateur.

## Exemples

| Plugin | Ce qu'il montre |
| --- | --- |
| [hello](https://estrade-gaming.duckdns.org/plugins/hello.zip) | Bouton, réglages, stockage |
| [steamgriddb](https://estrade-gaming.duckdns.org/plugins/steamgriddb.zip) | Jaquettes, clé d'API |
| [romm](https://estrade-gaming.duckdns.org/plugins/romm.zip) | Bibliothèque de jeux sur ton serveur, téléchargements |

Chacun est un `.zip` à installer tel quel, ou à ouvrir pour lire le code. Pour l'aide à la saisie dans ton éditeur, mets [estrade.d.ts](https://estrade-gaming.duckdns.org/plugins/estrade.d.ts) dans ton dossier et commence `main.js` par `/// <reference path="estrade.d.ts" />`.

## plugin.json

| Champ | Obligatoire | Contenu |
| --- | --- | --- |
| `api` | oui | `1` |
| `id` | oui | 3 à 40 caractères : minuscules, chiffres, `-`. Commence par une lettre. Ne le change jamais : les mises à jour et les réglages en dépendent |
| `name` | oui | Un texte, ou un texte par langue |
| `version` | oui | Trois nombres : `1.0.0` |
| `main` | non | Script à charger, `main.js` par défaut. C'est un module JavaScript : `import './autre.js'` marche |
| `description`, `author` | non | Montrés à l'utilisateur |
| `homepage` | non | Une adresse `https://`, ouverte par le bouton « Voir le site » |
| `permissions` | non | `games`, `covers`, `library` (voir plus bas) |
| `hosts` | non | Sites que le plugin peut joindre : `api.example.com` ou `*.example.com`. Toujours en `https`, sur le port habituel |
| `settings` | non | Réglages que l'utilisateur peut remplir |

Un texte par langue s'écrit `{ "en": "My plugin", "fr": "Mon plugin" }`. Estrade parle français, anglais, néerlandais, allemand, espagnol et italien. L'anglais sert quand une langue manque.

### Réglages

Estrade dessine le formulaire pour toi.

```json
"settings": [
  { "key": "server", "type": "url", "label": "Adresse de ton serveur", "help": "Par exemple http://192.168.1.20:8080" },
  { "key": "token", "type": "password", "label": "Jeton" },
  { "key": "region", "type": "select", "label": "Région", "options": [{ "value": "eu", "label": "Europe" }, { "value": "us", "label": "Amérique" }] },
  { "key": "exact", "type": "checkbox", "label": "Noms exacts seulement", "default": true }
]
```

- Types : `text`, `password`, `url`, `checkbox`, `select`.
- `url` : le plugin peut joindre l'adresse tapée par l'utilisateur, même en `http` et sur le réseau de la maison. C'est le seul moyen d'atteindre un serveur local. Pas de `default` possible.
- `password` : chiffré par Windows, jamais réaffiché.
- Enregistrer les réglages redémarre le plugin.

## L'API

Tout est dans l'objet global `estrade`. Chaque fonction renvoie une promesse, sauf `estrade.info` qui est une simple valeur.

### Toujours disponible

| Fonction | Résultat |
| --- | --- |
| `estrade.info` | `{ api, version, id, lang }`. `version` est celle de l'assistant, `id` celui de ton plugin. `lang` vaut `fr`, `en`, `nl`, `de`, `es` ou `it` |
| `estrade.settings()` | Valeurs de tes réglages, par `key` |
| `estrade.storage.get(key)` | Valeur rangée, ou `null` |
| `estrade.storage.set(key, value)` | Range tout ce qui tient en JSON. `null` efface. 1 Mo au total |
| `estrade.fetch(url, options)` | Requête réseau, voir plus bas |
| `estrade.notify(text)` | Affiche un court message, un par seconde au plus |
| `estrade.action(id, label, run)` | Ajoute un bouton à ton plugin. Si `run` renvoie un texte, il s'affiche. 10 boutons au plus |

`estrade.fetch` remplace le `fetch` du navigateur, qui est bloqué. Options : `method`, `headers`, `body` (texte ou `Uint8Array`) et `type` : `text` (par défaut), `json` ou `bytes`. Le résultat est un objet simple :

```js
const r = await estrade.fetch('https://api.example.com/games', { type: 'json', headers: { Authorization: 'Bearer …' } });
if (r.ok) console.log(r.status, r.headers['content-type'], r.data);
```

Limites : 20 Mo et 30 secondes par requête. Une redirection doit aussi mener à une adresse permise. Tes en-têtes ne suivent pas vers un autre site.

### Permission `games`

`estrade.games.list()` donne les jeux de l'utilisateur : `{ id, name, source, console, onTv }`. `console` est un code du tableau plus bas, ou `null`. L'emplacement des fichiers n'est jamais donné. `source` dit d'où vient le jeu :

| `source` | Jeu |
| --- | --- |
| `Steam`, `Epic`, `GOG` | Ces boutiques |
| `Xbox`, `EA`, `Ubisoft`, `Battle.net`, `Amazon` | Ces boutiques, depuis l'assistant 2.15.0 |
| `PC` | Un `.exe` ajouté par l'utilisateur |
| Autre texte | Le nom de l'émulateur |

D'autres boutiques pourront s'ajouter : prévois toujours le cas d'une `source` que tu ne connais pas. Dans `console`, `xbox` désigne la première console Xbox, pas la boutique : un jeu du Game Pass a la console `win`.

### Permission `covers`

```js
estrade.covers.provide(async (game) => {
  // game : { name, console, file, steam }
  return 'https://images.example.com/jaquette.png'; // ou null
});
```

Appelée pour chaque jeu sans jaquette, avant la recherche d'Estrade. Renvoie une adresse, `{ url, headers }`, ou `null` si tu n'as rien. PNG ou JPEG, 15 Mo au plus, si possible en hauteur, au format 3:4 (600 × 800). `file` est le nom du fichier sans son dossier, `steam` le numéro Steam ou `null`.

### Permission `library`

Pour une bibliothèque de jeux rangée ailleurs, comme le serveur de l'utilisateur.

```js
estrade.library.provide({
  list: async () => [{ id: '12', name: 'Mon jeu', console: 'snes', file: 'Mon jeu.sfc', size: 1048576 }],
  download: async (id) => ({ url: `https://fichiers.example.com/${id}`, headers: {} }),
});
```

- Estrade affiche la liste, avec une recherche et un bouton **Télécharger**.
- `download` donne seulement l'adresse. Estrade télécharge le fichier et le range dans le dossier du bon émulateur.
- Seuls les types de fichiers de l'émulateur de cette console sont acceptés, un fichier par jeu. Les images de disque en plusieurs fichiers (`.cue`, `.gdi`, `.m3u`) ne sont pas encore prises en charge.
- Un fichier déjà présent n'est jamais remplacé. 20 000 jeux au plus.

### Codes des consoles

| Code | Console | Code | Console |
| --- | --- | --- | --- |
| `nes` | NES | `ps1` | PlayStation |
| `snes` | Super Nintendo | `ps2` | PlayStation 2 |
| `n64` | Nintendo 64 | `ps3` | PlayStation 3 |
| `gc`, `wii` | GameCube, Wii | `psp` | PSP |
| `wiiu` | Wii U | `x360` | Xbox 360 |
| `switch` | Switch | `md`, `sms`, `gg` | Mega Drive, Master System, Game Gear |
| `gb`, `gbc`, `gba` | Game Boy, Color, Advance | `saturn`, `dc` | Saturn, Dreamcast |
| `ds`, `3ds` | DS, 3DS | `pce` | PC Engine |
| `win` | Jeu PC | `arcade` | Arcade |

`estrade.games.list()` peut en donner quelques autres, comme `ps4` ou `xbox`. Une `library` accepte tous ceux du tableau, sauf `win` et `ps3`.

## Ce qu'un plugin ne peut pas faire

Chaque plugin tourne dans sa propre page, cachée et enfermée. Il n'a accès ni aux fichiers, ni aux programmes, ni à Sunshine, ni aux autres plugins, ni à Node.js. `eval`, les fenêtres, la caméra et le réseau direct sont bloqués. L'utilisateur voit les permissions et les sites avant d'installer.

Un plugin tourne seulement tant que la fenêtre de l'assistant est ouverte. Il s'arrête quand elle se ferme, pour ne rien ralentir pendant un jeu. Si une fonction ne répond pas en 30 secondes (2 minutes pour un bouton ou une liste), le plugin est arrêté.

Depuis l'assistant 2.15.0, l'utilisateur peut aussi couper tous les plugins dans les réglages, par exemple avec « Tout alléger » sur un petit PC. Ton plugin n'est alors pas chargé ; ses réglages et son stockage restent. Enregistre donc ton état avec `estrade.storage` au fur et à mesure, et évite les minuteries rapides et les longues boucles.

## Quand ça ne marche pas

Commence par **Voir le journal**, puis **Outils**. Une fonction refusée renvoie une erreur en anglais, à attraper avec `try` et `catch`.

| Message | Que faire |
| --- | --- |
| `Permission "games" is missing in plugin.json` | Ajoute la permission à `permissions`, puis recharge |
| `Address not allowed: https://…` | Ajoute le site à `hosts`, ou passe par un réglage de type `url` |
| `Response too large` | Plus de 20 Mo : demande moins de données à la fois |
| `Too many redirects`, `Network error` | L'adresse ne répond pas, ou tourne en rond |
| `Storage is limited to 1 MB per plugin` | Range moins de choses, efface avec `null` |
| `10 actions at most` | Regroupe tes boutons |

## Publier ton plugin

1. Mets les fichiers dans un `.zip`, avec `plugin.json` à la racine ou dans un seul dossier. 5 Mo au plus, 200 fichiers. Types permis : `js`, `mjs`, `json`, `png`, `jpg`, `webp`, `md`, `txt`.
2. Mets-le sur GitHub et publie une version (« release ») avec le `.zip`, nommé comme ton `id` (`mon-plugin.zip`). Ajoute au dépôt le sujet **`estrade-plugin`** : c'est là que chacun peut [trouver des plugins](https://github.com/topics/estrade-plugin).
3. [Propose-le pour le catalogue](https://github.com/mystery2312/estrade-app/issues/new?template=plugin.yml). Son code est relu. S'il est accepté, il apparaît dans l'assistant de tout le monde, avec un bouton **Installer**.

Le catalogue n'est pas obligatoire : donne ton `.zip` à qui tu veux. Dans la page Plugins, partie **Un plugin venu d'ailleurs**, l'utilisateur clique sur **Installer un fichier .zip**. Estrade le prévient qu'il n'a pas contrôlé ce fichier et qu'il l'installe à ses risques et périls ; le plugin garde ensuite l'étiquette « Non contrôlé par Estrade ». Il est enfermé comme les autres. Pour une mise à jour, il installe le nouveau de la même façon : ses réglages restent.

### Envoyer une mise à jour

1. Augmente `version` dans `plugin.json`.
2. Publie une nouvelle version (« release ») sur le même dépôt GitHub, avec le nouveau `.zip`.
3. [Préviens-nous](https://github.com/mystery2312/estrade-app/issues/new?template=plugin-maj.yml) en disant ce qui change.

Les changements sont relus, puis chacun voit un bouton **Mettre à jour** dans l'assistant. Les réglages restent. Une mise à jour ne peut venir que du dépôt d'origine : si tu en changes, dis-le dans un ticket.

### Règles

- Un plugin ne fournit ni jeux, ni BIOS, ni clés, et ne mène pas vers des sites qui les partagent sans autorisation.
- Dis clairement ce que tu envoies, et où.
- Ne présente pas ton plugin comme venant d'Estrade.

Estrade ne contrôle pas les plugins qui ne viennent pas du catalogue. Une question, une fonction qui manque ? [Ouvre un ticket](https://github.com/mystery2312/estrade-app/issues).

## Compatibilité

| Assistant | Ce qui change pour les plugins |
| --- | --- |
| 2.14.0 | Première version de l'API |
| 2.15.0 | Nouvelles valeurs de `source`. Plugins coupés à la demande dans les réglages. Aucune fonction ne change |

La version 1 de l'API ne fera que gagner des fonctions : un plugin qui marche aujourd'hui continuera de marcher. S'il fallait un jour casser quelque chose, `api` passerait à `2`, et ce serait annoncé longtemps à l'avance.
