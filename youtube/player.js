(() => {
  const defaults = { youtubeSkip: true, youtubeQuiet: true, youtubeHide: true };
  const options = { ...defaults };
  let handledVideo;
  let wasMuted;
  let frame;
  let retry;
  const clickedButtons = new WeakSet();

  function restoreVolume() {
    if (!handledVideo) return;
    handledVideo.muted = wasMuted;
    handledVideo = undefined;
  }

  function updatePlayer() {
    frame = undefined;
    document.documentElement?.toggleAttribute("data-framecue-hide-promos", options.youtubeHide);

    const player = document.querySelector(".html5-video-player.ad-showing, .html5-video-player.ad-interrupting");
    const video = options.youtubeQuiet ? player?.querySelector("video") : null;

    if (video !== handledVideo) {
      restoreVolume();
      if (video) {
        handledVideo = video;
        wasMuted = video.muted;
        video.muted = true;
      }
    }

    if (player && options.youtubeSkip) {
      const button = player.querySelector("button.ytp-skip-ad-button, button.ytp-ad-skip-button-modern, .ytp-ad-skip-button-slot button");
      if (button && !button.disabled && button.getClientRects().length && !clickedButtons.has(button)) {
        clickedButtons.add(button);
        button.click();
        setTimeout(() => clickedButtons.delete(button), 1000);
      }
      retry ??= setInterval(schedule, 500);
    } else if (retry !== undefined) {
      clearInterval(retry);
      retry = undefined;
    }
  }

  function schedule() {
    frame ??= requestAnimationFrame(updatePlayer);
  }

  async function start() {
    const pending = {};
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area !== "local") return;
      for (const key of Object.keys(defaults)) {
        if (changes[key]) pending[key] = options[key] = changes[key].newValue ?? defaults[key];
      }
      schedule();
    });
    Object.assign(options, await chrome.storage.local.get(defaults), pending);
    new MutationObserver(schedule).observe(document.documentElement, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["class", "disabled"]
    });
    schedule();
  }

  if (document.documentElement) start().catch(console.error);
  else document.addEventListener("DOMContentLoaded", () => start().catch(console.error), { once: true });
})();
