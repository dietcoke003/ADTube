// Existing Video Speed Controller configuration and shortcut capture. See LICENSE.
(()=>{var R=Object.freeze({83:{code:"KeyS",displayKey:"s"},68:{code:"KeyD",displayKey:"d"},90:{code:"KeyZ",displayKey:"z"},88:{code:"KeyX",displayKey:"x"},82:{code:"KeyR",displayKey:"r"},71:{code:"KeyG",displayKey:"g"},86:{code:"KeyV",displayKey:"v"},77:{code:"KeyM",displayKey:"m"},74:{code:"KeyJ",displayKey:"j"}}),M=Object.freeze({8:"Backspace",13:"Enter",27:"Escape",32:"Space",46:"Delete",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",48:"Digit0",49:"Digit1",50:"Digit2",51:"Digit3",52:"Digit4",53:"Digit5",54:"Digit6",55:"Digit7",56:"Digit8",57:"Digit9",65:"KeyA",66:"KeyB",67:"KeyC",68:"KeyD",69:"KeyE",70:"KeyF",71:"KeyG",72:"KeyH",73:"KeyI",74:"KeyJ",75:"KeyK",76:"KeyL",77:"KeyM",78:"KeyN",79:"KeyO",80:"KeyP",81:"KeyQ",82:"KeyR",83:"KeyS",84:"KeyT",85:"KeyU",86:"KeyV",87:"KeyW",88:"KeyX",89:"KeyY",90:"KeyZ",96:"Numpad0",97:"Numpad1",98:"Numpad2",99:"Numpad3",100:"Numpad4",101:"Numpad5",102:"Numpad6",103:"Numpad7",104:"Numpad8",105:"Numpad9",106:"NumpadMultiply",107:"NumpadAdd",109:"NumpadSubtract",110:"NumpadDecimal",111:"NumpadDivide",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",124:"F13",125:"F14",126:"F15",127:"F16",128:"F17",129:"F18",130:"F19",131:"F20",132:"F21",133:"F22",134:"F23",135:"F24",144:"NumLock",145:"ScrollLock",186:"Semicolon",187:"Equal",188:"Comma",189:"Minus",190:"Period",191:"Slash",192:"Backquote",219:"BracketLeft",220:"Backslash",221:"BracketRight",222:"Quote"});function P(e){if(!e)return"";if(e.startsWith("Key")&&e.length===4)return e.charAt(3).toLowerCase();if(e.startsWith("Digit")&&e.length===6)return e.charAt(5);if(/^Numpad\d$/.test(e))return`Num ${e.charAt(6)}`;let t={NumpadEnter:"Num Enter",NumpadMultiply:"Num *",NumpadAdd:"Num +",NumpadSubtract:"Num -",NumpadDecimal:"Num .",NumpadDivide:"Num /"};if(t[e])return t[e];let o={Semicolon:";",Equal:"=",Comma:",",Minus:"-",Period:".",Slash:"/",Backquote:"`",BracketLeft:"[",Backslash:"\\",BracketRight:"]",Quote:"'"};return o[e]?o[e]:A[e]?A[e]:e}var g=Object.freeze({UP:"WheelUp",DOWN:"WheelDown"}),A=Object.freeze({[g.UP]:"Wheel Up",[g.DOWN]:"Wheel Down"}),$=e=>e.deltaY||e.deltaX||0;function U(e){let t=$(e);if(!t||e.ctrlKey)return null;let o=e.altKey||e.shiftKey||e.metaKey;return{code:t<0?g.UP:g.DOWN,modifiers:o?{ctrl:!1,alt:!!e.altKey,shift:!!e.shiftKey,meta:!!e.metaKey}:void 0}}function G(e,t){return e.code!==t.code?!1:["ctrl","alt","shift","meta"].every(o=>!!e.modifiers?.[o]==!!t.modifiers?.[o])}var ae=50;function j(e){return e.deltaMode===0&&Math.abs($(e))<ae}var L=["slower","faster","rewind","advance","reset","fast","display","mark","jump"],le=Object.freeze({slower:{code:"KeyS",key:83,keyCode:83,displayKey:"s",value:.1},faster:{code:"KeyD",key:68,keyCode:68,displayKey:"d",value:.1},rewind:{code:"KeyZ",key:90,keyCode:90,displayKey:"z",value:10},advance:{code:"KeyX",key:88,keyCode:88,displayKey:"x",value:10},reset:{code:"KeyR",key:82,keyCode:82,displayKey:"r",value:1},fast:{code:"KeyG",key:71,keyCode:71,displayKey:"g",value:1.8},display:{code:"KeyV",key:86,keyCode:86,displayKey:"v",value:0},mark:{code:"KeyM",key:77,keyCode:77,displayKey:"m",value:0},jump:{code:"KeyJ",key:74,keyCode:74,displayKey:"j",value:0}});function y(){return L.map(e=>({action:e,...le[e],predefined:!0}))}var z=new Set(["Tab","ShiftLeft","ShiftRight","ControlLeft","ControlRight","AltLeft","AltRight","MetaLeft","MetaRight","ContextMenu","CapsLock","NumLock","ScrollLock"]);var u=Object.freeze({SET_SPEED:"VSC_SET_SPEED",ADJUST_SPEED:"VSC_ADJUST_SPEED",RESET_SPEED:"VSC_RESET_SPEED",TOGGLE_DISPLAY:"VSC_TOGGLE_DISPLAY",TEARDOWN:"VSC_TEARDOWN"}),$e=Object.freeze({[u.SET_SPEED]:"speed",[u.ADJUST_SPEED]:"delta",[u.RESET_SPEED]:null,[u.TOGGLE_DISPLAY]:null});var ce=/^[\r\t\f\v ]+|[\r\t\f\v ]+$/gm;var f=Object.freeze(["imgur.com","teams.microsoft.com","meet.google.com"].map(e=>Object.freeze({pattern:e,enabled:!1,speed:null})));function de(e){return e.split(`
`).map(t=>t.replace(ce,"")).filter(Boolean).map(t=>({pattern:t,enabled:!1,speed:null}))}function k(e){return Array.isArray(e.siteRules)?e.siteRules:typeof e.blacklist=="string"?de(e.blacklist):f}var h=Object.freeze({MIN:.07,MAX:16}),W=1,C=Object.freeze({NONE:1,ERROR:2,WARNING:3,INFO:4,DEBUG:5,VERBOSE:6}),S=e=>e===void 0?void 0:!!e,ue=e=>typeof e=="string"?e:void 0;function w(e){let t=typeof e=="string"&&e.trim()!==""?Number(e):e;return typeof t=="number"&&Number.isFinite(t)?t:void 0}function me(e){let t=w(e);return Object.values(C).includes(t)?t:void 0}var pe=["action","value","code","keyCode","key"],ge=["shift","ctrl","alt","meta"],ye=e=>e===null||typeof e!="object";function V(e){if(!e)return;let t=Object.fromEntries(ge.map(o=>[o,!!e[o]]));return Object.values(t).some(Boolean)?t:void 0}function fe(e){let t={};for(let s of pe)e[s]!==void 0&&ye(e[s])&&(t[s]=e[s]);let o=V(e.modifiers);return o&&(t.modifiers=o),t}function Y(e){if(!Array.isArray(e))return;let t=e.filter(o=>typeof o?.action=="string").map(fe);return t.length>0?t:void 0}var d=(e,t)=>Object.freeze({fallback:e,read:t}),Se=Object.freeze(Y(y()).map(Object.freeze)),T=Object.freeze({rememberSpeed:d(!1,S),exclusiveKeys:d(!1,S),audioBoolean:d(!0,S),startHidden:d(!1,S),controllerOpacity:d(.3,w),controllerButtonSize:d(14,w),customCSS:d("",ue),keyBindings:d(Se,Y),logLevel:d(C.WARNING,me)}),q=Object.freeze(Object.fromEntries(Object.entries(T).map(([e,{fallback:t}])=>[e,t])));function he(e,t){let{fallback:o,read:s}=T[t];return s(e[t])??s(o)}function I(e){return Object.fromEntries(Object.keys(T).map(t=>[t,he(e,t)]))}function H(e){let t=w(e);return t>0?Math.min(Math.max(t,h.MIN),h.MAX):null}function J(e){let t=H(e);return t===null?null:Number(t.toFixed(2))}function X(e){return{initialSpeed:H(e.initialSpeed),...I(e)}}var Z=`/* === Domain-based rules (stable \u2014 hostname only) === */

/* Facebook */
:root[style*='--vsc-domain: "facebook.com"'] vsc-controller {
  position: relative;
  top: 40px;
}

/* Google Photos \u2014 inline preview */
:root[style*='--vsc-domain: "photos.google.com"'] vsc-controller {
  position: relative;
  top: 35px;
}

/* Google Photos \u2014 full-screen view */
:root[style*='--vsc-domain: "photos.google.com"'] #player .house-brand vsc-controller {
  top: 50px;
}

/* Netflix */
:root[style*='--vsc-domain: "netflix.com"'] vsc-controller {
  position: relative;
  top: 85px;
}

/* Google Drive \u2014 shift native controls overlay down to expose video */
:root[style*='--vsc-domain: "drive.google.com"'] section[role="tabpanel"][aria-label="Video Player"] {
  top: 80px;
}

/* ChatGPT */
:root[style*='--vsc-domain: "chatgpt.com"'] vsc-controller {
  position: relative;
  top: 0px;
  left: 35px;
}

/* === DOM-contextual rules (may break if site changes HTML structure) === */

/* YouTube autohide \u2014 style the light-DOM host instead of relying on the
   deprecated Chromium-only :host-context() shadow selector. Explicit SHOW
   and temporary feedback stop matching this rule; HIDE and no-source remain
   final in the shadow cascade. Domain wrapping prevents unrelated sites from
   paying for or accidentally matching the YouTube-owned ancestor class. */
:root[style*='--vsc-domain: "youtube.com"'] .ytp-autohide vsc-controller:not([data-vsc-visibility="show"]):not(.vsc-show) {
  visibility: hidden !important;
  opacity: 0 !important;
  transition: opacity 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

:root[style*='--vsc-domain: "youtube-nocookie.com"'] .ytp-autohide vsc-controller:not([data-vsc-visibility="show"]):not(.vsc-show) {
  visibility: hidden !important;
  opacity: 0 !important;
  transition: opacity 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

/* YouTube \u2014 controller can be inside .html5-video-player (main site via
   youtube-handler) or a sibling of it (edge cases). Both selectors needed;
   :has(> ...) handles the sibling case DOM-order-independently. Domain-
   wrapped (marker on the first selector scopes the whole rule) so the
   :has() probe never evaluates off-YouTube (#1501); the duplicate block
   covers youtube-nocookie.com, the privacy-enhanced embed host serving the
   identical player. */
:root[style*='--vsc-domain: "youtube.com"'] .ytp-hide-info-bar > vsc-controller,
:has(> .ytp-hide-info-bar) > vsc-controller {
  position: relative;
  top: 10px;
}

:root[style*='--vsc-domain: "youtube-nocookie.com"'] .ytp-hide-info-bar > vsc-controller,
:has(> .ytp-hide-info-bar) > vsc-controller {
  position: relative;
  top: 10px;
}

/* YouTube Shorts \u2014 the native 48px play/volume row occupies the regular
   top-left controller position. Keep the controller below that row without
   moving it into the Shorts controls on the right. */
:root[style*='--vsc-domain: "youtube.com"'] #shorts-player > vsc-controller {
  position: relative;
  top: 60px;
}

/* YouTube \u2014 shifts below paid promotion overlay when visible.
   Domain-wrapped so preprocessDomainCSS strips it on non-YouTube pages:
   [style*=...] forces global style invalidation on every style mutation,
   causing multi-second hangs on heavy pages (Gemini, etc). (#1501) */
:root[style*='--vsc-domain: "youtube.com"'] .ytp-hide-info-bar:has(.ytp-paid-content-overlay-link:not([style*="display: none"])) > vsc-controller,
:has(> .ytp-hide-info-bar .ytp-paid-content-overlay-link:not([style*="display: none"])) > vsc-controller {
  top: 40px;
}

/* YouTube embedded player \u2014 title-bar clearance across all insertion
   generations: inside the player (classic), promoted to #player (older
   #player-controls sibling layout), and body-anchored (2026 ytm layout,
   where youtube-handler escapes the #movie_player stacking context and the
   never-cleared ytp-autohide coupling). position:relative keeps the
   deterministic 0,0 inner placeholder (VideoController skips rect math for
   relative hosts). Domain-wrapped so the :has()/#player probes never
   evaluate off-YouTube (#1501); previously the bare #player rule applied a
   60px offset on ANY site with a #player container. The duplicate block
   covers youtube-nocookie.com privacy-enhanced embeds. */
:root[style*='--vsc-domain: "youtube.com"'] .html5-video-player:not(.ytp-hide-info-bar) > vsc-controller,
:has(> .html5-video-player:not(.ytp-hide-info-bar)) > vsc-controller,
#player > vsc-controller,
body:has(> #player-controls) > vsc-controller {
  position: relative;
  top: 60px;
}

:root[style*='--vsc-domain: "youtube-nocookie.com"'] .html5-video-player:not(.ytp-hide-info-bar) > vsc-controller,
:has(> .html5-video-player:not(.ytp-hide-info-bar)) > vsc-controller,
#player > vsc-controller,
body:has(> #player-controls) > vsc-controller {
  position: relative;
  top: 60px;
}

/* OpenAI \u2014 prevent black overlay */
.Shared-Video-player > vsc-controller {
  height: 0 !important;
}

/* Amazon Prime Video \u2014 prevent black overlay */
.dv-player-fullscreen vsc-controller {
  height: 0 !important;
}

/* Google Drive YouTube embed \u2014 no info bar, override embedded player offset.
   Extra :root bumps specificity above .html5-video-player:not(...) rule. */
:root:root[style*='--vsc-domain: "youtube.googleapis.com"'] vsc-controller {
  position: relative;
  top: 0px;
}`;window.VSC=window.VSC||{};window.VSC.Constants={};if(!window.VSC.Constants.DEFAULT_SETTINGS){let e=/\/(?!.*(.).*\1)[gimsuy]*$/;window.VSC.Constants.regEndsWithFlags=e,window.VSC.Constants.DEFAULT_CONTROLLER_CSS=Z;let t={schemaVersion:1,lastSpeed:W,enabled:!0,...q,keyBindings:y(),siteRules:f,blacklist:f.map(r=>r.pattern).join(`
`),defaultLogLevel:4};window.VSC.Constants.DEFAULT_SETTINGS=t;let o=r=>r.toFixed(2);window.VSC.Constants.formatSpeed=o;let s={VIDEO_MIN_WIDTH:40,VIDEO_MIN_HEIGHT:40,AUDIO_MIN_WIDTH:20,AUDIO_MIN_HEIGHT:20},n=["pause","muted","mark","jump","display"];window.VSC.Constants.LOG_LEVELS=C,window.VSC.Constants.MESSAGE_TYPES=u,window.VSC.Constants.SPEED_LIMITS=h,window.VSC.Constants.CONTROLLER_SIZE_LIMITS=s,window.VSC.Constants.CUSTOM_ACTIONS_NO_VALUES=n,window.VSC.Constants.PREDEFINED_CODE_MAP=R,window.VSC.Constants.KEYCODE_TO_CODE=M,window.VSC.Constants.displayKeyFromCode=P,window.VSC.Constants.BLACKLISTED_CODES=z,window.VSC.Constants.wheelInputFromEvent=U,window.VSC.Constants.matchesWheelInput=G,window.VSC.Constants.isTouchpadScroll=j,window.VSC.Constants.PREDEFINED_ACTIONS=L}window.VSC=window.VSC||{};if(!window.VSC.logger){class e{constructor(){this.verbosity=3,this.defaultLevel=4,this.contextStack=[],this._buffer=[],this._ready=!1}setVerbosity(o){if(this.verbosity=o,!this._ready){this._ready=!0;let s=this._buffer;this._buffer=[];for(let n of s)this._emit(n.message,n.level)}}setDefaultLevel(o){this.defaultLevel=o}generateContext(){return this.contextStack.length>0?`[${this.contextStack[this.contextStack.length-1]}] `:""}formatVideoId(o){if(!o)return"V?";let n=o.tagName==="AUDIO"?"A":"V";return o.vsc?.controllerId?`${n}${o.vsc.controllerId}`:`${n}?`}pushContext(o){typeof o=="string"?this.contextStack.push(o):o&&(o.tagName==="VIDEO"||o.tagName==="AUDIO")&&this.contextStack.push(this.formatVideoId(o))}popContext(){this.contextStack.pop()}withContext(o,s){this.pushContext(o);try{return s()}finally{this.popContext()}}log(o,s){let n=typeof s>"u"?this.defaultLevel:s;if(!this._ready){this._buffer.push({message:o,level:n});return}this._emit(o,n)}_emit(o,s){if(this.verbosity<s)return;let n=window.VSC.Constants.LOG_LEVELS,i=`${this.generateContext()}${o}`;switch(s){case n.ERROR:console.log(`ERROR:${i}`);break;case n.WARNING:console.log(`WARNING:${i}`);break;case n.INFO:console.log(`INFO:${i}`);break;case n.DEBUG:console.log(`DEBUG:${i}`);break;case n.VERBOSE:console.log(`DEBUG (VERBOSE):${i}`),console.trace();break;default:console.log(i)}}error(o){this.log(o,window.VSC.Constants.LOG_LEVELS.ERROR)}warn(o){this.log(o,window.VSC.Constants.LOG_LEVELS.WARNING)}info(o){this.log(o,window.VSC.Constants.LOG_LEVELS.INFO)}debug(o){this.log(o,window.VSC.Constants.LOG_LEVELS.DEBUG)}verbose(o){this.log(o,window.VSC.Constants.LOG_LEVELS.VERBOSE)}}window.VSC.logger=new e}window.VSC=window.VSC||{};if(!window.VSC.StorageManager){let e=document.documentElement,t=typeof chrome<"u"&&chrome.storage&&chrome.storage.sync;class o{static errorCallback=null;static isBridged=!t;static onError(n){this.errorCallback=n}static requestRuntimeSettings(){return new Promise(n=>{let r=a=>{e.removeEventListener("VSC_SETTINGS_READY",r),clearTimeout(i);let l=a.detail;if(!l){window.VSC.logger?.error?.("StorageManager: bridge response is null (clone failed?)"),n(null);return}if(l.abort){window.VSC.logger?.debug?.("StorageManager: site disabled by bridge"),n(null);return}if(!l.settings||typeof l.settings!="object"||Array.isArray(l.settings)){window.VSC.logger?.error?.("StorageManager: invalid settings response from bridge"),n(null);return}window.VSC.logger?.debug?.("StorageManager: settings from bridge"),n(l.settings)},i=setTimeout(()=>{e.removeEventListener("VSC_SETTINGS_READY",r),window.VSC.logger?.warn?.("StorageManager: settings timeout, aborting initialization"),n(null)},2e3);e.addEventListener("VSC_SETTINGS_READY",r),e.dispatchEvent(new CustomEvent("VSC_REQUEST_SETTINGS"))})}static async get(n={}){return new Promise(r=>{chrome.storage.sync.get(n,i=>{window.VSC.logger?.debug?.("StorageManager: settings from chrome.storage"),r(i)})})}static async set(n){if(t)return new Promise((i,a)=>{chrome.storage.sync.set(n,()=>{if(chrome.runtime.lastError){let l=new Error(`Storage failed: ${chrome.runtime.lastError.message}`);window.VSC.logger?.error?.(`Chrome storage save failed: ${chrome.runtime.lastError.message}`),this.errorCallback&&this.errorCallback(l,n),a(l);return}window.VSC.logger?.debug?.("StorageManager: saved to chrome.storage"),i()})});let r=Object.keys(n);if(r.length===1&&r[0]==="lastSpeed"){let i=n.lastSpeed;typeof i=="number"&&Number.isFinite(i)?e.dispatchEvent(new CustomEvent("VSC_WRITE_STORAGE",{detail:{lastSpeed:i}})):window.VSC.logger?.warn?.("StorageManager.set: invalid lastSpeed value")}else window.VSC.logger?.warn?.(`StorageManager.set: only lastSpeed bridgeable from MAIN. Keys: ${r.join(", ")}`)}static async remove(n){return new Promise((r,i)=>{chrome.storage.sync.remove(n,()=>{if(chrome.runtime.lastError){let a=new Error(`Storage remove failed: ${chrome.runtime.lastError.message}`);window.VSC.logger?.error?.(`Chrome storage remove failed: ${chrome.runtime.lastError.message}`),this.errorCallback&&this.errorCallback(a,{removedKeys:n}),i(a);return}r()})})}static async clear(){return new Promise((n,r)=>{chrome.storage.sync.clear(()=>{if(chrome.runtime.lastError){let i=new Error(`Storage clear failed: ${chrome.runtime.lastError.message}`);window.VSC.logger?.error?.(`Chrome storage clear failed: ${chrome.runtime.lastError.message}`),this.errorCallback&&this.errorCallback(i,{operation:"clear"}),r(i);return}n()})})}static onChanged(n){t?chrome.storage.onChanged.addListener((r,i)=>{i==="sync"&&n(r)}):e.addEventListener("VSC_STORAGE_CHANGED",r=>n(r.detail))}}window.VSC.StorageManager=o}window.VSC=window.VSC||{};if(!window.VSC.VideoSpeedConfig){let e=function(o){let{initialSpeed:s,...n}=X(o);return{...n,lastSpeed:s}};class t{constructor(){this.settings=window.VSC.StorageManager.isBridged?e({}):{...window.VSC.Constants.DEFAULT_SETTINGS},this.pendingSave=null,this.saveTimer=null,this.SAVE_DELAY=1e3,this._loaded=!1,this._setupStorageListener()}_setupStorageListener(){try{window.VSC.StorageManager.onChanged(s=>{for(let[n,r]of Object.entries(s))!(n in this.settings)||r.newValue===void 0||n!=="lastSpeed"&&(this.settings[n]=r.newValue,window.VSC.logger.debug(`Settings updated from storage change: ${n}`))})}catch(s){window.VSC.logger.debug(`Could not set up storage change listener: ${s.message}`)}}async load(){try{if(window.VSC.StorageManager.isBridged){let s=await window.VSC.StorageManager.requestRuntimeSettings();if(!s){this.settings._abort=!0;return}this.settings=e(s),this._loaded=!0}else await this._loadStoredSettings();return window.VSC.logger.setVerbosity(this.settings.logLevel),window.VSC.logger.info("Settings loaded successfully"),this.settings}catch(s){return window.VSC.logger.error(`Failed to load settings: ${s.message}`),window.VSC.Constants.DEFAULT_SETTINGS}}async _loadStoredSettings(){let s=await window.VSC.StorageManager.get({...window.VSC.Constants.DEFAULT_SETTINGS,siteRules:null,blacklist:null,controllerCSS:null});this._loaded=!0;let{keyBindings:n,...r}=I(s);Object.assign(this.settings,r),this.settings.keyBindings=(s.keyBindings||window.VSC.Constants.DEFAULT_SETTINGS.keyBindings).map(t.normalizeKeyBinding),(!s.keyBindings||s.keyBindings.length===0)&&(window.VSC.logger.info("First initialization - setting up default key bindings"),this.settings.keyBindings=[...window.VSC.Constants.DEFAULT_SETTINGS.keyBindings],await this.save({keyBindings:this.settings.keyBindings})),this.settings.siteRules=k(s),this.settings.lastSpeed=r.rememberSpeed?J(s.lastSpeed):null,s.controllerCSS!==null&&window.VSC.StorageManager.remove(["controllerCSS"])}persistAuthority(s){this.settings.lastSpeed=s,this.settings.rememberSpeed&&this.save({lastSpeed:s})}async save(s={}){let n=Object.keys(s);if(n.length===0)return!0;if(!this._loaded)return window.VSC.logger.error("save() called before load() \u2014 refusing to overwrite user data with defaults"),!1;if(this.settings={...this.settings,...s},n.length===1&&n[0]==="lastSpeed")return this.pendingSave=s.lastSpeed,this.saveTimer&&clearTimeout(this.saveTimer),this.saveTimer=setTimeout(async()=>{let r=this.pendingSave;this.pendingSave=null,this.saveTimer=null;try{await window.VSC.StorageManager.set({lastSpeed:r}),window.VSC.logger.info("Debounced speed setting saved successfully")}catch(i){window.VSC.logger.error(`Failed to persist speed: ${i.message}`)}},this.SAVE_DELAY),!0;try{await window.VSC.StorageManager.set(s)}catch(r){return window.VSC.logger.error(`Failed to save settings: ${r.message}`),!1}return s.logLevel!==void 0&&window.VSC.logger.setVerbosity(this.settings.logLevel),window.VSC.logger.info("Settings saved successfully"),!0}getKeyBinding(s,n="value"){try{let r=this.settings.keyBindings.find(i=>i.action===s);return r?r[n]:!1}catch(r){return window.VSC.logger.error(`Failed to get key binding for ${s}: ${r.message}`),!1}}setKeyBinding(s,n){try{let r=this.settings.keyBindings.find(i=>i.action===s);if(!r){window.VSC.logger.warn(`No key binding found for action: ${s}`);return}if(["reset","fast","slower","faster"].includes(s)&&(typeof n!="number"||isNaN(n))){window.VSC.logger.warn(`Invalid numeric value for ${s}: ${n}`);return}r.value=n,window.VSC.logger.debug(`Updated key binding ${s} to ${n}`)}catch(r){window.VSC.logger.error(`Failed to set key binding for ${s}: ${r.message}`)}}static normalizeKeyBinding(s){if(!s||!s.modifiers)return s;let{modifiers:n,...r}=s,i=V(n);return i?{...r,modifiers:i}:r}}window.VSC.videoSpeedConfig=new t,window.VSC.VideoSpeedConfig=t}var Ee=[["slower","Decrease speed"],["faster","Increase speed"],["rewind","Rewind"],["advance","Advance"],["reset","Reset speed"],["fast","Preferred speed"],["muted","Mute"],["softer","Decrease volume"],["louder","Increase volume"],["pause","Pause"],["mark","Set marker"],["jump","Jump to marker"],["display","Show/hide controller"]];
var te={0:"null",null:"null",undefined:"null",32:"Space",37:"Left",38:"Up",39:"Right",40:"Down",96:"Num 0",97:"Num 1",98:"Num 2",99:"Num 3",100:"Num 4",101:"Num 5",102:"Num 6",103:"Num 7",104:"Num 8",105:"Num 9",106:"Num *",107:"Num +",109:"Num -",110:"Num .",111:"Num /",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",124:"F13",125:"F14",126:"F15",127:"F16",128:"F17",129:"F18",130:"F19",131:"F20",132:"F21",133:"F22",134:"F23",135:"F24",186:";",188:"<",189:"-",187:"+",190:">",191:"/",192:"~",219:"[",220:"\\",221:"]",222:"'"},p=null;(async function(){try{navigator.keyboard&&navigator.keyboard.getLayoutMap&&(p=await navigator.keyboard.getLayoutMap(),navigator.keyboard.addEventListener("layoutchange",async()=>{p=await navigator.keyboard.getLayoutMap()}))}catch{}})();function m(e,t){if(!e)return"null";let o=[];t&&(t.ctrl&&o.push("Ctrl"),t.alt&&o.push("Alt"),t.shift&&o.push("Shift"),t.meta&&o.push("Meta"));let s=e.length===1?e.toUpperCase():e;return o.push(s),o.join(" + ")}function Le(e){if(p&&e.code){let o=p.get(e.code);if(o)return m(o,e.modifiers)}if(e.displayKey)return m(e.displayKey,e.modifiers);if(e.code){let o=window.VSC.Constants.displayKeyFromCode(e.code);return m(o,e.modifiers)}let t=e.keyCode??e.key;return te[t]||(t>=48&&t<=90?String.fromCharCode(t):`Key ${t}`)}function ke(e){if(e.code==="Backspace"){e.target.value="",e.target.code=null,e.target.keyCode=null,e.target.displayKey=null,e.target.modifiers=void 0,v(e.target),e.preventDefault(),e.stopPropagation();return}else if(e.code==="Escape"){e.target.value="null",e.target.code=null,e.target.keyCode=null,e.target.displayKey=null,e.target.modifiers=void 0,v(e.target),e.preventDefault(),e.stopPropagation();return}if(window.VSC.Constants.BLACKLISTED_CODES.has(e.code)){e.preventDefault(),e.stopPropagation();return}e.target.code=e.code,e.target.keyCode=e.keyCode;let t=e.code.startsWith("Numpad");e.target.displayKey=t?window.VSC.Constants.displayKeyFromCode(e.code)||e.key:p?.get(e.code)||window.VSC.Constants.displayKeyFromCode(e.code)||e.key;let o=e.ctrlKey||e.altKey||e.shiftKey||e.metaKey;e.target.modifiers=o?{ctrl:e.ctrlKey,alt:e.altKey,shift:e.shiftKey,meta:e.metaKey}:void 0,e.target.value=m(e.target.displayKey,e.target.modifiers),O(e.target),e.ctrlKey&&e.altKey?x(e.target,"This combination may conflict with AltGr input on some keyboard layouts."):e.metaKey&&x(e.target,"Some Cmd/Meta combinations are intercepted by the OS and may not work."),v(e.target),e.preventDefault(),e.stopPropagation()}function Ve(e){if(document.activeElement!==e.target)return;let t=window.VSC.Constants.wheelInputFromEvent(e);t&&(e.target.code=t.code,e.target.keyCode=null,e.target.displayKey=window.VSC.Constants.displayKeyFromCode(t.code),e.target.modifiers=t.modifiers,e.target.value=m(e.target.displayKey,e.target.modifiers),O(e.target),window.VSC.Constants.isTouchpadScroll(e)&&x(e.target,"Touchpad and smooth scrolling are ignored on pages. This shortcut needs a mouse wheel with distinct notches."),v(e.target),e.preventDefault(),e.stopPropagation())}function v(e){e.dispatchEvent(new Event("input",{bubbles:!0}))}function x(e,t){O(e);let o=document.createElement("span");o.className="shortcut-warning",o.textContent=t,o.style.cssText="display:block;color:#c57600;font-size:11px;margin-top:2px;",e.parentNode.insertBefore(o,e.nextSibling)}function O(e){let t=e.parentNode.querySelector(".shortcut-warning");t&&t.remove()}
window.VSC.shortcutEditor = { actions: Ee, displayKey: Le, captureKey: ke, captureWheel: Ve };
})();
