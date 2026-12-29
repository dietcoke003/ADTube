const youtubeRuleset = "framecue_youtube_ads";

async function applyYoutubeRules() {
  const { youtubeNetwork } = await chrome.storage.local.get({ youtubeNetwork: true });
  const change = youtubeNetwork ? "enableRulesetIds" : "disableRulesetIds";
  await chrome.declarativeNetRequest.updateEnabledRulesets({ [change]: [youtubeRuleset] });
}

function refreshYoutubeRules() {
  applyYoutubeRules().catch(error => console.error("ADTube could not update its YouTube rules.", error));
}

chrome.runtime.onInstalled.addListener(refreshYoutubeRules);
chrome.runtime.onStartup.addListener(refreshYoutubeRules);
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && changes.youtubeNetwork) refreshYoutubeRules();
});
