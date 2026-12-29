(() => {
  const defaults = {
    youtubeSkip: true,
    youtubeQuiet: true,
    youtubeAccelerate: true,
    youtubeHide: true
  };
  const options = { ...defaults };
  const adIndicators = [
    ".ytp-ad-player-overlay-layout",
    ".ytp-ad-player-overlay",
    ".ytp-ad-simple-ad-badge",
    ".ytp-ad-preview-container"
  ].join(", ");
  const skipButtons = [
    "button.ytp-skip-ad-button",
    "button.ytp-ad-skip-button",
    "button.ytp-ad-skip-button-modern",
    ".ytp-ad-skip-button-slot button"
  ].join(", ");
  const adPlaybackRate = 8;
  let adMedia;
  let frame;
  let retry;
  const clickedButtons = new WeakSet();

  function isVisible(element) {
    if (element.closest('[hidden], [aria-hidden="true"]')) return false;
    if (!element.getClientRects().length) return false;
    const style = getComputedStyle(element);
    return style.visibility === "visible" && style.opacity !== "0";
  }

  function restoreRate(state) {
    if (state.previousRate === undefined) return;
    if (state.video.playbackRate === adPlaybackRate) {
      state.video.playbackRate = state.previousRate;
    }
    state.previousRate = undefined;
  }

  function restoreMute(state) {
    if (state.previousMute === undefined) return;
    if (state.video.muted) state.video.muted = state.previousMute;
    state.previousMute = undefined;
  }

  function updateAdMedia(video, accelerate) {
    if (adMedia && adMedia.video !== video) {
      restoreRate(adMedia);
      restoreMute(adMedia);
      adMedia = undefined;
    }
    if (!video) return;
    adMedia ??= { video };
    if (options.youtubeQuiet) {
      if (adMedia.previousMute === undefined) {
        adMedia.previousMute = video.muted;
        video.muted = true;
      }
    } else {
      restoreMute(adMedia);
    }
    if (accelerate && adMedia.previousRate === undefined && video.playbackRate < adPlaybackRate) {
      const rate = video.playbackRate;
      try {
        video.playbackRate = adPlaybackRate;
        adMedia.previousRate = rate;
      } catch {
        // The player may restrict playback rates.
      }
    } else if (!accelerate) {
      restoreRate(adMedia);
    }
  }

  function updatePlayer() {
    frame = undefined;
    document.documentElement?.toggleAttribute("data-framecue-hide-promos", options.youtubeHide);

    const player = document.querySelector("#movie_player, .html5-video-player");
    const button = player && [...player.querySelectorAll(skipButtons)].find(candidate =>
      !candidate.disabled && candidate.getAttribute("aria-disabled") !== "true" && isVisible(candidate)
    );
    const adDetected = player && (
      player.matches(".ad-showing, .ad-interrupting") ||
      Boolean(button) ||
      [...player.querySelectorAll(adIndicators)].some(isVisible)
    );
    const willSkip = options.youtubeSkip && Boolean(button);
    const video = adDetected ? player.querySelector("video.html5-main-video, video") : null;
    updateAdMedia(video, options.youtubeAccelerate && !willSkip);
    if (willSkip && !clickedButtons.has(button)) {
      clickedButtons.add(button);
      button.click();
      setTimeout(() => clickedButtons.delete(button), 1000);
    }

    if (adDetected && (options.youtubeSkip || options.youtubeQuiet || options.youtubeAccelerate)) {
      retry ??= setInterval(schedule, 350);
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
      attributeFilter: ["class", "disabled", "hidden", "style", "aria-hidden", "aria-disabled"]
    });
    schedule();
  }

  if (document.documentElement) start().catch(console.error);
  else document.addEventListener("DOMContentLoaded", () => start().catch(console.error), { once: true });
})();
