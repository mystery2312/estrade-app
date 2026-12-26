# Estrade guide

## What you need

A Windows PC and an Android TV on the same network are enough: the assistant installs the rest.

|   |   |
| --- | --- |
| **PC** | Windows 10 or 11, with a recent NVIDIA, AMD or Intel graphics card. |
| **TV** | Android TV or Google TV: a TV, Chromecast with Google TV, Android box or Fire TV. |
| **Controllers** | Xbox, PlayStation, Nintendo or other, plugged in by USB or paired by Bluetooth to the TV, not the PC. |
| **Network** | The PC preferably wired, the TV wired or on 5 GHz Wi-Fi. |

## Install the assistant on the PC

The assistant is a single file, Estrade-PC.exe, with nothing to install.

1. Download Estrade-PC.exe from the site’s home page.
2. Run it. If Windows shows “Windows protected your PC”, click “More info”, then “Run anyway”.
3. Follow the “Let’s set up this PC” screen: the assistant installs and starts Sunshine, the program that sends the picture to the TV.
4. Choose a username and password to protect access to Sunshine. They stay on this PC.
5. Turn on controllers when the assistant offers: it installs the free ViGEmBus driver.

The assistant has five pages: This PC (status, sleep and shutdown, help), My games, Emulators, My TV (pairing) and Plugins.

## Install the app on the TV

The app installs with the free Downloader app and a code that never changes.

1. On the TV, install Downloader (by AFTVnews) from the Play Store.
2. Open Downloader and type the code 8406945.
3. Android asks to allow Downloader to install apps: accept, just once.
4. Install Estrade, then open it from the TV’s home screen.

The code always gives the latest version. After that, the app updates itself.

## Pair the TV and the PC

Pairing happens once, with a 4-digit code shown on the TV.

1. Open Estrade on the TV: it looks for the PC on the network.
2. Choose the PC, then “Show the code”.
3. On the PC, open the assistant’s My TV page, copy the 4 digits and click “Pair”.

If the TV does not find the PC, choose “Add a PC by its address” and type the address shown on the My TV page.

If pairing fails, click “Unblock” on the My TV page, then show a new code.

## Add PC games

Steam, Epic, GOG, Xbox, EA, Ubisoft, Battle.net and Amazon games are found automatically: just choose which ones to show on the TV.

1. Open the assistant’s My games page.
2. Click a game to add it to the TV or remove it. Games on the TV are outlined in yellow.
3. For any other game, click “Add an .exe” and choose its program.

The TV reloads the list every 30 seconds, or when you reopen it. A game’s options menu lets you pin it, hide it or give it its own picture settings.

Lots of games? The magnifying glass at the top of the screen searches by name, and the logos next to it show one console at a time.

## Emulators

More than twenty-five emulators are recognised: Estrade knows their file types and the options that start a game in full screen. The list is on the site’s home page.

For the most common consoles, the assistant installs the emulator and creates the games folder.

1. On the Emulators page, click “Install emulators”, tick your consoles, then “Install”.
2. Put your games in their folder: the “Folder” button opens it.
3. Click “Open” once, and choose the BIOS from your own console if the emulator asks for one. When you come back, Estrade sets up your controller.
4. Add the games to the TV in My games.

Are your games already stored somewhere? “Search a folder” recognises the consoles and links each folder without moving your files.

For an emulator you already have, or one that is not listed:

1. On the assistant’s Emulators page, click “Add an emulator”.
2. Choose the emulator’s .exe program, then your games folder. For RetroArch, also choose a core.
3. Click “Save”, then add the games to the TV in My games.

The PS4, PS5 and Xbox One emulators are experimental: they still start few games. For an unknown emulator, enter its file types and options in “Launch settings”.

Estrade sets up the controller in most emulators: Emulators page, “Set up controllers”. Open the emulator once first, so that it creates its settings. Prefer “borderless windowed” to exclusive full screen.

## Settings and modest PCs

The assistant looks at the processor, memory and graphics card, then chooses suitable settings by itself. To change them, open the This PC page and click “Open settings”.

- “Lighten everything” turns off what is not essential and asks less work of the PC.
- “All automatic” lets the assistant choose again.
- “Screen for the TV” adds a virtual screen at your TV’s resolution, on only while you play. It needs Windows 10 version 2004 or later.

## Plugins

Add-ons for the Windows assistant, installed in one click from its Plugins page. Each one states what it can do, and has no access to your files or your programs.

You can also install a .zip file from elsewhere, at your own risk: Estrade only checks the plugins in the catalogue.

[See the catalogue](https://estrade-gaming.duckdns.org/plugins-catalogue.html) · [Create a plugin](https://estrade-gaming.duckdns.org/plugins.html)

## Covers

The assistant looks for a cover for each game added to the TV by itself.

- A picture with the same name next to the game comes first, for example Mario.png for Mario.sfc.
- For cartridge games, the file’s fingerprint finds the right cover even if the file is badly named.
- Otherwise, the game’s name is searched in the large cover libraries, then on Steam.

With no cover, hover over the game in My games and click the pencil to choose a picture.

## Playing with a controller

In Estrade’s menus, the bottom button confirms on every controller, and the help at the bottom of the screen shows the buttons of an Xbox controller.

| Action | Xbox | PlayStation | Nintendo | Remote |
| --- | --- | --- | --- | --- |
| **Confirm** | A | ✕ | B (bottom) | OK |
| **Back** | B | ○ | A (right) | Back |
| **Game options** | Y | △ | X | Long press on OK |
| **Search for a game** | X | □ | Y | Magnifying glass at the top |
| **Change console** | LB / RB | L1 / R1 | L / R | Logos at the top |
| **Estrade in-game menu** | Menu + View | Options + Share | + and − | Back |

The Estrade in-game menu opens by holding both buttons. It lets you go back to the home screen without closing the game, quit the game, or send the Xbox button, Esc or Alt + Tab to the PC.

The PC sees every controller as an Xbox controller, so games show Xbox buttons, even with a PlayStation or Nintendo controller.

In a game, the game decides what the buttons do. “Swap A/B and X/Y”, in the TV settings, swaps the buttons for the game and for the menus.

Each controller becomes a player, four for most games. “Controller test”, in the settings, checks the buttons or reassigns them.

The controller driver is chosen in the assistant’s settings: ViGEmBus, the default, or Estrade’s open-source driver, still experimental. If something goes wrong, switch back to ViGEmBus.

## Settings and network

In the TV settings, run “Test the connection”, then “Apply”: Estrade picks the resolution and bitrate that stay smooth.

While playing, “Stuttering?” in the game menu tells you whether the problem is the network, the PC or this device, and suggests a fix.

Automatic bitrate lowers the bitrate if the network drops many frames: the picture cuts out for a few seconds while the game keeps running. You can turn it off in the TV settings.

The settings also offer frames per second, video format, the balance between responsiveness and smoothness, HDR, audio output, and the home screen’s music and sounds.

Is the home screen not smooth on an old device? Turn off “Animated background” in the settings, App category.

To play away from home: at the bottom of the My TV page, the assistant installs Tailscale from its official website and shows the address to type in the app. Install Tailscale on your phone or TV too, with the same account. There is no port to open on your router, but the PC must stay on.

For a steady picture: the PC on a network cable, the TV wired or on 5 GHz Wi-Fi, and no big downloads while playing.

## Control the PC

The power button, at the top right of the TV screen, turns the PC on, puts it to sleep or shuts it down.

- Sleep and shutdown: turn on once in the assistant’s This PC page.
- Turning on: wake over the network (Wake-on-LAN) must be enabled on the PC.
- PC mode: the same library in full screen on the PC, to play there with a controller.
- The icon next to the Windows clock opens PC mode, stops streaming or starts the assistant with Windows.
- Temperatures and performance, on the This PC page: a window shows the temperature and load of the processor and graphics card. With two screens, it opens on the second one, even during a game; with only one, when no game is running. The processor temperature needs MSI Afterburner to be open. A button installs and opens it.

During a game started from the TV, a curtain hides the Windows desktop. If a game is slow to open, for example on an old hard drive, wait: it comes to the front as soon as its window opens.

## Updates

The app and the assistant update themselves. To check by hand: “Check for updates” in the TV settings, or under the version number in the assistant.

Want to try new features before everyone else? In the assistant, turn on “Beta version” under the version number, then click “Restart now”. It sometimes has bugs. Turn the switch off to get the normal version back: your games and your paired TV stay in place. On the TV, the “Beta version” switch is in Settings, App: the beta installs next to the normal app, needs pairing with the PC once, and then the switch takes you from one to the other. Always change the PC and the TV together: you avoid bugs and get every feature.

## Batocera

A Batocera PC can replace the Windows PC. This version is new and still experimental.

You need a regular PC, Internet for the installation and 400 MB of free space. Raspberry Pi and ARM handhelds are not supported.

1. In Batocera, press F1 on the keyboard, open Applications, then xterm. Over the network, connect with SSH.
2. Type this line and wait for it to finish: `curl -sL https://estrade-gaming.duckdns.org/batocera.sh | bash`
3. In the browser of a PC, tablet or phone on the same network, open the address shown and enter the 6-digit access code.
4. In My games, choose the games for the TV. Your Batocera favourites have their own view.
5. In My TV, enter the 4 digits Estrade shows on the TV.

The setup page is only for choosing games, pairing the TV and installing updates. To play, everything happens on the TV.

- Forgot the access code: on the page, click the button that shows the code on the Batocera screen.
- New games added in Batocera: open My games and click the refresh button.
- The TV can’t find Batocera: choose to add a PC by its address and type the address shown in My TV.
- Black or delayed picture: start the game from the TV, then download the report from the page about this machine.

Keep a screen connected to the Batocera PC: its picture is what goes to the TV. Also unplug any controllers connected to that PC, otherwise they may take the first player’s place.

To remove everything, type the same line and add `-s enlever` at the end. Your games are not touched.

## Steam Deck

Estrade can be installed on a Steam Deck or a 64-bit Linux PC, to show the games from your PC there. This version is new and still experimental.

1. Switch to Desktop Mode, open Konsole and paste this line: `curl -fsSL https://estrade-gaming.duckdns.org/deck.sh | bash`
2. Wait until it finishes: the line also installs Moonlight, which shows the picture of the games, and adds Estrade to Steam.
3. Go back to Gaming Mode: Estrade is in your library, under Non-Steam.
4. Choose your PC and type the 4 digits on the My TV page of the assistant.

To return to Estrade while playing, press L1 + R1 + Start + Select all together.

## Nintendo Switch

You need a first-generation Switch that already opens hbmenu. This version is new and still experimental.

1. Download [Estrade.nro](https://estrade-gaming.duckdns.org/Estrade.nro) and copy it to the switch folder on the SD card.
2. Open hbmenu by holding R while a console game starts, then start Estrade. From the Album, there is not enough memory.
3. Choose your PC and type the 4 digits on the My TV page of the assistant.

While playing, + and − together open the menu: quit, keyboard, volume.

## Playing on a phone

The same app installs on an Android phone. It stays in landscape and shows a touch controller during the game.

- Connect a real controller, by Bluetooth or USB: the touch controller disappears, and comes back when you disconnect it.
- The gear at the top left opens the game menu. “Move the touch buttons” lets you move and resize them.

## Troubleshooting

| Problem | What to do |
| --- | --- |
| **The TV does not find the PC** | Check that Sunshine is running, on the This PC page, and that both devices are on the same network. Otherwise, add the PC by its address. |
| **Pairing fails** | My TV page, “Unblock”, then a new code. |
| **Black or lagging picture** | Set the game to “borderless windowed” on the main display. Otherwise, start the game from the TV, then “Copy the report” on the This PC page. |
| **The picture stutters** | Open “Stuttering?” in the game menu and follow its advice. Otherwise, “Test the connection” in the settings, then “Apply”. |
| **Controller does nothing in a Steam game** | This PC page, “See the steps”. |
| **A new game does not appear** | My games, “Refresh”, click the game, then wait 30 seconds. |
| **An emulator does not start the game** | Emulators page, “Edit”, then check the launch settings. |
| **The PC does not shut down from the TV** | Turn on “Sleep and shutdown” on the This PC page. |

My problem is not listed? Describe it on GitHub, with a free account: [Report a bug](https://github.com/mystery2312/estrade-app/issues/new/choose). The message is public: do not include passwords or personal information.
