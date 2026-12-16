// extracted via Chromebook(ChromeOS) DevTools by Xclounkit234X.
// Blocksi Enterprise Edition: Extension(chromeOS): iframeObserver_contentScript.js

( () => {
    "use strict";
    const e = `chrome-extension://${chrome.runtime.id}/images/icons/blocked_content/iframe-denied.png`;
    new RegExp(["m\\.youtube\\.com\\/embed\\/[A-Za-z0-9_-]+", "youtubei\\.googleapis\\.com\\/embed\\/[A-Za-z0-9_-]+", "youtube\\.googleapis\\.com\\/embed\\/[A-Za-z0-9_-]+", "youtube-nocookie\\.com\\/embed\\/[A-Za-z0-9_-]+", "youtubeeducation\\.com\\/embed\\/[A-Za-z0-9_-]+", "youtube\\.com\\/watch\\?v=[A-Za-z0-9_-]+", "youtube\\.com\\/embed\\/[A-Za-z0-9_-]+", "youtu\\.be\\/[A-Za-z0-9_-]+", "i\\.ytimg\\.com\\/vi\\/[A-Za-z0-9_-]+"].join("|"),"gim"),
    chrome.runtime.id.toString(),
    new Set(["docs.google.com", "app.campus.no", "classroom.google.com", "youtube.com", "skole.salaby.no", "vg.no", "skolenmin.cdu.no", "mail.google.com", "app.askiraski.no", "plus.edebe.com", "soraapp.com", "web.kamihq.com", "swp.rooms.thrillshare.com"]);
    class t {
        constructor(e, t="#78909C") {
            this.featureName = e,
            this.color = t
        }
        info(e, ...t) {
            console.log(`%cBlocksi%c%c${this.featureName}`, "background-color: #00AEEF; color: white; padding: 2px 6px; border-radius: 4px 0 0 4px; font-weight: bold;", "", `background-color: ${this.color}; color: white; padding: 2px 6px; border-radius: 0 4px 4px 0; font-weight: bold; margin-left: 1px;`, e, ...t)
        }
        warn(e, ...t) {
            console.warn(`%cBlocksi%c%c${this.featureName}`, "background-color: #00AEEF; color: white; padding: 2px 6px; border-radius: 4px 0 0 4px; font-weight: bold;", "", "background-color: #F5A623; color: white; padding: 2px 6px; border-radius: 0 4px 4px 0; font-weight: bold; margin-left: 1px;", e, ...t)
        }
        error(e, ...t) {
            console.error(`%cBlocksi%c%c${this.featureName}`, "background-color: #00AEEF; color: white; padding: 2px 6px; border-radius: 4px 0 0 4px; font-weight: bold;", "", "background-color: #D0021B; color: white; padding: 2px 6px; border-radius: 0 4px 4px 0; font-weight: bold; margin-left: 1px;", e, ...t)
        }
        debug(e, ...t) {
            console.log(`%cBlocksi%c%c${this.featureName} Debug`, "background-color: #00AEEF; color: white; padding: 2px 6px; border-radius: 4px 0 0 4px; font-weight: bold;", "", "background-color: #888888; color: white; padding: 2px 6px; border-radius: 0 4px 4px 0; font-weight: bold; margin-left: 1px;", e, ...t)
        }
    }
    const n = (e, n) => new t(e,n);
    var o, i, r, c, a, s, l, d, u, E, _, m, S;
    async function T(e) {
        const t = e ?? window.location.href;
        try {
            return !0 === await chrome.runtime.sendMessage({
                type: o.IS_EMBEDDED_ALLOW_HOST,
                payload: {
                    pageHref: t
                },
                docSender: u.CONTENT_SCRIPT,
                docReceiver: u.SERVICE_WORKER
            })
        } catch {
            return !1
        }
    }
    n("Blocksi"),
    function(e) {
        e.CONNECT_SOCKET = "CONNECT_SOCKET",
        e.GET_LOCAL_IPS = "GET_LOCAL_IPS",
        e.DATADOG_LOGGING = "DATADOG_LOGGING",
        e.SOCKET_EVENT_FROM_OFFSCREEN_TO_SW = "SOCKET_EVENT_FROM_OFFSCREEN_TO_SW",
        e.SOCKET_EVENT_FROM_SW_TO_OFFSCREEN = "SOCKET_EVENT_FROM_SW_TO_OFFSCREEN",
        e.PAGE_CONTENT_CHECK = "PAGE_CONTENT_CHECK",
        e.GET_USER_LOCATION = "GET_USER_LOCATION",
        e.COMPRESS_DATA_GZIP = "COMPRESS_DATA",
        e.GET_CONTENT_SETTINGS = "GET_CONTENT_SETTINGS",
        e.REFRESH_CONTENT_SETTINGS = "REFRESH_CONTENT_SETTINGS",
        e.IS_EMBEDDED_ALLOW_HOST = "IS_EMBEDDED_ALLOW_HOST",
        e.EXT_PAGE_CLICK = "EXT_PAGE_CLICK",
        e.SOCKET_EV_CONTENT_SCRIPT_OFFSCREEN = "SOCKET_EVENT_FROM_CONTENT_SCRIPT_TO_OFFSCREEN",
        e.RAISE_HAND_CLICK = "RAISE_HAND_CLICK",
        e.CHAT_CLICK = "CHAT_CLICK",
        e.AI_CHATBOT_CLICK = "AI_CHATBOT_CLICK",
        e.STUDENT_INFO_CLAIMS = "STUDENT_INFO_CLAIMS",
        e.CHAT_MESSAGE = "CHAT_MESSAGE",
        e.CHAT_INFO = "CHAT_INFO",
        e.SEND_CHAT_MESSAGE_TO_TEACHER = "SEND_CHAT_MESSAGE_TO_TEACHER",
        e.GET_JOIN_CLASS_DATA = "GET_ACTIVE_CLASSES",
        e.JOIN_CLASS_BY_ID = "JOIN_CLASS_BY_ID",
        e.REFRESH_CLASS_LIST = "REFRESH_CLASS_LIST",
        e.CHECK_IMAGES_NSFW = "CHECK_IMAGES_NSFW",
        e.YT_CHECK_VIDEOS = "YT_CHECK_VIDEOS",
        e.GET_LANGUAGE = "GET_LANGUAGE",
        e.REQUEST_SCREEN_CAPTURE = "REQUEST_SCREEN_CAPTURE",
        e.SCREEN_CAPTURE_PERMISSION_RESPONSE = "SCREEN_CAPTURE_PERMISSION_RESPONSE",
        e.INIT_WEBRTC_STREAM = "INIT_WEBRTC_STREAM",
        e.WEBRTC_SIGNAL = "WEBRTC_SIGNAL",
        e.WEBRTC_SIGNAL_FROM_OFFSCREEN = "WEBRTC_SIGNAL_FROM_OFFSCREEN",
        e.WEBRTC_STREAM_FROM_OFFSCREEN = "WEBRTC_STREAM_FROM_OFFSCREEN",
        e.START_VIDEO_DISPLAY = "START_VIDEO_DISPLAY",
        e.STOP_VIDEO_DISPLAY = "STOP_VIDEO_DISPLAY",
        e.GET_TOKEN = "GET_TOKEN",
        e.CAST = "CAST",
        e.START_SHARE_STUDENT = "START_SHARE_STUDENT",
        e.STOP_SHARE_STUDENT = "STOP_SHARE_STUDENT",
        e.CANCEL_PENDING_SCREEN_CAPTURE = "CANCEL_PENDING_SCREEN_CAPTURE",
        e.GET_VIDEO_STREAM = "GET_VIDEO_STREAM",
        e.WEBRTC_CONNECTED = "WEBRTC_CONNECTED",
        e.WEBRTC_ERROR = "WEBRTC_ERROR",
        e.WEBRTC_CLOSED = "WEBRTC_CLOSED",
        e.TWILIO_START_SCREEN_SHARE = "TWILIO_START_SCREEN_SHARE",
        e.TWILIO_STOP_SCREEN_SHARE = "TWILIO_STOP_SCREEN_SHARE",
        e.GET_TOKEN_REQUEST = "GET_TOKEN_REQUEST",
        e.SEND_ACCESS_REQUEST = "SEND_ACCESS_REQUEST",
        e.ENSURE_FULLSCREEN = "ENSURE_FULLSCREEN",
        e.ENSURE_FOCUS = "ENSURE_FOCUS",
        e.CAST_TOKEN = "CAST_TOKEN",
        e.CONFERENCE_TOKEN = "CONFERENCE_TOKEN",
        e.GET_CONFERENCE_TOKEN_REQUEST = "GET_CONFERENCE_TOKEN_REQUEST",
        e.GET_ACCESS_REQUEST_SETTING = "GET_ACCESS_REQUEST_SETTING",
        e.GET_STUDENT_LOCATION = "GET_STUDENT_LOCATION",
        e.START_CONFERENCE = "START_CONFERENCE",
        e.STOP_CONFERENCE = "STOP_CONFERENCE",
        e.STOP_VIDEO_STREAM = "STOP_VIDEO_STREAM",
        e.MUTE_UNMUTE_AUDIO = "MUTE_UNMUTE_AUDIO",
        e.MUTE_UNMUTE_VIDEO = "MUTE_UNMUTE_VIDEO",
        e.RAISE_HAND = "RAISE_HAND",
        e.CLOSE_CAST_PAGE = "CLOSE_CAST_PAGE",
        e.MUTE_STUDENTS = "MUTE_STUDENTS",
        e.STUDENT_MUTE_UNMUTE_NOTIFICATION = "STUDENT_MUTE_UNMUTE_NOTIFICATION",
        e.CHECK_FOR_PLAY_BUTTON = "CHECK_FOR_PLAY_BUTTON",
        e.GET_CUSTOMIZATION_SETTINGS = "GET_CUSTOMIZATION_SETTINGS",
        e.STUDENT_DRAW_EVENT = "STUDENT_DRAW_EVENT",
        e.CAST_FORCE_RECONNECT = "CAST_FORCE_RECONNECT",
        e.ADD_TO_BW_LIST_FROM_STUDENT = "ADD_TO_BW_LIST_FROM_STUDENT",
        e.CHECK_STUDENT_PARTICIPATION = "CHECK_STUDENT_PARTICIPATION",
        e.CHECK_CAST_STATUS = "CHECK_CAST_STATUS",
        e.PING_OFFSCREEN = "PING_OFFSCREEN",
        e.HALL_PASS_REQUEST = "HALL_PASS_REQUEST",
        e.HALL_PASS_CLOSE = "HALL_PASS_CLOSE",
        e.HALL_PASS_HISTORY = "HALL_PASS_HISTORY",
        e.HALL_PASS_ACTIVE_DATA = "HALL_PASS_ACTIVE_DATA",
        e.HALL_PASS_END = "HALL_PASS_END",
        e.HALL_PASS_PENDING_REQUESTS = "HALL_PASS_PENDING_REQUESTS",
        e.HALL_PASS_LOCATIONS = "HALL_PASS_LOCATIONS",
        e.HALL_PASS_START = "HALL_PASS_START",
        e.HALL_PASS_STARTED = "HALL_PASS_STARTED",
        e.HALL_PASS_EXTENDED = "HALL_PASS_EXTENDED",
        e.HALL_PASS_DISCARD = "HALL_PASS_DISCARD",
        e.LOCKDOWN_DATA = "LOCKDOWN_DATA",
        e.LOCKDOWN_STOP = "LOCKDOWN_STOP",
        e.GET_FILTERING_RESULT = "GET_FILTERING_RESULT",
        e.AI_CONTENT_CHECK = "AI_CONTENT_CHECK",
        e.SERVICE_WORKER_PING = "SERVICE_WORKER_PING",
        e.SERVICE_WORKER_PONG = "SERVICE_WORKER_PONG",
        e.OFFSCREEN_CLIPBOARD_WRITE = "OFFSCREEN_CLIPBOARD_WRITE",
        e.GET_PAGE_CATEGORY = "GET_PAGE_CATEGORY"
    }(o || (o = {})),
    URL,
    function(e) {
        e.PENALTY = "penalty",
        e.REGULAR = "regular",
        e.CLASS = "class"
    }(i || (i = {})),
    function(e) {
        e.WEB_REQUEST = "webRequest",
        e.WEB_NAVIGATION = "webNavigation",
        e.HISTORY = "history",
        e.FILTER_OPEN_TABS = "filterOpenTabs",
        e.CONTENT_SCRIPT = "contentScript"
    }(r || (r = {})),
    function(e) {
        e.WEB_REQUEST = "webRequest",
        e.WEB_NAVIGATION = "webNavigation",
        e.HISTORY = "history",
        e.FILTER_OPEN_TABS = "filterOpenTabs",
        e.CONTENT_SCRIPT = "contentScript",
        e.WEB_REQUEST_VERBOSE_MODE = "webRequest-verboseMode",
        e.WEB_REQUEST_HANDLE_ON_BEFORE_SEND_HEADERS = "webRequest-handleOnBeforeSendHeaders",
        e.HANDLE_YT_DIRECT_NAVIGATION = "handleYTDirectNavigation"
    }(c || (c = {})),
    function(e) {
        e.ADMIN = "admin",
        e.USER = "user",
        e.PARENT = "parent",
        e.DELEGATE = "delegate",
        e.TEACHER = "teacher"
    }(a || (a = {})),
    function(e) {
        e.JOIN_CLASS_MV3 = "JOIN_CLASS",
        e.DOWNLOAD_CLASS_SETTINGS = "DOWNLOAD_CLASS_SETTINGS",
        e.LICENSE_CHECK_MV3 = "LICENSE_CHECK",
        e.DOWNLOAD_GENERAL_SETTINGS_MV3 = "DOWNLOAD_GENERAL_SETTINGS",
        e.DEVICE_LOCATION_MV3 = "DEVICE_LOCATION",
        e.ON_CONNECT_SOCKET_MV3 = "ON_CONNECT_SOCKET",
        e.EXTENSION_INITIALIZATION_MV3 = "EXTENSION_INITIALIZATION",
        e.CHECK_USER_LICENSE_MV3 = "CHECK_USER_LICENSE",
        e.POLICY_SETTINGS_MV3 = "POLICY_SETTINGS",
        e.DOWNLOAD_PARENT_SETTINGS = "DOWNLOAD_PARENT_SETTINGS",
        e.MEMORY_ERROR = "MEMORY_ERROR",
        e.CLASS_END_MV3 = "CLASS_END",
        e.POLICY_DOWNLOAD = "POLICY_DOWNLOAD",
        e.RELOADING_SLOW_INITIALIZATION = "RELOADING_SLOW_INITIALIZATION",
        e.GET_IP_AND_MAC_ADDRESS = "GET_IP_AND_MAC_ADDRESS",
        e.IP_AND_MAC_ADDRESS_RECEIVED = "IP_AND_MAC_ADDRESS_RECEIVED",
        e.MAP_POLICY_STRUCTURE = "MAP_POLICY_STRUCTURE",
        e.ALL_SETTINGS_DOWNLOADED = "ALL_SETTINGS_DOWNLOADED",
        e.EXTENSION_STARTUP_EXTENSION_LOADED_STARTING_INITIALIZATION = "EXTENSION_STARTUP_EXTENSION_LOADED_STARTING_INITIALIZATION",
        e.SERVICE_WORKER_PING_FAILED = "SERVICE_WORKER_PING_FAILED",
        e.STOP_ASSESSMENT = "STOP_ASSESSMENT",
        e.ASSESSMENT = "ASSESSMENT",
        e.START_CONFERENCE = "START_CONFERENCE",
        e.STOP_CONFERENCE = "STOP_CONFERENCE",
        e.UPDATE_CLASS_POLICY = "UPDATE_CLASS_POLICY",
        e.HEADS_UP_START = "HEADS_UP_START",
        e.HEADS_UP_STOP = "HEADS_UP_STOP",
        e.SHARE_URL = "SHARE_URL",
        e.START_VIDEO_STREAM = "START_VIDEO_STREAM",
        e.STOP_VIDEO_STREAM = "STOP_VIDEO_STREAM",
        e.OFFSCREEN_SOCKET_CONNECTION_TRYING = "OFFSCREEN_SOCKET_CONNECTION_TRYING",
        e.OFFSCREEN_SOCKET_CONNECTION_SUCCESS = "OFFSCREEN_SOCKET_CONNECTION_SUCCESS",
        e.OFFSCREEN_SOCKET_CONNECTION_FAILED = "OFFSCREEN_SOCKET_CONNECTION_FAILED",
        e.OFFSCREEN_SOCKET_CONNECTION_EXISTS = "OFFSCREEN_SOCKET_CONNECTION_EXISTS",
        e.INIT_CLASS_SETTINGS_BY_CLASS_ID_FINISHED = "INIT_CLASS_SETTINGS_BY_CLASS_ID_FINISHED",
        e.INIT_CLASS_SETTINGS_BY_CLASS_ID = "INIT_CLASS_SETTINGS_BY_CLASS_ID",
        e.EXTENSION_INITIALIZATION_MV3_FINISHED = "EXTENSION_INITIALIZATION_MV3_FINISHED",
        e.LOCATION_ERROR = "LOCATION_ERROR"
    }(s || (s = {})),
    function(e) {
        e[e.ALLOW = 0] = "ALLOW",
        e[e.BLOCK = 1] = "BLOCK",
        e[e.WARNING = 2] = "WARNING",
        e[e.EMPTY = -1] = "EMPTY"
    }(l || (l = {})),
    function(e) {
        e.YOUTUBE = "youtube",
        e.YOUTUBE_VIDEO = "youtube-video",
        e.YOUTUBE_SHORTS = "youtube-shorts",
        e.YOUTUBE_SEARCH = "youtube-search",
        e.SEARCH_ENGINE = "searchEngineKeyword",
        e.WEB = "webpage"
    }(d || (d = {})),
    function(e) {
        e.CONTENT_SCRIPT = "contentScript",
        e.SERVICE_WORKER = "serviceWorker",
        e.OFFSCREEN = "offscreen",
        e.BLOCK_PAGE = "blockPage",
        e.ASSESSMENT_PAGE = "assessmentPage",
        e.BEDTIME_PAGE = "bedtimePage",
        e.HEADSUP_PAGE = "headsupPage",
        e.LOCKDOWN_PAGE = "lockdownPage",
        e.ENFORCE_PAGE = "enforcePage",
        e.CHAT_PAGE = "chatPage",
        e.CLASS_JOIN_PAGE = "classJoinPage",
        e.VIDEO_STREAM = "videoStream",
        e.PERMISSION_PAGE = "permissionPage",
        e.CAST_PAGE = "castPage",
        e.CONFERENCE_PAGE = "conferencePage",
        e.CONFERENCE_GRID_PAGE = "conferenceGridPage",
        e.WARNING_PAGE = "warningPage",
        e.HALL_PASS_ACTIVE_PAGE = "hallPassActivePage"
    }(u || (u = {})),
    function(e) {
        e.YT = "yt",
        e.WEB = "webpage",
        e.SEARCH_ENGINE = "searchEngineKeyword",
        e.FLAGGED_KEYWORD = "flaggedKeyword"
    }(E || (E = {})),
    function(e) {
        e.CHROME = "chrome",
        e.WINDOWS = "windows",
        e.SINGAPORE = "singapore"
    }(_ || (_ = {})),
    function(e) {
        e.LDAP = "ldap",
        e.WINDOWS = "windows",
        e.CHROME = "chrome"
    }(m || (m = {})),
    function(e) {
        e.WEB = "web",
        e.AI = "ai"
    }(S || (S = {}));
    const f = ["pauseVideo", "stopVideo", "mute"];
    function h(e) {
        if (e)
            for (const t of f)
                try {
                    e.postMessage(JSON.stringify({
                        event: "command",
                        func: t,
                        args: ""
                    }), "*")
                } catch {}
    }
    function g(e=document) {
        e.querySelectorAll("video, audio").forEach((e => {
            const t = e;
            try {
                t.pause(),
                t.muted = !0,
                t.volume = 0,
                t.setAttribute("muted", ""),
                "VIDEO" === t.tagName && (t.removeAttribute("src"),
                t.load?.())
            } catch {}
        }
        ))
    }
    function p(e=4e3) {
        const t = () => {
            g(),
            function(e) {
                if (e)
                    h(e);
                else {
                    h(window);
                    for (const e of document.querySelectorAll("iframe"))
                        try {
                            h(e.contentWindow)
                        } catch {}
                }
            }()
        }
        ;
        t();
        const n = window.setInterval(t, 150);
        window.setTimeout(( () => window.clearInterval(n)), e)
    }
    function C(e) {
        if (!e)
            return "";
        try {
            const t = new URL(e,"http://localhost");
            return `${t.origin}${t.pathname}`
        } catch {
            return e.split("?")[0].split("#")[0]
        }
    }
    function A(e) {
        return null === e || "object" != typeof e ? JSON.stringify(e) : Array.isArray(e) ? `[${e.map(A).join(",")}]` : `{${Object.keys(e).sort().map((t => `${JSON.stringify(t)}:${A(e[t])}`)).join(",")}}`
    }
    function N(e) {
        const t = A(function(e) {
            return {
                url: C(e.url),
                pageTitle: e.pageTitle || "",
                decodedTargetUrl: e.decodedTargetUrl || "",
                decodedTargetDomain: e.decodedTargetDomain || "",
                matchedIndicators: [...e.matchedIndicators || []].sort(),
                hasIframes: Boolean(e.hasIframes),
                iframeSources: (e.iframeSources || []).map(C).sort(),
                childIframes: (e.childIframes || []).map((e => ({
                    url: C(e.url),
                    pageTitle: e.pageTitle || "",
                    decodedTargetUrl: e.decodedTargetUrl || "",
                    decodedTargetDomain: e.decodedTargetDomain || "",
                    visibleHeadings: e.visibleHeadings || [],
                    navigationItems: e.navigationItems || [],
                    matchedIndicators: [...e.matchedIndicators || []].sort()
                }))),
                inputs: e.inputs || [],
                navigationItems: e.navigationItems || [],
                visibleHeadings: e.visibleHeadings || [],
                detectedScripts: e.detectedScripts || [],
                cloakingOptions: e.cloakingOptions || [],
                cloakingPattern: e.cloakingDetails?.matchedPattern || ""
            }
        }(e));
        let n = 3735928559
          , o = 1103515245;
        for (let e = 0; e < t.length; e++) {
            const i = t.charCodeAt(e);
            n = Math.imul(n ^ i, 2654435761),
            o = Math.imul(o ^ i, 1597334677)
        }
        return n = Math.imul(n ^ n >>> 16, 2246822507) ^ Math.imul(o ^ o >>> 13, 3266489909),
        o = Math.imul(o ^ o >>> 16, 2246822507) ^ Math.imul(n ^ n >>> 13, 3266489909),
        (4294967296 * (2097151 & o) + (n >>> 0)).toString(16).padStart(16, "0")
    }
    const I = "__BLOCKSI_PROXY_FRAME__"
      , O = "undefined" != typeof Math ? `${Date.now()}_${Math.random().toString(36).slice(2, 8)}` : "frame_default"
      , R = new Map;
    let b = null;
    function w(e) {
        let t = null
          , n = null;
        try {
            t = e.contentDocument,
            n = e.contentWindow
        } catch {}
        let o = e.src || "about:blank";
        try {
            n && n.location && n.location.href && (o = n.location.href)
        } catch {}
        o = "about:blank" === o ? "about:blank" : C(o);
        const i = t ? t.title : ""
          , r = ("undefined" != typeof window && window.location.href,
        []);
        if (t) {
            const e = Array.from(t.querySelectorAll("script"));
            for (let t = 0; t < e.length; t++) {
                const n = e[t].src || "";
                if (n && !n.startsWith("data:") && !n.startsWith("blob:"))
                    try {
                        const e = new URL(n,o).pathname.split("/").filter(Boolean).pop();
                        e && !r.includes(e) && r.push(e)
                    } catch {}
            }
        }
        const c = [];
        if (t) {
            const e = Array.from(t.querySelectorAll("input, textarea"));
            for (let t = 0; t < e.length; t++) {
                const n = e[t]
                  , o = (n.placeholder || n.getAttribute("aria-label") || "").trim()
                  , i = (n.name || "").trim();
                (o || i) && c.push({
                    ...o ? {
                        placeholder: o
                    } : {},
                    ...i ? {
                        name: i
                    } : {}
                })
            }
        }
        return {
            pageTitle: i || "",
            url: o,
            isIframe: !0,
            hasIframes: !1,
            iframeSources: [],
            iframeViewportCoveragePercentage: 0,
            inputs: c,
            detectedScripts: r,
            matchedIndicators: [],
            indicatorDetails: []
        }
    }
    function L(e, t) {
        if (R.has(e))
            R.delete(e);
        else if (R.size >= 15) {
            const e = R.keys().next().value;
            void 0 !== e && R.delete(e)
        }
        R.set(e, t)
    }
    function D() {
        R.clear()
    }
    function y(e) {
        if ("undefined" == typeof document)
            return;
        const t = document.querySelectorAll("iframe")
          , n = e || Date.now();
        for (let e = 0; e < t.length; e++)
            try {
                t[e].contentWindow?.postMessage({
                    source: I,
                    type: "REQUEST_FRAME_DATA",
                    scanId: n
                }, "*")
            } catch {}
    }
    function v() {
        "undefined" != typeof window && b && (window.removeEventListener("message", b),
        b = null),
        R.clear()
    }
    const P = /^https?:\/\/[a-z0-9.-]+\.[a-z]{2,}/i;
    function M(e) {
        return P.test(e)
    }
    function k(e, t) {
        let n = "";
        for (let o = 0; o < e.length; o++)
            n += o % 2 ? String.fromCharCode(e.charCodeAt(o) ^ t) : e[o];
        return n
    }
    function U(e, t) {
        let n = "";
        for (let o = 0; o < e.length; o++)
            n += String.fromCharCode(e.charCodeAt(o) ^ t);
        return n
    }
    function $(e, t) {
        if (!t)
            return !1;
        try {
            const n = new URL(e).hostname.toLowerCase()
              , o = t.toLowerCase();
            return n === o || n.endsWith(`.${o}`) || o.endsWith(`.${n}`)
        } catch {
            return !1
        }
    }
    function x(e, t) {
        if (e.length < 16)
            return null;
        if (e.includes("%") || e.includes("?"))
            return null;
        const n = e.replace(/-/g, "+").replace(/_/g, "/")
          , o = n.padEnd(n.length + (4 - n.length % 4) % 4, "=");
        try {
            const e = atob(o);
            if (M(e) && !$(e, t))
                return e;
            const n = decodeURIComponent(e);
            if (M(n) && !$(n, t))
                return n
        } catch {
            return null
        }
        return null
    }
    function G(e, t) {
        if (e.length < 12)
            return null;
        let n = e;
        try {
            n = decodeURIComponent(e)
        } catch {
            n = e
        }
        const o = [2, 7, 1, 3, 4, 5, 6];
        for (const e of o) {
            const o = k(n, e);
            if (M(o) && !$(o, t))
                return o;
            const i = U(n, e);
            if (M(i) && !$(i, t))
                return i
        }
        return null
    }
    const F = new Set(["relaystate", "samlrequest", "samlresponse", "state", "code", "id_token", "access_token", "session_state", "google_push"])
      , W = ["google.com", "microsoft.com", "microsoftonline.com", "clever.com", "classlink.com", "okta.com", "googlesyndication.com", "doubleclick.net", "criteo.com", "pubmatic.com", "amazon-adsystem.com", "dotomi.com", "adnxs.com", "rubiconproject.com"];
    function H(e, t) {
        if (!e || e.startsWith("about:") || e.startsWith("javascript:"))
            return null;
        const n = new Set;
        try {
            const t = new URL(e,"http://localhost");
            if (o = t.hostname.toLowerCase(),
            W.some((e => o === e || o.endsWith(`.${e}`))))
                return null;
            t.searchParams.forEach(( (e, t) => {
                F.has(t.toLowerCase()) && e && (n.add(e),
                n.add(encodeURIComponent(e)))
            }
            ))
        } catch {}
        var o;
        const i = e.split(/[\/?#&=]/).filter((e => e.length >= 10));
        for (const e of i) {
            if (n.has(e))
                continue;
            try {
                if (n.has(decodeURIComponent(e)))
                    continue
            } catch {}
            const o = x(e, t);
            if (o)
                return o;
            const i = G(e, t);
            if (i)
                return i
        }
        return null
    }
    const K = ["uv.bundle.js", "uv.config.js", "uv.handler.js", "uv.sw.js", "glass.bundle.js", "glass.sw.js", "prism.sw.js", "glass.config.js", "dynamic.sw.js", "rhodium.sw.js", "/sj/mux.mjs", "bareworker.js", "scramjet.wasm", "scramjet.js", "controller.inject.js", "controller.api.js", "scramjet-utils.js", "scramjet.wasm.js", "epoxy-transport", "bare-mux"]
      , B = ["/uv/", "/service/", "/learn/", "/wisp/", "/tmp/", "/voya/", "/education/", "/glass/", "/prism/", "/ball/", "/~/sj/", "/sj/", "/scram/", "/~/uv/", "/xayi/"]
      , V = ["home - classroom", "google classroom", "canvas lms", "home | schoology", "home - schoology", "schoology", "ixl learning", "ixl |", "ixl -", "student practice center", "edusecurify", "utopia education", "bullbooks", "bull-33", "bull33", "bull 33", "this domain is managed by bpgame", "study portal", "study hub"]
      , j = ["new tab (ctrl+t)", "reload (ctrl+r)", "recent history (alt+h)", "search tabs", "scroll tabs left", "scroll tabs right", "browser metrics", "open a new tab", "switch tabs", "close the current tab", "reload the current tab", "focus the url bar"]
      , Y = ["enter url", "enter address", "type a url", "enter a url", "search or enter", "search or type"]
      , q = [".browser-tabs", "#browser-tabs", ".tabs-bar", "#tab-bar", ".navStuff", ".dock", ".taskbar", ".app-dock", ".sidebar-tabs", "#sidebar-tabs", ".sidebar-shortcuts", "#sidebar-shortcuts", "[data-n7x-tab-reordering]", ".brand-mini"]
      , X = [".tab-item", ".browser-tab", ".browser-mode-tab", ".navButton", ".dock-icon", ".dock-item", ".sidebar-tab", ".sidebar-shortcut"]
      , z = ["about:blanker", "open in about:blank", "open about:blank", "open tab in abt:blank", "about:blank cloak", "ab cloak", "panic key", "panickey", "focusblank", "blob cloaking", 'window.location.assign("about:blank")', "window.location.assign('about:blank')", "about:blank"]
      , Z = ["tabCloakPreset", "tabCloakAuto", "panicKey", "solara:theme", "nyx.tabFavicon", "nyx.logo", "nyx.homeDesign", "photon-settings"];
    function Q(e) {
        if (!e)
            return "";
        try {
            return e.normalize("NFKD").toLowerCase().replace(/3/g, "e").replace(/4/g, "h").replace(/0/g, "o").replace(/1/g, "i").replace(/7/g, "t").replace(/5/g, "s").replace(/@/g, "a").replace(/\$/g, "s")
        } catch {
            return e.toLowerCase()
        }
    }
    let J = null
      , ee = 0;
    function te() {
        const e = Date.now();
        if (null !== J && e - ee < 1e3)
            return J;
        if (!document.documentElement)
            return "";
        const t = document.documentElement.outerHTML || document.documentElement.innerHTML || ""
          , n = 15e4
          , o = t.length <= 3e5 ? t.toLowerCase() : `${t.slice(0, n)}\n${t.slice(-n)}`.toLowerCase();
        return J = o,
        ee = e,
        o
    }
    const ne = ["cookie", "consent", "preferences", "privacy", "vendor", "gdpr", "tcf", "manage choice"];
    function oe(e) {
        const t = e.replace(/\bsrc\s*=\s*["']about:blank["']/gi, "");
        let n = 0;
        for (; ; ) {
            const e = t.indexOf("about:blank", n);
            if (-1 === e)
                return null;
            const o = t.slice(Math.max(0, e - 150), Math.min(t.length, e + 11 + 150))
              , i = o.replace(/[a-z0-9_-]+cloak/gi, "");
            if (/\b(about:blanker|ab[-_ ]*cloak|tab[-_ ]*cloak|panic[-_ ]*(key|button)|focusblank)\b/i.test(o) || /\bcloak\b/i.test(i) && !i.includes("cloak>") || /\bpanic\b/i.test(i)) {
                const n = Math.max(0, e - 20)
                  , o = Math.min(t.length, e + 11 + 40)
                  , i = t.slice(n, o).replace(/\s+/g, " ").trim();
                if (!ne.some((e => i.toLowerCase().includes(e))))
                    return i
            }
            n = e + 11
        }
    }
    const ie = ["google.com", "instructure.com", "schoology.com", "ixl.com", "canvaslms.com"];
    function re(e) {
        return !!(ie.some((t => e === t || e.endsWith(`.${t}`))) || e.endsWith(".edu") || /\.k12\.[a-z]{2}\.us$/.test(e) || e.startsWith("canvas.") || e.includes(".canvas.") || e.startsWith("schoology.") || e.includes(".schoology."))
    }
    function ce(e) {
        const t = (e.getAttribute("src") || "").trim();
        if (!t)
            return e.hasAttribute("srcdoc") ? "srcdoc" : "no-src";
        try {
            const e = new URL(t,window.location.href);
            return "http:" === e.protocol || "https:" === e.protocol ? `${e.hostname}${e.pathname}`.slice(0, 80) : e.protocol
        } catch {
            return t.slice(0, 60)
        }
    }
    function ae(e) {
        if (0 === e.length)
            return {
                coveragePercentage: 0,
                visibleCount: 0,
                totalCount: 0
            };
        const t = window.innerWidth || document.documentElement.clientWidth || 0
          , n = window.innerHeight || document.documentElement.clientHeight || 0
          , o = t * n;
        if (o <= 0)
            return {
                coveragePercentage: 0,
                visibleCount: 0,
                totalCount: e.length
            };
        let i = 0
          , r = 0;
        for (let o = 0; o < e.length; o++) {
            const c = e[o];
            if (!c.isConnected)
                continue;
            const a = window.getComputedStyle ? window.getComputedStyle(c) : null;
            if (a && ("none" === a.display || "hidden" === a.visibility || "0" === a.opacity))
                continue;
            const s = c.getBoundingClientRect();
            if (s.width <= 0 || s.height <= 0)
                continue;
            const l = Math.max(0, s.left)
              , d = Math.max(0, s.top)
              , u = Math.min(t, s.right)
              , E = Math.min(n, s.bottom)
              , _ = Math.max(0, u - l) * Math.max(0, E - d);
            _ > 0 && (i += _,
            r++)
        }
        if (0 === r)
            return {
                coveragePercentage: 0,
                visibleCount: 0,
                totalCount: e.length
            };
        const c = Math.min(i, o);
        return {
            coveragePercentage: Math.round(c / o * 100),
            visibleCount: r,
            totalCount: e.length
        }
    }
    function se() {
        const e = ae(document.querySelectorAll("iframe"));
        return {
            coveragePercentage: e.coveragePercentage,
            visibleIframeCount: e.visibleCount,
            totalIframeCount: e.totalCount
        }
    }
    function le() {
        const e = ae(document.querySelectorAll("canvas"));
        return {
            coveragePercentage: e.coveragePercentage,
            visibleCanvasCount: e.visibleCount,
            totalCanvasCount: e.totalCount
        }
    }
    async function de(e) {
        J = null,
        ee = 0;
        const t = []
          , n = function(e) {
            return e && e.globals && 0 !== e.globals.length ? e.globals.includes("__uv$config") ? {
                indicator: "IND_GLOBAL_UV_CONFIG",
                evidence: "window.__uv$config detected in main world",
                confidence: 100
            } : e.globals.includes("BareMux") ? {
                indicator: "IND_GLOBAL_BAREMUX",
                evidence: "window.BareMux detected in main world",
                confidence: 100
            } : e.globals.includes("Scramjet") ? {
                indicator: "IND_GLOBAL_SCRAMJET",
                evidence: "window.Scramjet / $scramjetLoadController detected in main world",
                confidence: 100
            } : e.globals.includes("velaraEduProxy") ? {
                indicator: "IND_GLOBAL_VELARA",
                evidence: "window.velaraEduProxy detected in main world",
                confidence: 100
            } : e.globals.includes("__achromaPV") ? {
                indicator: "IND_PROXY_FRAMEWORK",
                evidence: "Detected __achromaPV proxy analytics flag in window globals",
                confidence: 100
            } : null : null
        }(e);
        n && t.push(n);
        const o = function() {
            const e = document.querySelectorAll("script");
            for (let t = 0; t < e.length; t++) {
                const n = e[t];
                if ("__blocksi_proxy_probe__" === n.id || n.hasAttribute("data-blocksi-probe"))
                    continue;
                if (n.hasAttribute("scramjet-injected"))
                    return {
                        indicator: "IND_PROXY_SCRIPT_TAG",
                        evidence: "Found script[scramjet-injected] attribute on page",
                        confidence: 100
                    };
                const o = n.src ? n.src.toLowerCase() : "";
                for (const e of K)
                    if (o.includes(e))
                        return {
                            indicator: "IND_PROXY_SCRIPT_TAG",
                            evidence: `Found proxy engine script tag: ${o}`,
                            confidence: 100
                        };
                const i = n.textContent || "";
                if (i.includes("__uv$config") && /(?:self|window)\.__uv\$config\s*=|const\s+__uv\$config\s*=|let\s+__uv\$config\s*=/i.test(i))
                    return {
                        indicator: "IND_GLOBAL_UV_CONFIG",
                        evidence: "Found __uv$config configuration assignment in inline script",
                        confidence: 100
                    };
                if (i.includes("$scramjetController.load") || i.includes("$scramjet$wrap"))
                    return {
                        indicator: "IND_PROXY_FRAMEWORK",
                        evidence: "Found Scramjet controller setup in inline script",
                        confidence: 100
                    }
            }
            return null
        }();
        o && t.push(o);
        const i = await async function() {
            if (!navigator.serviceWorker || !navigator.serviceWorker.getRegistrations)
                return null;
            try {
                const e = await navigator.serviceWorker.getRegistrations();
                for (const t of e) {
                    const e = (t.scope || "").toLowerCase();
                    for (const t of B)
                        if (e.includes(t))
                            return {
                                indicator: "IND_PROXY_SERVICE_WORKER",
                                evidence: `Found active proxy service worker scope: ${e}`,
                                confidence: 100
                            };
                    const n = (t.active?.scriptURL || t.installing?.scriptURL || t.waiting?.scriptURL || "").toLowerCase();
                    if (n)
                        for (const e of K)
                            if (n.includes(e))
                                return {
                                    indicator: "IND_PROXY_SERVICE_WORKER",
                                    evidence: `Found active proxy service worker script: ${n}`,
                                    confidence: 100
                                }
                }
            } catch {
                return null
            }
            return null
        }();
        i && t.push(i);
        const r = function() {
            const e = window.location.hostname
              , t = H(window.location.href, e);
            if (t) {
                const e = window.self !== window.top
                  , n = C(window.location.href);
                return {
                    indicator: e ? "IND_ENCODED_IFRAME" : "IND_PROXIED_URL",
                    evidence: e ? `Decoded target URL '${t}' from frame location: ${n}` : `Detected proxied target URL '${t}' embedded in page URL: ${n}`
                }
            }
            const n = document.querySelectorAll("iframe");
            for (let t = 0; t < n.length; t++) {
                const o = n[t].getAttribute("data-blocksi-src") || n[t].src || n[t].getAttribute("src") || ""
                  , i = H(o, e);
                if (i)
                    return {
                        indicator: "IND_ENCODED_IFRAME",
                        evidence: `Decoded target URL '${i}' from iframe src: ${C(o)}`
                    }
            }
            return null
        }();
        r && t.push(r);
        const c = function(e) {
            if (e && e.closedRootsCount > 0)
                return {
                    indicator: "IND_SHADOW_DOM",
                    evidence: `Detected ${e.closedRootsCount} closed shadow root(s) via attachShadow probe`
                };
            const t = Array.from(document.querySelectorAll('template[shadowrootmode="closed"]')).filter((e => {
                const t = e.parentElement;
                if (!t)
                    return !0;
                const n = `${t.tagName} ${t.id} ${t.className}`.toLowerCase();
                return !(n.includes("cookie") || n.includes("consent") || n.includes("ad") || n.includes("didomi") || n.includes("onetrust"))
            }
            ));
            return t.length > 0 ? {
                indicator: "IND_SHADOW_DOM",
                evidence: `Found ${t.length} declarative <template shadowrootmode="closed"> element(s)`
            } : null
        }(e);
        c && t.push(c);
        const a = function() {
            const e = document.querySelectorAll('input[type="text"], input:not([type])');
            for (let t = 0; t < e.length; t++) {
                const n = e[t]
                  , o = n.placeholder || ""
                  , i = n.getAttribute("aria-label") || ""
                  , r = o.toLowerCase()
                  , c = Q(`${o} ${i}`)
                  , a = (n.name || "").toLowerCase()
                  , s = (n.id || "").toLowerCase();
                for (const e of Y)
                    if (r.includes(e) || c.includes(e))
                        return {
                            indicator: "IND_OMNIBOX",
                            evidence: `Input has address-bar placeholder: "${o || i}"`
                        };
                if (a.includes("omnibox") || s.includes("omnibox") || s.includes("urlbar") || s.includes("addressbar") || "url-input" === s || "urlinput" === s)
                    return {
                        indicator: "IND_OMNIBOX",
                        evidence: `Input has browser address-bar identifier: id="${n.id}", name="${n.name}"`
                    };
                if (r.startsWith("wss://") || r.startsWith("ws://") || a.includes("bare-server") || s.includes("bare-server") || a.includes("wisp-server") || s.includes("wisp-server"))
                    return {
                        indicator: "IND_OMNIBOX",
                        evidence: `Input configured for proxy transport: placeholder="${n.placeholder}", name="${n.name}"`
                    }
            }
            return null
        }();
        a && t.push(a);
        const s = function() {
            const e = document.querySelectorAll('button, [role="button"], a, span, div.tab-item, div.browser-tab, div.btn');
            for (let t = 0; t < e.length; t++) {
                const n = e[t]
                  , o = n.textContent || "";
                if (o.length > 100)
                    continue;
                const i = o + " " + (n.getAttribute("title") || "") + " " + (n.getAttribute("aria-label") || "")
                  , r = i.toLowerCase()
                  , c = Q(i);
                for (const e of j)
                    if (r.includes(e) || c.includes(e))
                        return {
                            indicator: "IND_BROWSER_TABS",
                            evidence: `Detected simulated browser control: "${e}"`
                        }
            }
            let t = ""
              , n = "";
            for (let e = 0; e < q.length; e++) {
                const o = q[e]
                  , i = document.querySelector(o);
                if (!i)
                    continue;
                t = o;
                const r = i.id ? `#${i.id}` : ""
                  , c = i.className && "string" == typeof i.className ? `.${i.className.trim().split(/\s+/).slice(0, 2).join(".")}` : "";
                n = `<${i.tagName.toLowerCase()}${r}${c}>`;
                break
            }
            if (!t)
                return null;
            const o = [];
            for (let e = 0; e < X.length; e++) {
                const t = X[e];
                document.querySelector(t) && o.push(t)
            }
            const i = document.querySelectorAll(X.join(", "));
            if (i.length < 2)
                return null;
            const r = [];
            for (let e = 0; e < i.length; e++) {
                const t = (i[e].textContent || "").trim();
                if (t && !r.includes(t) && (r.push(t.slice(0, 25)),
                r.length >= 5))
                    break
            }
            const c = r.length > 0 ? ` (samples: "${r.slice(0, 3).join('", "')}")` : ""
              , a = o.slice(0, 3).join(", ");
            return {
                indicator: "IND_BROWSER_TABS",
                evidence: `Detected simulated browser tab strip: container "${t}" (${n}) with ${i.length} items matching [${a}]${c}`
            }
        }();
        s && t.push(s);
        const l = function() {
            const e = document.querySelector(".browser-toolbar, .address-bar-container, #voyaBar, #study-bar, #navPillGroup");
            if (!e)
                return null;
            const t = e.innerHTML.toLowerCase()
              , n = t.includes("back") || t.includes("arrow-left") || t.includes("nav-back")
              , o = t.includes("forward") || t.includes("arrow-right") || t.includes("nav-fwd")
              , i = t.includes("reload") || t.includes("refresh") || t.includes("rotate");
            return n && o && i ? {
                indicator: "IND_NAV_CONTROLS",
                evidence: "Detected browser navigation toolbar containing Back, Forward, and Reload controls"
            } : null
        }();
        l && t.push(l);
        const d = te()
          , u = function(e) {
            const t = document.querySelector('meta[name="sb-blank"], meta[name="sb-proxy"], meta[name="spacebar"]');
            if (t)
                return {
                    indicator: "IND_AB_CLOAK",
                    evidence: `Found stealth browser meta tag: <meta name="${t.getAttribute("name") || "sb-blank"}">`
                };
            try {
                for (let e = 0; e < Z.length; e++) {
                    const t = Z[e]
                      , n = localStorage.getItem(t);
                    if (n)
                        return {
                            indicator: "IND_AB_CLOAK",
                            evidence: `Found tab cloaking / web desktop key in localStorage: "${t}" (value: "${n.slice(0, 30)}")`
                        }
                }
            } catch {}
            const n = document.querySelectorAll('a, button, span, input, [onclick], [role="button"], link[rel="modulepreload"]');
            for (let e = 0; e < n.length; e++) {
                const t = n[e]
                  , o = t.getAttribute("onclick") || ""
                  , i = t.textContent || "";
                if (i.length > 200 && !o)
                    continue;
                const r = t.getAttribute("href") || ""
                  , c = `${o} ${i} ${r}`
                  , a = c.toLowerCase();
                if (ne.some((e => a.includes(e))))
                    continue;
                const s = Q(c);
                for (let e = 0; e < z.length; e++) {
                    const n = z[e];
                    if (a.includes(n) || s.includes(n)) {
                        if ("about:blank" === n) {
                            const e = t.parentElement?.className || ""
                              , n = t.parentElement?.id || ""
                              , o = `${"string" == typeof t.className ? t.className : ""} ${t.id} ${e} ${n} ${c}`.toLowerCase();
                            if (!(o.includes("cloak") || o.includes("panic") || o.includes("stealth") || o.includes("unblock") || o.includes("launcher") || s.includes("open in") || s.includes("open tab")))
                                continue
                        }
                        const e = t.id ? `#${t.id}` : ""
                          , a = t.className && "string" == typeof t.className ? `.${t.className.trim().split(/\s+/).slice(0, 2).join(".")}` : ""
                          , l = `<${t.tagName.toLowerCase()}${e}${a}>`;
                        let d = o || i || r;
                        if (d = d.replace(/\s+/g, " ").trim(),
                        d.length > 80) {
                            const e = d.toLowerCase().indexOf(n)
                              , t = Math.max(0, e - 20)
                              , o = Math.min(d.length, e + n.length + 40);
                            d = `...${d.slice(t, o)}...`
                        }
                        return {
                            indicator: "IND_AB_CLOAK",
                            evidence: `Found cloaking control (pattern "${n}") in ${l}: "${d}"`
                        }
                    }
                }
            }
            const o = e ?? te()
              , i = Q(o);
            for (let e = 0; e < z.length; e++) {
                const t = z[e];
                if (o.includes(t) || i.includes(t)) {
                    if ("about:blank" === t) {
                        const e = oe(i);
                        if (!e)
                            continue;
                        return {
                            indicator: "IND_AB_CLOAK",
                            evidence: `HTML matched pattern "${t}" (unverified heuristic): "...${e}..."`
                        }
                    }
                    const e = o.indexOf(t)
                      , n = Math.max(0, e - 20)
                      , r = Math.min(o.length, e + t.length + 40)
                      , c = o.slice(n, r).replace(/\s+/g, " ").trim();
                    if (ne.some((e => c.toLowerCase().includes(e))))
                        continue;
                    return {
                        indicator: "IND_AB_CLOAK",
                        evidence: `HTML matched pattern "${t}" (unverified heuristic): "...${c}..."`
                    }
                }
            }
            return null
        }(d);
        u && t.push(u);
        const E = function() {
            const e = (document.title || "").trim()
              , t = e.toLowerCase()
              , n = t.replace(/\s*-\s*/g, " - ").replace(/\s*\|\s*/g, " | ")
              , o = window.location.hostname.toLowerCase();
            if ("(1) new message!" === t || t.startsWith("(1) new message"))
                return {
                    indicator: "IND_CLOAKED_TITLE",
                    evidence: `Suspicious decoy page title: "${e}"`
                };
            for (const i of V)
                if ((t === i || n === i || t.startsWith(`${i} -`) || n.startsWith(`${i} -`) || t.startsWith(`${i} |`) || n.startsWith(`${i} |`) || t.startsWith(i) || n.startsWith(i) || i.includes("|") && (t.includes(i) || n.includes(i))) && !re(o))
                    return {
                        indicator: "IND_CLOAKED_TITLE",
                        evidence: `Disguised decoy title "${e}" on non-official domain (${o})`
                    };
            const i = (document.querySelector('meta[property="og:site_name"]')?.getAttribute("content") || "").toLowerCase()
              , r = (document.querySelector('meta[property="og:title"]')?.getAttribute("content") || "").toLowerCase();
            return !(i.includes("ixl learning") || r.includes("ixl | maths") || i.includes("google classroom")) || "google.com" === o || o.endsWith(".google.com") || "ixl.com" === o || o.endsWith(".ixl.com") ? null : {
                indicator: "IND_CLOAKED_TITLE",
                evidence: `Disguised educational OpenGraph metadata on non-official domain (${o})`
            }
        }();
        E && t.push(E);
        const _ = function() {
            const e = document.querySelectorAll("iframe[sandbox]");
            for (let t = 0; t < e.length; t++) {
                const n = (e[t].getAttribute("sandbox") || "").toLowerCase()
                  , o = n.includes("allow-orientation-lock") && n.includes("allow-pointer-lock") && n.includes("allow-presentation") && n.includes("allow-scripts")
                  , i = n.includes("allow-same-origin") || n.includes("allow-forms") || n.includes("allow-modals");
                if (o && i)
                    return {
                        indicator: "IND_UNBLOCKER_SANDBOX",
                        evidence: `Iframe (${ce(e[t])}) has permissive sandbox flags: "${n}" (unverified heuristic; common on embedded HTML5 games and apps)`
                    }
            }
            return null
        }();
        _ && t.push(_);
        const m = function(e, t) {
            if (e && e.globals.includes("$mapleController"))
                return {
                    indicator: "IND_PROXY_FRAMEWORK",
                    evidence: 'Window global "$mapleController" present in main-world probe (unverified heuristic)'
                };
            const n = t ?? te();
            if (n.includes("$maplecontroller") || n.includes("maplecontroller"))
                return {
                    indicator: "IND_PROXY_FRAMEWORK",
                    evidence: 'HTML substring match for "$maplecontroller" / "maplecontroller" (unverified heuristic)'
                };
            if (function() {
                const e = document.scripts;
                for (let t = 0; t < e.length; t++) {
                    const n = e[t].textContent;
                    if (n && n.toLowerCase().includes("sb_mode"))
                        return !0
                }
                return !1
            }())
                return {
                    indicator: "IND_PROXY_FRAMEWORK",
                    evidence: 'Inline <script> contains "sb_mode" (unverified heuristic; verify against URL and page scripts)'
                };
            if (n.includes("bpgame.org"))
                return {
                    indicator: "IND_PROXY_FRAMEWORK",
                    evidence: 'HTML substring match for "bpgame.org" (unverified heuristic)'
                };
            if (n.includes("bullbooks") || n.includes("bull-33") || n.includes('data-theme="photon"'))
                return {
                    indicator: "IND_PROXY_FRAMEWORK",
                    evidence: 'HTML substring match for "bullbooks" / "bull-33" / data-theme="photon" (unverified heuristic)'
                };
            if (n.includes("nexoramirror") || n.includes("multi-layer obfuscated mirror endpoint") || n.includes("nexorainteractives") || n.includes("nexora-assets") || n.includes("nexora:faviconchange") || n.includes("nexora-boot") || n.includes("nexlink-promo") || n.includes("nexoraauth") || n.includes("lag-detector") || document.title && "nexora" === document.title.toLowerCase().trim())
                return {
                    indicator: "IND_PROXY_FRAMEWORK",
                    evidence: "HTML/title match for Nexora marker (unverified heuristic; verify against URL and page scripts)"
                };
            if (n.includes("serviceworker.register") && (n.includes("scope:kl") || n.includes('"m/"') || n.includes("'/m/'")))
                return {
                    indicator: "IND_PROXY_FRAMEWORK",
                    evidence: "HTML contains serviceWorker.register with /m/ or scope:kl pattern (unverified heuristic)"
                };
            if (n.includes("solaraos") && n.includes("mb-brand") || n.includes("solara:theme") || document.title && "solara" === document.title.toLowerCase().trim())
                return {
                    indicator: "IND_PROXY_FRAMEWORK",
                    evidence: 'HTML/title match for SolaraOS marker (solara:theme / mb-brand / title "solara") (unverified heuristic)'
                };
            if (n.includes("index-dpxy6gpy.js"))
                return {
                    indicator: "IND_PROXY_FRAMEWORK",
                    evidence: 'HTML references bundle "index-dpxy6gpy.js" (unverified heuristic)'
                };
            if (n.includes("achroma-ubg") || n.includes("achroma://") || n.includes("__achromapv") || n.includes("/app.html") && n.includes("document.write") || n.includes("cleartimeout(_i)") && n.includes("clearinterval(_i)"))
                return {
                    indicator: "IND_PROXY_FRAMEWORK",
                    evidence: "HTML matched Achroma/document.write rewrite pattern (unverified heuristic)"
                };
            if (n.includes("data-n7x-") || n.includes("nyxlearning.org") || n.includes("nyx-cat-moon") || n.includes("tutsi-relay") || n.includes("nyxtube") || n.includes("nyxify") || n.includes("nyx://") || document.title && "N7X" === document.title.trim())
                return {
                    indicator: "IND_PROXY_FRAMEWORK",
                    evidence: 'HTML/title match for N7X/Nyx marker (data-n7x- / nyx:// / title "N7X") (unverified heuristic)'
                };
            const o = window.location.pathname.toLowerCase()
              , i = window.location.search.toLowerCase()
              , r = window.location.hostname.toLowerCase();
            return o.includes("/~/sj/") || o.startsWith("/~/sj") || n.includes("scramjet-injected") || n.includes("$scramjetcontroller") || n.includes("$scramjet$wrap") || n.includes("hyprproxy") || r.includes("hyprproxy") || i.includes("$io=") || i.includes("%24io=") ? {
                indicator: "IND_PROXY_FRAMEWORK",
                evidence: "URL/HTML match for Scramjet/Hyprproxy marker (unverified heuristic)"
            } : null
        }(e, d);
        m && t.push(m);
        const S = function() {
            if ("undefined" != typeof window && window.self !== window.top)
                return null;
            const {coveragePercentage: e, visibleIframeCount: t} = se();
            return e < 50 || 0 === t ? null : {
                indicator: "IND_VIEWPORT_IFRAME",
                evidence: `Iframes cover ${e}% of the visible viewport (${t} visible iframe(s))`
            }
        }();
        S && t.push(S);
        const T = function() {
            if ("undefined" != typeof window && window.self !== window.top)
                return null;
            const {coveragePercentage: e, visibleCanvasCount: t} = le();
            return e < 50 || 0 === t ? null : {
                indicator: "IND_VIEWPORT_CANVAS",
                evidence: `Canvas covers ${e}% of the visible viewport (${t} visible canvas element(s))`
            }
        }();
        return T && t.push(T),
        t
    }
    const ue = "__blocksi_refresh_probe__";
    function Ee(e, t) {
        if (!e)
            return "";
        const n = e.trim();
        return n.length <= t ? n : `${n.slice(0, t - 3)}...`
    }
    function _e(e) {
        const t = e.closest('#goog-gt-tt, [id^="goog-gt-"], [class*="goog-te-"]');
        return !!t && t !== document.body && t !== document.documentElement
    }
    const me = ["googletagmanager", "google-analytics", "plausible", "gtag", "__blocksi"];
    function Se() {
        for (let e = 0; e < q.length; e++) {
            const t = q[e]
              , n = document.querySelector(t);
            if (!n)
                continue;
            const o = n.id ? `#${n.id}` : ""
              , i = n.className && "string" == typeof n.className ? `.${n.className.trim().split(/\s+/).slice(0, 2).join(".")}` : ""
              , r = `<${n.tagName.toLowerCase()}${o}${i}>`
              , c = [];
            for (let e = 0; e < X.length; e++) {
                const t = X[e];
                document.querySelector(t) && c.push(t)
            }
            const a = document.querySelectorAll(X.join(", "))
              , s = [];
            for (let e = 0; e < a.length; e++) {
                const t = (a[e].textContent || "").trim();
                if (t && !s.includes(t) && (s.push(t.slice(0, 25)),
                s.length >= 5))
                    break
            }
            return {
                matchedContainerSelector: t,
                matchedContainerElement: r,
                itemCount: a.length,
                matchedItemSelectors: c,
                sampleLabels: s
            }
        }
    }
    function Te() {
        const e = document.querySelector('meta[name="sb-blank"], meta[name="sb-proxy"], meta[name="spacebar"]');
        if (e) {
            const t = e.getAttribute("name") || "sb-blank";
            return {
                matchedPattern: t,
                matchedElement: `<meta name="${t}">`,
                snippet: e.outerHTML.slice(0, 100),
                source: "meta"
            }
        }
        try {
            for (let e = 0; e < Z.length; e++) {
                const t = Z[e]
                  , n = localStorage.getItem(t);
                if (n)
                    return {
                        matchedPattern: t,
                        snippet: `key: ${t}, val: ${n.slice(0, 50)}`,
                        source: "localStorage"
                    }
            }
        } catch {}
        const t = document.querySelectorAll('a, button, span, input, [onclick], [role="button"], link[rel="modulepreload"]');
        for (let e = 0; e < t.length; e++) {
            const n = t[e]
              , o = n.getAttribute("onclick") || ""
              , i = n.textContent || "";
            if (i.length > 200 && !o)
                continue;
            const r = n.getAttribute("href") || ""
              , c = `${o} ${i} ${r}`
              , a = c.toLowerCase();
            if (a.includes("cookie") || a.includes("consent") || a.includes("preferences") || a.includes("privacy") || a.includes("vendor"))
                continue;
            const s = Q(c);
            for (let e = 0; e < z.length; e++) {
                const t = z[e];
                if (a.includes(t) || s.includes(t)) {
                    const e = n.id ? `#${n.id}` : ""
                      , c = n.className && "string" == typeof n.className ? `.${n.className.trim().split(/\s+/).slice(0, 2).join(".")}` : ""
                      , a = `<${n.tagName.toLowerCase()}${e}${c}>`;
                    let s = o || i || r;
                    if (s = s.replace(/\s+/g, " ").trim(),
                    s.length > 100) {
                        const e = s.toLowerCase().indexOf(t)
                          , n = Math.max(0, e - 20)
                          , o = Math.min(s.length, e + t.length + 50);
                        s = `...${s.slice(n, o)}...`
                    }
                    return {
                        matchedPattern: t,
                        matchedElement: a,
                        snippet: s,
                        source: "dom_element"
                    }
                }
            }
        }
        const n = te()
          , o = Q(n);
        for (let e = 0; e < z.length; e++) {
            const t = z[e];
            if (n.includes(t) || o.includes(t)) {
                const e = n.indexOf(t)
                  , o = Math.max(0, e - 20)
                  , i = Math.min(n.length, e + t.length + 50)
                  , r = n.slice(o, i).replace(/\s+/g, " ").trim()
                  , c = r.toLowerCase();
                if (c.includes("cookie") || c.includes("consent") || c.includes("privacy") || c.includes("vendor"))
                    continue;
                return {
                    matchedPattern: t,
                    snippet: `...${r}...`,
                    source: "page_html"
                }
            }
        }
    }
    function fe(e, t, n) {
        const o = e.pageTitle && e.pageTitle !== t ? e.pageTitle : void 0
          , i = e.url !== n ? e.url : e.url || "about:blank"
          , r = "about:blank" === i ? "about:blank" : C(i)
          , c = e.detectedScripts && e.detectedScripts.length > 0 ? e.detectedScripts : void 0
          , a = e.inputs && e.inputs.length > 0 ? e.inputs : void 0
          , s = e.navigationItems && e.navigationItems.length > 0 ? e.navigationItems : void 0
          , l = e.visibleHeadings && e.visibleHeadings.length > 0 ? e.visibleHeadings : void 0
          , d = e.matchedIndicators && e.matchedIndicators.length > 0 ? e.matchedIndicators : void 0
          , u = e.indicatorDetails && e.indicatorDetails.length > 0 ? e.indicatorDetails : void 0;
        return {
            url: r,
            ...o ? {
                pageTitle: o
            } : {},
            ...e.decodedTargetUrl ? {
                decodedTargetUrl: e.decodedTargetUrl
            } : {},
            ...e.decodedTargetDomain ? {
                decodedTargetDomain: e.decodedTargetDomain
            } : {},
            ...c ? {
                detectedScripts: c
            } : {},
            ...a ? {
                inputs: a
            } : {},
            ...s ? {
                navigationItems: s
            } : {},
            ...l ? {
                visibleHeadings: l
            } : {},
            ...d ? {
                matchedIndicators: d
            } : {},
            ...u ? {
                indicatorDetails: u
            } : {},
            ...e.tabContainerDetails ? {
                tabContainerDetails: e.tabContainerDetails
            } : {},
            ...e.cloakingDetails ? {
                cloakingDetails: e.cloakingDetails
            } : {}
        }
    }
    function he(e, t, n) {
        const o = Array.from(document.querySelectorAll("iframe"))
          , i = o.map((e => e.src)).filter((e => Boolean(e) && !e.startsWith("data:") && !e.startsWith("blob:") && "about:blank" !== e)).map((e => C(e))).map((e => Ee(e, 150))).slice(0, 3)
          , {coveragePercentage: r} = se()
          , {coveragePercentage: c} = le()
          , a = window.self !== window.top;
        let s;
        const l = Ee(document.title, 80);
        if (a)
            try {
                window.top && (s = Ee(window.top.location.href, 200))
            } catch {}
        const d = a ? [] : function() {
            const e = document.querySelectorAll("input, textarea")
              , t = []
              , n = new Set;
            for (let o = 0; o < e.length; o++) {
                const i = e[o];
                if (_e(i))
                    continue;
                const r = (i.placeholder || i.getAttribute("aria-label") || "").trim()
                  , c = (i.name || "").trim();
                if (!r && !c)
                    continue;
                const a = r ? Ee(r, 35) : void 0
                  , s = c ? Ee(c, 25) : void 0
                  , l = `${s}:::${a}`;
                if (!n.has(l) && (n.add(l),
                t.push({
                    ...a ? {
                        placeholder: a
                    } : {},
                    ...s ? {
                        name: s
                    } : {}
                }),
                t.length >= 5))
                    break
            }
            return t
        }()
          , u = a ? [] : function() {
            const e = []
              , t = document.querySelectorAll('button, [role="button"], .nav-btn, .toolbar-btn, .navButton, .navStuff, .topNav, .tab, [data-tab]');
            for (let n = 0; n < t.length; n++) {
                const o = t[n];
                if (_e(o))
                    continue;
                let i = (o.textContent || "").trim();
                if (!i) {
                    const e = o.querySelector("img");
                    e && (i = (e.alt || e.title || e.getAttribute("aria-label") || "").trim())
                }
                if (i || (i = (o.getAttribute("aria-label") || o.getAttribute("title") || "").trim()),
                i && i.length >= 2 && i.length <= 30 && !e.includes(i) && (e.push(Ee(i, 25)),
                e.length >= 6))
                    break
            }
            return e
        }()
          , E = a ? [] : function() {
            const e = []
              , t = document.querySelectorAll("h1, h2, h3, .topNavText, .brand, .logo");
            for (let n = 0; n < t.length; n++) {
                if (_e(t[n]))
                    continue;
                const o = (t[n].textContent || "").replace(/\s+/g, " ").trim();
                if (o && o.length >= 2 && o.length <= 40 && !e.includes(o) && (e.push(Ee(o, 35)),
                e.length >= 4))
                    break
            }
            return e
        }()
          , _ = function() {
            const e = Array.from(document.querySelectorAll("script"))
              , t = [];
            for (const n of e) {
                const e = n.src || "";
                if (e && !e.startsWith("data:") && !e.startsWith("blob:") && !me.some((t => e.includes(t))))
                    try {
                        const n = new URL(e,window.location.href).pathname.split("/").filter(Boolean).pop();
                        if (!n || t.includes(n))
                            continue;
                        const o = n.length > 40 ? `${n.slice(0, 37)}...` : n;
                        if (t.push(o),
                        t.length >= 5)
                            break
                    } catch {}
            }
            return t
        }()
          , {url: m, domain: S} = function(e) {
            for (const t of e) {
                const e = t.evidence.match(/(?:Decoded target URL|Detected proxied target URL) '([^']+)'/);
                if (e && e[1]) {
                    const t = e[1];
                    try {
                        const e = new URL(t).hostname;
                        return {
                            url: Ee(t, 250),
                            domain: Ee(e, 80)
                        }
                    } catch {
                        return {
                            url: Ee(t, 250)
                        }
                    }
                }
            }
            const t = H(window.location.href, window.location.hostname);
            if (t)
                try {
                    const e = new URL(t).hostname;
                    return {
                        url: Ee(t, 250),
                        domain: Ee(e, 80)
                    }
                } catch {
                    return {
                        url: Ee(t, 250)
                    }
                }
            return {}
        }(e)
          , T = []
          , f = te();
        (f.includes("about:blanker") || f.includes("about:blank cloak") || f.includes("ab cloak") || document.querySelector('meta[name="sb-blank"]')) && T.push("about:blank"),
        (f.includes("panic key") || f.includes("panickey")) && T.push("Panic Key"),
        (f.includes("tab cloak") || f.includes("tabcloak")) && T.push("Tab Cloaking");
        const h = t ? t.closedRootsCount : 0
          , g = a ? void 0 : function() {
            const e = document.querySelectorAll('[style*="display:none"], [style*="display: none"], [style*="left:-9999"], [style*="left: -9999"], .seo-hidden, .facts');
            for (let t = 0; t < e.length; t++) {
                const n = e[t];
                if ("STYLE" === n.tagName || "SCRIPT" === n.tagName || "NOSCRIPT" === n.tagName || "SVG" === n.tagName || n.children.length > 30)
                    continue;
                const o = n.cloneNode(!0);
                o.querySelectorAll("style, script, svg, noscript").forEach((e => e.remove()));
                const i = (o.textContent || "").replace(/\s+/g, " ").trim();
                if (i.length < 30 || i.includes("{") || i.includes(";}") || i.includes("var("))
                    continue;
                const r = i.toLowerCase();
                if (!(r.includes("consent") || r.includes("legitimate interest") || r.includes("cookie") || r.includes("vendor") || r.includes("privacy policy") || r.includes("advertising partner")))
                    return Ee(i, 150)
            }
        }()
          , p = [];
        if (n && n.length > 0) {
            let e = !1;
            for (let t = 0; t < n.length; t++) {
                const o = fe(n[t], l, Ee(window.location.href, 200));
                if ("about:blank" === o.url && !o.detectedScripts && !o.inputs && !o.matchedIndicators) {
                    if (e)
                        continue;
                    e = !0
                }
                p.push(o)
            }
        }
        return {
            pageTitle: l,
            url: Ee(a ? C(window.location.href) : window.location.href, 200),
            ...a ? {
                isIframe: a,
                parentUrl: s
            } : {},
            ...m ? {
                decodedTargetUrl: m
            } : {},
            ...S ? {
                decodedTargetDomain: S
            } : {},
            detectedScripts: _,
            navigationItems: u,
            visibleHeadings: E,
            hasIframes: o.length > 0,
            iframeSources: i,
            iframeViewportCoveragePercentage: r,
            canvasViewportCoveragePercentage: c,
            childIframes: p.length > 0 ? p : void 0,
            inputs: d,
            ...T.length > 0 ? {
                cloakingOptions: T.slice(0, 3)
            } : {},
            ...h > 0 ? {
                closedShadowRootsCount: h
            } : {},
            matchedIndicators: e.map((e => e.indicator)),
            indicatorDetails: e.slice(0, 5).map((e => ({
                indicator: e.indicator,
                evidence: Ee(e.evidence, 300)
            }))),
            tabContainerDetails: e.some((e => "IND_BROWSER_TABS" === e.indicator)) ? Se() : void 0,
            cloakingDetails: e.some((e => "IND_AB_CLOAK" === e.indicator)) ? Te() : void 0,
            hiddenEducationalSnippet: g
        }
    }
    function ge(e) {
        if (!e)
            return !1;
        const t = e.trim();
        return !(0 === t.length || t.length < 2 || /^\s+$/.test(t) || !/[a-zA-Z0-9]/.test(t) || /^[^\w\s]+$/.test(t) || /^[•·▪▫◦‣⁃\-_=+]$/.test(t))
    }
    function pe(e, t, n) {
        if (e.nodeType !== Node.ELEMENT_NODE || !function(e) {
            const t = e.tagName.toLowerCase();
            if (["script", "style", "noscript", "meta", "link", "title", "head", "svg", "canvas", "iframe", "embed", "object", "audio", "video", "picture", "source", "track", "map", "area"].includes(t))
                return !0;
            const n = window.getComputedStyle(e);
            return "none" === n.display || "hidden" === n.visibility || "0" === n.opacity || "true" === e.getAttribute("aria-hidden") || !(!e.getAttribute("style")?.includes("display:none") && !e.getAttribute("style")?.includes("display: none"))
        }(e)) {
            if (e.nodeType === Node.TEXT_NODE) {
                const o = e.textContent?.trim();
                o && ge(o) && (n.has(o) || (n.add(o),
                t.push(o)))
            }
            for (const o of Array.from(e.childNodes))
                pe(o, t, n)
        }
    }
    function Ce(e) {
        const t = [];
        return pe(e, t, new Set),
        t.join("\n")
    }
    const Ae = new Set(["page_load", "resource_load", "10s_delay"]);
    let Ne = new Set
      , Ie = ""
      , Oe = 0;
    function Re(e, t) {
        if (!e)
            return "";
        const n = e.trim();
        return n.length <= t ? n : n.slice(0, t)
    }
    let be = ""
      , we = ""
      , Le = !1
      , De = null
      , ye = null
      , ve = null
      , Pe = null
      , Me = null
      , ke = 0
      , Ue = 0
      , $e = 0
      , xe = !1;
    function Ge(e) {
        null !== Me && window.clearTimeout(Me),
        Me = window.setTimeout(( () => {
            Me = null,
            We(e)
        }
        ), 1200)
    }
    function Fe(e) {
        xe = e,
        e || (null !== De && (window.clearTimeout(De),
        De = null),
        null !== ye && (window.clearInterval(ye),
        ye = null),
        null !== Pe && (window.clearTimeout(Pe),
        Pe = null),
        null !== ve && (ve.disconnect(),
        ve = null),
        null !== Me && (window.clearTimeout(Me),
        Me = null),
        v(),
        window.__blocksi_proxy_detection_active__ = !1)
    }
    async function We(e="page_load") {
        if (!xe)
            return;
        const t = function() {
            try {
                window.dispatchEvent(new CustomEvent(ue))
            } catch {}
            const e = document.documentElement.dataset.blocksiProxyProbe;
            if (!e)
                return null;
            try {
                return JSON.parse(e)
            } catch {
                return null
            }
        }();
        if (window.self !== window.top) {
            const n = await de(t);
            if (0 === n.length)
                return;
            return void function(e, t, n) {
                if ("undefined" != typeof window && window.self !== window.top && window.top)
                    try {
                        window.top.postMessage({
                            source: I,
                            type: e,
                            frameId: O,
                            scanId: void 0,
                            url: C(window.location.href),
                            payload: t,
                            matches: n
                        }, "*")
                    } catch {}
            }("dom_mutation" === e ? "IFRAME_STATE_CHANGED" : "FRAME_DATA_REPORT", he(n, t), n)
        }
        const n = "undefined" != typeof window && window.location?.href || "";
        we && n && n !== we && (Ne.clear(),
        Ie = "",
        Oe = 0,
        D()),
        we = n,
        "undefined" != typeof document && document.querySelectorAll("iframe").length > 0 && "iframe_report" !== e && "iframe_state_changed" !== e && y();
        const i = await de(t)
          , r = function() {
            const e = Array.from(R.values());
            if ("undefined" == typeof document)
                return e;
            const t = Array.from(document.querySelectorAll("iframe"));
            if (0 === t.length)
                return e;
            if (e.length >= t.length && e.length > 0)
                return e;
            const n = [...e]
              , o = new Set(e.map((e => e.url)));
            for (let e = 0; e < t.length; e++) {
                const i = w(t[e]);
                o.has(i.url) && "about:blank" !== i.url || n.length < t.length && (n.push(i),
                o.add(i.url))
            }
            return n
        }()
          , c = function(e, t) {
            const n = [...e]
              , o = new Set(e.map((e => e.indicator)));
            for (let e = 0; e < t.length; e++) {
                const i = t[e].indicatorDetails || [];
                for (let e = 0; e < i.length; e++) {
                    const t = i[e];
                    o.has(t.indicator) || (o.add(t.indicator),
                    n.push(t))
                }
            }
            return n
        }(i, r);
        if (c.length > 0) {
            const n = c.map((e => e.indicator)).sort().join(",")
              , i = !be || "10s_delay" === e || "iframe_report" === e || "iframe_state_changed" === e || n !== be
              , a = he(c, t, r);
            return i && (be = n),
            void function(e, t, n="page_load") {
                if (0 === t.length)
                    return !1;
                const i = N(e)
                  , r = Date.now();
                if (Ae.has(n)) {
                    if (Ne.has(n))
                        return !1;
                    if (i === Ie)
                        return Ne.add(n),
                        !1;
                    Ne.add(n),
                    Ie = i,
                    Oe = r
                } else {
                    if (r - Oe < 6e4)
                        return !1;
                    if (i === Ie)
                        return !1;
                    Ie = i,
                    Oe = r
                }
                const c = function(e, t) {
                    const n = [];
                    if (t.decodedTargetUrl || t.decodedTargetDomain) {
                        const e = [];
                        t.decodedTargetUrl && e.push(`Target URL: ${Re(t.decodedTargetUrl, 250)}`),
                        t.decodedTargetDomain && e.push(`Target Domain: ${Re(t.decodedTargetDomain, 80)}`),
                        n.push(`[DECODED_PROXIED_TARGET]\n${e.join("\n")}`)
                    }
                    if (t.childIframes && t.childIframes.length > 0) {
                        const e = void 0 !== t.iframeViewportCoveragePercentage && t.iframeViewportCoveragePercentage > 0 ? `\nTotal Viewport Coverage: ${t.iframeViewportCoveragePercentage}%\n` : "\n"
                          , o = []
                          , i = Math.min(t.childIframes.length, 3);
                        for (let e = 0; e < i; e++) {
                            const n = t.childIframes[e]
                              , i = [`Iframe #${e + 1}: ${Re(n.url, 150)}`];
                            if (n.pageTitle && i.push(`Title: ${Re(n.pageTitle, 100)}`),
                            n.decodedTargetUrl && i.push(`Decoded Target URL: ${Re(n.decodedTargetUrl, 200)}`),
                            n.decodedTargetDomain && i.push(`Decoded Target Domain: ${Re(n.decodedTargetDomain, 60)}`),
                            n.visibleHeadings && n.visibleHeadings.length > 0) {
                                const e = n.visibleHeadings.slice(0, 5).map((e => Re(e, 80)));
                                i.push(`Headings: ${e.join(" | ")}`)
                            }
                            if (n.navigationItems && n.navigationItems.length > 0) {
                                const e = n.navigationItems.slice(0, 5).map((e => Re(e, 40)));
                                i.push(`Navigation: ${e.join(" | ")}`)
                            }
                            if (n.inputs && n.inputs.length > 0) {
                                const e = n.inputs.slice(0, 4).map((e => Re(e.placeholder || e.name || "", 40))).filter(Boolean);
                                e.length > 0 && i.push(`Inputs: ${e.join(", ")}`)
                            }
                            o.push(i.join("\n"))
                        }
                        n.push(`[EMBEDDED_IFRAMES]${e}${o.join("\n\n")}`)
                    } else if (t.iframeSources && t.iframeSources.length > 0) {
                        const e = void 0 !== t.iframeViewportCoveragePercentage && t.iframeViewportCoveragePercentage > 0 ? `\nTotal Viewport Coverage: ${t.iframeViewportCoveragePercentage}%\n` : "\n"
                          , o = t.iframeSources.slice(0, 3).map((e => `- ${Re(e, 150)}`));
                        n.push(`[EMBEDDED_IFRAMES]${e}Sources:\n${o.join("\n")}`)
                    }
                    return e && e.trim() ? n.push(e.trim()) : t.pageTitle && n.push(`[TITLE]\n${Re(t.pageTitle, 120)}`),
                    n.join("\n\n")
                }(function() {
                    const e = []
                      , t = new Set
                      , n = (n, o, i) => {
                        if (!o)
                            return;
                        const r = i && o.length > i ? o.slice(0, i).trim() : o.trim();
                        r && !t.has(r) && (t.add(r),
                        e.push(`${n}\n${r}`))
                    }
                      , o = document.title?.trim();
                    o && ge(o) && n("[TITLE]", o, 150);
                    const i = document.querySelector("h1");
                    if (i) {
                        const e = Ce(i);
                        e && e !== o && n("[MAIN_HEADING]", e, 200)
                    }
                    const r = document.querySelectorAll("main");
                    r.length > 0 && r.forEach(( (e, t) => {
                        const o = Ce(e);
                        if (o) {
                            const e = r.length > 1 ? `[MAIN ${t + 1}]` : "[MAIN]";
                            n(e, o, 1200)
                        }
                    }
                    ));
                    const c = document.querySelectorAll("article");
                    c.length > 0 && c.forEach(( (e, t) => {
                        const o = Ce(e);
                        if (o) {
                            const e = c.length > 1 ? `[ARTICLE ${t + 1}]` : "[ARTICLE]";
                            n(e, o, 800)
                        }
                    }
                    ));
                    const a = document.querySelectorAll("section");
                    if (a.length > 0) {
                        const e = Math.min(a.length, 4);
                        for (let t = 0; t < e; t++) {
                            const e = Ce(a[t]);
                            if (e) {
                                const o = a.length > 1 ? `[SECTION ${t + 1}]` : "[SECTION]";
                                n(o, e, 500)
                            }
                        }
                    }
                    const s = document.querySelectorAll("h1, h2, h3, h4");
                    if (s.length > 0) {
                        const n = [];
                        if (s.forEach((e => {
                            const o = Ce(e);
                            if (o && !t.has(o)) {
                                t.add(o);
                                const i = e.tagName.toLowerCase();
                                n.push(`[${i.toUpperCase()}] ${o}`)
                            }
                        }
                        )),
                        n.length > 0) {
                            const t = n.slice(0, 8).join("\n");
                            e.push("[HEADINGS]\n" + t)
                        }
                    }
                    const l = document.querySelectorAll("header");
                    l.length > 0 && l.forEach(( (e, t) => {
                        const o = Ce(e);
                        if (o) {
                            const e = l.length > 1 ? `[HEADER ${t + 1}]` : "[HEADER]";
                            n(e, o, 300)
                        }
                    }
                    ));
                    const d = document.querySelectorAll("nav");
                    if (d.length > 0 && d.forEach(( (e, t) => {
                        const o = Ce(e);
                        if (o) {
                            const e = d.length > 1 ? `[NAVIGATION ${t + 1}]` : "[NAVIGATION]";
                            n(e, o, 250)
                        }
                    }
                    )),
                    0 === r.length && 0 === c.length && 0 === a.length) {
                        const e = Ce(document.body);
                        e && n("[CONTENT]", e, 1500)
                    }
                    return e.join("\n\n").trim()
                }(), e)
                  , a = {
                    type: o.AI_CONTENT_CHECK,
                    payload: {
                        content: c,
                        url: window.location.href,
                        cleanedBodyCharacterCount: c.length,
                        withCache: !1,
                        bypassCache: !0,
                        isProxyTriggered: !0,
                        candidateLlmPayload: e,
                        payloadHash: i,
                        proxyContext: {
                            indicators: t.map((e => e.indicator)),
                            decodedTargetUrl: e.decodedTargetUrl,
                            childIframesCount: e.childIframes?.length || 0
                        }
                    },
                    docSender: u.CONTENT_SCRIPT,
                    docReceiver: u.SERVICE_WORKER
                };
                try {
                    return "undefined" != typeof chrome && chrome.runtime?.sendMessage && chrome.runtime.sendMessage(a, ( () => {
                        chrome.runtime
                    }
                    )),
                    !0
                } catch {
                    return !1
                }
            }(a, c, e)
        }
        Le || "complete" !== document.readyState || (Le = !0)
    }
    function He() {
        if (!xe)
            return;
        if (window.__blocksi_proxy_detection_active__)
            return;
        var e;
        window.__blocksi_proxy_detection_active__ = !0,
        e = {
            onIframeReportReceived: () => {
                Ge("iframe_report")
            }
            ,
            onIframeStateChanged: (e, t) => {
                e && t && L(e, t);
                const n = Date.now();
                n - $e >= 15e3 && ($e = n,
                D(),
                e && t && L(e, t),
                y()),
                Ge("iframe_state_changed")
            }
            ,
            onRequestScan: () => {
                We("page_load")
            }
        },
        "undefined" != typeof window && (v(),
        b = t => {
            const n = t.data;
            if (n && n.source === I)
                if (window.self !== window.top)
                    t.source !== window.top && t.source !== window.parent || function(e, t) {
                        "REQUEST_FRAME_DATA" === e.type && t.onRequestScan(e.scanId)
                    }(n, e);
                else {
                    if (!t.source || t.source === window)
                        return;
                    let o = !1;
                    try {
                        t.source.top === window && (o = !0)
                    } catch {}
                    if (o || "undefined" == typeof document || (o = Array.from(document.querySelectorAll("iframe")).some((e => e.contentWindow === t.source))),
                    !o)
                        return;
                    !function(e, t) {
                        const n = e.frameId || e.url || "frame_unknown";
                        if ("FRAME_DATA_REPORT" === e.type)
                            return e.payload && L(n, e.payload),
                            void t.onIframeReportReceived();
                        "IFRAME_STATE_CHANGED" === e.type && t.onIframeStateChanged(n, e.payload)
                    }(n, e)
                }
        }
        ,
        window.addEventListener("message", b)),
        function() {
            try {
                window.dispatchEvent(new CustomEvent(ue))
            } catch {}
        }(),
        "loading" === document.readyState ? document.addEventListener("DOMContentLoaded", ( () => {
            We("page_load")
        }
        ), {
            once: !0
        }) : "interactive" === document.readyState && We("page_load");
        const t = () => {
            null === De && (De = window.setTimeout(( () => {
                We("10s_delay")
            }
            ), 1e4))
        }
        ;
        if ("complete" === document.readyState ? (We("resource_load"),
        t()) : window.addEventListener("load", ( () => {
            We("resource_load"),
            t()
        }
        ), {
            once: !0
        }),
        ye = window.setInterval(( () => {
            We("periodic_45s")
        }
        ), 6e4),
        "undefined" != typeof MutationObserver && "undefined" != typeof document) {
            let e = document.title;
            try {
                ve = new MutationObserver((t => {
                    if (ke >= 3)
                        return ve?.disconnect(),
                        void (ve = null);
                    let n = !1;
                    if ("undefined" != typeof document && document && document.title !== e && (e = document.title,
                    n = !0),
                    !n)
                        for (let e = 0; e < t.length; e++) {
                            const o = t[e];
                            if ("childList" === o.type && o.addedNodes.length > 0)
                                for (let e = 0; e < o.addedNodes.length; e++) {
                                    const t = o.addedNodes[e];
                                    if (1 === t.nodeType) {
                                        const e = t.tagName;
                                        if ("TITLE" === e || "IFRAME" === e || "SCRIPT" === e || "BODY" === e || "root" === t.id) {
                                            n = !0;
                                            break
                                        }
                                    }
                                }
                            if (n)
                                break
                        }
                    if (!n)
                        return;
                    null !== Pe && window.clearTimeout(Pe);
                    const o = Date.now() - Ue
                      , i = Math.max(2e3, 6e3 - o);
                    Pe = window.setTimeout(( () => {
                        Pe = null,
                        Ue = Date.now(),
                        ke < 3 && (ke++,
                        We("dom_mutation"))
                    }
                    ), i)
                }
                )),
                ve.observe(document, {
                    childList: !0,
                    subtree: !0
                })
            } catch {}
        }
    }
    const Ke = n("Iframe Scanner", "#8D6E63")
      , Be = window.self === window.top;
    Ke.info("Loaded"),
    !Be && "undefined" != typeof chrome && chrome.storage?.local && chrome.storage.local.get("cachedProxyDetection", (e => {
        !0 === e?.cachedProxyDetection && (Fe(!0),
        He())
    }
    ));
    const Ve = "__blocksi_iframe_blocked__";
    async function je() {
        const t = window.location.href
          , n = function() {
            const e = window.location.href;
            if (Be)
                return e;
            try {
                return window.top ? window.top.location.href : null
            } catch (e) {
                return null
            }
        }()
          , i = "about:blank" === n || null === n
          , r = n && "about:blank" !== n ? n : document.referrer || void 0;
        if (await async function(e) {
            const t = [...new Set(e.filter((e => !!e)))];
            for (let e = 0; e < 8; e++) {
                for (const e of t)
                    if (await T(e))
                        return !0;
                e < 7 && await new Promise((e => setTimeout(e, 150)))
            }
            return !1
        }([r, t]))
            return void function() {
                const e = document.getElementById(Ve);
                e && e.remove()
            }();
        let c = await async function(e, t) {
            if (!function(e) {
                try {
                    const t = new URL(e).hostname;
                    return t.includes("youtube.com") || t.includes("youtube-nocookie.com") || "youtubeeducation.com" === t || t.endsWith(".youtubeeducation.com") || t.includes("youtu.be")
                } catch {
                    return !1
                }
            }(e))
                return !1;
            const n = function(e) {
                try {
                    const t = new URL(e)
                      , n = t.pathname.split("/").filter(Boolean);
                    return t.hostname.includes("youtu.be") && n[0] ? n[0] : "embed" === n[0] && n[1] ? n[1] : t.searchParams.get("v") || null
                } catch {
                    return null
                }
            }(e);
            if (!n)
                return !1;
            try {
                const i = await chrome.runtime.sendMessage({
                    type: o.YT_CHECK_VIDEOS,
                    payload: {
                        videoIds: [n],
                        videoSources: {
                            [n]: e
                        },
                        parentPageHref: t
                    },
                    docSender: u.CONTENT_SCRIPT,
                    docReceiver: u.SERVICE_WORKER
                });
                return Array.isArray(i) && i.length > 0
            } catch {
                return !1
            }
        }(t, r);
        if (!c) {
            const e = {
                type: o.GET_FILTERING_RESULT,
                payload: {
                    url: t
                },
                docSender: u.CONTENT_SCRIPT,
                docReceiver: u.SERVICE_WORKER
            }
              , n = await chrome.runtime.sendMessage(e);
            c = 1 === n?.action
        }
        if (!(await async function(e) {
            if (Be || !function(e) {
                if (e.startsWith("chrome-untrusted://") || e.startsWith("chrome://"))
                    return !0;
                try {
                    const t = new URL(e)
                      , n = t.hostname.toLowerCase();
                    if (!n.includes("google.") && "lens.google.com" !== n)
                        return !1;
                    if ("lens.google.com" === n || t.searchParams.has("sidepanel"))
                        return !0;
                    const o = t.searchParams.get("source") || ""
                      , i = t.searchParams.has("lns_surface")
                      , r = t.searchParams.has("lns_mode")
                      , c = t.searchParams.has("vsrid")
                      , a = t.searchParams.get("udm");
                    if (o.includes("chrome.cr") || i || r || c || "26" === a)
                        return !0
                } catch {
                    return !1
                }
                return !1
            }(e))
                return !1;
            try {
                const e = await chrome.runtime.sendMessage({
                    type: o.GET_CONTENT_SETTINGS,
                    docSender: u.CONTENT_SCRIPT,
                    docReceiver: u.SERVICE_WORKER
                });
                return Boolean(e?.classActive && e?.assessment)
            } catch (e) {
                return Ke.error("Error checking content settings for sidebar:", e),
                !1
            }
        }(t) || i && c))
            return;
        if (document.getElementById(Ve))
            return;
        if (g(),
        p(),
        !document.body)
            return void document.addEventListener("DOMContentLoaded", je, {
                once: !0
            });
        const a = e
          , s = window.innerWidth
          , l = document.createElement("img");
        l.src = a,
        l.draggable = !1,
        l.addEventListener("dragstart", (e => e.preventDefault())),
        l.style.cssText = "\n\t\t\twidth:100%;\n\t\t\theight:100%;\n\t\t\tobject-fit: contain;\n\t\t\tdisplay:block;\n\t\t\tposition:relative;\n\t\t\tz-index:9999;\n\t\t\tpointer-events:none;\n\t\t\t-webkit-user-drag:none;\n\t\t\tuser-select:none;\n\t\t\tbackground:#c8cad8;\n\t";
        const d = document.createElement("div")
          , E = s < 260
          , _ = "This content is unavailable. "
          , m = " is currently blocked by your administrator."
          , S = document.createElement("span");
        S.textContent = t,
        S.style.cssText = "\n        display: inline-block;\n        vertical-align: bottom;\n        max-width: 80%;\n        overflow: hidden;\n        text-overflow: ellipsis;\n        white-space: nowrap;\n\t\t\t\ttext-decoration: underline;\n    ";
        const f = `${_}${t}${m}`;
        d.textContent = "",
        d.appendChild(document.createTextNode(_)),
        d.appendChild(S),
        d.appendChild(document.createTextNode(m)),
        d.title = "Click to copy the full URL",
        d.style.cssText = `\n                position:absolute;\n                left:50%;\n                bottom:8px;\n                transform:translateX(-50%);\n                width:${E ? "98%" : "92%"};\n                text-align:center;\n                color:#607AEB;\n                font-size:16px;\n                font-weight:700;\n                font-family:'Poppins Semi Bold', sans-serif;\n                line-height:1.25;\n                z-index:10001;\n                pointer-events:auto;\n                user-select:none;\n                padding:0 4px;\n                cursor:pointer;\n\t`,
        d.addEventListener("click", ( () => {
            try {
                const e = {
                    type: o.OFFSCREEN_CLIPBOARD_WRITE,
                    payload: {
                        clipboardContent: t
                    },
                    docSender: u.CONTENT_SCRIPT,
                    docReceiver: u.OFFSCREEN
                };
                chrome.runtime.sendMessage(e),
                d.textContent = "URL copied to clipboard!",
                setTimeout(( () => {
                    d.textContent = f
                }
                ), 2e3)
            } catch (e) {
                Ke.error("Error sending copy to clipboard message:", e)
            }
        }
        ));
        for (const e of ["click", "pointerup", "mouseup", "touchend"])
            l.addEventListener(e, (e => {
                e.stopPropagation(),
                e.preventDefault()
            }
            ), !0);
        const h = document.createElement("div");
        h.id = Ve,
        h.style.cssText = "\n\t\t\tposition:fixed;\n\t\t\ttop:0;\n\t\t\tleft:0;\n\t\t\twidth:100%;\n\t\t\theight:100%;\n\t\t\toverflow:hidden;\n\t\t\tz-index:2147483647;\n\t",
        h.appendChild(l),
        h.appendChild(d),
        g(),
        document.body.appendChild(h),
        p()
    }
    function Ye() {
        je().catch((e => {
            Ke.error("Check failed:", e)
        }
        ))
    }
    "loading" === document.readyState ? document.addEventListener("DOMContentLoaded", Ye, {
        once: !0
    }) : Ye(),
    chrome.runtime.onMessage.addListener((e => {
        e.type === o.REFRESH_CONTENT_SETTINGS && e.docSender === u.SERVICE_WORKER && e.docReceiver === u.CONTENT_SCRIPT && (Be || chrome.storage.local.get(["cachedProxyDetection"]).then((e => {
            const t = Boolean(e.cachedProxyDetection);
            Fe(t),
            t && He()
        }
        )).catch(( () => {}
        )),
        je().catch((e => {
            Ke.error("Refresh check failed:", e)
        }
        )))
    }
    ));
    let qe = window.location.href;
    const Xe = new MutationObserver(( () => {
        window.location.href !== qe && (qe = window.location.href,
        je().catch((e => {
            Ke.error("URL change check failed:", e)
        }
        )))
    }
    ));
    document.body ? Xe.observe(document.body, {
        childList: !0,
        subtree: !0
    }) : document.addEventListener("DOMContentLoaded", ( () => {
        Xe.observe(document.body, {
            childList: !0,
            subtree: !0
        })
    }
    )),
    window.addEventListener("popstate", ( () => {
        setTimeout(( () => {
            je()
        }
        ), 100)
    }
    )),
    window.addEventListener("hashchange", ( () => {
        setTimeout(( () => {
            je()
        }
        ), 100)
    }
    ))
}
)();
