/******/ (() => { // webpackBootstrap
/******/ 	"use strict";

;// ./src/constants/bridge-confirm.ts
const BRIDGE_CONFIRM_PAGE = 'bridge-confirm.html';
const BRIDGE_CONFIRM_TAB_PARAM = 'tabId';

;// ./src/enums/storage-keys.enum.ts
var StorageKeys;
(function (StorageKeys) {
    StorageKeys["Settings"] = "settings";
    StorageKeys["Rules"] = "rules";
    StorageKeys["UpdatePage"] = "updatePage";
    StorageKeys["AdLeak"] = "adLeak";
    StorageKeys["Popups"] = "popups";
    StorageKeys["DesktopBridge"] = "desktopBridge";
    StorageKeys["PlanState"] = "planState";
})(StorageKeys || (StorageKeys = {}));
var UserSettingsKeys;
(function (UserSettingsKeys) {
    UserSettingsKeys["Ads"] = "ads";
    UserSettingsKeys["InformAboutUpdates"] = "informAboutUpdates";
    UserSettingsKeys["AdLeakNotices"] = "adLeakNotices";
})(UserSettingsKeys || (UserSettingsKeys = {}));
var LifecycleKeys;
(function (LifecycleKeys) {
    LifecycleKeys["InstalledAt"] = "installedAt";
    LifecycleKeys["StorageVersion"] = "storageVersion";
    LifecycleKeys["ExtensionVersion"] = "extensionVersion";
    LifecycleKeys["InstallId"] = "installId";
})(LifecycleKeys || (LifecycleKeys = {}));
var SessionStorageKeys;
(function (SessionStorageKeys) {
    SessionStorageKeys["IsStartup"] = "isStartup";
    SessionStorageKeys["BridgeConfirmWindow"] = "bridgeConfirmWindow";
    SessionStorageKeys["BridgeConfirmClosedAt"] = "bridgeConfirmClosedAt";
})(SessionStorageKeys || (SessionStorageKeys = {}));
var RulesKeys;
(function (RulesKeys) {
    RulesKeys["NetworkRules"] = "networkRules";
    RulesKeys["CssRules"] = "cssRules";
    RulesKeys["ScripletsRules"] = "scripletsRules";
    RulesKeys["RulesVersion"] = "rulesVersion";
    RulesKeys["LastRulesFetchAt"] = "lastRulesFetchAt";
})(RulesKeys || (RulesKeys = {}));
var UpdatePageKeys;
(function (UpdatePageKeys) {
    UpdatePageKeys["ShouldCheckUpdatePageConfig"] = "shouldCheckUpdatePageConfig";
    UpdatePageKeys["UpdatePagePending"] = "updatePagePending";
})(UpdatePageKeys || (UpdatePageKeys = {}));
var AdLeakKeys;
(function (AdLeakKeys) {
    AdLeakKeys["Config"] = "config";
    AdLeakKeys["Bucket"] = "bucket";
    AdLeakKeys["LastShownAt"] = "lastShownAt";
    AdLeakKeys["DismissedAt"] = "dismissedAt";
    AdLeakKeys["StateCache"] = "stateCache";
    AdLeakKeys["ShownCount"] = "shownCount";
    AdLeakKeys["DetectedSentAt"] = "detectedSentAt";
})(AdLeakKeys || (AdLeakKeys = {}));
var PopupsStoreKeys;
(function (PopupsStoreKeys) {
    PopupsStoreKeys["Config"] = "config";
    PopupsStoreKeys["PopupGeneralRestriction"] = "popupGeneralRestriction";
    PopupsStoreKeys["ConfigurablePopupRestriction"] = "configurablePopupRestriction";
    PopupsStoreKeys["AntiAdblockPopupRestriction"] = "antiAdblockPopupRestriction";
    PopupsStoreKeys["RatingPopupRestriction"] = "ratingDialogShown";
    PopupsStoreKeys["ConfigurablePopupDoNotShow"] = "configurablePopupDoNotShow";
    PopupsStoreKeys["AntiAdblockPopupDoNotShow"] = "antiAdblockPopupDoNotShow";
})(PopupsStoreKeys || (PopupsStoreKeys = {}));
var DesktopBridgeKeys;
(function (DesktopBridgeKeys) {
    DesktopBridgeKeys["PausedAt"] = "pausedAt";
    DesktopBridgeKeys["RulesVersion"] = "rulesVersion";
})(DesktopBridgeKeys || (DesktopBridgeKeys = {}));
var PlanStateKeys;
(function (PlanStateKeys) {
    PlanStateKeys["Plan"] = "plan";
})(PlanStateKeys || (PlanStateKeys = {}));
var LegacyKeys;
(function (LegacyKeys) {
    LegacyKeys["DailymotionAdBlockingSelectors"] = "dailymotionAdBlockingSelectors";
    LegacyKeys["DailymotionAdRegex"] = "dailymotionAdRegex";
    LegacyKeys["AdditionalBlockingEnabled"] = "isAdditionalBlockingEnabled";
    LegacyKeys["YoutubeAdRegex"] = "youtubeAdRegex";
    LegacyKeys["AdBlockingSelectors"] = "adBlockingSelectors";
    LegacyKeys["Scriptlets"] = "scriptlets";
    LegacyKeys["ShowUpdatePageNextLaunch"] = "showUpdatePageNextLaunch";
    LegacyKeys["Annotations"] = "annotations";
    LegacyKeys["OtherStreamingPopupRestriction"] = "otherStreamingPopupRestriction";
    LegacyKeys["UpdatePopupRestriction"] = "updatePopupRestriction";
    LegacyKeys["OtherStreamingPopupDoNotShow"] = "otherStreamingPopupDoNotShow";
    LegacyKeys["UpdatePopupDoNotShow"] = "updatePopupDoNotShow";
})(LegacyKeys || (LegacyKeys = {}));

;// ./src/enums/actions.enum.ts
var ActionsEnum;
(function (ActionsEnum) {
    ActionsEnum["PageReady"] = "PAGE_READY";
    ActionsEnum["Ping"] = "PING";
    ActionsEnum["GetSettings"] = "GET_SETTINGS";
    ActionsEnum["SetSetting"] = "SET_SETTING";
    ActionsEnum["GetInPagePopupState"] = "GET_IN_PAGE_POPUP_STATE";
    ActionsEnum["InPagePopupClosed"] = "IN_PAGE_POPUP_CLOSED";
    ActionsEnum["CanShowAdLeakNotice"] = "CAN_SHOW_AD_LEAK_NOTICE";
    ActionsEnum["AdLeakEvent"] = "AD_LEAK_EVENT";
    ActionsEnum["BridgeDisableRequest"] = "BRIDGE_DISABLE_REQUEST";
    ActionsEnum["BridgeDisableConfirm"] = "BRIDGE_DISABLE_CONFIRM";
    ActionsEnum["GetFeedbackUrl"] = "GET_FEEDBACK_URL";
})(ActionsEnum || (ActionsEnum = {}));

;// ./src/enums/popup-keys.enum.ts

const PopupRestrictionKeys = [
    PopupsStoreKeys.PopupGeneralRestriction,
    PopupsStoreKeys.ConfigurablePopupRestriction,
    PopupsStoreKeys.AntiAdblockPopupRestriction,
    PopupsStoreKeys.RatingPopupRestriction,
];
const PopupDontShowKeys = [
    PopupsStoreKeys.ConfigurablePopupDoNotShow,
    PopupsStoreKeys.AntiAdblockPopupDoNotShow,
];
var PopupTypesEnum;
(function (PopupTypesEnum) {
    PopupTypesEnum["Windows"] = "windows";
    PopupTypesEnum["Mobile"] = "mobile";
    PopupTypesEnum["AntiAdblock"] = "anti-adblock";
    PopupTypesEnum["RateUs"] = "rate-us";
})(PopupTypesEnum || (PopupTypesEnum = {}));

;// ./src/enums/request.enum.ts
var ModifiersRequestTypeEnum;
(function (ModifiersRequestTypeEnum) {
    ModifiersRequestTypeEnum["SubDocument"] = "subdocument";
    ModifiersRequestTypeEnum["Script"] = "script";
    ModifiersRequestTypeEnum["Stylesheet"] = "stylesheet";
    ModifiersRequestTypeEnum["Object"] = "object";
    ModifiersRequestTypeEnum["Image"] = "image";
    ModifiersRequestTypeEnum["XmlHttpRequest"] = "xmlhttprequest";
    ModifiersRequestTypeEnum["Media"] = "media";
    ModifiersRequestTypeEnum["Font"] = "font";
    ModifiersRequestTypeEnum["WebSocket"] = "websocket";
    ModifiersRequestTypeEnum["Ping"] = "ping";
    ModifiersRequestTypeEnum["CspReport"] = "csp_report";
})(ModifiersRequestTypeEnum || (ModifiersRequestTypeEnum = {}));

;// ./src/enums/plan.enum.ts
var PlanEnum;
(function (PlanEnum) {
    PlanEnum["Basic"] = "basic";
    PlanEnum["Trial"] = "trial";
    PlanEnum["Premium"] = "premium";
})(PlanEnum || (PlanEnum = {}));

;// ./src/enums/index.ts






;// ./src/helpers/messaging.ts
const sendMessage = (...args) => {
    const [type, payload] = args;
    const message = payload === undefined ? { type } : { type, payload };
    return new Promise((resolve, reject) => {
        chrome.runtime.sendMessage(message, (response) => {
            const errorMessage = chrome.runtime.lastError?.message || response?.error?.message;
            if (errorMessage) {
                reject(new Error(errorMessage));
                return;
            }
            resolve(response);
        });
    });
};

;// ./src/bridge-confirm/index.ts



const BUTTONS_DELAY_MS = 500;
const sourceTabId = Number(new URLSearchParams(location.search).get(BRIDGE_CONFIRM_TAB_PARAM));
const buttons = [...document.querySelectorAll('button')];
const bridge_confirm_close = () => window.close();
let enableTimer;
const holdButtons = () => {
    buttons.forEach((button) => (button.disabled = true));
    clearTimeout(enableTimer);
    enableTimer = setTimeout(() => buttons.forEach((button) => (button.disabled = false)), BUTTONS_DELAY_MS);
};
holdButtons();
window.addEventListener('focus', holdButtons);
const fitToText = async () => {
    const extra = Math.ceil(document.body.getBoundingClientRect().height) - window.innerHeight;
    if (extra !== 0) {
        const { id, top = 0, height = 0 } = await chrome.windows.getCurrent();
        await chrome.windows.update(id, { height: height + extra, top: top - Math.round(extra / 2) });
    }
};
fitToText();
let lastMove = Promise.resolve();
const move = (task) => (lastMove = lastMove.then(task).catch(() => undefined));
const raise = async () => {
    const { id } = await chrome.windows.getCurrent();
    await chrome.windows.update(id, { focused: true });
};
chrome.windows.onFocusChanged.addListener((windowId) => move(async () => {
    const source = await chrome.tabs.get(sourceTabId);
    if (source.windowId === windowId && source.active) {
        await raise();
    }
}));
chrome.tabs.onActivated.addListener(({ tabId, windowId }) => move(async () => {
    if (tabId === sourceTabId) {
        await raise();
    }
    else if ((await chrome.tabs.get(sourceTabId)).windowId === windowId) {
        await chrome.windows.update(windowId, { focused: true });
    }
}));
document.getElementById('confirm')?.addEventListener('click', () => {
    sendMessage(ActionsEnum.BridgeDisableConfirm).then(bridge_confirm_close, bridge_confirm_close);
});
document.getElementById('decline')?.addEventListener('click', bridge_confirm_close);
chrome.tabs.onRemoved.addListener((tabId) => {
    if (tabId === sourceTabId) {
        bridge_confirm_close();
    }
});
chrome.tabs.get(sourceTabId).catch(bridge_confirm_close);

/******/ })()
;