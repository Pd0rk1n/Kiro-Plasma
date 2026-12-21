/******/ (() => { // webpackBootstrap
/******/ 	"use strict";

;// ./src/constants/bridge-confirm.ts
var BRIDGE_CONFIRM_PAGE = 'bridge-confirm.html';
var BRIDGE_CONFIRM_TAB_PARAM = 'tabId';

;// ./src/enums/extension-keys.enum.ts
var ExtensionsKeys;
(function (ExtensionsKeys) {
    ExtensionsKeys["InstalledAt"] = "installedAt";
    ExtensionsKeys["StorageVersion"] = "storageVersion";
    ExtensionsKeys["ExtensionVersion"] = "extensionVersion";
    ExtensionsKeys["ShouldCheckUpdatePageConfig"] = "shouldCheckUpdatePageConfig";
    ExtensionsKeys["LastRulesFetchAt"] = "lastRulesFetchAt";
    ExtensionsKeys["UpdatePagePending"] = "updatePagePending";
    ExtensionsKeys["AdLeakBucket"] = "adLeakBucket";
    ExtensionsKeys["AdLeakLastShownAt"] = "adLeakLastShownAt";
    ExtensionsKeys["AdLeakDismissedAt"] = "adLeakDismissedAt";
    ExtensionsKeys["AdLeakStateCache"] = "adLeakStateCache";
    ExtensionsKeys["AdLeakShownCount"] = "adLeakShownCount";
    ExtensionsKeys["AdLeakDetectedSentAt"] = "adLeakDetectedSentAt";
    ExtensionsKeys["DesktopBridge"] = "desktopBridge";
})(ExtensionsKeys || (ExtensionsKeys = {}));
var SessionStorageKeys;
(function (SessionStorageKeys) {
    SessionStorageKeys["IsStartup"] = "isStartup";
    SessionStorageKeys["BridgeConfirmWindow"] = "bridgeConfirmWindow";
    SessionStorageKeys["BridgeConfirmClosedAt"] = "bridgeConfirmClosedAt";
})(SessionStorageKeys || (SessionStorageKeys = {}));

;// ./src/enums/settings-keys.enum.ts
var SettingsKeys;
(function (SettingsKeys) {
    SettingsKeys["Ads"] = "ads";
    SettingsKeys["InformAboutUpdates"] = "informAboutUpdates";
    SettingsKeys["NetworkRules"] = "networkRules";
    SettingsKeys["CssRules"] = "cssRules";
    SettingsKeys["PopupConfig"] = "popupConfig";
    SettingsKeys["ScripletsRules"] = "scripletsRules";
    SettingsKeys["AdLeakNotices"] = "adLeakNotices";
    SettingsKeys["AdLeakNoticeConfig"] = "adLeakNoticeConfig";
    SettingsKeys["RulesVersion"] = "rulesVersion";
    SettingsKeys["OldDailymotionAdBlockingSelectors"] = "dailymotionAdBlockingSelectors";
    SettingsKeys["OldDailymotionAdRegex"] = "dailymotionAdRegex";
    SettingsKeys["OldAdditionalBlockingEnabled"] = "isAdditionalBlockingEnabled";
    SettingsKeys["OldYoutubeAdRegex"] = "youtubeAdRegex";
    SettingsKeys["OldAdBlockingSelectors"] = "adBlockingSelectors";
    SettingsKeys["OldScriptlets"] = "scriptlets";
    SettingsKeys["OldShowUpdatePageNextLaunch"] = "showUpdatePageNextLaunch";
    SettingsKeys["OldAnnotations"] = "annotations";
})(SettingsKeys || (SettingsKeys = {}));

;// ./src/enums/actions.enum.ts
var ActionsEnum;
(function (ActionsEnum) {
    ActionsEnum["PageReady"] = "PAGE_READY";
    ActionsEnum["Ping"] = "PING";
    ActionsEnum["GetSettings"] = "GET_SETTINGS";
    ActionsEnum["SetSetting"] = "SET_SETTING";
    ActionsEnum["CanShowAdLeakNotice"] = "CAN_SHOW_AD_LEAK_NOTICE";
    ActionsEnum["AdLeakEvent"] = "AD_LEAK_EVENT";
    ActionsEnum["BridgeDisableRequest"] = "BRIDGE_DISABLE_REQUEST";
    ActionsEnum["BridgeDisableConfirm"] = "BRIDGE_DISABLE_CONFIRM";
})(ActionsEnum || (ActionsEnum = {}));

;// ./src/enums/popup-keys.enum.ts
var __assign = (undefined && undefined.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var PopupRestrictionKeysEnum;
(function (PopupRestrictionKeysEnum) {
    PopupRestrictionKeysEnum["ConfigurablePopupRestriction"] = "configurablePopupRestriction";
    PopupRestrictionKeysEnum["AntiAdblockPopupRestriction"] = "antiAdblockPopupRestriction";
    PopupRestrictionKeysEnum["PopupGeneralRestriction"] = "popupGeneralRestriction";
    PopupRestrictionKeysEnum["RatingPopupRestriction"] = "ratingDialogShown";
    PopupRestrictionKeysEnum["OldOtherStreamingPopupRestriction"] = "otherStreamingPopupRestriction";
    PopupRestrictionKeysEnum["OldUpdatePopupRestriction"] = "updatePopupRestriction";
})(PopupRestrictionKeysEnum || (PopupRestrictionKeysEnum = {}));
var PopupDontShowKeysEnum;
(function (PopupDontShowKeysEnum) {
    PopupDontShowKeysEnum["ConfigurablePopupDoNotShow"] = "configurablePopupDoNotShow";
    PopupDontShowKeysEnum["AntiAdblockPopupDoNotShow"] = "antiAdblockPopupDoNotShow";
    PopupDontShowKeysEnum["RateUsPopupDoNotShow"] = "rateUsPopupDoNotShow";
    PopupDontShowKeysEnum["OldOtherStreamingPopupDoNotShow"] = "otherStreamingPopupDoNotShow";
    PopupDontShowKeysEnum["OldUpdatePopupDoNotShow"] = "updatePopupDoNotShow";
})(PopupDontShowKeysEnum || (PopupDontShowKeysEnum = {}));
var PopupKeys = __assign(__assign({}, PopupRestrictionKeysEnum), PopupDontShowKeysEnum);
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

;// ./src/enums/index.ts






;// ./src/helpers/messaging.ts
var __read = (undefined && undefined.__read) || function (o, n) {
    var m = typeof Symbol === "function" && o[Symbol.iterator];
    if (!m) return o;
    var i = m.call(o), r, ar = [], e;
    try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
    }
    catch (error) { e = { error: error }; }
    finally {
        try {
            if (r && !r.done && (m = i["return"])) m.call(i);
        }
        finally { if (e) throw e.error; }
    }
    return ar;
};
var sendMessage = function () {
    var args = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        args[_i] = arguments[_i];
    }
    var _a = __read(args, 2), type = _a[0], payload = _a[1];
    var message = payload === undefined ? { type: type } : { type: type, payload: payload };
    return new Promise(function (resolve, reject) {
        chrome.runtime.sendMessage(message, function (response) {
            var _a, _b;
            var errorMessage = ((_a = chrome.runtime.lastError) === null || _a === void 0 ? void 0 : _a.message) || ((_b = response === null || response === void 0 ? void 0 : response.error) === null || _b === void 0 ? void 0 : _b.message);
            if (errorMessage) {
                reject(new Error(errorMessage));
                return;
            }
            resolve(response);
        });
    });
};

;// ./src/bridge-confirm/index.ts
var __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (undefined && undefined.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var bridge_confirm_read = (undefined && undefined.__read) || function (o, n) {
    var m = typeof Symbol === "function" && o[Symbol.iterator];
    if (!m) return o;
    var i = m.call(o), r, ar = [], e;
    try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
    }
    catch (error) { e = { error: error }; }
    finally {
        try {
            if (r && !r.done && (m = i["return"])) m.call(i);
        }
        finally { if (e) throw e.error; }
    }
    return ar;
};
var __spreadArray = (undefined && undefined.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var _a, _b;



var BUTTONS_DELAY_MS = 500;
var sourceTabId = Number(new URLSearchParams(location.search).get(BRIDGE_CONFIRM_TAB_PARAM));
var buttons = __spreadArray([], bridge_confirm_read(document.querySelectorAll('button')), false);
var bridge_confirm_close = function () { return window.close(); };
var enableTimer;
var holdButtons = function () {
    buttons.forEach(function (button) { return (button.disabled = true); });
    clearTimeout(enableTimer);
    enableTimer = setTimeout(function () { return buttons.forEach(function (button) { return (button.disabled = false); }); }, BUTTONS_DELAY_MS);
};
holdButtons();
window.addEventListener('focus', holdButtons);
var fitToText = function () { return __awaiter(void 0, void 0, void 0, function () {
    var extra, _a, id, _b, top_1, _c, height;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                extra = Math.ceil(document.body.getBoundingClientRect().height) - window.innerHeight;
                if (!(extra !== 0)) return [3, 3];
                return [4, chrome.windows.getCurrent()];
            case 1:
                _a = _d.sent(), id = _a.id, _b = _a.top, top_1 = _b === void 0 ? 0 : _b, _c = _a.height, height = _c === void 0 ? 0 : _c;
                return [4, chrome.windows.update(id, { height: height + extra, top: top_1 - Math.round(extra / 2) })];
            case 2:
                _d.sent();
                _d.label = 3;
            case 3: return [2];
        }
    });
}); };
fitToText();
var lastMove = Promise.resolve();
var move = function (task) { return (lastMove = lastMove.then(task).catch(function () { return undefined; })); };
var raise = function () { return __awaiter(void 0, void 0, void 0, function () {
    var id;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4, chrome.windows.getCurrent()];
            case 1:
                id = (_a.sent()).id;
                return [4, chrome.windows.update(id, { focused: true })];
            case 2:
                _a.sent();
                return [2];
        }
    });
}); };
chrome.windows.onFocusChanged.addListener(function (windowId) {
    return move(function () { return __awaiter(void 0, void 0, void 0, function () {
        var source;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4, chrome.tabs.get(sourceTabId)];
                case 1:
                    source = _a.sent();
                    if (!(source.windowId === windowId && source.active)) return [3, 3];
                    return [4, raise()];
                case 2:
                    _a.sent();
                    _a.label = 3;
                case 3: return [2];
            }
        });
    }); });
});
chrome.tabs.onActivated.addListener(function (_a) {
    var tabId = _a.tabId, windowId = _a.windowId;
    return move(function () { return __awaiter(void 0, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (!(tabId === sourceTabId)) return [3, 2];
                    return [4, raise()];
                case 1:
                    _a.sent();
                    return [3, 5];
                case 2: return [4, chrome.tabs.get(sourceTabId)];
                case 3:
                    if (!((_a.sent()).windowId === windowId)) return [3, 5];
                    return [4, chrome.windows.update(windowId, { focused: true })];
                case 4:
                    _a.sent();
                    _a.label = 5;
                case 5: return [2];
            }
        });
    }); });
});
(_a = document.getElementById('confirm')) === null || _a === void 0 ? void 0 : _a.addEventListener('click', function () {
    sendMessage(ActionsEnum.BridgeDisableConfirm).then(bridge_confirm_close, bridge_confirm_close);
});
(_b = document.getElementById('decline')) === null || _b === void 0 ? void 0 : _b.addEventListener('click', bridge_confirm_close);
chrome.tabs.onRemoved.addListener(function (tabId) {
    if (tabId === sourceTabId) {
        bridge_confirm_close();
    }
});
chrome.tabs.get(sourceTabId).catch(bridge_confirm_close);

/******/ })()
;