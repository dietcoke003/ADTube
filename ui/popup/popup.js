const { Constants, videoSpeedConfig, shortcutEditor } = window.VSC;
const list = document.getElementById("shortcuts");
const add = document.getElementById("add");
const save = document.getElementById("save");
const status = document.getElementById("shortcut-status");

function markChanged() {
  status.textContent = "";
  save.disabled = false;
}

function addRow(binding = {}) {
  const row = document.createElement("div");
  row.className = "shortcut";

  const action = document.createElement("select");
  action.setAttribute("aria-label", "Shortcut action");
  for (const [id, label] of shortcutEditor.actions) {
    action.add(new Option(label, id));
  }
  if (binding.action && !shortcutEditor.actions.some(([id]) => id === binding.action)) {
    action.add(new Option(binding.action, binding.action));
  }
  action.value = binding.action ?? action.options[0].value;
  action.disabled = binding.predefined === true;
  action.title = action.selectedOptions[0].textContent;

  const key = document.createElement("input");
  key.type = "text";
  key.readOnly = true;
  key.placeholder = "Set key";
  key.setAttribute("aria-label", "Shortcut key or mouse wheel");
  Object.assign(key, {
    code: binding.code,
    keyCode: binding.keyCode ?? binding.key,
    displayKey: binding.displayKey,
    modifiers: binding.modifiers,
    value: binding.action ? shortcutEditor.displayKey(binding) : ""
  });
  key.title = key.value;
  key.addEventListener("keydown", event => {
    if (event.key === "Tab") return;
    shortcutEditor.captureKey(event);
  });
  key.addEventListener("wheel", shortcutEditor.captureWheel, { passive: false });
  key.addEventListener("input", () => { key.title = key.value; });

  const value = document.createElement("input");
  value.type = "number";
  value.step = "any";
  value.value = binding.value ?? "";
  value.setAttribute("aria-label", "Shortcut value");
  value.hidden = Constants.CUSTOM_ACTIONS_NO_VALUES.includes(action.value);
  action.addEventListener("change", () => {
    action.title = action.selectedOptions[0].textContent;
    value.hidden = Constants.CUSTOM_ACTIONS_NO_VALUES.includes(action.value);
  });

  row.append(action, key, value);
  if (!binding.predefined) {
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove";
    remove.textContent = "×";
    remove.setAttribute("aria-label", "Remove shortcut");
    remove.addEventListener("click", () => {
      row.remove();
      add.focus();
      markChanged();
    });
    row.append(remove);
  }
  list.append(row);

  return {
    row,
    key,
    value,
    read() {
      return {
        ...binding,
        action: action.value,
        code: key.code,
        key: key.keyCode,
        keyCode: key.keyCode,
        displayKey: key.displayKey,
        modifiers: key.modifiers,
        value: value.hidden ? 0 : Number(value.value),
        predefined: binding.predefined === true
      };
    }
  };
}

const rows = [];
list.addEventListener("input", markChanged);
list.addEventListener("change", markChanged);

add.addEventListener("click", () => {
  const entry = addRow();
  rows.push(entry);
  entry.key.focus();
  markChanged();
});

save.addEventListener("click", async () => {
  const activeRows = rows.filter(entry => entry.row.isConnected);
  for (const entry of activeRows) {
    if (!entry.key.value) {
      status.textContent = "Set a key or remove the empty shortcut.";
      entry.key.focus();
      return;
    }
    if (!entry.value.hidden && (!entry.value.value || !entry.value.validity.valid)) {
      status.textContent = "Enter a valid shortcut value.";
      entry.value.focus();
      return;
    }
  }
  save.disabled = true;
  try {
    const keyBindings = activeRows.map(entry => entry.read());
    if (!await videoSpeedConfig.save({ keyBindings })) throw new Error("Storage write failed");
    status.textContent = "Shortcuts saved.";
  } catch {
    status.textContent = "Couldn’t save shortcuts. Try again.";
    save.disabled = false;
  }
});

async function load() {
  await videoSpeedConfig.load();
  for (const binding of videoSpeedConfig.settings.keyBindings) {
    rows.push(addRow(binding));
  }
  add.disabled = false;
}

load().catch(() => { status.textContent = "Couldn’t load shortcuts."; });

const speedStatus = document.getElementById("speed-status");
const settingsStatus = document.getElementById("settings-status");
const speedButtons = [...document.querySelectorAll("[data-speed]")];
const playbackSwitch = document.querySelector("[data-sync]");

function updateSpeedButtons(enabled) {
  for (const button of speedButtons) button.disabled = !enabled;
}

updateSpeedButtons(false);
for (const button of speedButtons) {
  button.addEventListener("click", async () => {
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      await chrome.tabs.sendMessage(tab.id, {
        type: "VSC_SET_SPEED",
        payload: { speed: Number(button.dataset.speed) }
      });
      speedStatus.textContent = `Requested ${button.textContent} for the current tab.`;
    } catch {
      speedStatus.textContent = "Open or refresh a page with video or audio, then try again.";
    }
  });
}

async function loadSwitches(area) {
  const inputs = [...document.querySelectorAll(`[data-${area}]`)];
  const store = chrome.storage[area];
  const defaults = Object.fromEntries(inputs.map(input => [input.dataset[area], true]));
  const settings = await store.get(defaults);

  for (const input of inputs) {
    const key = input.dataset[area];
    input.checked = settings[key];
    input.disabled = false;
    input.addEventListener("change", async () => {
      const checked = input.checked;
      input.disabled = true;
      try {
        await store.set({ [key]: checked });
        if (input === playbackSwitch) {
          updateSpeedButtons(checked);
          speedStatus.textContent = checked
            ? "Refresh the media tab to turn playback controls back on."
            : "Playback controls are off.";
        }
        settingsStatus.textContent = "Setting saved.";
      } catch {
        input.checked = !checked;
        settingsStatus.textContent = "Couldn't save the setting. Try again.";
      } finally {
        input.disabled = false;
      }
    });
  }

  if (area === "sync") updateSpeedButtons(playbackSwitch.checked);
}

for (const area of ["local", "sync"]) {
  loadSwitches(area).catch(() => {
    settingsStatus.textContent = "Couldn't load settings. Reopen the popup to retry.";
  });
}
