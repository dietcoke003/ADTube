<p align="center">
  <img src="docs/adtube-cover.png" alt="ADTube — playback controls for Chrome" width="900">
</p>

# ADTube

ADTube is a browser extension that gives you quick control over video and audio playback, with optional tools for reducing common YouTube ad interruptions. It puts speed presets, keyboard shortcuts, and YouTube settings in one toolbar popup, so you can adjust how you watch or listen without digging through a site's player menus.

**[Download ADTube v1.0.1 for Chrome](https://github.com/sharathsalaar/ADTube/releases/download/v1.0.1/adtube-v1.0.1.zip)** · [Release notes](https://github.com/sharathsalaar/ADTube/releases/tag/v1.0.1) · [Report a problem](https://github.com/sharathsalaar/ADTube/issues/new/choose)

## Install in Chrome

1. Download and extract `adtube-v1.0.1.zip`.
2. Open `chrome://extensions` and switch on **Developer mode**.
3. Click **Load unpacked** and select the extracted folder containing `manifest.json`.
4. Pin ADTube from the Extensions menu and refresh any media tabs you already have open.

[Chrome’s unpacked installation guide](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world#load-unpacked)

## Playback controls

Open ADTube on a page with HTML5 video or audio. Choose **0.75×**, **1×**, **1.5×**, or **2×** to change playback speed in the current tab. If you re-enable **Controls on**, refresh the media tab.

| Default keys | Action |
| --- | --- |
| <kbd>S</kbd> / <kbd>D</kbd> | Slow down / speed up |
| <kbd>Z</kbd> / <kbd>X</kbd> | Rewind / advance 10 seconds |
| <kbd>R</kbd> | Reset to 1× |
| <kbd>G</kbd> | Toggle preferred speed |
| <kbd>V</kbd> | Show or hide the on-page controller |
| <kbd>M</kbd> / <kbd>J</kbd> | Set / jump to a playback marker |

To edit a shortcut, expand **Keyboard shortcuts**, focus its key field, and press the new key or key combination. You can also scroll over the field to assign a mouse-wheel shortcut. Wheel shortcuts work when the pointer is over the on-page controller. Click **Save changes** before closing the popup.

## YouTube ad controls

| Switch | What it does |
| --- | --- |
| Block common ad requests | Blocks requests to selected ad endpoints on YouTube and YouTube NoCookie |
| Click available Skip buttons | Clicks a visible **Skip** button when the player offers one |
| Mute detected video ads | Mutes the player for a detected ad and restores the previous mute setting afterward |
| Speed through detected ads | Tries 8× playback when an ad is detected and ADTube isn’t clicking a Skip button |
| Hide common promo panels | Hides selected promotional panels and overlays |

Ad coverage varies with the player. If YouTube playback behaves unexpectedly, switch the ad controls off individually and refresh the tab to isolate the affected setting.

<details>
<summary>See the ADTube popup</summary>

<img src="docs/popup.png" width="320" alt="ADTube popup with playback presets and four YouTube settings">

</details>

## Source, privacy, and credits

This repository can also be loaded unpacked. ADTube uses plain HTML, CSS, and JavaScript with no build step. Its playback engine derives from Ilya Grigorik’s [Video Speed Controller](https://github.com/igrigorik/videospeed).

[License](LICENSE) · [Third-party notices](NOTICE.md) · [Privacy](PRIVACY.md)
