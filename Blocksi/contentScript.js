// extracted with DevTools by Xclounkit234X
// Blocksi Enterprise Edition: Extension(ChromeOS / Chrome Browser laptop): contentScript.js


( () => {
    "use strict";
    var t, e, n, o, i, a, r, s, c, l, d, u, m, p = {
        d: (t, e) => {
            for (var n in e)
                p.o(e, n) && !p.o(t, n) && Object.defineProperty(t, n, {
                    enumerable: !0,
                    get: e[n]
                })
        }
        ,
        o: (t, e) => Object.prototype.hasOwnProperty.call(t, e)
    };
    p.d({}, {
        r: () => ii
    }),
    function(t) {
        t.CONNECT_SOCKET = "CONNECT_SOCKET",
        t.GET_LOCAL_IPS = "GET_LOCAL_IPS",
        t.DATADOG_LOGGING = "DATADOG_LOGGING",
        t.SOCKET_EVENT_FROM_OFFSCREEN_TO_SW = "SOCKET_EVENT_FROM_OFFSCREEN_TO_SW",
        t.SOCKET_EVENT_FROM_SW_TO_OFFSCREEN = "SOCKET_EVENT_FROM_SW_TO_OFFSCREEN",
        t.PAGE_CONTENT_CHECK = "PAGE_CONTENT_CHECK",
        t.GET_USER_LOCATION = "GET_USER_LOCATION",
        t.COMPRESS_DATA_GZIP = "COMPRESS_DATA",
        t.GET_CONTENT_SETTINGS = "GET_CONTENT_SETTINGS",
        t.REFRESH_CONTENT_SETTINGS = "REFRESH_CONTENT_SETTINGS",
        t.IS_EMBEDDED_ALLOW_HOST = "IS_EMBEDDED_ALLOW_HOST",
        t.EXT_PAGE_CLICK = "EXT_PAGE_CLICK",
        t.SOCKET_EV_CONTENT_SCRIPT_OFFSCREEN = "SOCKET_EVENT_FROM_CONTENT_SCRIPT_TO_OFFSCREEN",
        t.RAISE_HAND_CLICK = "RAISE_HAND_CLICK",
        t.CHAT_CLICK = "CHAT_CLICK",
        t.AI_CHATBOT_CLICK = "AI_CHATBOT_CLICK",
        t.STUDENT_INFO_CLAIMS = "STUDENT_INFO_CLAIMS",
        t.CHAT_MESSAGE = "CHAT_MESSAGE",
        t.CHAT_INFO = "CHAT_INFO",
        t.SEND_CHAT_MESSAGE_TO_TEACHER = "SEND_CHAT_MESSAGE_TO_TEACHER",
        t.GET_JOIN_CLASS_DATA = "GET_ACTIVE_CLASSES",
        t.JOIN_CLASS_BY_ID = "JOIN_CLASS_BY_ID",
        t.REFRESH_CLASS_LIST = "REFRESH_CLASS_LIST",
        t.CHECK_IMAGES_NSFW = "CHECK_IMAGES_NSFW",
        t.YT_CHECK_VIDEOS = "YT_CHECK_VIDEOS",
        t.GET_LANGUAGE = "GET_LANGUAGE",
        t.REQUEST_SCREEN_CAPTURE = "REQUEST_SCREEN_CAPTURE",
        t.SCREEN_CAPTURE_PERMISSION_RESPONSE = "SCREEN_CAPTURE_PERMISSION_RESPONSE",
        t.INIT_WEBRTC_STREAM = "INIT_WEBRTC_STREAM",
        t.WEBRTC_SIGNAL = "WEBRTC_SIGNAL",
        t.WEBRTC_SIGNAL_FROM_OFFSCREEN = "WEBRTC_SIGNAL_FROM_OFFSCREEN",
        t.WEBRTC_STREAM_FROM_OFFSCREEN = "WEBRTC_STREAM_FROM_OFFSCREEN",
        t.START_VIDEO_DISPLAY = "START_VIDEO_DISPLAY",
        t.STOP_VIDEO_DISPLAY = "STOP_VIDEO_DISPLAY",
        t.GET_TOKEN = "GET_TOKEN",
        t.CAST = "CAST",
        t.START_SHARE_STUDENT = "START_SHARE_STUDENT",
        t.STOP_SHARE_STUDENT = "STOP_SHARE_STUDENT",
        t.CANCEL_PENDING_SCREEN_CAPTURE = "CANCEL_PENDING_SCREEN_CAPTURE",
        t.GET_VIDEO_STREAM = "GET_VIDEO_STREAM",
        t.WEBRTC_CONNECTED = "WEBRTC_CONNECTED",
        t.WEBRTC_ERROR = "WEBRTC_ERROR",
        t.WEBRTC_CLOSED = "WEBRTC_CLOSED",
        t.TWILIO_START_SCREEN_SHARE = "TWILIO_START_SCREEN_SHARE",
        t.TWILIO_STOP_SCREEN_SHARE = "TWILIO_STOP_SCREEN_SHARE",
        t.GET_TOKEN_REQUEST = "GET_TOKEN_REQUEST",
        t.SEND_ACCESS_REQUEST = "SEND_ACCESS_REQUEST",
        t.ENSURE_FULLSCREEN = "ENSURE_FULLSCREEN",
        t.ENSURE_FOCUS = "ENSURE_FOCUS",
        t.CAST_TOKEN = "CAST_TOKEN",
        t.CONFERENCE_TOKEN = "CONFERENCE_TOKEN",
        t.GET_CONFERENCE_TOKEN_REQUEST = "GET_CONFERENCE_TOKEN_REQUEST",
        t.GET_ACCESS_REQUEST_SETTING = "GET_ACCESS_REQUEST_SETTING",
        t.GET_STUDENT_LOCATION = "GET_STUDENT_LOCATION",
        t.START_CONFERENCE = "START_CONFERENCE",
        t.STOP_CONFERENCE = "STOP_CONFERENCE",
        t.STOP_VIDEO_STREAM = "STOP_VIDEO_STREAM",
        t.MUTE_UNMUTE_AUDIO = "MUTE_UNMUTE_AUDIO",
        t.MUTE_UNMUTE_VIDEO = "MUTE_UNMUTE_VIDEO",
        t.RAISE_HAND = "RAISE_HAND",
        t.CLOSE_CAST_PAGE = "CLOSE_CAST_PAGE",
        t.MUTE_STUDENTS = "MUTE_STUDENTS",
        t.STUDENT_MUTE_UNMUTE_NOTIFICATION = "STUDENT_MUTE_UNMUTE_NOTIFICATION",
        t.CHECK_FOR_PLAY_BUTTON = "CHECK_FOR_PLAY_BUTTON",
        t.GET_CUSTOMIZATION_SETTINGS = "GET_CUSTOMIZATION_SETTINGS",
        t.STUDENT_DRAW_EVENT = "STUDENT_DRAW_EVENT",
        t.CAST_FORCE_RECONNECT = "CAST_FORCE_RECONNECT",
        t.ADD_TO_BW_LIST_FROM_STUDENT = "ADD_TO_BW_LIST_FROM_STUDENT",
        t.CHECK_STUDENT_PARTICIPATION = "CHECK_STUDENT_PARTICIPATION",
        t.CHECK_CAST_STATUS = "CHECK_CAST_STATUS",
        t.PING_OFFSCREEN = "PING_OFFSCREEN",
        t.HALL_PASS_REQUEST = "HALL_PASS_REQUEST",
        t.HALL_PASS_CLOSE = "HALL_PASS_CLOSE",
        t.HALL_PASS_HISTORY = "HALL_PASS_HISTORY",
        t.HALL_PASS_ACTIVE_DATA = "HALL_PASS_ACTIVE_DATA",
        t.HALL_PASS_END = "HALL_PASS_END",
        t.HALL_PASS_PENDING_REQUESTS = "HALL_PASS_PENDING_REQUESTS",
        t.HALL_PASS_LOCATIONS = "HALL_PASS_LOCATIONS",
        t.HALL_PASS_START = "HALL_PASS_START",
        t.HALL_PASS_STARTED = "HALL_PASS_STARTED",
        t.HALL_PASS_EXTENDED = "HALL_PASS_EXTENDED",
        t.HALL_PASS_DISCARD = "HALL_PASS_DISCARD",
        t.LOCKDOWN_DATA = "LOCKDOWN_DATA",
        t.LOCKDOWN_STOP = "LOCKDOWN_STOP",
        t.GET_FILTERING_RESULT = "GET_FILTERING_RESULT",
        t.AI_CONTENT_CHECK = "AI_CONTENT_CHECK",
        t.SERVICE_WORKER_PING = "SERVICE_WORKER_PING",
        t.SERVICE_WORKER_PONG = "SERVICE_WORKER_PONG",
        t.OFFSCREEN_CLIPBOARD_WRITE = "OFFSCREEN_CLIPBOARD_WRITE",
        t.GET_PAGE_CATEGORY = "GET_PAGE_CATEGORY"
    }(t || (t = {})),
    URL,
    function(t) {
        t.PENALTY = "penalty",
        t.REGULAR = "regular",
        t.CLASS = "class"
    }(e || (e = {})),
    function(t) {
        t.WEB_REQUEST = "webRequest",
        t.WEB_NAVIGATION = "webNavigation",
        t.HISTORY = "history",
        t.FILTER_OPEN_TABS = "filterOpenTabs",
        t.CONTENT_SCRIPT = "contentScript"
    }(n || (n = {})),
    function(t) {
        t.WEB_REQUEST = "webRequest",
        t.WEB_NAVIGATION = "webNavigation",
        t.HISTORY = "history",
        t.FILTER_OPEN_TABS = "filterOpenTabs",
        t.CONTENT_SCRIPT = "contentScript",
        t.WEB_REQUEST_VERBOSE_MODE = "webRequest-verboseMode",
        t.WEB_REQUEST_HANDLE_ON_BEFORE_SEND_HEADERS = "webRequest-handleOnBeforeSendHeaders",
        t.HANDLE_YT_DIRECT_NAVIGATION = "handleYTDirectNavigation"
    }(o || (o = {})),
    function(t) {
        t.ADMIN = "admin",
        t.USER = "user",
        t.PARENT = "parent",
        t.DELEGATE = "delegate",
        t.TEACHER = "teacher"
    }(i || (i = {})),
    function(t) {
        t.JOIN_CLASS_MV3 = "JOIN_CLASS",
        t.DOWNLOAD_CLASS_SETTINGS = "DOWNLOAD_CLASS_SETTINGS",
        t.LICENSE_CHECK_MV3 = "LICENSE_CHECK",
        t.DOWNLOAD_GENERAL_SETTINGS_MV3 = "DOWNLOAD_GENERAL_SETTINGS",
        t.DEVICE_LOCATION_MV3 = "DEVICE_LOCATION",
        t.ON_CONNECT_SOCKET_MV3 = "ON_CONNECT_SOCKET",
        t.EXTENSION_INITIALIZATION_MV3 = "EXTENSION_INITIALIZATION",
        t.CHECK_USER_LICENSE_MV3 = "CHECK_USER_LICENSE",
        t.POLICY_SETTINGS_MV3 = "POLICY_SETTINGS",
        t.DOWNLOAD_PARENT_SETTINGS = "DOWNLOAD_PARENT_SETTINGS",
        t.MEMORY_ERROR = "MEMORY_ERROR",
        t.CLASS_END_MV3 = "CLASS_END",
        t.POLICY_DOWNLOAD = "POLICY_DOWNLOAD",
        t.RELOADING_SLOW_INITIALIZATION = "RELOADING_SLOW_INITIALIZATION",
        t.GET_IP_AND_MAC_ADDRESS = "GET_IP_AND_MAC_ADDRESS",
        t.IP_AND_MAC_ADDRESS_RECEIVED = "IP_AND_MAC_ADDRESS_RECEIVED",
        t.MAP_POLICY_STRUCTURE = "MAP_POLICY_STRUCTURE",
        t.ALL_SETTINGS_DOWNLOADED = "ALL_SETTINGS_DOWNLOADED",
        t.EXTENSION_STARTUP_EXTENSION_LOADED_STARTING_INITIALIZATION = "EXTENSION_STARTUP_EXTENSION_LOADED_STARTING_INITIALIZATION",
        t.SERVICE_WORKER_PING_FAILED = "SERVICE_WORKER_PING_FAILED",
        t.STOP_ASSESSMENT = "STOP_ASSESSMENT",
        t.ASSESSMENT = "ASSESSMENT",
        t.START_CONFERENCE = "START_CONFERENCE",
        t.STOP_CONFERENCE = "STOP_CONFERENCE",
        t.UPDATE_CLASS_POLICY = "UPDATE_CLASS_POLICY",
        t.HEADS_UP_START = "HEADS_UP_START",
        t.HEADS_UP_STOP = "HEADS_UP_STOP",
        t.SHARE_URL = "SHARE_URL",
        t.START_VIDEO_STREAM = "START_VIDEO_STREAM",
        t.STOP_VIDEO_STREAM = "STOP_VIDEO_STREAM",
        t.OFFSCREEN_SOCKET_CONNECTION_TRYING = "OFFSCREEN_SOCKET_CONNECTION_TRYING",
        t.OFFSCREEN_SOCKET_CONNECTION_SUCCESS = "OFFSCREEN_SOCKET_CONNECTION_SUCCESS",
        t.OFFSCREEN_SOCKET_CONNECTION_FAILED = "OFFSCREEN_SOCKET_CONNECTION_FAILED",
        t.OFFSCREEN_SOCKET_CONNECTION_EXISTS = "OFFSCREEN_SOCKET_CONNECTION_EXISTS",
        t.INIT_CLASS_SETTINGS_BY_CLASS_ID_FINISHED = "INIT_CLASS_SETTINGS_BY_CLASS_ID_FINISHED",
        t.INIT_CLASS_SETTINGS_BY_CLASS_ID = "INIT_CLASS_SETTINGS_BY_CLASS_ID",
        t.EXTENSION_INITIALIZATION_MV3_FINISHED = "EXTENSION_INITIALIZATION_MV3_FINISHED",
        t.LOCATION_ERROR = "LOCATION_ERROR"
    }(a || (a = {})),
    function(t) {
        t[t.ALLOW = 0] = "ALLOW",
        t[t.BLOCK = 1] = "BLOCK",
        t[t.WARNING = 2] = "WARNING",
        t[t.EMPTY = -1] = "EMPTY"
    }(r || (r = {})),
    function(t) {
        t.YOUTUBE = "youtube",
        t.YOUTUBE_VIDEO = "youtube-video",
        t.YOUTUBE_SHORTS = "youtube-shorts",
        t.YOUTUBE_SEARCH = "youtube-search",
        t.SEARCH_ENGINE = "searchEngineKeyword",
        t.WEB = "webpage"
    }(s || (s = {})),
    function(t) {
        t.CONTENT_SCRIPT = "contentScript",
        t.SERVICE_WORKER = "serviceWorker",
        t.OFFSCREEN = "offscreen",
        t.BLOCK_PAGE = "blockPage",
        t.ASSESSMENT_PAGE = "assessmentPage",
        t.BEDTIME_PAGE = "bedtimePage",
        t.HEADSUP_PAGE = "headsupPage",
        t.LOCKDOWN_PAGE = "lockdownPage",
        t.ENFORCE_PAGE = "enforcePage",
        t.CHAT_PAGE = "chatPage",
        t.CLASS_JOIN_PAGE = "classJoinPage",
        t.VIDEO_STREAM = "videoStream",
        t.PERMISSION_PAGE = "permissionPage",
        t.CAST_PAGE = "castPage",
        t.CONFERENCE_PAGE = "conferencePage",
        t.CONFERENCE_GRID_PAGE = "conferenceGridPage",
        t.WARNING_PAGE = "warningPage",
        t.HALL_PASS_ACTIVE_PAGE = "hallPassActivePage"
    }(c || (c = {})),
    function(t) {
        t.YT = "yt",
        t.WEB = "webpage",
        t.SEARCH_ENGINE = "searchEngineKeyword",
        t.FLAGGED_KEYWORD = "flaggedKeyword"
    }(l || (l = {})),
    function(t) {
        t.CHROME = "chrome",
        t.WINDOWS = "windows",
        t.SINGAPORE = "singapore"
    }(d || (d = {})),
    function(t) {
        t.LDAP = "ldap",
        t.WINDOWS = "windows",
        t.CHROME = "chrome"
    }(u || (u = {})),
    function(t) {
        t.WEB = "web",
        t.AI = "ai"
    }(m || (m = {}));
    const h = `chrome-extension://${chrome.runtime.id}/blockPage.html`
      , b = `chrome-extension://${chrome.runtime.id}/images/icons/blocked_content/youtube-denied.png`
      , g = `chrome-extension://${chrome.runtime.id}/images/icons/googleGameBlock.png`
      , f = new RegExp(["m\\.youtube\\.com\\/embed\\/[A-Za-z0-9_-]+", "youtubei\\.googleapis\\.com\\/embed\\/[A-Za-z0-9_-]+", "youtube\\.googleapis\\.com\\/embed\\/[A-Za-z0-9_-]+", "youtube-nocookie\\.com\\/embed\\/[A-Za-z0-9_-]+", "youtubeeducation\\.com\\/embed\\/[A-Za-z0-9_-]+", "youtube\\.com\\/watch\\?v=[A-Za-z0-9_-]+", "youtube\\.com\\/embed\\/[A-Za-z0-9_-]+", "youtu\\.be\\/[A-Za-z0-9_-]+", "i\\.ytimg\\.com\\/vi\\/[A-Za-z0-9_-]+"].join("|"),"gim")
      , y = (chrome.runtime.id.toString(),
    ["K1bqOLECS98", "UxHtzcD5w4M", "91kMzHkPr38", "Jk0DlpytLi0", "iOd5r5pfHig"])
      , E = ["*://google.ca/*", "*://google.co.in/*", "*://google.co.th/*", "*://google.co.uk/*", "*://google.com/*", "*://ipv4.google.com/*", "*://ipv6.google.com/*", "*://google.com.mx/*", "*://google.com.tw/*", "*://google.es/*", "*://google.fr/*", "*://google.no/*", "*://google.si/*", "*://google.com/*", "*://bing.com/*", "*://duckduckgo.com/*", "*://yandex.com/*", "*://search.yahoo.com/*", "*://*.search.yahoo.com/*", "*://ecosia.org/*", "*://kiddle.co/*", "*://kidrex.org/*", "*://qwant.com/*"];
    async function v(e) {
        const n = e ?? window.location.href;
        try {
            return !0 === await chrome.runtime.sendMessage({
                type: t.IS_EMBEDDED_ALLOW_HOST,
                payload: {
                    pageHref: n
                },
                docSender: c.CONTENT_SCRIPT,
                docReceiver: c.SERVICE_WORKER
            })
        } catch {
            return !1
        }
    }
    new Set(["docs.google.com", "app.campus.no", "classroom.google.com", "youtube.com", "skole.salaby.no", "vg.no", "skolenmin.cdu.no", "mail.google.com", "app.askiraski.no", "plus.edebe.com", "soraapp.com", "web.kamihq.com", "swp.rooms.thrillshare.com"]);
    const w = ["pauseVideo", "stopVideo", "mute"];
    function S(t) {
        if (t)
            for (const e of w)
                try {
                    t.postMessage(JSON.stringify({
                        event: "command",
                        func: e,
                        args: ""
                    }), "*")
                } catch {}
    }
    function T(t) {
        if (t)
            S(t);
        else {
            S(window);
            for (const t of document.querySelectorAll("iframe"))
                try {
                    S(t.contentWindow)
                } catch {}
        }
    }
    function k(t=document) {
        t.querySelectorAll("video, audio").forEach((t => {
            const e = t;
            try {
                e.pause(),
                e.muted = !0,
                e.volume = 0,
                e.setAttribute("muted", ""),
                "VIDEO" === e.tagName && (e.removeAttribute("src"),
                e.load?.())
            } catch {}
        }
        ))
    }
    function C(t=4e3) {
        const e = () => {
            k(),
            T()
        }
        ;
        e();
        const n = window.setInterval(e, 150);
        window.setTimeout(( () => window.clearInterval(n)), t)
    }
    class _ {
        constructor(t, e="#78909C") {
            this.featureName = t,
            this.color = e
        }
        info(t, ...e) {
            console.log(`%cBlocksi%c%c${this.featureName}`, "background-color: #00AEEF; color: white; padding: 2px 6px; border-radius: 4px 0 0 4px; font-weight: bold;", "", `background-color: ${this.color}; color: white; padding: 2px 6px; border-radius: 0 4px 4px 0; font-weight: bold; margin-left: 1px;`, t, ...e)
        }
        warn(t, ...e) {
            console.warn(`%cBlocksi%c%c${this.featureName}`, "background-color: #00AEEF; color: white; padding: 2px 6px; border-radius: 4px 0 0 4px; font-weight: bold;", "", "background-color: #F5A623; color: white; padding: 2px 6px; border-radius: 0 4px 4px 0; font-weight: bold; margin-left: 1px;", t, ...e)
        }
        error(t, ...e) {
            console.error(`%cBlocksi%c%c${this.featureName}`, "background-color: #00AEEF; color: white; padding: 2px 6px; border-radius: 4px 0 0 4px; font-weight: bold;", "", "background-color: #D0021B; color: white; padding: 2px 6px; border-radius: 0 4px 4px 0; font-weight: bold; margin-left: 1px;", t, ...e)
        }
        debug(t, ...e) {
            console.log(`%cBlocksi%c%c${this.featureName} Debug`, "background-color: #00AEEF; color: white; padding: 2px 6px; border-radius: 4px 0 0 4px; font-weight: bold;", "", "background-color: #888888; color: white; padding: 2px 6px; border-radius: 0 4px 4px 0; font-weight: bold; margin-left: 1px;", t, ...e)
        }
    }
    const A = (t, e) => new _(t,e)
      , I = (A("Blocksi"),
    A("YouTube", "#EC407A"))
      , R = new Map
      , N = new Map;
    let x = 0
      , O = !1;
    const L = "data-blocksi-restorable";
    function D(t, e, n) {
        t.setAttribute(L, "true");
        const o = t;
        o.__blocksiOriginal = e,
        o.__blocksiOriginalSrc = n ?? (e instanceof HTMLIFrameElement ? e.getAttribute("src") : null)
    }
    function P() {
        document.querySelectorAll(`[${L}]`).forEach((t => {
            const e = t
              , n = e.__blocksiOriginal;
            n && t.parentNode ? (n instanceof HTMLIFrameElement && (n.removeAttribute("data-blocksi-processed"),
            n.removeAttribute("data-blocksi-src"),
            e.__blocksiOriginalSrc && n.setAttribute("src", e.__blocksiOriginalSrc)),
            t.parentNode.replaceChild(n, t)) : t.remove()
        }
        ))
    }
    function M(t) {
        try {
            t.pause(),
            t.muted = !0,
            t.volume = 0,
            t.setAttribute("muted", ""),
            "VIDEO" === t.tagName && (t.style.display = "none")
        } catch {}
    }
    function q(t) {
        const e = [t];
        let n = t.parentElement;
        for (let t = 0; t < 4 && n; t++)
            e.push(n),
            n = n.parentElement;
        for (const t of e)
            t instanceof HTMLMediaElement && M(t),
            t.querySelectorAll("video, audio").forEach((t => {
                M(t)
            }
            ))
    }
    function B(t) {
        !function(t) {
            try {
                T(t.contentWindow)
            } catch {}
            try {
                t.src = "about:blank"
            } catch {}
            try {
                t.removeAttribute("src")
            } catch {}
        }(t),
        q(t)
    }
    const F = 'iframe[src*="youtube.com"], iframe[src*="youtube-nocookie.com"], iframe[src*="youtubeeducation.com"], iframe[src*="youtu.be"], iframe[src*="youtube.googleapis.com"]'
      , H = ["data-blocksi-shorts-listener", "data-blocksi-sidebar-listener", "data-blocksi-sidebar-shorts-listener"]
      , $ = t => {
        try {
            if (!t || "string" != typeof t)
                return !1;
            if (!(t = t.trim()))
                return !1;
            if (t.startsWith("//") && (t = t.substring(2)),
            !t.startsWith("http://") && !t.startsWith("https://")) {
                const e = t.indexOf("/");
                if (!(e > 0 ? t.substring(0, e) : t).includes("."))
                    return !1;
                t = `https://${t}`
            }
            const e = new URL(t);
            if (!(e.hostname.includes("youtube.com") || e.hostname.includes("gaming.youtube.com") || e.hostname.includes("youtube-nocookie.com") || "youtubeeducation.com" === e.hostname || e.hostname.endsWith(".youtubeeducation.com") || e.hostname.includes("youtube.googleapis.com") || e.hostname.includes("youtu.be") || e.hostname.includes("i.ytimg.com")))
                return !1;
            if (e.hostname.includes("i.ytimg.com"))
                return e.pathname.split("/")[2];
            const n = e.pathname.split("/");
            if ("embed" === n[1] && n[2])
                return n[2];
            if (!e.search)
                return !1;
            if ("embedded" === e.searchParams.get("el"))
                return !1;
            let o = e.searchParams.get("v");
            return o || (o = e.searchParams.get("video_id"),
            o || !1)
        } catch {
            return !1
        }
    }
    ;
    function W(t, e) {
        if (!e)
            return t;
        try {
            const n = new URL(z(e))
              , o = n.hostname.toLowerCase().replace(/^www\./, "");
            return `${t}::${n.protocol}//${o}${n.pathname}`
        } catch {
            return `${t}::${z(e).split(/[?#]/)[0].replace("://www.", "://")}`
        }
    }
    async function U(e) {
        const n = x
          , o = e.map((t => t.id))
          , i = {};
        for (const t of e)
            t.sourceUrl && (i[t.id] = t.sourceUrl);
        const a = Object.keys(i).length > 0 ? {
            videoIds: o,
            videoSources: i,
            parentPageHref: window.location.href
        } : {
            videoIds: o,
            parentPageHref: window.location.href
        }
          , r = {
            type: t.YT_CHECK_VIDEOS,
            payload: a,
            docSender: c.CONTENT_SCRIPT,
            docReceiver: c.SERVICE_WORKER
        };
        try {
            const t = await chrome.runtime.sendMessage(r)
              , o = new Set(t ? t.map((t => t.vidId)) : []);
            if (n === x)
                for (const t of e)
                    R.set(t.cacheKey, o.has(t.id));
            return o
        } catch {
            return new Set
        } finally {
            if (n === x)
                for (const t of e)
                    N.delete(t.cacheKey)
        }
    }
    async function G(t, e) {
        if (!t || 0 === t.length)
            return [];
        const n = t.filter((t => !y.includes(t)));
        if (0 === n.length)
            return [];
        const o = new Set
          , i = []
          , a = []
          , r = new Set;
        for (const t of n) {
            const n = e?.[t]
              , s = W(t, n);
            if (r.has(s))
                continue;
            if (r.add(s),
            R.has(s)) {
                R.get(s) && o.add(t);
                continue
            }
            const c = N.get(s);
            c ? i.push({
                id: t,
                promise: c
            }) : a.push({
                id: t,
                cacheKey: s,
                sourceUrl: n
            })
        }
        if (a.length > 0) {
            const t = [];
            for (const e of a) {
                let n = t.find((t => !t.some((t => t.id === e.id))));
                n || (n = [],
                t.push(n)),
                n.push(e)
            }
            for (const e of t) {
                const t = U(e);
                for (const n of e) {
                    const e = t.then((t => t.has(n.id)));
                    N.set(n.cacheKey, e),
                    i.push({
                        id: n.id,
                        promise: e
                    })
                }
            }
        }
        return i.length > 0 && (await Promise.all(i.map((t => t.promise)))).forEach(( (t, e) => {
            t && o.add(i[e].id)
        }
        )),
        Array.from(o)
    }
    function K() {
        const t = document.createElement("img");
        return t.src = b,
        t.alt = "YouTube video blocked",
        t.style.width = "100%",
        t.style.maxWidth = "560px",
        t.style.height = "auto",
        t.style.display = "block",
        t.style.margin = "0 auto",
        t.style.position = "relative",
        t.style.zIndex = "9999",
        V(t),
        t
    }
    function V(t, e) {
        const n = e?.allowTextSelectionSelector;
        ["dblclick", "contextmenu", "mousedown", "mouseup", "mouseover", "mouseout", "mouseenter", "mouseleave", "mousemove", "pointerdown", "pointerup", "pointermove", "touchstart", "touchend", "touchmove", "keydown", "keyup", "keypress"].forEach((e => {
            t.addEventListener(e, (t => {
                if (!(n && t.target instanceof Element && t.target.closest(n)))
                    return t.stopPropagation(),
                    t.preventDefault(),
                    !1
            }
            ), {
                capture: !0
            })
        }
        )),
        t instanceof HTMLElement && (t.style.pointerEvents = "auto",
        t.style.touchAction = "none",
        t.style.userSelect = "none",
        t.style.cursor = "default")
    }
    function Y(t, e) {
        for (let n = 0; n < t.attributes.length; n++) {
            const o = t.attributes[n].value;
            for (const n of e)
                if (o.includes(n)) {
                    j(t),
                    V(t);
                    break
                }
        }
    }
    function j(t) {
        const e = K();
        try {
            t.querySelectorAll("video, img, iframe").forEach((t => {
                let n, o = null;
                if (t instanceof HTMLMediaElement && M(t),
                "IFRAME" === t.tagName) {
                    const e = t;
                    o = e.getAttribute("src"),
                    B(e);
                    const i = X(e)
                      , a = o || window.location.href;
                    if (J(e)) {
                        if (n = Q(i.width, i.height),
                        t.parentNode) {
                            const e = t.parentNode;
                            e && e.nodeType === Node.ELEMENT_NODE && Z(n, e)
                        }
                    } else
                        n = Et(i.width, i.height, a)
                } else
                    n = e.cloneNode(!0),
                    V(n);
                t.parentNode?.replaceChild(n, t),
                "IFRAME" === t.tagName && D(n, t, o)
            }
            ))
        } catch (t) {
            console.error("Error replacing media with blocked image:", t)
        }
        try {
            if ("VIDEO" === t.tagName || "IMG" === t.tagName || "IFRAME" === t.tagName) {
                let n, o = null;
                if (t instanceof HTMLMediaElement && M(t),
                "IFRAME" === t.tagName) {
                    const e = t;
                    o = e.getAttribute("src"),
                    B(e);
                    const i = X(e)
                      , a = ft(t);
                    if (J(e)) {
                        if (n = Q(i.width, i.height),
                        t.parentNode) {
                            const e = t.parentNode;
                            e && e.nodeType === Node.ELEMENT_NODE && Z(n, e)
                        }
                    } else
                        n = Et(i.width, i.height, a)
                } else
                    n = e;
                t.parentNode?.replaceChild(n, t),
                "IFRAME" === t.tagName && D(n, t, o)
            }
        } catch (t) {
            console.error("Error replacing media with blocked image:", t)
        }
    }
    function z(t) {
        const e = t.trim();
        return e.startsWith("http://") || e.startsWith("https://") ? e : `https://${e.replace(/^\/\//, "")}`
    }
    function X(t) {
        const e = t.getBoundingClientRect();
        if (e.width > 10 && e.height > 10)
            return {
                width: `${e.width}px`,
                height: `${e.height}px`
            };
        let n = t.style.width
          , o = t.style.height;
        return !n || "1px" !== n && "0px" !== n || (n = ""),
        !o || "1px" !== o && "0px" !== o || (o = ""),
        n = n || t.getAttribute("width") || "560",
        o = o || t.getAttribute("height") || "315",
        {
            width: n.includes("px") ? n : `${n}px`,
            height: o.includes("px") ? o : `${o}px`
        }
    }
    function Q(t, e) {
        const n = document.createElement("div");
        n.className = "blocksi-responsive-overlay",
        n.setAttribute("data-blocksi-processed", "true");
        const o = document.createElement("img");
        o.src = b,
        o.alt = "YouTube video blocked",
        o.style.width = "100%",
        o.style.height = "100%",
        o.style.objectFit = "fill",
        o.style.display = "block",
        n.appendChild(o),
        n.style.width = t,
        n.style.height = e,
        n.style.position = "relative",
        n.style.display = "block",
        n.style.backgroundColor = "#000",
        n.style.margin = "0",
        n.style.padding = "0",
        n.style.border = "none",
        n.style.zIndex = "9999";
        const i = window.location.hostname;
        return (i.includes("hubblecontent.osi.office.net") || i.includes("cdn.hubblecontent.osi.office.net")) && (n.style.marginLeft = "181px"),
        V(n),
        n
    }
    function J(t) {
        const e = window.location.hostname;
        return !(e.includes("hubblecontent.osi.office.net") || e.includes("cdn.hubblecontent.osi.office.net")) && (e.includes("office") || e.includes("powerpoint") || window.location.href.includes("powerpoint") || null !== t?.closest('[class*="office"], [class*="powerpoint"]'))
    }
    function Z(t, e) {
        if (!window.ResizeObserver)
            return;
        const n = new ResizeObserver((e => {
            for (const n of e) {
                const {width: e, height: o} = n.contentRect;
                e > 0 && o > 0 && (t.style.width = `${e}px`,
                t.style.height = `${o}px`)
            }
        }
        ));
        n.observe(e),
        t.__resizeObserver = n
    }
    function tt(t) {
        t.setAttribute("data-blocksi-processed", "true");
        const e = t.getAttribute("src");
        T(t.contentWindow),
        B(t);
        const n = X(t)
          , o = e || window.location.href;
        let i;
        if (J(t) && t.parentNode) {
            i = Q(n.width, n.height);
            const o = t.parentNode;
            o && o.nodeType === Node.ELEMENT_NODE && Z(i, o),
            t.parentNode.replaceChild(i, t),
            D(i, t, e)
        } else
            i = Et(n.width, n.height, o),
            t.parentNode && (t.parentNode.replaceChild(i, t),
            D(i, t, e));
        q(i)
    }
    async function et(t) {
        if (await v())
            return void P();
        const e = t.getAttribute("src");
        if (!e)
            return;
        if (t.getAttribute("data-blocksi-src") === e)
            return;
        t.removeAttribute("data-blocksi-yt-allowed");
        let n = $(e);
        if (!n)
            try {
                n = new URL(z(e)).searchParams.get("videoId") || ""
            } catch {}
        if (!n)
            return t.setAttribute("data-blocksi-processed", "true"),
            void t.setAttribute("data-blocksi-src", e);
        try {
            (await G([n], {
                [n]: e
            })).includes(n) ? tt(t) : (t.setAttribute("data-blocksi-processed", "true"),
            t.setAttribute("data-blocksi-src", e),
            t.setAttribute("data-blocksi-yt-allowed", "true"))
        } catch {
            t.setAttribute("data-blocksi-processed", "true"),
            t.setAttribute("data-blocksi-src", e)
        }
    }
    let nt = !1
      , ot = !1
      , it = !1;
    function at(t) {
        const e = ['iframe[src*="/localpresent"]', 'iframe[src*="/presentation/"]', 'iframe[src*="/present"]', 'iframe[src*="docs.google.com/presentation"]', 'iframe[src*="powerpoint"]', 'iframe[src*="office.com"]', 'iframe[title*="PowerPoint"]', 'iframe[title*="Office"]'];
        for (const n of e) {
            const e = document.querySelectorAll(n);
            for (const n of e)
                try {
                    const e = n.contentDocument || n.contentWindow?.document;
                    if (e) {
                        const n = e.querySelectorAll(F);
                        for (const e of n) {
                            if (e.hasAttribute("data-blocksi-yt-allowed"))
                                continue;
                            const n = e.getAttribute("src");
                            if (n)
                                if (n.includes("youtubeeducation.com"))
                                    et(e);
                                else
                                    for (const o of t)
                                        if (n.includes(o)) {
                                            tt(e);
                                            break
                                        }
                        }
                    }
                } catch {}
        }
    }
    async function rt() {
        if (await v())
            return void P();
        if (window.location.pathname.startsWith("/embed/") && $(window.location.href))
            return void await async function() {
                if (document.referrer && await v(document.referrer))
                    return;
                if (!window.location.pathname.startsWith("/embed/"))
                    return;
                if (it || document.body?.hasAttribute("data-blocksi-embed-blocked"))
                    return;
                const t = $(window.location.href);
                if (t && (await G([t], {
                    [t]: window.location.href
                })).includes(t)) {
                    it = !0;
                    try {
                        if (C(),
                        !document.body)
                            return;
                        document.body.setAttribute("data-blocksi-embed-blocked", "true");
                        const t = Et("100%", "100%", window.location.href);
                        document.documentElement.style.margin = "0",
                        document.documentElement.style.padding = "0",
                        document.documentElement.style.width = "100%",
                        document.documentElement.style.height = "100%",
                        document.body.style.margin = "0",
                        document.body.style.padding = "0",
                        document.body.style.width = "100%",
                        document.body.style.height = "100%",
                        k(),
                        document.body.innerHTML = "",
                        document.body.appendChild(t),
                        C()
                    } finally {
                        it = !1
                    }
                }
            }();
        const t = window.location.hostname;
        if (t.includes("youtube.com") || t.includes("youtube-nocookie.com"))
            return;
        if (O)
            return;
        const e = window.top !== window.self
          , n = window.location.pathname.includes("/localpresent") || window.location.pathname.includes("/present") || window.location.pathname.includes("/presentation/")
          , o = t.includes("officeapps.live.com") || t.includes("office.com") || t.includes("office365.com") || t.includes("hubblecontent.osi.office.net") || t.includes("sharepoint.com")
          , i = t.includes("classroom.google.com")
          , a = t.includes("docs.google.com") && window.location.pathname.includes("/presentation/")
          , r = t.includes("hubblecontent.osi.office.net") || t.includes("cdn.hubblecontent.osi.office.net");
        if (!e || n || o || a || i) {
            if (r && !ot) {
                ot = !0;
                const t = () => {
                    document.querySelectorAll('iframe[src*="youtube.com"]:not([data-blocksi-processed])').forEach((t => et(t)))
                }
                ;
                t();
                const e = setInterval(t, 500);
                setTimeout(( () => clearInterval(e)), 3e4)
            }
            if ((i || a || n) && !nt) {
                nt = !0;
                const t = () => {
                    document.querySelectorAll(F).forEach((t => et(t)))
                }
                ;
                t(),
                setInterval(t, 500);
                const e = new MutationObserver((e => {
                    e.some((t => {
                        if ("childList" === t.type)
                            return Array.from(t.addedNodes).some((t => {
                                if (t.nodeType === Node.ELEMENT_NODE) {
                                    const e = t;
                                    return "IFRAME" === e.tagName || !!e.querySelector("iframe")
                                }
                                return !1
                            }
                            ));
                        if ("attributes" === t.type && "src" === t.attributeName) {
                            const e = t.target;
                            if ("IFRAME" === e.tagName) {
                                const t = e.getAttribute("src");
                                if (t && $(t))
                                    return !0
                            }
                        }
                        return !1
                    }
                    )) && t()
                }
                ))
                  , n = () => {
                    document.body && e.observe(document.body, {
                        childList: !0,
                        subtree: !0,
                        attributes: !0,
                        attributeFilter: ["src"]
                    })
                }
                ;
                n(),
                document.body || document.addEventListener("DOMContentLoaded", n, {
                    once: !0
                })
            }
            O = !0;
            try {
                const {videoIds: t, videoSources: n} = function() {
                    const t = {}
                      , e = Array.from(document.documentElement.outerHTML.matchAll(f));
                    for (const n of e) {
                        const e = n[0] && $(n[0]);
                        e && (t[e] && !t[e].includes("i.ytimg.com") || (t[e] = z(n[0])))
                    }
                    for (const e of document.querySelectorAll("iframe")) {
                        const n = e.getAttribute("src")
                          , o = n && $(n);
                        o && n && (t[o] = z(n))
                    }
                    return {
                        videoIds: Object.keys(t),
                        videoSources: t
                    }
                }()
                  , o = document.querySelectorAll("iframe:not([data-blocksi-processed])");
                for (const t of o)
                    await et(t);
                if (0 === t.length)
                    return;
                const i = await G(t, n);
                if (i.length > 0) {
                    !function(t) {
                        const e = document.querySelectorAll("img, video, iframe");
                        for (let n = 0; n < e.length; n++) {
                            const o = e[n];
                            if (o.hasAttribute("data-blocksi-yt-allowed"))
                                continue;
                            const i = o.getAttribute("src")
                              , a = o.getAttribute("href");
                            for (const e of t)
                                if (i && i.includes(e) || a && a.includes(e)) {
                                    let t;
                                    if (o instanceof HTMLMediaElement && M(o),
                                    "IFRAME" === o.tagName) {
                                        const e = o;
                                        B(e);
                                        const n = X(e)
                                          , i = e.getAttribute("src") || window.location.href;
                                        if (J(e)) {
                                            if (t = Q(n.width, n.height),
                                            o.parentNode) {
                                                const e = o.parentNode;
                                                e && e.nodeType === Node.ELEMENT_NODE && Z(t, e)
                                            }
                                        } else
                                            t = Et(n.width, n.height, i)
                                    } else
                                        t = K();
                                    o.parentNode && o.parentNode.replaceChild(t, o);
                                    break
                                }
                        }
                    }(i),
                    function(t) {
                        const e = document.querySelectorAll("iframe");
                        for (const n of e) {
                            const e = n.getAttribute("src");
                            if (e && !n.hasAttribute("data-blocksi-processed"))
                                for (const o of t)
                                    if (e.includes(o)) {
                                        tt(n);
                                        break
                                    }
                        }
                    }(i);
                    const t = document.querySelectorAll('a[href*="youtube.com"], img[src*="youtube.com"], video[src*="youtube.com"], iframe[src*="youtube.com"]');
                    for (const e of t)
                        Y(e, i);
                    e || at(i)
                }
                r || setTimeout((async () => {
                    const t = document.querySelectorAll("iframe:not([data-blocksi-processed])");
                    for (const e of t)
                        e.getAttribute("src") && await et(e);
                    !e && i.length > 0 && at(i)
                }
                ), 1e3)
            } catch (t) {
                I.error("Error during YouTube video processing:", t)
            } finally {
                O = !1
            }
        }
    }
    async function st() {
        x++,
        R.clear(),
        N.clear(),
        O = !1,
        document.querySelectorAll(F).forEach((t => {
            t.removeAttribute("data-blocksi-processed"),
            t.removeAttribute("data-blocksi-src"),
            t.removeAttribute("data-blocksi-yt-allowed")
        }
        )),
        window.location.hostname.includes("youtube.com") ? (ut(),
        document.querySelectorAll(H.map((t => `[${t}]`)).join(",")).forEach((t => H.forEach((e => t.removeAttribute(e))))),
        bt(),
        (window.location.pathname.startsWith("/watch") || window.location.pathname.startsWith("/shorts")) && St()) : await rt()
    }
    async function ct(t) {
        return (await G([t])).includes(t)
    }
    function lt(t) {
        const e = ["a#thumbnail", 'a[href*="/watch?v="]', 'a[href*="/shorts/"]', "ytd-thumbnail a", "ytd-video-renderer a", "ytd-compact-video-renderer a", "ytd-rich-item-renderer a", "yt-thumbnail-view-model a", ".yt-lockup-view-model-wiz__content-image", "a.yt-lockup-view-model-wiz__content-image", "a.yt-lockup-view-model__content-image"];
        for (const n of e) {
            const e = t.querySelector(n);
            if (e && e.href)
                try {
                    const t = new URL(e.href,window.location.origin)
                      , n = t.searchParams.get("v");
                    if (n)
                        return n;
                    if (t.pathname.startsWith("/shorts/")) {
                        const e = t.pathname.split("/");
                        if (e.length >= 2)
                            return e[2]
                    }
                } catch (t) {
                    I.warn("Error parsing URL:", e.href, t)
                }
        }
        const n = t.closest("ytd-rich-item-renderer, ytd-reel-item-renderer");
        if (n && n !== t) {
            const t = n.querySelector('a[href*="/watch?v="], a[href*="/shorts/"]');
            if (t && t.href)
                try {
                    const e = new URL(t.href,window.location.origin)
                      , n = e.searchParams.get("v");
                    if (n)
                        return n;
                    if (e.pathname.startsWith("/shorts/")) {
                        const t = e.pathname.split("/");
                        if (t.length >= 3)
                            return t[2]
                    }
                } catch (e) {
                    I.warn("Error parsing parent URL:", t.href, e)
                }
        }
        if ("mouseover-overlay" === t.id) {
            const e = t.closest("ytd-video-renderer, ytd-compact-video-renderer, ytd-rich-item-renderer");
            if (e) {
                const t = e.getAttribute("data-video-id") || e.querySelector("[data-video-id]")?.getAttribute("data-video-id");
                if (t)
                    return t;
                const n = e.querySelector('a[href*="/watch?v="], a[href*="/shorts/"]');
                if (n && n.href)
                    try {
                        const t = new URL(n.href)
                          , e = t.searchParams.get("v");
                        if (e)
                            return e;
                        if (t.pathname.startsWith("/shorts/")) {
                            const e = t.pathname.split("/");
                            if (e.length >= 2)
                                return e[2]
                        }
                    } catch (t) {
                        I.warn("Error parsing parent link URL:", n.href, t)
                    }
            }
        }
        const o = t.closest("ytd-video-renderer, ytd-compact-video-renderer, ytd-rich-item-renderer, ytd-reel-item-renderer, ytm-shorts-lockup-view-model-v2, ytm-shorts-lockup-view-model");
        if (o) {
            const t = o.getAttribute("data-video-id") || o.querySelector("[data-video-id]")?.getAttribute("data-video-id");
            if (t)
                return t;
            const e = o.querySelector('a[href*="/shorts/"]');
            if (e && e.href)
                try {
                    const t = new URL(e.href,window.location.origin);
                    if (t.pathname.startsWith("/shorts/")) {
                        const e = t.pathname.split("/");
                        if (e.length >= 3)
                            return e[2]
                    }
                } catch (t) {}
        }
        return null
    }
    function dt() {
        return window.location.hostname.includes("youtube.com")
    }
    function ut() {
        document.querySelectorAll("ytd-video-renderer, ytd-rich-item-renderer, ytd-compact-video-renderer").forEach((t => {
            const e = t;
            e.removeAttribute("data-video-id"),
            e.removeAttribute("data-blocksi-blocked"),
            e.removeAttribute("data-blocksi-listener"),
            e.style.pointerEvents = "",
            e.blocksiHoverHandler && (e.removeEventListener("mouseenter", e.blocksiHoverHandler, {
                capture: !0
            }),
            delete e.blocksiHoverHandler)
        }
        ))
    }
    let mt = !1
      , pt = !1
      , ht = !1;
    function bt() {
        if (!dt())
            return;
        vt(),
        pt || (pt = !0,
        window.addEventListener("yt-navigate-finish", ( () => {
            vt()
        }
        )));
        const t = document.querySelector("#chips");
        if (t && !ht) {
            ht = !0;
            const e = t.querySelector("yt-chip-cloud-chip-renderer[selected]");
            !function(t, e) {
                let n = null
                  , o = e;
                t.addEventListener("click", (e => {
                    e.target.closest("yt-chip-cloud-chip-renderer") && (document.querySelectorAll(".blocksi-denied-overlay").forEach((t => t.remove())),
                    n && clearTimeout(n),
                    n = setTimeout(( () => {
                        const e = t.querySelector("yt-chip-cloud-chip-renderer[selected]")
                          , n = e?.textContent?.trim() ?? "";
                        o = function(t, e) {
                            return t && t !== e ? (ut(),
                            setTimeout(( () => {
                                vt()
                            }
                            ), 1e3),
                            t) : e
                        }(n, o)
                    }
                    ), 1e3))
                }
                ), !0)
            }(t, e?.textContent?.trim() || null)
        }
        !function() {
            if (mt)
                return;
            mt = !0;
            let t = null;
            const e = new MutationObserver((e => {
                e.some((t => "childList" === t.type && t.addedNodes.length > 0 && Array.from(t.addedNodes).some((t => t.nodeType === Node.ELEMENT_NODE && function(t) {
                    const e = "ytd-video-renderer, ytd-rich-item-renderer, ytd-compact-video-renderer, ytd-reel-item-renderer, ytm-shorts-lockup-view-model-v2, ytm-shorts-lockup-view-model, yt-lockup-view-model";
                    return t.matches?.(e) || !!t.querySelector(e)
                }(t))))) && (vt(),
                t && clearTimeout(t),
                t = setTimeout(( () => {
                    vt()
                }
                ), 150))
            }
            ))
              , n = document.querySelector("#contents, ytd-rich-grid-renderer, ytd-section-list-renderer");
            n && e.observe(n, {
                childList: !0,
                subtree: !0
            })
        }()
    }
    function gt(t) {
        if ("YT-LOCKUP-VIEW-MODEL" === t.tagName) {
            const e = t.querySelector(".yt-lockup-view-model");
            if (e instanceof HTMLElement)
                return e
        }
        return t
    }
    function ft(t) {
        const e = t.getAttribute("src");
        if (e)
            return e;
        const n = t.querySelector("a[href]");
        if (n?.href)
            return n.href;
        const o = t.querySelector("[src]")
          , i = o?.getAttribute?.("src");
        return i || window.location.href
    }
    function yt(e) {
        const n = document.createElement("div");
        n.className = "blocksi-copyable-caption";
        const o = document.createElement("span");
        return o.textContent = e,
        o.style.cssText = "\n        display: inline-block;\n        vertical-align: bottom;\n        max-width: 50%;\n        overflow: hidden;\n        text-overflow: ellipsis;\n        white-space: nowrap;\n        text-decoration: underline;\n    ",
        n.appendChild(document.createTextNode("This content is unavailable. ")),
        n.appendChild(o),
        n.appendChild(document.createTextNode(" is currently blocked by your administrator.")),
        n.title = "Click to copy the full URL",
        n.style.cssText = "\n        position:absolute;\n        left:50%;\n        bottom:8px;\n        transform:translateX(-50%);\n        width:92%;\n        text-align:center;\n        color:#607AEB;\n        font-size:14px;\n        font-weight:700;\n        font-family:'Poppins Semi Bold', sans-serif;\n        line-height:1.25;\n        z-index:10001;\n        pointer-events:auto;\n        user-select:none;\n        cursor:pointer;\n        word-break:normal;\n        overflow-wrap:anywhere;\n        white-space:normal;\n    ",
        n.addEventListener("click", (o => {
            console.log("[BLOCKSI YT HANDLER] Caption clicked, attempting to copy URL to clipboard:", e),
            o.stopPropagation();
            try {
                const o = {
                    type: t.OFFSCREEN_CLIPBOARD_WRITE,
                    payload: {
                        clipboardContent: e
                    },
                    docSender: c.CONTENT_SCRIPT,
                    docReceiver: c.OFFSCREEN
                };
                chrome.runtime.sendMessage(o);
                const i = Array.from(n.childNodes);
                n.textContent = "URL copied to clipboard!",
                setTimeout(( () => {
                    n.textContent = "",
                    i.forEach((t => n.appendChild(t)))
                }
                ), 2e3)
            } catch (t) {
                console.error("[BLOCKSI YT HANDLER] Error sending copy to clipboard message:", t)
            }
        }
        )),
        n
    }
    function Et(t, e, n) {
        const o = document.createElement("div");
        o.style.cssText = `\n        position:relative;\n        width:${t};\n        height:${e};\n        display:block;\n        z-index:9999;\n        background:#d9dbe8;\n    `;
        const i = function(t, e) {
            const n = K();
            n.style.width = t,
            n.style.height = e,
            n.style.maxWidth = "none",
            n.style.margin = "0";
            const o = window.location.hostname;
            return (o.includes("hubblecontent.osi.office.net") || o.includes("cdn.hubblecontent.osi.office.net")) && (n.style.marginLeft = "181px"),
            n
        }(t, e);
        i.style.width = "100%",
        i.style.height = "100%",
        i.style.objectFit = "fill",
        i.style.margin = "0";
        const a = yt(n);
        return o.appendChild(i),
        o.appendChild(a),
        V(o, {
            allowTextSelectionSelector: ".blocksi-copyable-caption"
        }),
        o
    }
    function vt() {
        document.querySelectorAll("ytd-video-renderer, ytd-rich-item-renderer, ytd-compact-video-renderer, yt-lockup-view-model").forEach((t => function(t) {
            if (t.hasAttribute("data-blocksi-listener"))
                return;
            let e = null;
            if ("YT-LOCKUP-VIEW-MODEL" === t.tagName)
                e = lt(t);
            else {
                const n = t.querySelector("yt-thumbnail-view-model, ytd-thumbnail, .yt-thumbnail-view-model");
                if (!n)
                    return;
                e = lt(n)
            }
            e && (t.setAttribute("data-blocksi-listener", "true"),
            function(t, e) {
                ct(e).then((n => {
                    t.setAttribute("data-video-id", e),
                    t.setAttribute("data-blocksi-blocked", n.toString()),
                    n ? function(t) {
                        const e = gt(t);
                        e.querySelectorAll("video").forEach((t => {
                            t.pause?.(),
                            t.style.display = "none"
                        }
                        )),
                        e.style.pointerEvents = "none",
                        e !== t && (t.style.pointerEvents = "none"),
                        wt(e)
                    }(t) : function(t) {
                        t.blocksiHoverHandler && (t.removeEventListener("mouseenter", t.blocksiHoverHandler, {
                            capture: !0
                        }),
                        delete t.blocksiHoverHandler);
                        const e = gt(t)
                          , n = e.querySelector(".blocksi-denied-overlay");
                        n && n.remove(),
                        e.querySelectorAll("video").forEach((t => {
                            t.style.display = ""
                        }
                        )),
                        e.style.pointerEvents = "",
                        e !== t && (t.style.pointerEvents = ""),
                        t.removeAttribute("data-blocksi-blocked"),
                        t.removeAttribute("data-blocksi-listener")
                    }(t)
                }
                )).catch(( () => {}
                ))
            }(t, e))
        }(t))),
        function() {
            const t = ['ytd-rich-item-renderer:has(a[href*="/shorts/"])', "ytd-reel-item-renderer", "ytm-shorts-lockup-view-model-v2", "ytm-shorts-lockup-view-model", "ytd-video-renderer:has(.badge-shape-wiz__text)", "reel-item-renderer", 'ytd-grid-video-renderer:has(a[href*="/shorts/"])'];
            for (const e of t)
                try {
                    document.querySelectorAll(e).forEach((t => {
                        const e = t;
                        if (e.hasAttribute("data-blocksi-shorts-listener"))
                            return;
                        const n = lt(e);
                        n && (e.setAttribute("data-blocksi-shorts-listener", "true"),
                        ct(n).then((t => {
                            t && wt(e, !1)
                        }
                        )).catch(( () => {}
                        )))
                    }
                    ))
                } catch (t) {}
            const e = Array.from(document.querySelectorAll(".badge-shape-wiz__text")).filter((t => "SHORTS" === t.textContent?.trim()));
            for (const t of e) {
                let e = t
                  , n = 0;
                for (; e && n < 10; ) {
                    if ("YTD-VIDEO-RENDERER" === e.tagName || "YTD-RICH-ITEM-RENDERER" === e.tagName) {
                        const t = e;
                        if (t.hasAttribute("data-blocksi-shorts-listener"))
                            break;
                        const n = lt(t);
                        n && (t.setAttribute("data-blocksi-shorts-listener", "true"),
                        ct(n).then((e => {
                            e && wt(t, !1)
                        }
                        )).catch(( () => {}
                        )));
                        break
                    }
                    e = e.parentElement,
                    n++
                }
            }
        }()
    }
    function wt(t, e=!1) {
        const n = gt(t);
        if (n.querySelector(".blocksi-denied-overlay"))
            return;
        n.querySelectorAll("video").forEach((t => {
            t.pause?.(),
            t.style.display = "none"
        }
        ));
        let o = "";
        try {
            o = e ? chrome.runtime.getURL("images/icons/yt-sidebar.png") : window.location.pathname.startsWith("/results") ? chrome.runtime.getURL("images/icons/yt-results.png") : chrome.runtime.getURL("images/icons/yt-start.png")
        } catch (t) {}
        const i = document.createElement("div");
        i.className = "blocksi-denied-overlay",
        i.style.cssText = `\n        position: absolute;\n        top: 0; left: 0;\n        width: 100%; height: 100%;\n        background: url('${o}') center center no-repeat;\n        background-size: contain;\n        background-color: rgb(217, 219, 232);\n        display: flex;\n        align-items: center;\n        justify-content: center;\n        z-index: 500;\n        border-radius: 8px;\n        pointer-events: none;\n        cursor: not-allowed;\n        opacity: 1;\n    `;
        const a = ft(t);
        i.appendChild(yt(a)),
        "static" === window.getComputedStyle(n).position && (n.style.position = "relative"),
        n.appendChild(i),
        n.style.pointerEvents = "none",
        n !== t && (t.style.pointerEvents = "none")
    }
    function St() {
        document.querySelectorAll('#related a[href^="/watch?v="]').forEach((t => {
            const e = t.closest("yt-lockup-view-model");
            if (e && !e.hasAttribute("data-blocksi-sidebar-listener")) {
                e.setAttribute("data-blocksi-sidebar-listener", "true");
                let n = null;
                try {
                    n = new URL(t.href,location.origin).searchParams.get("v")
                } catch {}
                n && ct(n).then((t => {
                    t && wt(e, !0)
                }
                )).catch(( () => {}
                ))
            }
        }
        )),
        document.querySelectorAll('#related a[href*="/shorts/"]').forEach((t => {
            const e = t.closest("yt-lockup-view-model, ytd-compact-video-renderer, ytd-reel-item-renderer");
            if (e && !e.hasAttribute("data-blocksi-sidebar-shorts-listener")) {
                e.setAttribute("data-blocksi-sidebar-shorts-listener", "true");
                let n = null;
                try {
                    const e = new URL(t.href,location.origin);
                    if (e.pathname.startsWith("/shorts/")) {
                        const t = e.pathname.split("/");
                        t.length >= 3 && (n = t[2])
                    }
                } catch {}
                n && ct(n).then((t => {
                    t && wt(e, !0)
                }
                )).catch(( () => {}
                ))
            }
        }
        ))
    }
    s.WEB,
    i.ADMIN;
    const Tt = /^[a-zA-Z0-9\s.,'_():?!\-]*$/
      , kt = [{
        class: "xB5o3b",
        name: "pacman"
    }, {
        class: "EKSeXc",
        name: "solitaire"
    }, {
        class: "XlTvtc",
        name: "snake"
    }, {
        class: "cEzwpd",
        name: "minesweeper"
    }, {
        class: "Vu40Fd",
        name: "tic tac toe"
    }, {
        class: "Sj80i",
        name: "spin draidel"
    }, {
        class: "IP5Kfd",
        name: "earth day quiz"
    }, {
        class: "Wyfp9d",
        name: "island games"
    }, {
        class: "fxvhbc",
        name: "snake"
    }];
    function Ct() {
        const t = document.createElement("img");
        return t.src = g,
        t.style.width = "100%",
        t.style.height = "100%",
        t.style.objectFit = "contain",
        t
    }
    function _t(t) {
        t instanceof HTMLElement && (t.style.pointerEvents = "none",
        t.style.userSelect = "none",
        t.style.cursor = "default",
        ["click", "dblclick", "contextmenu", "mousedown", "mouseup", "mouseover", "mouseout", "mouseenter", "mouseleave", "mousemove", "touchstart", "touchend", "touchmove", "keydown", "keyup", "keypress"].forEach((e => {
            t.addEventListener(e, (t => (t.stopPropagation(),
            t.preventDefault(),
            !1)), {
                capture: !0
            })
        }
        )))
    }
    const At = ["--chat-composer", "--chat-outgoing-message", "--chat-edit-message", "--messenger-card-background", "--mwp-message-row-background"]
      , It = [{
        host: /(^|\.)facebook\.com$/i,
        styleMarkers: At,
        entrySelectors: ['a[href^="/messages"]', 'a[href*="/messages/t/"]', 'a[href^="/groupcall"]', 'a[href*="facebook.com/messages"]', 'a[href*="facebook.com/groupcall"]', 'a[href*="messenger.com"]', 'a[href*="m.me/"]', '[role="button"][aria-label="Messenger"]', '[role="link"][aria-label="Messenger"]']
    }, {
        host: /(^|\.)instagram\.com$/i,
        styleMarkers: [...At, "--igd-chat-tab", "--igdw-chat-tab"],
        entrySelectors: ['a[href^="/direct/"]', 'a[href^="/direct"]', 'a[href*="instagram.com/direct"]']
    }]
      , Rt = "blocksi-web-chat-block"
      , Nt = It.find((t => t.host.test(window.location.hostname)));
    let xt = !1;
    const Ot = () => window.location.hostname.includes("google.") && window.location.pathname.includes("/search");
    function Lt(t) {
        if (!t)
            return !1;
        const e = t.trim();
        return !(0 === e.length || e.length < 2 || /^\s+$/.test(e) || !/[a-zA-Z0-9]/.test(e) || /^[^\w\s]+$/.test(e) || /^[•·▪▫◦‣⁃\-_=+]$/.test(e))
    }
    function Dt(t, e, n) {
        if (t.nodeType !== Node.ELEMENT_NODE || !function(t) {
            const e = t.tagName.toLowerCase();
            if (["script", "style", "noscript", "meta", "link", "title", "head", "svg", "canvas", "iframe", "embed", "object", "audio", "video", "picture", "source", "track", "map", "area"].includes(e))
                return !0;
            const n = window.getComputedStyle(t);
            return "none" === n.display || "hidden" === n.visibility || "0" === n.opacity || "true" === t.getAttribute("aria-hidden") || !(!t.getAttribute("style")?.includes("display:none") && !t.getAttribute("style")?.includes("display: none"))
        }(t)) {
            if (t.nodeType === Node.TEXT_NODE) {
                const o = t.textContent?.trim();
                o && Lt(o) && (n.has(o) || (n.add(o),
                e.push(o)))
            }
            for (const o of Array.from(t.childNodes))
                Dt(o, e, n)
        }
    }
    function Pt(t) {
        const e = [];
        return Dt(t, e, new Set),
        e.join("\n")
    }
    function Mt() {
        const t = []
          , e = new Set
          , n = (n, o, i) => {
            if (!o)
                return;
            const a = i && o.length > i ? o.slice(0, i).trim() : o.trim();
            a && !e.has(a) && (e.add(a),
            t.push(`${n}\n${a}`))
        }
          , o = document.title?.trim();
        o && Lt(o) && n("[TITLE]", o, 150);
        const i = document.querySelector("h1");
        if (i) {
            const t = Pt(i);
            t && t !== o && n("[MAIN_HEADING]", t, 200)
        }
        const a = document.querySelectorAll("main");
        a.length > 0 && a.forEach(( (t, e) => {
            const o = Pt(t);
            if (o) {
                const t = a.length > 1 ? `[MAIN ${e + 1}]` : "[MAIN]";
                n(t, o, 1200)
            }
        }
        ));
        const r = document.querySelectorAll("article");
        r.length > 0 && r.forEach(( (t, e) => {
            const o = Pt(t);
            if (o) {
                const t = r.length > 1 ? `[ARTICLE ${e + 1}]` : "[ARTICLE]";
                n(t, o, 800)
            }
        }
        ));
        const s = document.querySelectorAll("section");
        if (s.length > 0) {
            const t = Math.min(s.length, 4);
            for (let e = 0; e < t; e++) {
                const t = Pt(s[e]);
                if (t) {
                    const o = s.length > 1 ? `[SECTION ${e + 1}]` : "[SECTION]";
                    n(o, t, 500)
                }
            }
        }
        const c = document.querySelectorAll("h1, h2, h3, h4");
        if (c.length > 0) {
            const n = [];
            if (c.forEach((t => {
                const o = Pt(t);
                if (o && !e.has(o)) {
                    e.add(o);
                    const i = t.tagName.toLowerCase();
                    n.push(`[${i.toUpperCase()}] ${o}`)
                }
            }
            )),
            n.length > 0) {
                const e = n.slice(0, 8).join("\n");
                t.push("[HEADINGS]\n" + e)
            }
        }
        const l = document.querySelectorAll("header");
        l.length > 0 && l.forEach(( (t, e) => {
            const o = Pt(t);
            if (o) {
                const t = l.length > 1 ? `[HEADER ${e + 1}]` : "[HEADER]";
                n(t, o, 300)
            }
        }
        ));
        const d = document.querySelectorAll("nav");
        if (d.length > 0 && d.forEach(( (t, e) => {
            const o = Pt(t);
            if (o) {
                const t = d.length > 1 ? `[NAVIGATION ${e + 1}]` : "[NAVIGATION]";
                n(t, o, 250)
            }
        }
        )),
        0 === a.length && 0 === r.length && 0 === s.length) {
            const t = Pt(document.body);
            t && n("[CONTENT]", t, 1500)
        }
        return t.join("\n\n").trim()
    }
    const qt = c.CONTENT_SCRIPT;
    function Bt(t) {
        return t instanceof Element && !!t.closest('input, textarea, [contenteditable=""], [contenteditable="true"], [role="textbox"]')
    }
    function Ft() {
        if (!document.body)
            return void setTimeout(Ft, 100);
        Ht(),
        setTimeout(( () => {
            Ht()
        }
        ), 5e3),
        dt() ? (qe.setupYouTubePreviewBlockersOnResults(),
        (window.location.pathname.startsWith("/watch") || window.location.pathname.startsWith("/shorts")) && qe.setupYouTubePreviewBlockersOnWatch()) : qe.checkForEmbedYtVideos(),
        qe.checkForGoogleGames(),
        qe.checkForWebChatWidget(),
        Ot() && (Ro.googleSearchAIDisable && qe.removeGoogleAIOverview(),
        [100, 400, 800, 1200, 1800].forEach((t => {
            setTimeout(( () => {
                qe.checkForGoogleGames(),
                Ro.googleSearchAIDisable && qe.removeGoogleAIOverview()
            }
            ), t)
        }
        )));
        const t = function(t, e) {
            let n;
            return function(...o) {
                n || (t.apply(this, o),
                n = !0,
                setTimeout(( () => n = !1), e))
            }
        }(( () => {
            dt() ? (qe.setupYouTubePreviewBlockersOnResults(),
            (window.location.pathname.startsWith("/watch") || window.location.pathname.startsWith("/shorts")) && qe.setupYouTubePreviewBlockersOnWatch()) : qe.checkForEmbedYtVideos(),
            qe.checkUIElementsToErase(),
            qe.checkForGoogleGames(),
            qe.checkForWebChatWidget()
        }
        ), ii);
        new MutationObserver((e => {
            (function(t) {
                return t.every((t => [t.target, ...Array.from(t.addedNodes || []), ...Array.from(t.removedNodes || [])].every((t => Bt(t) || t.parentElement && Bt(t.parentElement)))))
            }
            )(e) || t()
        }
        )).observe(document.body, {
            childList: !0,
            subtree: !0
        })
    }
    function Ht() {
        if (window.self !== window.top)
            return;
        let e = document.documentElement.innerText;
        if (!e)
            return void setTimeout(( () => {
                Ht()
            }
            ), 2e3);
        var n;
        n = (n = window.location.href).replace("www.", ""),
        E.find((t => ( (t, e) => (t = t.replace("http://", "").replace("https://", "").replace("www", ""),
        e = e.replace("*://", "").replace("*", "").replace("www", ""),
        t.startsWith(e)))(n, t))) && (e += " ",
        e += (t => {
            try {
                const e = new URL(t).searchParams
                  , n = e.get("q")?.trim() || ""
                  , o = e.get("p")?.trim() || ""
                  , i = e.get("text")?.trim() || "";
                return n || o || i
            } catch (t) {
                return console.error("[SEARCH_QUERY] Failed to extract query:", t),
                ""
            }
        }
        )(window.location.href));
        const o = Mt();
        xo({
            type: t.PAGE_CONTENT_CHECK,
            payload: {
                content: e,
                structuredContent: o,
                url: window.location.href
            },
            docSender: qt,
            docReceiver: c.SERVICE_WORKER
        })
    }
    function $t() {
        if (window.self !== window.top)
            return;
        const e = Mt()
          , {characterCount: n} = function() {
            if (!document.body)
                return {
                    text: "",
                    characterCount: 0
                };
            const t = []
              , e = new Set;
            Dt(document.body, t, e);
            const n = t.join(" ").replace(/\s+/g, " ").replace(/\n\s*\n/g, "\n").trim();
            return {
                text: n,
                characterCount: n.length
            }
        }();
        e ? xo({
            type: t.AI_CONTENT_CHECK,
            payload: {
                content: e,
                url: window.location.href,
                cleanedBodyCharacterCount: n
            },
            docSender: qt,
            docReceiver: c.SERVICE_WORKER
        }) : setTimeout(( () => {
            $t()
        }
        ), 2e3)
    }
    const Wt = chrome.runtime.getURL("images/icons/raise-hand.svg")
      , Ut = chrome.runtime.getURL("images/icons/chatBubble.svg")
      , Gt = chrome.runtime.getURL("images/icons/aiChatbot.svg")
      , Kt = chrome.runtime.getURL("images/icons/hallPass/hallPass-default.svg")
      , Vt = chrome.runtime.getURL("images/icons/hallPass/hallPass-history.svg")
      , Yt = chrome.runtime.getURL("images/icons/hallPass/pending.svg")
      , jt = chrome.runtime.getURL("images/icons/hallPass/rejected.svg")
      , zt = chrome.runtime.getURL("images/icons/hallPass/request-location.svg")
      , Xt = chrome.runtime.getURL("images/icons/hallPass/request-timer.svg")
      , Qt = chrome.runtime.getURL("images/icons/hallPass/reason.svg")
      , Jt = chrome.runtime.getURL("images/icons/hallPass/student.svg")
      , Zt = chrome.runtime.getURL("images/icons/hallPass/Status=Error.svg")
      , te = chrome.runtime.getURL("images/icons/hallPass/Status=Success.svg")
      , ee = chrome.runtime.getURL("images/icons/hallPass/Status=Warning.svg")
      , ne = chrome.runtime.getURL("images/icons/chatNotification/Status=Chat.svg")
      , oe = "chatNotificationCount"
      , ie = "chatToastDismissedCount"
      , ae = ["https://www.youtube.com/watch?v=K1bqOLECS98", "https://www.youtube.com/watch?v=91kMzHkPr38", "https://www.youtube.com/watch?v=UxHtzcD5w4M"];
    let re = !1;
    const se = () => {
        const e = document.querySelector(".blocksi-hand");
        e && e.classList.toggle("active"),
        xo({
            type: t.RAISE_HAND_CLICK,
            docSender: c.CONTENT_SCRIPT,
            docReceiver: c.SERVICE_WORKER
        })
    }
      , ce = async () => {
        xo({
            type: t.CHAT_CLICK,
            docSender: c.CONTENT_SCRIPT,
            docReceiver: c.SERVICE_WORKER
        })
    }
      , le = () => {
        xo({
            type: t.AI_CHATBOT_CLICK,
            docSender: c.CONTENT_SCRIPT,
            docReceiver: c.SERVICE_WORKER
        })
    }
      , de = () => {
        const {hallPassEnabled: t, teacherHallPassEnabled: e, hallPassState: n, hallPassPaused: o} = Ro;
        t && e && n ? o ? Ne({
            type: "info",
            message: "Teacher has disabled hall pass requests. Try again later.",
            duration: 5e3
        }) : xe() : Ne({
            type: "info",
            message: "Hall pass requests are currently disabled.",
            duration: 5e3
        })
    }
      , ue = async () => {
        try {
            const e = await chrome.runtime.sendMessage({
                type: t.HALL_PASS_HISTORY,
                docSender: c.CONTENT_SCRIPT,
                docReceiver: c.SERVICE_WORKER
            });
            if (e?.success)
                return void function(e) {
                    try {
                        Oe();
                        const n = document.getElementById("blocksi-hall-pass-history-modal");
                        n && n.remove();
                        const {classTitle: o} = e
                          , i = e.historyEvents && e.historyEvents.length > 0 ? e.historyEvents : e.requests || []
                          , a = t => `${parseFloat(t)} min`
                          , r = t => {
                            if (!t)
                                return "-";
                            try {
                                const e = new Date(t)
                                  , n = String(e.getDate()).padStart(2, "0")
                                  , o = String(e.getMonth() + 1).padStart(2, "0")
                                  , i = e.getFullYear()
                                  , a = String(e.getHours()).padStart(2, "0");
                                return `${n}/${o}/${i} ${a}:${String(e.getMinutes()).padStart(2, "0")}:${String(e.getSeconds()).padStart(2, "0")}`
                            } catch {
                                return "-"
                            }
                        }
                          , s = t => {
                            switch (t) {
                            case "rejected":
                                return "Denied";
                            case "ended":
                            case "completed":
                                return "Ended";
                            case "approved":
                                return "Approved";
                            default:
                                return "Pending"
                            }
                        }
                          , l = async e => {
                            let n = "-"
                              , o = "-";
                            if ("pending" === e.status || "rejected" === e.status)
                                return {
                                    startTime: n,
                                    endTime: o
                                };
                            if (e.startTime && e.endTime)
                                return n = r(new Date(e.startTime).toISOString()),
                                o = r(new Date(e.endTime).toISOString()),
                                {
                                    startTime: n,
                                    endTime: o
                                };
                            if (e.startTime && !e.endTime ? n = r(new Date(e.startTime).toISOString()) : e.timestamp ? n = r(new Date(e.timestamp).toISOString()) : e.approvedAt && (n = r(e.approvedAt)),
                            "approved" === e.status && "-" === n)
                                try {
                                    const i = await new Promise((e => {
                                        chrome.runtime.sendMessage({
                                            type: t.HALL_PASS_ACTIVE_DATA,
                                            docSender: c.CONTENT_SCRIPT,
                                            docReceiver: c.SERVICE_WORKER
                                        }, e)
                                    }
                                    ))
                                      , a = i?.activeHallPass;
                                    if (a && a.location === e.location) {
                                        const t = Date.now()
                                          , e = 1e3 * a.timeRemaining
                                          , i = t - (1e3 * a.totalTime - e);
                                        if (n = r(new Date(i).toISOString()),
                                        void 0 !== a.timeRemaining && void 0 !== a.totalTime) {
                                            const e = t + 1e3 * a.timeRemaining;
                                            o = r(new Date(e).toISOString())
                                        }
                                    } else
                                        e.approvedAt && (n = r(e.approvedAt))
                                } catch (t) {
                                    console.warn("[HALL_PASS] Error getting active hall pass:", t)
                                }
                            return {
                                startTime: n,
                                endTime: o
                            }
                        }
                          , d = document.createElement("div");
                        d.id = "blocksi-hall-pass-history-modal",
                        d.className = "blocksi-hall-pass-overlay";
                        const u = async () => {
                            const t = d.querySelector("#history-table-body");
                            if (t)
                                for (const e of i) {
                                    const {startTime: n, endTime: o} = await l(e)
                                      , i = s(e.status)
                                      , r = "rejected" === e.status && e.rejectingReason ? e.rejectingReason : e.reason || "-"
                                      , c = document.createElement("tr");
                                    c.innerHTML = `\n\t\t\t\t\t<td>${e.location || "-"}</td>\n\t\t\t\t\t<td>${a(e.time)}</td>\n\t\t\t\t\t<td>${n}</td>\n\t\t\t\t\t<td>${o}</td>\n\t\t\t\t\t<td>${i}</td>\n\t\t\t\t\t<td>${r}</td>\n\t\t\t\t`,
                                    t.appendChild(c)
                                }
                        }
                        ;
                        d.innerHTML = `\n\t\t\t<div class="blocksi-hall-pass-history-modal">\n\t\t\t\t\x3c!-- Modal Header --\x3e\n\t\t\t\t<div class="blocksi-modal-header">\n\t\t\t\t\t<h2 class="blocksi-modal-title">Hall Pass - Session History</h2>\n\t\t\t\t\t<button class="blocksi-modal-close-button">×</button>\n\t\t\t\t</div>\n\t\t\t\t<div class="blocksi-modal-content">\n\t\t\t\t\t\x3c!-- Class Information Section --\x3e\n\t\t\t\t\t<div class="blocksi-modal-history-class-info">\n\t\t\t\t\t\t<img src="${Jt}" alt="Class" class="blocksi-modal-class-icon-img" />\n\t\t\t\t\t\t<div class="blocksi-modal-class-info-text">\n\t\t\t\t\t\t\t<div class="blocksi-modal-class-label">Class</div>\n\t\t\t\t\t\t\t<div class="blocksi-modal-class-name">${o || "N/A"}</div>\n\t\t\t\t\t\t</div>\n\t\t\t\t\t</div>\n\t\t\t\t\t<table class="blocksi-hall-pass-history-table">\n\t\t\t\t\t\t<thead>\n\t\t\t\t\t\t\t<tr>\n\t\t\t\t\t\t\t\t<th>Location</th>\n\t\t\t\t\t\t\t\t<th>Duration</th>\n\t\t\t\t\t\t\t\t<th>Start time</th>\n\t\t\t\t\t\t\t\t<th>End time</th>\n\t\t\t\t\t\t\t\t<th>Status</th>\n\t\t\t\t\t\t\t\t<th>Reason</th>\n\t\t\t\t\t\t\t</tr>\n\t\t\t\t\t\t</thead>\n\t\t\t\t\t\t<tbody id="history-table-body">\n\t\t\t\t\t\t\t\x3c!-- Rows will be populated asynchronously --\x3e\n\t\t\t\t\t\t</tbody>\n\t\t\t\t\t</table>\n\t\t\t\t</div>\n\t\t\t\t\t<div class="blocksi-modal-footer">\n\t\t\t\t\t\t<button class="blocksi-modal-close-button-footer">Close</button>\n\t\t\t\t</div>\n\t\t\t</div>\n\t\t`;
                        const m = d.querySelector(".blocksi-modal-close-button");
                        m?.addEventListener("click", ( () => {
                            d.remove()
                        }
                        ));
                        const p = d.querySelector(".blocksi-modal-close-button-footer");
                        p?.addEventListener("click", ( () => {
                            d.remove()
                        }
                        )),
                        d.addEventListener("click", (t => {
                            t.target === d && d.remove()
                        }
                        )),
                        document.body.appendChild(d),
                        u()
                    } catch (t) {
                        console.warn("[BLOCKSI-CONTENT-SCRIPT] Error showing hall pass history modal:", t.message)
                    }
                }({
                    historyEvents: e.historyEvents,
                    classTitle: e.classTitle
                });
            Ne({
                type: "error",
                message: "Failed to load hall pass history. Please try again.",
                duration: 5e3
            })
        } catch (t) {
            console.warn("[BLOCKSI-CONTENT-SCRIPT] Error loading hall pass history:", t),
            Ne({
                type: "error",
                message: "Failed to load hall pass history. Please try again.",
                duration: 5e3
            })
        }
    }
      , me = async e => {
        try {
            const n = await new Promise((e => {
                chrome.runtime.sendMessage({
                    type: t.HALL_PASS_ACTIVE_DATA,
                    docSender: c.CONTENT_SCRIPT,
                    docReceiver: c.SERVICE_WORKER
                }, e)
            }
            ));
            if (n && n.activeHallPass)
                return void Ne({
                    type: "error",
                    message: "You already have an active hall pass. Please end it before starting a new one.",
                    duration: 5e3
                });
            await chrome.runtime.sendMessage({
                type: t.HALL_PASS_START,
                docSender: c.CONTENT_SCRIPT,
                docReceiver: c.SERVICE_WORKER,
                payload: {
                    requestId: e.id,
                    location: e.location,
                    time: e.time,
                    reason: e.reason
                }
            })
        } catch (t) {
            console.error("[BLOCKSI-CONTENT-SCRIPT] Error starting hall pass:", t)
        }
    }
    ;
    const pe = ["search", "rso", "center_col", "main", "rcnt", "appbar"];
    function he(t) {
        return !!t && t !== document.body && !pe.includes(t.id)
    }
    function be() {
        ["#dEwkXc", '[jscontroller="EYwa3d"]', '[data-async-type="folsrch"]'].forEach((t => {
            document.querySelectorAll(t).forEach((t => {
                he(t) && t.remove()
            }
            ))
        }
        )),
        document.querySelectorAll('div[role="heading"]').forEach((t => {
            if ("AI Overview" !== t.textContent?.trim())
                return;
            const e = t.closest('[data-async-type="folsrch"], #dEwkXc, [jscontroller="EYwa3d"], .hdzaWe, [data-scope-id="turn"]') || t.parentElement?.parentElement?.parentElement;
            he(e) && e.remove()
        }
        ))
    }
    function ge() {
        try {
            if (!document.body)
                return void document.addEventListener("DOMContentLoaded", ge);
            const t = window;
            if (t.__blocksiNotificationSystemInitialized)
                return;
            t.__blocksiNotificationSystemInitialized = !0;
            let e = document.getElementById("blocksi-notifications");
            e || (e = document.createElement("div"),
            e.id = "blocksi-notifications",
            e.className = "blocksi-notifications",
            document.body.appendChild(e)),
            chrome.runtime.onMessage.addListener((t => {
                if ("HALL_PASS_NOTIFICATION" === t.type)
                    Ne(t.payload),
                    "success" === t.payload?.type && t.payload?.message?.includes("submitted") && fe("orange", 1);
                else if ("HALL_PASS_AUTO_REJECTED" === t.type)
                    console.log("[BLOCKSI-CONTENT-SCRIPT] HALL_PASS_AUTO_REJECTED received"),
                    fe("red", 1),
                    xe(!1, !1, !0);
                else if ("HALL_PASS_STARTED" === t.type) {
                    const t = document.getElementById("blocksi-hall-pass-form");
                    if (t) {
                        const e = t.querySelector(".blocksi-hall-pass-overlay") || t;
                        e.__countdownInterval && (clearInterval(e.__countdownInterval),
                        delete e.__countdownInterval),
                        t.remove()
                    }
                    fe(null)
                } else if ("HALL_PASS_ENDED" === t.type) {
                    const t = document.getElementById("blocksi-hall-pass-form");
                    if (t) {
                        const e = t.querySelector(".blocksi-hall-pass-overlay") || t;
                        e.__countdownInterval && (clearInterval(e.__countdownInterval),
                        delete e.__countdownInterval),
                        t.remove()
                    }
                    fe(null)
                } else if ("HALL_PASS_APPROVED" === t.type) {
                    fe("green", 1);
                    const t = document.getElementById("blocksi-hall-pass-form");
                    if (t) {
                        const e = t.querySelector(".blocksi-hall-pass-overlay") || t;
                        e.__countdownInterval && (clearInterval(e.__countdownInterval),
                        delete e.__countdownInterval),
                        t.remove()
                    }
                } else if ("HALL_PASS_REJECTED" === t.type) {
                    fe("red", 1);
                    const t = document.getElementById("blocksi-hall-pass-form");
                    if (t) {
                        const e = t.querySelector(".blocksi-hall-pass-overlay") || t;
                        e.__countdownInterval && (clearInterval(e.__countdownInterval),
                        delete e.__countdownInterval),
                        t.remove()
                    }
                } else
                    "HALL_PASS_ALREADY_ACTIVE" === t.type && Ne({
                        type: "error",
                        message: t.payload?.message || "You already have an active hall pass. Please end it before starting a new one.",
                        duration: 5e3
                    })
            }
            )),
            window.addEventListener("pagehide", ( () => {
                De()
            }
            )),
            window.addEventListener("pageshow", (t => {
                t.persisted && De()
            }
            )),
            chrome.storage.onChanged.addListener(( (t, e) => {
                if ("local" !== e)
                    return;
                const n = t[oe];
                if (n) {
                    const t = we(n.newValue);
                    t <= 0 && De(),
                    Ie(t).catch((t => {
                        console.warn("[BLOCKSI-CONTENT-SCRIPT] renderUnreadChatBadge (storage sync) failed:", t)
                    }
                    ))
                }
                const o = t[ie];
                o && Pe(we(o.newValue))
            }
            ))
        } catch (t) {
            console.warn("[BLOCKSI-CONTENT-SCRIPT] Error adding notification system:", t.message)
        }
    }
    function fe(t, e) {
        try {
            const n = document.querySelector(".blocksi-hall-pass-request-wrapper");
            if (!n)
                return;
            const o = n.querySelector(".blocksi-notification-badge");
            if (!o)
                return;
            if (null === t)
                return o.style.setProperty("display", "none", "important"),
                o.classList.remove("blocksi-hp-badge-green", "blocksi-hp-badge-red", "blocksi-hp-badge-orange"),
                void (o.textContent = "");
            o.classList.remove("blocksi-hp-badge-green", "blocksi-hp-badge-red", "blocksi-hp-badge-orange"),
            o.classList.add(`badge-${t}`),
            o.textContent = void 0 !== e ? e.toString() : "1",
            o.style.display = "flex"
        } catch (t) {
            console.warn("[BLOCKSI-CONTENT-SCRIPT] Error showing hall pass request badge:", t.message)
        }
    }
    let ye = [];
    function Ee(t, e, {group: n, count: o}={}) {
        const i = document.createElement("div");
        i.className = "chat" === n ? `blocksi-chat-toast-notification blocksi-notification-${t.type}` : `blocksi-notification blocksi-notification-${t.type}`,
        n && i.setAttribute("data-blocksi-group", n),
        "number" == typeof o && i.setAttribute("data-blocksi-count", String(o)),
        function(t, e, n) {
            const o = function(t, e) {
                return "chat" === e ? ne : "error" === t ? Zt : "success" === t ? te : ee
            }(e, n);
            o ? (t.style.setProperty("background-image", `url("${o}")`, "important"),
            t.style.setProperty("background-size", "cover", "important"),
            t.style.setProperty("background-position", "center", "important"),
            t.style.setProperty("background-repeat", "no-repeat", "important"),
            t.style.setProperty("background-color", "transparent", "important"),
            t.style.setProperty("font-family", '"Open Sans", sans-serif', "important"),
            t.style.backgroundImage = `url("${o}")`,
            t.style.backgroundSize = "cover",
            t.style.backgroundPosition = "center",
            t.style.backgroundRepeat = "no-repeat",
            t.style.backgroundColor = "transparent",
            t.style.fontFamily = '"Open Sans", sans-serif') : console.warn(`[BLOCKSI-CONTENT-SCRIPT] No background image found for notification type: ${e}`)
        }(i, t.type, n),
        i.innerHTML = `\n\t\t\t<span class="blocksi-hp-notification-message">${e}</span>\n\t\t\t<button class="blocksi-hp-notification-close">×</button>\n\t`;
        const a = i.querySelector(".blocksi-hp-notification-message");
        return a && (a.style.lineHeight = "1.4"),
        i
    }
    function ve(e, n, {clearAllChatToasts: o}) {
        "OPEN_CHAT" === n.onClick?.type && (e.style.cursor = "pointer",
        e.addEventListener("click", (e => {
            if (!e.target?.closest?.(".blocksi-hp-notification-close")) {
                if (xo({
                    type: t.CHAT_CLICK,
                    docSender: c.CONTENT_SCRIPT,
                    docReceiver: c.SERVICE_WORKER,
                    payload: {
                        classId: n.onClick?.classId
                    }
                }),
                o) {
                    const t = n.group || "chat";
                    document.querySelectorAll(`.blocksi-chat-toast-notification[data-blocksi-group="${CSS.escape(t)}"]`).forEach((t => t.remove()))
                }
                Me()
            }
        }
        )))
    }
    function we(t) {
        if ("number" == typeof t && Number.isFinite(t) && t >= 0)
            return Math.floor(t);
        if ("string" == typeof t) {
            const e = Number(t);
            return Number.isFinite(e) && e >= 0 ? Math.floor(e) : 0
        }
        return 0
    }
    function Se() {
        return new Promise((t => {
            chrome.storage.local.get(oe, (e => {
                const n = e.chatNotificationCount;
                t(we(n))
            }
            ))
        }
        ))
    }
    function Te(t) {
        return new Promise(( (e, n) => {
            chrome.storage.local.set({
                [oe]: t
            }, ( () => {
                const t = chrome.runtime.lastError;
                t ? n(t) : e()
            }
            ))
        }
        ))
    }
    function ke() {
        return new Promise((t => {
            chrome.storage.local.get(ie, (e => {
                const n = e.chatToastDismissedCount;
                t(we(n))
            }
            ))
        }
        ))
    }
    function Ce(t) {
        return new Promise(( (e, n) => {
            chrome.storage.local.set({
                [ie]: t
            }, ( () => {
                const t = chrome.runtime.lastError;
                t ? n(t) : e()
            }
            ))
        }
        ))
    }
    const _e = 20
      , Ae = 40;
    async function Ie(t) {
        if (t <= 0)
            return void document.getElementById("blocksi-chat-notification-badge")?.remove();
        let e = null
          , n = null
          , o = null;
        for (let t = 0; t < _e && (e = document.getElementById("blocksi-helper-icons"),
        n = e?.querySelector(".blocksi-toggle-button"),
        o = e?.querySelector(".blocksi-icon-wrapper.blocksi-chat-wrapper"),
        !e || !n); t++) {
            if (t === _e - 1)
                return;
            await new Promise((t => setTimeout(t, Ae)))
        }
        if (!e || !n)
            return;
        const i = e.classList.contains("expanded")
          , a = function() {
            const t = Array.from(document.querySelectorAll("#blocksi-chat-notification-badge"));
            if (t.length > 1) {
                const [e,...n] = t;
                return n.forEach((t => t.remove())),
                e
            }
            if (1 === t.length)
                return t[0];
            const e = document.createElement("div");
            return e.className = "blocksi-chat-notification-badge blocksi-hp-badge-green",
            e.id = "blocksi-chat-notification-badge",
            e.style.setProperty("display", "flex", "important"),
            e
        }();
        a.textContent = String(t),
        a.classList.add("blocksi-hp-badge-green"),
        a.style.setProperty("display", "flex", "important"),
        i && o ? ("static" === getComputedStyle(o).position && (o.style.position = "relative"),
        o.contains(a) || o.appendChild(a)) : n.contains(a) || n.appendChild(a),
        Array.from(e.querySelectorAll(".blocksi-chat-notification-badge")).forEach((t => {
            "blocksi-chat-notification-badge" !== t.id && t.remove()
        }
        )),
        Le(e, n)
    }
    async function Re(t, e) {
        const n = "number" == typeof t.chatUnreadTotal && Number.isFinite(t.chatUnreadTotal) && t.chatUnreadTotal >= 0 ? Math.floor(t.chatUnreadTotal) : void 0;
        let o;
        if (void 0 !== n)
            o = n;
        else {
            o = await Se() + 1;
            try {
                await Te(o)
            } catch (t) {
                console.warn("[BLOCKSI-CONTENT-SCRIPT] setStoredChatCount failed:", t)
            }
        }
        await Ie(o);
        const i = await ke();
        if (i >= o)
            return void Pe(i);
        const a = function(t, e) {
            const n = 1 === e ? "message" : "messages";
            return `(${e}) ${t.message.replace(/\bmessage\b/gi, n)}`
        }(t, o);
        if (function(t, e, n) {
            const o = t.querySelector('.blocksi-chat-toast-notification[data-blocksi-group="chat"]');
            if (!o)
                return !1;
            o.setAttribute("data-blocksi-count", String(n));
            const i = o.querySelector(".blocksi-hp-notification-message");
            return i && (i.innerHTML = e),
            o.setAttribute("data-blocksi-persistent", "true"),
            !0
        }(e, a, o))
            return;
        const r = Ee(t, a, {
            group: "chat",
            count: o
        });
        ve(r, t, {
            clearAllChatToasts: !1
        }),
        function(t, e) {
            const n = t.querySelector(".blocksi-hp-notification-close");
            n?.addEventListener("click", (t => {
                t.stopPropagation(),
                function(t) {
                    Pe(t),
                    ke().then((e => Ce(Math.max(e, t)))).catch((t => {
                        console.warn("[BLOCKSI-CONTENT-SCRIPT] setStoredChatToastDismissedCount failed:", t)
                    }
                    ))
                }(e)
            }
            ))
        }(r, o),
        e.appendChild(r)
    }
    function Ne(t) {
        try {
            const e = document.getElementById("blocksi-notifications");
            if (!e)
                return;
            if ("chat" === t.group)
                return void Re(t, e).catch((t => {
                    console.warn("[BLOCKSI-CONTENT-SCRIPT] showChatNotification failed:", t)
                }
                ));
            !function(t, e) {
                if (function(t) {
                    const e = Date.now();
                    return !!ye.find((n => n.message === t.message && e - n.timestamp < 2e3)) || (ye.push({
                        message: t.message,
                        timestamp: e
                    }),
                    ye = ye.filter((t => e - t.timestamp < 5e3)),
                    !1)
                }(t))
                    return;
                const n = Ee(t, t.message, {
                    group: t.group,
                    count: "chat" === t.group ? 1 : void 0
                });
                ve(n, t, {
                    clearAllChatToasts: !0
                }),
                function(t) {
                    const e = t.querySelector(".blocksi-hp-notification-close");
                    e?.addEventListener("click", (e => {
                        t.remove()
                    }
                    ))
                }(n),
                e.appendChild(n),
                function(t, e) {
                    if (function(t) {
                        return !0 === t.persistent || 0 === t.duration
                    }(e))
                        return;
                    const n = "number" == typeof e.duration ? e.duration : 5e3;
                    setTimeout(( () => {
                        t.parentNode && t.remove()
                    }
                    ), n)
                }(n, t)
            }(t, e)
        } catch (t) {
            console.warn("[BLOCKSI-CONTENT-SCRIPT] Error showing notification:", t.message)
        }
    }
    async function xe(e=!1, n=!1, o=!1) {
        if (!re) {
            re = !0;
            try {
                Oe();
                const i = document.getElementById("blocksi-hall-pass-form");
                i && i.remove(),
                document.querySelectorAll("#blocksi-hall-pass-form").forEach((t => t.remove()));
                let a = null;
                try {
                    const n = await chrome.runtime.sendMessage({
                        type: t.HALL_PASS_PENDING_REQUESTS,
                        docSender: c.CONTENT_SCRIPT,
                        docReceiver: c.SERVICE_WORKER
                    });
                    if (n?.success && n.allRequests?.length > 0) {
                        let t = n.allRequests || [];
                        const i = document.querySelector(".blocksi-hall-pass-request-wrapper .blocksi-notification-badge")
                          , r = i && i.classList.contains("blocksi-hp-badge-red") && "none" !== i.style.display && "none" !== window.getComputedStyle(i).display
                          , s = !e && (r || o);
                        if (!e && s || (t = t.filter((t => "rejected" !== t.status))),
                        s) {
                            const t = n.allRequests.filter((t => "rejected" === t.status));
                            t.length > 0 && (a = t.sort(( (t, e) => new Date(e.createdAt).getTime() - new Date(t.createdAt).getTime()))[0])
                        }
                        !a && t.length > 0 && (a = t.sort(( (t, e) => {
                            const n = t => "approved" === t ? 2 : "pending" === t ? 1 : 0
                              , o = n(e.status) - n(t.status);
                            return 0 !== o ? o : new Date(e.createdAt).getTime() - new Date(t.createdAt).getTime()
                        }
                        ))[0]),
                        a ? (console.log("[BLOCKSI-CONTENT-SCRIPT] Selected request:", a),
                        "rejected" === a.status && (r || o) ? fe("red", 1) : "pending" === a.status ? fe("orange", 1) : "approved" === a.status ? fe("green", 1) : fe(null)) : fe(null)
                    } else
                        fe(null)
                } catch (t) {
                    console.warn("[BLOCKSI-CONTENT-SCRIPT] Error loading hall pass requests:", t)
                }
                const r = document.createElement("div");
                if (r.id = "blocksi-hall-pass-form",
                r.className = "blocksi-hall-pass-overlay",
                a && "rejected" === a.status)
                    r.innerHTML = `\n\t\t\t<div class="blocksi-hall-pass-modal">\n\t\t\t\t\x3c!-- Modal Header --\x3e\n\t\t\t\t<div class="blocksi-modal-header">\n\t\t\t\t\t<h2 class="blocksi-modal-title">Hall Pass Request</h2>\n\t\t\t\t\t<button class="blocksi-modal-close-button">×</button>\n\t\t\t\t</div>\n\t\t\t\t<div class="blocksi-modal-content">\n\t\t\t\t\t\x3c!-- Status Section --\x3e\n\t\t\t\t\t<div class="blocksi-modal-form-section">\n\t\t\t\t\t\t<label class="blocksi-modal-section-label">Status</label>\n\t\t\t\t\t\t<button class="blocksi-modal-status-badge blocksi-hp-status-rejected" disabled>\n\t\t\t\t\t\t\t<img src="${jt}" alt="Rejected" class="blocksi-modal-status-icon" />\n\t\t\t\t\t\t\t<span class="blocksi-modal-status-text">Rejected</span>\n\t\t\t\t\t\t</button>\n\t\t\t\t\t</div>\n\t\t\t\t\t\n\t\t\t\t\t\x3c!-- Reason Section --\x3e\n\t\t\t\t\t<div class="blocksi-modal-form-section">\n\t\t\t\t\t\t<label class="blocksi-modal-section-label">Reason</label>\n\t\t\t\t\t\t<div class="blocksi-modal-rejection-reason">${(a.rejectingReason || "No reason provided").trim()}</div>\n\t\t\t\t\t</div>\n\n\t\t\t\t\t\x3c!-- Action Buttons --\x3e\n\t\t\t\t\t<div class="blocksi-modal-footer">\n\t\t\t\t\t\t<button class="blocksi-modal-close-button-footer">Close</button>\n\t\t\t\t\t</div>\n\t\t\t\t</div>\n\t\t\t</div>\n\t\t`;
                else if (a && "approved" === a.status) {
                    const e = a.startOption || "immediate";
                    if ("immediate" === e)
                        return void r.remove();
                    try {
                        const e = await new Promise((e => {
                            chrome.runtime.sendMessage({
                                type: t.HALL_PASS_ACTIVE_DATA,
                                docSender: c.CONTENT_SCRIPT,
                                docReceiver: c.SERVICE_WORKER
                            }, e)
                        }
                        ));
                        if (e && e.activeHallPass)
                            return void r.remove()
                    } catch (t) {
                        console.warn("[HALL_PASS] Error checking active hall pass:", t)
                    }
                    const n = t => {
                        const e = parseFloat(t)
                          , n = Math.floor(e / 60)
                          , o = Math.floor(e % 60)
                          , i = Math.floor(e % 1 * 60);
                        return `${String(n).padStart(2, "0")}:${String(o).padStart(2, "0")}:${String(i).padStart(2, "0")}`
                    }
                      , o = "countdown_auto" === e
                      , i = "student_decides" === e
                      , s = a.countdownMinutes || 5
                      , l = a.countdownEndTime
                      , d = (o || i) && l;
                    r.innerHTML = `\n\t\t\t<div class="blocksi-hall-pass-modal">\n\t\t\t\t\x3c!-- Modal Header --\x3e\n\t\t\t\t<div class="blocksi-modal-header">\n\t\t\t\t\t<h2 class="blocksi-modal-title">Hall Pass Request</h2>\n\t\t\t\t\t<button class="blocksi-modal-close-button" id="blocksi-hp-close-hall-pass-header">×</button>\n\t\t\t\t</div>\n\t\t\t\t<div class="blocksi-modal-content">\n\t\t\t\t\t\x3c!-- Request Details --\x3e\n\t\t\t\t\t<div class="blocksi-modal-form-section">\n\t\t\t\t\t\t<div class="blocksi-modal-request-details-row">\n\t\t\t\t\t\t\t<div class="blocksi-modal-request-detail">\n\t\t\t\t\t\t\t\t<img src="${zt}" alt="Location" class="blocksi-modal-detail-icon-img" />\n\t\t\t\t\t\t\t\t<div class="blocksi-modal-detail-text-wrapper">\n\t\t\t\t\t\t\t\t\t<span class="blocksi-modal-detail-label">Location:</span>\n\t\t\t\t\t\t\t\t\t<span class="blocksi-modal-detail-value">${a.location || ""}</span>\n\t\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t<div class="blocksi-modal-request-detail">\n\t\t\t\t\t\t\t\t<img src="${Xt}" alt="Approved time" class="blocksi-modal-detail-icon-img" />\n\t\t\t\t\t\t\t\t<div class="blocksi-modal-detail-text-wrapper">\n\t\t\t\t\t\t\t\t\t<span class="blocksi-modal-detail-label">Approved time:</span>\n\t\t\t\t\t\t\t\t\t<span class="blocksi-modal-detail-value">${n(a.time)}</span>\n\t\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t</div>\n\t\t\t\t\t\t<div class="blocksi-modal-request-detail">\n\t\t\t\t\t\t\t<img src="${Qt}" alt="Request reason" class="blocksi-modal-detail-icon-img" />\n\t\t\t\t\t\t\t<div class="blocksi-modal-detail-text-wrapper">\n\t\t\t\t\t\t\t\t<span class="blocksi-modal-detail-label">Request reason:</span>\n\t\t\t\t\t\t\t\t<span class="blocksi-modal-detail-value">${a.reason || ""}</span>\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t</div>\n\t\t\t\t\t</div>\n\t\t\t\t\t${d ? '\n\t\t\t\t\t\x3c!-- Countdown Section --\x3e\n\t\t\t\t\t<div class="blocksi-modal-countdown-section">\n\t\t\t\t\t\t<div class="blocksi-modal-countdown-timer-display">\n\t\t\t\t\t\t\t<span class="blocksi-modal-countdown-box" id="blocksi-hp-countdown-minutes">--</span>\n\t\t\t\t\t\t\t<span class="blocksi-modal-countdown-separator">:</span>\n\t\t\t\t\t\t\t<span class="blocksi-modal-countdown-box" id="blocksi-hp-countdown-seconds">--</span>\n\t\t\t\t\t\t</div>\n\t\t\t\t\t\t<div class="blocksi-modal-countdown-progress-bar">\n\t\t\t\t\t\t\t<div class="blocksi-modal-countdown-progress-fill" id="blocksi-hp-countdown-progress"></div>\n\t\t\t\t\t\t</div>\n\t\t\t\t\t</div>\n\t\t\t\t\t' : ""}\n\n\t\t\t\t\t\x3c!-- Action Buttons --\x3e\n\t\t\t\t\t<div class="blocksi-modal-footer">\n\t\t\t\t\t\t${o ? '\n\t\t\t\t\t\t\t<button class="blocksi-modal-close-button-footer" id="blocksi-hp-close-hall-pass-button">Close</button>\n\t\t\t\t\t\t' : '\n\t\t\t\t\t\t\t<button class="blocksi-modal-close-button-footer" id="blocksi-hp-close-hall-pass-button">Close</button>\n\t\t\t\t\t\t\t<button class="blocksi-modal-start-button" id="blocksi-hp-start-hall-pass-button">Start</button>\n\t\t\t\t\t\t'}\n\t\t\t\t\t</div>\n\t\t\t\t</div>\n\t\t\t</div>\n\t\t`;
                    const u = r.querySelector("#blocksi-hp-start-hall-pass-button")
                      , m = r.querySelector("#blocksi-hp-close-hall-pass-button")
                      , p = r.querySelector("#blocksi-hp-close-hall-pass-header")
                      , h = r.querySelector("#blocksi-hp-countdown-minutes")
                      , b = r.querySelector("#blocksi-hp-countdown-seconds")
                      , g = r.querySelector("#blocksi-hp-countdown-progress");
                    let f = null;
                    if (d && l) {
                        const t = 60 * s * 1e3
                          , e = () => {
                            const e = Date.now()
                              , n = l - e;
                            if (n <= 0)
                                return f && (clearInterval(f),
                                f = null),
                                me(a),
                                void r.remove();
                            const o = Math.ceil(n / 1e3)
                              , i = Math.floor(o / 60)
                              , s = o % 60;
                            if (h && (h.textContent = String(i).padStart(2, "0")),
                            b && (b.textContent = String(s).padStart(2, "0")),
                            g) {
                                const e = Math.max(0, Math.min(100, (t - n) / t * 100));
                                g.style.width = `${e}%`
                            }
                        }
                        ;
                        e(),
                        f = setInterval(e, 1e3),
                        r.__countdownInterval = f
                    }
                    u?.addEventListener("click", ( () => {
                        f && (clearInterval(f),
                        f = null,
                        delete r.__countdownInterval),
                        me(a),
                        r.remove()
                    }
                    ));
                    const y = () => {
                        f && (clearInterval(f),
                        f = null,
                        delete r.__countdownInterval),
                        r.remove()
                    }
                    ;
                    m?.addEventListener("click", y),
                    p?.addEventListener("click", y)
                } else {
                    const t = a && "pending" === a.status
                      , e = t && n
                      , o = t ? a : null
                      , i = t ? `\n\t\t\t\t\x3c!-- Status Section --\x3e\n\t\t\t\t<div class="blocksi-modal-form-section">\n\t\t\t\t\t<label class="blocksi-modal-section-label">Status</label>\n\t\t\t\t\t<button class="blocksi-modal-status-badge blocksi-hp-status-pending" disabled>\n\t\t\t\t\t\t<img src="${Yt}" alt="Pending" class="blocksi-modal-status-icon" />\n\t\t\t\t\t\t<span class="blocksi-modal-status-text">Pending</span>\n\t\t\t\t\t</button>\n\t\t\t\t</div>\n\t\t\t` : "";
                    r.innerHTML = `\n\t\t\t<div class="blocksi-hall-pass-modal">\n\t\t\t\t\x3c!-- Modal Header --\x3e\n\t\t\t\t<div class="blocksi-modal-header">\n\t\t\t\t\t<h2 class="blocksi-modal-title">Hall Pass Request</h2>\n\t\t\t\t\t<button class="blocksi-modal-close-button">×</button>\n\t\t\t\t</div>\n\t\t\t\t<div class="blocksi-modal-content">\n\t\t\t\t\t${i}\n\t\t\t\t\t\n\t\t\t\t\t\x3c!-- Location Section --\x3e\n\t\t\t\t\t<div class="blocksi-modal-form-section">\n\t\t\t\t\t\t<label class="blocksi-modal-section-label">Location</label>\n\t\t\t\t\t\t<div class="blocksi-modal-location-picker">\n\t\t\t\t\t\t\t<div class="blocksi-modal-location-loading">Loading locations…</div>\n\t\t\t\t\t\t</div>\n\t\t\t\t\t</div>\n\n\t\t\t\t\t\x3c!-- Time Needed Section --\x3e\n\t\t\t\t\t<div class="blocksi-modal-form-section">\n\t\t\t\t\t\t<label class="blocksi-modal-section-label">Time needed</label>\n\t\t\t\t\t\t<div class="blocksi-modal-time-selector">\n\t\t\t\t\t\t\t<select class="blocksi-modal-time-dropdown" id="blocksi-hp-time-dropdown">\n\t\t\t\t\t\t\t\t<option value="">Select time needed</option>\n\t\t\t\t\t\t\t\t<option value="5" ${"5" === o?.time ? "selected" : ""}>05:00</option>\n\t\t\t\t\t\t\t\t<option value="10" ${"10" === o?.time ? "selected" : ""}>10:00</option>\n\t\t\t\t\t\t\t\t<option value="15" ${"15" === o?.time ? "selected" : ""}>15:00</option>\n\t\t\t\t\t\t\t\t<option value="20" ${"20" === o?.time ? "selected" : ""}>20:00</option>\n\t\t\t\t\t\t\t\t<option value="other" ${o?.time && !["5", "10", "15", "20"].includes(String(o.time)) ? "selected" : ""}>Other</option>\n\t\t\t\t\t\t\t</select>\n\t\t\t\t\t\t\t<span class="blocksi-modal-dropdown-arrow">▼</span>\n\t\t\t\t\t\t</div>\n\t\t\t\t\t\t<div class="blocksi-modal-custom-time-input-wrapper" id="blocksi-hp-custom-time-input-wrapper" style="display: ${o?.time && !["5", "10", "15", "20"].includes(String(o.time)) ? "block" : "none"};">\n\t\t\t\t\t\t\t<input type="number" class="blocksi-modal-custom-time-input" id="blocksi-hp-custom-time-input" \n\t\t\t\t\t\t\t\tplaceholder="Enter minutes" \n\t\t\t\t\t\t\t\tmin="1" \n\t\t\t\t\t\t\t\tmax="${( () => {
                        const t = Ro.classEndTime
                          , e = Ro.classStartTime;
                        if (void 0 !== Ro.defaultHallPassDuration)
                            return Ro.defaultHallPassDuration;
                        if (e && t) {
                            const n = t - e;
                            return Math.floor(n / 6e4)
                        }
                        return 60
                    }
                    )()}" \n\t\t\t\t\t\t\tvalue="${o?.time && !["5", "10", "15", "20"].includes(String(o.time)) ? o.time : ""}">\n\t\t\t\t\t\t\t<span class="blocksi-modal-custom-time-hint">\n\t\t\t\t\t\t\t\tMax: ${( () => {
                        const t = Ro.classEndTime
                          , e = Ro.classStartTime;
                        if (void 0 !== Ro.defaultHallPassDuration)
                            return Ro.defaultHallPassDuration;
                        if (e && t) {
                            const n = t - e;
                            return Math.floor(n / 6e4)
                        }
                        return 60
                    }
                    )()} minutes\n\t\t\t\t\t\t\t</span>\n\t\t\t\t\t\t</div>\n\t\t\t\t\t\t<div class="blocksi-hp-time-validation-error" id="blocksi-hp-time-validation-error" style="display: none; color: #F44336; font-size: 12px; margin-top: 4px;"></div>\n\t\t\t\t\t</div>\n\n\t\t\t\t\t\x3c!-- Reason Section --\x3e\n\t\t\t\t\t<div class="blocksi-modal-form-section">\n\t\t\t\t\t\t<label class="blocksi-modal-section-label">Reason</label>\n\t\t\t\t\t\t<textarea class="blocksi-modal-reason-textarea" id="blocksi-hp-reason-textarea" placeholder="Describe the reason" maxlength="200" style="pointer-events: auto !important; cursor: text !important;">${o?.reason || ""}</textarea>\n\t\t\t\t\t\t<div class="blocksi-hp-reason-validation-error" id="blocksi-hp-reason-validation-error" style="display: none; color: #F44336; font-size: 12px; margin-top: 4px;"></div>\n\t\t\t\t\t</div>\n\n\t\t\t\t\t\x3c!-- Action Buttons --\x3e\n\t\t\t\t\t<div class="blocksi-modal-footer">\n\t\t\t\t\t\t${t && !e ? '\n\t\t\t\t\t\t\t<button class="blocksi-modal-edit-button-footer">Edit</button>\n\t\t\t\t\t\t\t<button class="blocksi-modal-close-button-footer">Close</button>\n\t\t\t\t\t\t' : `\n\t\t\t\t\t\t\t<button class="blocksi-modal-discard-button">Discard</button>\n\t\t\t\t\t\t\t<button class="blocksi-modal-submit-button" id="blocksi-hp-submit-button" disabled>${e ? "Save & Close" : "Submit"}</button>\n\t\t\t\t\t\t`}\n\t\t\t\t\t</div>\n\t\t\t\t</div>\n\t\t\t</div>\n\t\t`
                }
                let s = null;
                const l = t => {
                    const e = r.querySelector("#blocksi-hp-reason-validation-error");
                    return e ? t.length > 200 ? (e.textContent = "Reason must be 200 characters or less",
                    e.style.display = "block",
                    {
                        valid: !1,
                        error: "Reason must be 200 characters or less"
                    }) : t.length > 0 && !Tt.test(t) ? (e.textContent = "Reason contains invalid characters. Only letters, numbers, spaces, and common punctuation (. , ' - _ ( ) : ! ?) are allowed",
                    e.style.display = "block",
                    {
                        valid: !1,
                        error: "Reason contains invalid characters"
                    }) : (e.style.display = "none",
                    {
                        valid: !0
                    }) : {
                        valid: !0
                    }
                }
                  , d = (t, e) => {
                    const n = Ro.classEndTime
                      , o = Ro.classStartTime;
                    let i;
                    if (void 0 !== Ro.defaultHallPassDuration)
                        i = Ro.defaultHallPassDuration;
                    else if (o && n) {
                        const t = n - o;
                        i = Math.floor(t / 6e4)
                    } else
                        i = 60;
                    if (t > i)
                        return {
                            valid: !1,
                            error: `Time cannot exceed ${i} minutes (admin limit)`
                        };
                    if ("" !== e && !0 === s?.endWithClass && n) {
                        const e = n - Date.now();
                        if (t > Math.floor(e / 6e4))
                            return {
                                valid: !1,
                                error: "Hall Pass exceeds remaining class time"
                            }
                    }
                    return {
                        valid: !0
                    }
                }
                  , u = () => {
                    const t = s?.name || ""
                      , e = r.querySelector(".blocksi-modal-time-dropdown")
                      , n = r.querySelector(".blocksi-modal-custom-time-input")
                      , o = r.querySelector("#blocksi-hp-time-validation-error")
                      , i = r.querySelector(".blocksi-modal-reason-textarea")
                      , a = i?.value?.trim() || ""
                      , c = r.querySelector(".blocksi-modal-submit-button");
                    let l = null;
                    if ("other" === e?.value) {
                        const e = n?.value?.trim();
                        if (e) {
                            const n = parseFloat(e);
                            if (!isNaN(n) && n > 0) {
                                l = String(n);
                                const e = d(n, t);
                                if (!e.valid)
                                    return o && (o.textContent = e.error || "",
                                    o.style.display = "block"),
                                    void (c && (c.disabled = !0));
                                o && (o.style.display = "none")
                            }
                        }
                    } else if (e?.value) {
                        l = e.value;
                        const n = parseFloat(l);
                        if (!isNaN(n) && n > 0) {
                            const e = d(n, t);
                            if (!e.valid)
                                return o && (o.textContent = e.error || "",
                                o.style.display = "block"),
                                void (c && (c.disabled = !0));
                            o && (o.style.display = "none")
                        }
                    }
                    if (c) {
                        const e = "" !== t && null !== l && "" !== l && "" !== a;
                        c.disabled = !e
                    }
                }
                  , m = a && "pending" === a.status
                  , p = m && n
                  , h = t => {
                    if (!m)
                        return;
                    const e = t.find((t => t.name === a.location));
                    e && (s = {
                        name: e.name,
                        endWithClass: !0 === e.endWithClass
                    });
                    const n = r.querySelector(".blocksi-modal-location-select");
                    n && (e && (n.value = e.name),
                    p || (n.disabled = !0,
                    n.style.pointerEvents = "none",
                    n.style.opacity = "0.6"))
                }
                ;
                if (m && !p) {
                    const t = r.querySelector(".blocksi-modal-time-dropdown");
                    t && (t.disabled = !0,
                    t.style.pointerEvents = "none",
                    t.style.opacity = "0.6");
                    const e = r.querySelector("#blocksi-hp-custom-time-input");
                    e && (e.disabled = !0,
                    e.style.pointerEvents = "none",
                    e.style.opacity = "0.6");
                    const n = r.querySelector(".blocksi-modal-reason-textarea");
                    n && (n.disabled = !0,
                    n.style.pointerEvents = "none",
                    n.style.opacity = "0.6",
                    n.style.cursor = "default")
                }
                const b = r.querySelector(".blocksi-modal-location-picker");
                let g = [];
                const f = t => {
                    const e = g.find((e => e.name === t));
                    s = e ? {
                        name: e.name,
                        endWithClass: !0 === e.endWithClass
                    } : null,
                    u()
                }
                ;
                b?.addEventListener("change", (t => {
                    const e = t.target;
                    e?.classList?.contains("blocksi-modal-location-select") && f(e.value)
                }
                ));
                const y = t => `\n\t\t\t\t<select class="blocksi-modal-location-select" aria-label="Location">\n\t\t\t\t\t<option value="" disabled selected>Select where you want to go</option>\n\t\t\t\t\t${t.map((t => {
                    const e = (n = t.name,
                    String(n ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;"));
                    var n;
                    return `<option value="${e}" title="${e}">${e}</option>`
                }
                )).join("")}\n\t\t\t\t</select>`;
                (async () => {
                    if (b)
                        try {
                            const e = await chrome.runtime.sendMessage({
                                type: t.HALL_PASS_LOCATIONS,
                                docSender: c.CONTENT_SCRIPT,
                                docReceiver: c.SERVICE_WORKER
                            })
                              , n = e?.success && Array.isArray(e.locations) ? e.locations : [];
                            if (!e?.success)
                                return void (b.innerHTML = '<div class="blocksi-modal-location-loading">Could not load locations. Please try again.</div>');
                            if (0 === n.length)
                                return void (b.innerHTML = '<div class="blocksi-modal-location-loading">No locations are available for you right now.</div>');
                            g = n,
                            b.innerHTML = y(n),
                            h(n),
                            u()
                        } catch (t) {
                            console.warn("[BLOCKSI-CONTENT-SCRIPT] Failed to load hall pass locations:", t),
                            b.innerHTML = '<div class="blocksi-modal-location-loading">Could not load locations. Please try again.</div>'
                        }
                }
                )();
                const E = r.querySelector(".blocksi-modal-time-dropdown")
                  , v = r.querySelector("#blocksi-hp-custom-time-input-wrapper")
                  , w = r.querySelector("#blocksi-hp-custom-time-input");
                m && !p || (E?.addEventListener("change", ( () => {
                    "other" === E.value ? v && (v.style.display = "block") : v && (v.style.display = "none"),
                    E.value && "" !== E.value ? E.classList.add("selected") : E.classList.remove("selected"),
                    u()
                }
                )),
                w?.addEventListener("input", ( () => {
                    u()
                }
                ))),
                setTimeout(( () => {
                    const t = r.querySelector(".blocksi-modal-reason-textarea");
                    t && (m && !p || (t.removeAttribute("disabled"),
                    t.removeAttribute("readonly"),
                    t.disabled = !1,
                    t.readOnly = !1,
                    t.style.pointerEvents = "auto",
                    t.style.cursor = "text",
                    t.style.userSelect = "text",
                    t.addEventListener("input", (t => {
                        const e = t.target;
                        let n = e.value;
                        n.length > 200 && (n = n.substring(0, 200),
                        e.value = n),
                        n.length > 0 && !Tt.test(n) && (n = n.replace(new RegExp("[^a-zA-Z0-9\\s.,'_():?!\\-]","g"), ""),
                        e.value = n),
                        l(n),
                        u()
                    }
                    ))))
                }
                ), 0);
                const S = r.querySelector(".blocksi-modal-close-button");
                if (S) {
                    const t = a?.status;
                    S.addEventListener("click", ( () => {
                        r.remove(),
                        "rejected" === t && fe(null)
                    }
                    ))
                }
                const T = r.querySelector(".blocksi-modal-discard-button");
                T?.addEventListener("click", ( () => {
                    a && "pending" === a.status && a.id && xo({
                        type: t.HALL_PASS_DISCARD,
                        docSender: c.CONTENT_SCRIPT,
                        docReceiver: c.SERVICE_WORKER,
                        payload: {
                            requestId: a.id,
                            location: a.location,
                            time: a.time,
                            reason: a.reason,
                            timestamp: a.timestamp || (a.createdAt ? new Date(a.createdAt).getTime() : Date.now())
                        }
                    }),
                    r.remove(),
                    fe(null)
                }
                ));
                const k = r.querySelector(".blocksi-modal-edit-button-footer");
                k?.addEventListener("click", ( () => {
                    r.remove(),
                    xe(e, !0)
                }
                ));
                const C = r.querySelector(".blocksi-modal-close-button-footer");
                if (C) {
                    const t = a?.status;
                    C.addEventListener("click", ( () => {
                        r.remove(),
                        "rejected" === t && fe(null)
                    }
                    ))
                }
                const _ = r.querySelector(".blocksi-modal-submit-button");
                _?.addEventListener("click", ( () => {
                    const e = s?.name || null
                      , n = r.querySelector(".blocksi-modal-time-dropdown")
                      , o = r.querySelector("#blocksi-hp-custom-time-input")
                      , i = r.querySelector(".blocksi-modal-reason-textarea")?.value;
                    let u = null;
                    if ("other" === n?.value) {
                        const t = o?.value?.trim();
                        if (t) {
                            const e = parseFloat(t);
                            !isNaN(e) && e > 0 && (u = String(e))
                        }
                    } else
                        n?.value && (u = n.value);
                    if (e && u && i.trim()) {
                        const n = l(i);
                        if (!n.valid)
                            return void Ne({
                                type: "error",
                                message: n.error || "Invalid reason",
                                duration: 5e3
                            });
                        const o = parseFloat(u)
                          , s = d(o, e);
                        if (!s.valid)
                            return void Ne({
                                type: "error",
                                message: s.error || "Invalid time selection",
                                duration: 5e3
                            });
                        _ instanceof HTMLButtonElement && (_.disabled = !0);
                        const m = {
                            location: e,
                            time: u,
                            reason: i.trim(),
                            timestamp: Date.now()
                        };
                        "pending" === a?.status && a?.id && (m.requestId = a.id,
                        m.update = !0),
                        xo({
                            type: t.HALL_PASS_REQUEST,
                            docSender: c.CONTENT_SCRIPT,
                            docReceiver: c.SERVICE_WORKER,
                            payload: m
                        }),
                        a && "pending" === a.status || fe("orange", 1),
                        r.remove()
                    } else
                        alert("Please fill in all fields before submitting.")
                }
                )),
                u(),
                document.querySelectorAll("#blocksi-hall-pass-form").forEach((t => t.remove())),
                document.body.appendChild(r)
            } catch (t) {
                console.warn("[BLOCKSI-CONTENT-SCRIPT] Error showing hall pass form:", t.message)
            } finally {
                re = !1
            }
        }
    }
    function Oe() {
        const t = document.getElementById("blocksi-hall-pass-form");
        if (t) {
            const e = t.querySelector(".blocksi-hall-pass-overlay") || t;
            e.__countdownInterval && (clearInterval(e.__countdownInterval),
            delete e.__countdownInterval),
            t.remove()
        }
        const e = document.getElementById("blocksi-hall-pass-history-modal");
        e && e.remove()
    }
    function Le(t, e) {
        try {
            const n = document.getElementById("blocksi-chat-notification-badge");
            if (!n)
                return;
            if (t.classList.contains("expanded")) {
                const e = t.querySelector(".blocksi-icon-wrapper.blocksi-chat-wrapper");
                if (!e)
                    return;
                "static" === getComputedStyle(e).position && (e.style.position = "relative"),
                e.contains(n) || e.appendChild(n)
            } else
                e.contains(n) || e.appendChild(n)
        } catch (t) {
            console.warn("[BLOCKSI-CONTENT-SCRIPT] Error moving chat badge:", t.message)
        }
    }
    function De() {
        document.querySelectorAll('.blocksi-chat-toast-notification[data-blocksi-group="chat"]').forEach((t => t.remove()))
    }
    function Pe(t) {
        document.querySelectorAll('.blocksi-chat-toast-notification[data-blocksi-group="chat"]').forEach((e => {
            const n = we(e.getAttribute("data-blocksi-count"));
            (0 === n || n <= t) && e.remove()
        }
        ))
    }
    function Me() {
        De(),
        document.getElementById("blocksi-chat-notification-badge")?.remove(),
        Te(0).catch((t => {
            console.warn("[BLOCKSI-CONTENT-SCRIPT] setStoredChatCount(0) failed:", t)
        }
        )),
        Ce(0).catch((t => {
            console.warn("[BLOCKSI-CONTENT-SCRIPT] setStoredChatToastDismissedCount(0) failed:", t)
        }
        ))
    }
    const qe = {
        checkUIElementsToErase: function() {
            try {
                const {ytSettings: t} = Ro;
                if (Ot())
                    return void (Ro.googleSearchAIDisable && (console.log("[BLOCKSI-CONTENT-SCRIPT] removing google search ai overview"),
                    be()));
                if (!window.location.hostname.includes("youtube.com"))
                    return;
                ae.includes(window.location.href) && function() {
                    const t = document.querySelector(".ytp-endscreen-content");
                    t && t.remove()
                }(),
                t.autoplay && (console.log("[BLOCKSI-CONTENT-SCRIPT] removing autoplay"),
                function() {
                    if (document.querySelector('div.ytp-autonav-toggle-button[aria-checked="true"]')) {
                        const t = document.querySelector(".ytp-autonav-toggle-button");
                        t instanceof HTMLElement && t.click()
                    }
                    const t = document.querySelector('button[data-tooltip-target-id="ytp-autonav-toggle-button"]');
                    t && t.remove()
                }()),
                t.sidebar && (console.log("[BLOCKSI-CONTENT-SCRIPT] removing sidebar"),
                function() {
                    const t = {
                        donation: document.querySelector("#donation-shelf"),
                        related: document.querySelector("#related"),
                        ads: document.querySelector("#player-ads"),
                        chat: document.querySelector("#chat-container"),
                        comments: document.querySelector("ytd-item-section-renderer.style-scope.ytd-watch-next-secondary-results-renderer"),
                        playlist: document.querySelector("#playlist"),
                        autoplay: document.querySelector("#panels-full-bleed-container"),
                        endscreen: document.querySelector(".ytp-endscreen-content")
                    };
                    if (t.donation && t.donation.remove(),
                    t.related && t.related.remove(),
                    t.ads && t.ads.remove(),
                    t.endscreen && t.endscreen.remove(),
                    t.chat) {
                        for (; t.chat.firstChild; )
                            t.chat.removeChild(t.chat.firstChild);
                        t.chat.style.display = "none"
                    }
                    if (t.comments) {
                        for (; t.comments.firstChild; )
                            t.comments.removeChild(t.comments.firstChild);
                        t.comments.style.display = "none"
                    }
                    if (t.playlist) {
                        for (; t.playlist.firstChild && !(t.playlist.firstChild instanceof HTMLElement && "chat-container" === t.playlist.firstChild.id); )
                            t.playlist.removeChild(t.playlist.firstChild);
                        t.playlist.style.display = "none"
                    }
                    t.autoplay && t.autoplay.remove()
                }()),
                t.comments && (console.log("[BLOCKSI-CONTENT-SCRIPT] removing comments"),
                function() {
                    const t = document.getElementById("comments");
                    t && t.remove()
                }()),
                t.shorts ? (console.log("[BLOCKSI-CONTENT-SCRIPT] removing shorts"),
                function() {
                    const t = document.querySelector(".ytp-shorts-button");
                    t && t.remove(),
                    document.querySelectorAll("ytd-reel-shelf-renderer, #contents > ytd-rich-section-renderer").forEach((t => {
                        t.remove()
                    }
                    )),
                    document.querySelectorAll("ytd-guide-entry-renderer").forEach((t => {
                        const e = t.querySelector('path[clip-rule="evenodd"][d*="m7.61 15.719"]')
                          , n = t.querySelector("yt-formatted-string")
                          , o = t.querySelector('a[title="Shorts"]');
                        (e || o || n && "Shorts" === n.textContent?.trim()) && t.remove()
                    }
                    )),
                    document.querySelectorAll("ytd-mini-guide-entry-renderer").forEach((t => {
                        const e = t.querySelector('path[clip-rule="evenodd"][d*="m7.61 15.719"]')
                          , n = t.querySelector('a[title="Shorts"]')
                          , o = t.querySelector(".title");
                        (e || n || o && "Shorts" === o.textContent?.trim()) && t.remove()
                    }
                    )),
                    document.querySelectorAll("yt-chip-cloud-chip-renderer").forEach((t => {
                        const e = t.querySelector(".ytChipShapeChip");
                        e && "Shorts" === e.textContent?.trim() && t.remove()
                    }
                    )),
                    location.host.includes("youtube.com") && (Array.from(document.querySelectorAll(".badge-shape-wiz__text")).filter((t => "SHORTS" === t.textContent?.trim())).forEach((t => {
                        let e = t
                          , n = 0;
                        for (; e && n < 10; ) {
                            if ("YTD-VIDEO-RENDERER" === e.tagName) {
                                e.remove();
                                break
                            }
                            e = e.parentElement,
                            n++
                        }
                    }
                    )),
                    document.querySelectorAll("grid-shelf-view-model").forEach((t => {
                        const e = t.querySelector("ytm-shorts-lockup-view-model-v2, ytm-shorts-lockup-view-model")
                          , n = t.querySelector('a[href*="/shorts/"]')
                          , o = t.querySelector('[class*="shortsLockup"]')
                          , i = t.querySelector('path[d*="m19.45,3.88"]');
                        (e || n || o || i) && t.remove()
                    }
                    )))
                }()) : async function() {
                    if (!location.host.includes("youtube.com"))
                        return;
                    const t = document.querySelectorAll("grid-shelf-view-model");
                    for (const e of t) {
                        const t = e.querySelector("ytm-shorts-lockup-view-model-v2, ytm-shorts-lockup-view-model")
                          , n = e.querySelector('a[href*="/shorts/"]')
                          , o = e.querySelector('[class*="shortsLockup"]')
                          , i = e.querySelector('path[d*="m19.45,3.88"]');
                        if (t || n || o || i) {
                            const t = e.querySelectorAll("ytm-shorts-lockup-view-model-v2, ytm-shorts-lockup-view-model");
                            for (const e of t) {
                                if (e.hasAttribute("data-blocksi-processed"))
                                    continue;
                                const t = lt(e);
                                if (t) {
                                    e.setAttribute("data-blocksi-processed", "true");
                                    try {
                                        (await G([t])).includes(t) && wt(e)
                                    } catch (t) {
                                        console.warn("[BLOCKSI] Error checking shorts video:", t)
                                    }
                                }
                            }
                        }
                    }
                    const e = Array.from(document.querySelectorAll(".badge-shape-wiz__text")).filter((t => "SHORTS" === t.textContent?.trim()));
                    for (const t of e) {
                        let e = t
                          , n = 0;
                        for (; e && n < 10; ) {
                            if ("YTD-VIDEO-RENDERER" === e.tagName) {
                                if (e.hasAttribute("data-blocksi-processed"))
                                    break;
                                const t = lt(e);
                                if (t) {
                                    e.setAttribute("data-blocksi-processed", "true");
                                    try {
                                        (await G([t])).includes(t) && wt(e)
                                    } catch (t) {
                                        console.warn("[BLOCKSI] Error checking shorts badge video:", t)
                                    }
                                }
                                break
                            }
                            e = e.parentElement,
                            n++
                        }
                    }
                }()
            } catch (t) {
                console.error("[BLOCKSI-CONTENT-SCRIPT] Error checking UI elements to erase:", t.message)
            }
        },
        removeGoogleAIOverview: be,
        addHelperIcons: function t() {
            if (document.body)
                try {
                    if (window.self !== window.top)
                        return void document.getElementById("blocksi-helper-icons")?.remove();
                    const {raiseHand: t, raiseHandState: e, chatBubble: n, aiChatbot: o, classActive: i, hallPassState: a, hallPassEnabled: r, teacherHallPassEnabled: s, hallPassPaused: c} = Ro
                      , l = t
                      , d = n && i
                      , u = o
                      , m = r && s && a && i;
                    if (!(l || d || u || m)) {
                        const t = document.getElementById("blocksi-helper-icons");
                        return void (t && t.remove())
                    }
                    document.querySelector("style[data-blocksi-styles]") || ( () => {
                        const t = document.createElement("style");
                        t.setAttribute("data-blocksi-styles", ""),
                        t.textContent = "\n\t\t.blocksi-helper-icons {\n\t\t\tposition: fixed !important;\n\t\t\tz-index: 999999 !important;\n\t\t\tdisplay: flex !important;\n\t\t\tflex-direction: column !important;\n\t\t\talign-items: center !important;\n\t\t\twidth: 75px !important;\n\t\t\tmin-height: 75px !important;\n\t\t\tfilter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.1)) !important;\n\t\t\tmargin: 0 !important;\n\t\t\tpadding: 0 !important;\n\t\t\tbox-sizing: border-box !important;\n\t\t\tfont-family: Arial, sans-serif !important;\n\t\t\ttransition: filter 0.2s ease !important;\n\t\t\tvisibility: visible !important;\n\t\t\topacity: 1 !important;\n\t\t\tpointer-events: auto !important;\n\t\t}\n\n\t\t.blocksi-helper-icons.dragging {\n\t\t\tfilter: drop-shadow(0 8px 16px rgba(0, 0, 0, 0.2)) !important;\n\t\t}\n\n\t\t/* Drawer direction control: expand up by default, or down with .expand-down */\n\t\t.blocksi-icons-container {\n\t\t\tposition: absolute !important;\n\t\t\tleft: 0 !important;\n\t\t\tright: 0 !important;\n\t\t\tbottom: var(--drawer-offset, 85px) !important; /* expand above button by default */\n\t\t\tdisplay: flex !important;\n\t\t\tflex-direction: column !important;\n\t\t\talign-items: center !important;\n\t\t\tgap: 30px !important;\n\t\t\tmargin: 0 !important;\n\t\t\tpadding: 0 !important;\n\t\t\topacity: 0;\n\t\t\ttransform: translateY(10px) scale(0.96);\n\t\t\tpointer-events: none;\n\t\t\ttransition: all 0.25s ease;\n\t\t\tfilter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1)) !important;\n\t\t\tbox-sizing: border-box !important;\n\t\t}\n\n\t\t/* When expanding down, position drawer below the button and reverse icon order */\n\t\t.blocksi-helper-icons.expand-down .blocksi-icons-container {\n\t\t\ttop: var(--drawer-offset, 85px) !important;\n\t\t\tbottom: auto !important;\n\t\t\tflex-direction: column-reverse !important;\n\t\t\ttransform: translateY(-10px) scale(0.96) !important;\n\t\t}\n\n\t\t.blocksi-helper-icons.expanded .blocksi-icons-container {\n\t\t\topacity: 1;\n\t\t\ttransform: translateY(0) scale(1);\n\t\t\tpointer-events: all;\n\t\t}\n\n\t\t.blocksi-helper-icons.expanded.expand-down .blocksi-icons-container {\n\t\t\ttransform: translateY(0) scale(1) !important;\n\t\t}\n\n\t\t.blocksi-toggle-button {\n\t\t\tall: unset;\n\t\t\tbox-sizing: border-box !important;\n\t\t\twidth: 75px !important;\n\t\t\theight: 75px !important;\n\t\t\tborder-radius: 50% !important;\n\t\t\tborder: 2px solid #2196F3 !important;\n\t\t\tbackground: rgba(255, 255, 255, 0.95) !important;\n\t\t\tcolor: #2196F3 !important;\n\t\t\tcursor: grab !important;\n\t\t\tfont-size: 32px !important;\n\t\t\tdisplay: flex !important;\n\t\t\talign-items: center !important;\n\t\t\tjustify-content: center !important;\n\t\t\tline-height: 1 !important;\n\t\t\tmargin: 0 !important;\n\t\t\tpadding: 0 !important;\n\t\t\tbox-shadow: 0 4px 15px rgba(33, 150, 243, 0.2),\n\t\t\t\t\t   inset 0 0 15px rgba(255, 255, 255, 0.5) !important;\n\t\t\ttransition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) !important;\n\t\t\ttext-align: center !important;\n\t\t\tfont-family: Arial, sans-serif !important;\n\t\t\tbackdrop-filter: blur(8px);\n\t\t\tmin-width: unset !important;\n\t\t\tmin-height: unset !important;\n\t\t\tmax-width: unset !important;\n\t\t\tmax-height: unset !important;\n\t\t\tuser-select: none !important;\n\t\t}\n\n\t\t.blocksi-helper-icons.expanded .blocksi-toggle-button {\n\t\t\tcursor: pointer !important;\n\t\t}\n\n\t\t.blocksi-toggle-button:hover {\n\t\t\ttransform: scale(1.1) !important;\n\t\t\tbox-shadow: 0 6px 20px rgba(33, 150, 243, 0.3),\n\t\t\t\t\t   inset 0 0 20px rgba(255, 255, 255, 0.6) !important;\n\t\t\tborder-color: #42a5f5 !important;\n\t\t\tcolor: #42a5f5 !important;\n\t\t\tcursor: grab !important;\n\t\t}\n\n\t\t.blocksi-toggle-button:active {\n\t\t\tcursor: grabbing !important;\n\t\t}\n\n\t\t.blocksi-helper-icons.expanded .blocksi-toggle-button {\n\t\t\twidth: 55px !important;\n\t\t\theight: 55px !important;\n\t\t\tfont-size: 28px !important;\n\t\t\tborder-width: 2px !important;\n\t\t}\n\n\t\t.blocksi-toggle-button.active {\n\t\t\ttransform: rotate(45deg) !important;\n\t\t\tcolor: #f44336 !important;\n\t\t\tborder-color: #f44336 !important;\n\t\t\tbox-shadow: 0 4px 15px rgba(244, 67, 54, 0.2),\n\t\t\t\t\t   inset 0 0 15px rgba(255, 255, 255, 0.5) !important;\n\t\t}\n\n\t\t.blocksi-toggle-button.active:hover {\n\t\t\ttransform: scale(1.1) rotate(45deg) !important;\n\t\t\tbox-shadow: 0 6px 20px rgba(244, 67, 54, 0.3),\n\t\t\t\t\t   inset 0 0 20px rgba(255, 255, 255, 0.6) !important;\n\t\t}\n\n\t\t.blocksi-icon {\n\t\t\tall: unset;\n\t\t\tbox-sizing: border-box !important;\n\t\t\twidth: 70px !important;\n\t\t\theight: 70px !important;\n\t\t\tborder-radius: 50% !important;\n\t\t\tborder: 2px solid #2196F3 !important;\n\t\t\tbackground: rgba(255, 255, 255, 0.95) !important;\n\t\t\tcursor: pointer !important;\n\t\t\tpadding: 8px !important;\n\t\t\tmargin: 0 !important;\n\t\t\tbox-shadow: 0 4px 15px rgba(33, 150, 243, 0.15),\n\t\t\t\t\t   inset 0 0 15px rgba(255, 255, 255, 0.5) !important;\n\t\t\ttransition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) !important;\n\t\t\tbackdrop-filter: blur(8px);\n\t\t\tmin-width: unset !important;\n\t\t\tmin-height: unset !important;\n\t\t\tmax-width: unset !important;\n\t\t\tmax-height: unset !important;\n\t\t}\n\n\t\t.blocksi-icon-wrapper {\n\t\t\tposition: relative !important;\n\t\t\twidth: 70px !important;\n\t\t\theight: 70px !important;\n\t\t\tdisplay: flex !important;\n\t\t\talign-items: center !important;\n\t\t\tjustify-content: center !important;\n\t\t\tbackground: transparent !important;\n\t\t\tbackground-color: transparent !important;\n\t\t\tborder: none !important;\n\t\t\tborder-color: transparent !important;\n\t\t\toutline: none !important;\n\t\t\tbox-shadow: none !important;\n\t\t\tpadding: 0 !important;\n\t\t\tmargin: 0 !important;\n\t\t}\n\n\t\t.blocksi-icon-wrapper.blocksi-hall-pass-request-wrapper,\n\t\t.blocksi-icon-wrapper.blocksi-hall-pass-history-wrapper {\n\t\t\tbackground: transparent !important;\n\t\t\tbackground-color: transparent !important;\n\t\t\tborder: none !important;\n\t\t\tborder-color: transparent !important;\n\t\t\toutline: none !important;\n\t\t\tbox-shadow: none !important;\n\t\t\tpadding: 0 !important;\n\t\t\tmargin: 0 !important;\n\t\t}\n\n\t\t.blocksi-icon-wrapper.blocksi-hall-pass-request-wrapper:hover,\n\t\t.blocksi-icon-wrapper.blocksi-hall-pass-history-wrapper:hover,\n\t\t.blocksi-icon-wrapper.blocksi-hall-pass-request-wrapper:active,\n\t\t.blocksi-icon-wrapper.blocksi-hall-pass-history-wrapper:active,\n\t\t.blocksi-icon-wrapper.blocksi-hall-pass-request-wrapper:focus,\n\t\t.blocksi-icon-wrapper.blocksi-hall-pass-history-wrapper:focus {\n\t\t\tbackground: transparent !important;\n\t\t\tbackground-color: transparent !important;\n\t\t\tborder: none !important;\n\t\t\tborder-color: transparent !important;\n\t\t\toutline: none !important;\n\t\t\tbox-shadow: none !important;\n\t\t}\n\n\t\t.blocksi-icon-wrapper.blocksi-hall-pass-request-wrapper *,\n\t\t.blocksi-icon-wrapper.blocksi-hall-pass-history-wrapper * {\n\t\t\tbackground: transparent !important;\n\t\t\tbackground-color: transparent !important;\n\t\t}\n\n\t\t.blocksi-icon.blocksi-hall-pass-request,\n\t\t.blocksi-icon.blocksi-hall-pass-history {\n\t\t\twidth: 70px !important;\n\t\t\theight: 70px !important;\n\t\t\tborder: none !important;\n\t\t\tborder-color: transparent !important;\n\t\t\tbackground: transparent !important;\n\t\t\tbackground-color: transparent !important;\n\t\t\tpadding: 0 !important;\n\t\t\tmargin: 0 !important;\n\t\t\tborder-radius: 0 !important;\n\t\t\tbox-shadow: none !important;\n\t\t\tbackdrop-filter: none !important;\n\t\t\toutline: none !important;\n\t\t\toutline-offset: 0 !important;\n\t\t\tobject-fit: contain !important;\n\t\t\tdisplay: block !important;\n\t\t}\n\n\t\t.blocksi-icon.blocksi-hall-pass-request img,\n\t\t.blocksi-icon.blocksi-hall-pass-history img,\n\t\t.blocksi-icon-wrapper.blocksi-hall-pass-request-wrapper img,\n\t\t.blocksi-icon-wrapper.blocksi-hall-pass-history-wrapper img {\n\t\t\tbackground: transparent !important;\n\t\t\tbackground-color: transparent !important;\n\t\t\tborder: none !important;\n\t\t\tborder-color: transparent !important;\n\t\t\toutline: none !important;\n\t\t\tbox-shadow: none !important;\n\t\t\tdisplay: block !important;\n\t\t}\n\n\t\t/* Notification badge for hall pass icons */\n\t\t.blocksi-notification-badge {\n\t\t\tposition: absolute !important;\n\t\t\ttop: -2px !important;\n\t\t\tright: -2px !important;\n\t\t\twidth: 20px !important;\n\t\t\theight: 20px !important;\n\t\t\tborder-radius: 50% !important;\n\t\t\tborder: 2px solid white !important;\n\t\t\tdisplay: flex !important;\n\t\t\talign-items: center !important;\n\t\t\tjustify-content: center !important;\n\t\t\tfont-size: 11px !important;\n\t\t\tfont-weight: 400 !important;\n\t\t\tcolor: white !important;\n\t\t\tz-index: 10 !important;\n\t\t\tbox-shadow: 0 2px 4px rgba(0, 0, 0, 0.2) !important;\n\t\t}\n\n\t\t/* Notification badge for chat notifications */\n\t\t.blocksi-chat-notification-badge {\n\t\t\tposition: absolute !important;\n\t\t\ttop: -12px !important;\n\t\t\tright: -12px !important;\n\t\t\twidth: 35px !important;\n\t\t\theight: 35px !important;\n\t\t\tborder-radius: 50% !important;\n\t\t\tborder: 2px solid white !important;\n\t\t\tdisplay: flex !important;\n\t\t\talign-items: center !important;\n\t\t\tjustify-content: center !important;\n\t\t\tfont-size: 11px !important;\n\t\t\tfont-weight: 400 !important;\n\t\t\tcolor: white !important;\n\t\t\tz-index: 10 !important;\n\t\t\tbox-shadow: 0 2px 4px rgba(0, 0, 0, 0.2) !important;\n\t\t}\n\n\t\t.blocksi-chat-notification-badge.blocksi-hp-badge-green {\n\t\t\tbackground-color: #4CAF50 !important;\n\t\t}\n\n\t\t.blocksi-notification-badge.blocksi-hp-badge-green {\n\t\t\tbackground-color: #4CAF50 !important;\n\t\t}\n\n\t\t.blocksi-notification-badge.blocksi-hp-badge-red {\n\t\t\tbackground-color: #F44336 !important;\n\t\t}\n\n\t\t.blocksi-notification-badge.blocksi-hp-badge-orange {\n\t\t\tbackground-color: #FF9800 !important;\n\t\t}\n\n\t\t.blocksi-icon:hover {\n\t\t\ttransform: scale(1.1) !important;\n\t\t\tbox-shadow: 0 6px 20px rgba(33, 150, 243, 0.25),\n\t\t\t\t\t   inset 0 0 20px rgba(255, 255, 255, 0.6) !important;\n\t\t\tborder-color: #42a5f5 !important;\n\t\t}\n\n\t\t.blocksi-icon-wrapper.blocksi-ai-chatbot-wrapper {\n\t\t\twidth: 79px !important;\n\t\t\theight: 79px !important;\n\t\t}\n\n\t\t.blocksi-icon.blocksi-ai-chatbot {\n\t\t\tbox-sizing: border-box !important;\n\t\t\tflex: none !important;\n\t\t\twidth: 121px !important;\n\t\t\theight: 121px !important;\n\t\t\tmargin: -21px !important;\n\t\t\tpadding: 0 !important;\n\t\t\tbackground: transparent !important;\n\t\t\tbox-shadow: none !important;\n\t\t\tborder-radius: 0 !important;\n\t\t\tborder: none !important;\n\t\t\tbackdrop-filter: none !important;\n\t\t\tobject-fit: contain !important;\n\t\t}\n\n\t\t.blocksi-icon.blocksi-ai-chatbot:hover {\n\t\t\tborder: none !important;\n\t\t\tbackground: transparent !important;\n\t\t\tbox-shadow: none !important;\n\t\t}\n\n\t\t/* Override general icon hover for hall pass icons - ensure no background square, border, or white glow */\n\t\t.blocksi-icon-wrapper.blocksi-hall-pass-request-wrapper:hover .blocksi-icon.blocksi-hall-pass-request,\n\t\t.blocksi-icon-wrapper.blocksi-hall-pass-history-wrapper:hover .blocksi-icon.blocksi-hall-pass-history,\n\t\t.blocksi-icon-wrapper.blocksi-hall-pass-request-wrapper .blocksi-icon.blocksi-hall-pass-request:hover,\n\t\t.blocksi-icon-wrapper.blocksi-hall-pass-history-wrapper .blocksi-icon.blocksi-hall-pass-history:hover,\n\t\t.blocksi-icon.blocksi-hall-pass-request:hover,\n\t\t.blocksi-icon.blocksi-hall-pass-history:hover {\n\t\t\ttransform: scale(1.1) !important;\n\t\t\tbox-shadow: none !important;\n\t\t\tbackground: transparent !important;\n\t\t\tbackground-color: transparent !important;\n\t\t\tborder: none !important;\n\t\t\tborder-color: transparent !important;\n\t\t\tborder-radius: 0 !important;\n\t\t\tbackdrop-filter: none !important;\n\t\t\toutline: none !important;\n\t\t\toutline-offset: 0 !important;\n\t\t}\n\n\t\t.blocksi-icon-wrapper.blocksi-hall-pass-request-wrapper:hover img,\n\t\t.blocksi-icon-wrapper.blocksi-hall-pass-history-wrapper:hover img,\n\t\t.blocksi-icon-wrapper.blocksi-hall-pass-request-wrapper .blocksi-icon.blocksi-hall-pass-request:hover img,\n\t\t.blocksi-icon-wrapper.blocksi-hall-pass-history-wrapper .blocksi-icon.blocksi-hall-pass-history:hover img,\n\t\t.blocksi-icon.blocksi-hall-pass-request:hover img,\n\t\t.blocksi-icon.blocksi-hall-pass-history:hover img {\n\t\t\tbackground: transparent !important;\n\t\t\tbackground-color: transparent !important;\n\t\t\tborder: none !important;\n\t\t\tborder-color: transparent !important;\n\t\t\toutline: none !important;\n\t\t\tbox-shadow: none !important;\n\t\t}\n\n\t\t@keyframes pulse {\n\t\t\t0% { transform: scale(1); }\n\t\t\t50% { transform: scale(1.05); }\n\t\t\t100% { transform: scale(1); }\n\t\t}\n\n\t\t.blocksi-helper-icons:not(.expanded) .blocksi-toggle-button {\n\t\t\tanimation: pulse 2s infinite;\n\t\t}\n\n\t\t@keyframes shake {\n\t\t\t0%, 100% { transform: scale(1.05) rotate(0deg); }\n\t\t\t25% { transform: scale(1.05) rotate(-5deg); }\n\t\t\t75% { transform: scale(1.05) rotate(5deg); }\n\t\t}\n\n\t\t@keyframes glow {\n\t\t\t0%, 100% { \n\t\t\t\tbox-shadow: 0 4px 15px rgba(244, 67, 54, 0.3),\n\t\t\t\t\t\t   inset 0 0 15px rgba(244, 67, 54, 0.2) !important;\n\t\t\t}\n\t\t\t50% { \n\t\t\t\tbox-shadow: 0 4px 25px rgba(244, 67, 54, 0.5),\n\t\t\t\t\t\t   inset 0 0 25px rgba(244, 67, 54, 0.4) !important;\n\t\t\t}\n\t\t}\n\n\t\t.blocksi-icon.blocksi-hand.active {\n\t\t\tbackground: #ffebee !important;\n\t\t\tborder-color: #f44336 !important;\n\t\t\tcursor: not-allowed !important;\n\t\t\tfilter: brightness(1.05) !important;\n\t\t\tanimation: shake 1s ease-in-out infinite, glow 2s ease-in-out infinite !important;\n\t\t\ttransform-origin: center center !important;\n\t\t}\n\n\t\t.blocksi-icon.blocksi-hand.active::after {\n\t\t\tcontent: '' !important;\n\t\t\tposition: absolute !important;\n\t\t\ttop: 0 !important;\n\t\t\tleft: 0 !important;\n\t\t\tright: 0 !important;\n\t\t\tbottom: 0 !important;\n\t\t\tborder-radius: 50% !important;\n\t\t\tbackground: radial-gradient(circle, rgba(244, 67, 54, 0.1) 0%, rgba(244, 67, 54, 0) 70%) !important;\n\t\t\tpointer-events: none !important;\n\t\t}\n\n\t\t.blocksi-icon.blocksi-hand.active:hover {\n\t\t\ttransform: scale(1.05) !important;\n\t\t\tanimation: shake 1s ease-in-out infinite, glow 2s ease-in-out infinite !important;\n\t\t\tfilter: brightness(1.1) !important;\n\t\t}\n\n\t\t.blocksi-helper-icons.expanded .blocksi-icon.blocksi-hand.active {\n\t\t\tanimation: shake 1s ease-in-out infinite, glow 2s ease-in-out infinite !important;\n\t\t}\n\n\t\t/* Notification Styles */\n\t\t.blocksi-notifications {\n\t\t\tposition: fixed !important;\n\t\t\tbottom: 20px !important;\n\t\t\tleft: 50% !important;\n\t\t\ttransform: translateX(-50%) !important;\n\t\t\tz-index: 10000 !important;\n\t\t\tdisplay: flex !important;\n\t\t\tflex-direction: column !important;\n\t\t\tgap: 10px !important;\n\t\t\tpointer-events: none !important;\n\t\t\talign-items: center !important;\n\t\t}\n\n\t\t.blocksi-notification {\n\t\t\tposition: relative !important;\n\t\t\tbackground-color: transparent !important;\n\t\t\tborder-radius: 4px !important;\n\t\t\tbox-shadow: none !important;\n\t\t\tpadding: 0 !important;\n\t\t\tmin-width: 300px !important;\n\t\t\tmax-width: 518px !important;\n\t\t\twidth: 100% !important;\n\t\t\theight: 44px !important;\n\t\t\tdisplay: flex !important;\n\t\t\talign-items: center !important;\n\t\t\tjustify-content: space-between !important;\n\t\t\tpointer-events: all !important;\n\t\t\tanimation: slideInUp 0.3s ease-out !important;\n\t\t\toverflow: hidden !important;\n\t\t}\n\n\t\t.blocksi-chat-toast-notification {\n\t\t\tposition: relative !important;\n\t\t\tbackground-color: transparent !important;\n\t\t\tborder-radius: 4px !important;\n\t\t\tbox-shadow: none !important;\n\t\t\tpadding: 0 !important;\n\t\t\tmin-width: 300px !important;\n\t\t\tmax-width: 518px !important;\n\t\t\twidth: 100% !important;\n\t\t\theight: 64px !important;\n\t\t\tdisplay: flex !important;\n\t\t\talign-items: center !important;\n\t\t\tjustify-content: space-between !important;\n\t\t\tpointer-events: all !important;\n\t\t\tanimation: slideInUp 0.3s ease-out !important;\n\t\t\toverflow: hidden !important;\n\t\t}\n\n\t\t.blocksi-notification-error {\n\t\t\t/* Background image set via inline style */\n\t\t\tcolor: white !important;\n\t\t}\n\n\t\t.blocksi-notification-success {\n\t\t\t/* Background image set via inline style */\n\t\t\tcolor: white !important;\n\t\t}\n\n\t\t.blocksi-notification-info {\n\t\t\t/* Background image set via inline style */\n\t\t\tcolor: white !important;\n\t\t}\n\n\t\t.blocksi-hp-notification-message {\n\t\t\tfont-size: 14px !important;\n\t\t\tfont-weight: 500 !important;\n\t\t\tflex: 1 !important;\n\t\t\tmargin-left: 16px !important;\n\t\t\tmargin-right: 50px !important;\n\t\t\tpadding: 12px 0 !important;\n\t\t\tcolor: white !important;\n\t\t\twhite-space: nowrap !important;\n\t\t\toverflow: hidden !important;\n\t\t\ttext-overflow: ellipsis !important;\n\t\t}\n\n\t\t.blocksi-notification-success .blocksi-hp-notification-message {\n\t\t\tcolor: white !important;\n\t\t}\n\n\t\t.blocksi-notification-error .blocksi-hp-notification-message {\n\t\t\tcolor: white !important;\n\t\t}\n\n\t\t.blocksi-notification-info .blocksi-hp-notification-message {\n\t\t\tcolor: white !important;\n\t\t}\n\n\t\t.blocksi-hp-notification-close {\n\t\t\tbackground: none !important;\n\t\t\tborder: none !important;\n\t\t\tcolor: white !important;\n\t\t\tfont-size: 18px !important;\n\t\t\tcursor: pointer !important;\n\t\t\tpadding: 0 !important;\n\t\t\twidth: 20px !important;\n\t\t\theight: 20px !important;\n\t\t\tdisplay: flex !important;\n\t\t\talign-items: center !important;\n\t\t\tjustify-content: center !important;\n\t\t\tborder-radius: 50% !important;\n\t\t\ttransition: opacity 0.2s !important;\n\t\t\tmargin-right: 13px !important;\n\t\t\tz-index: 1 !important;\n\t\t}\n\n\t\t.blocksi-hp-notification-close:hover {\n\t\t\topacity: 0.8 !important;\n\t\t}\n\n\t\t@keyframes slideInUp {\n\t\t\tfrom {\n\t\t\t\ttransform: translateY(100px);\n\t\t\t\topacity: 0;\n\t\t\t}\n\t\t\tto {\n\t\t\t\ttransform: translateY(0);\n\t\t\t\topacity: 1;\n\t\t\t}\n\t\t}\n\n\t\t@keyframes slideInRight {\n\t\t\tfrom {\n\t\t\t\ttransform: translateX(100%) !important;\n\t\t\t\topacity: 0 !important;\n\t\t\t}\n\t\t\tto {\n\t\t\t\ttransform: translateX(0) !important;\n\t\t\t\topacity: 1 !important;\n\t\t\t}\n\t\t}\n\n\t\t/* Hall Pass Form Overlay Styles */\n\t\t.blocksi-hall-pass-overlay {\n\t\t\tposition: fixed !important;\n\t\t\ttop: 0 !important;\n\t\t\tleft: 0 !important;\n\t\t\twidth: 100vw !important;\n\t\t\theight: 100vh !important;\n\t\t\tbackground-color: rgba(0, 0, 0, 0.5) !important;\n\t\t\tdisplay: flex !important;\n\t\t\tjustify-content: center !important;\n\t\t\talign-items: center !important;\n\t\t\tz-index: 10001 !important;\n\t\t}\n\n\t\t.blocksi-hall-pass-modal {\n\t\t\tbackground: white !important;\n\t\t\tborder-radius: 12px !important;\n\t\t\tbox-shadow: 0 10px 30px rgba(0, 0, 0, 0.3) !important;\n\t\t\twidth: 90% !important;\n\t\t\tmax-width: 480px !important;\n\t\t\tmax-height: 90vh !important;\n\t\t\toverflow-y: auto !important;\n\t\t\tpadding: 0 !important;\n\t\t}\n\n\t\t.blocksi-modal-header {\n\t\t\tdisplay: flex !important;\n\t\t\tjustify-content: space-between !important;\n\t\t\talign-items: center !important;\n\t\t\tpadding: 16px 24px !important;\n\t\t\tborder-bottom: 1px solid #e0e0e0 !important;\n\t\t\tbackground: #4477F2 !important;\n\t\t\tborder-radius: 12px 12px 0 0 !important;\n\t\t}\n\n\t\t.blocksi-modal-title {\n\t\t\tmargin: 0 !important;\n\t\t\tfont-size: 18px !important;\n\t\t\tfont-weight: 400 !important;\n\t\t\tcolor: white !important;\n\t\t}\n\n\t\t.blocksi-modal-close-button {\n\t\t\tbackground: none !important;\n\t\t\tborder: none !important;\n\t\t\tcolor: white !important;\n\t\t\tfont-size: 20px !important;\n\t\t\tline-height: 1 !important;\n\t\t\tcursor: pointer !important;\n\t\t\tpadding: 0 !important;\n\t\t\twidth: 24px !important;\n\t\t\theight: 24px !important;\n\t\t\tdisplay: flex !important;\n\t\t\talign-items: center !important;\n\t\t\tjustify-content: center !important;\n\t\t\tborder-radius: 4px !important;\n\t\t\ttransition: background-color 0.2s !important;\n\t\t}\n\n\t\t.blocksi-modal-close-button:hover {\n\t\t\tbackground-color: rgba(255, 255, 255, 0.2) !important;\n\t\t}\n\n\t\t.blocksi-modal-content {\n\t\t\tpadding: 0 !important;\n\t\t}\n\n\t\t.blocksi-modal-form-section {\n\t\t\tmargin-bottom: 18px !important;\n\t\t\tpadding: 0 24px !important;\n\t\t}\n\n\t\t.blocksi-modal-form-section:first-of-type {\n\t\t\tpadding-top: 20px !important;\n\t\t\tmargin-top: 0 !important;\n\t\t}\n\n\t\t.blocksi-modal-section-label {\n\t\t\tdisplay: block !important;\n\t\t\tfont-size: 16px !important;\n\t\t\tfont-weight: 500 !important;\n\t\t\tcolor: #333 !important;\n\t\t\tmargin-bottom: 12px !important;\n\t\t}\n\n\t\t.blocksi-modal-location-picker {\n\t\t\tdisplay: block !important;\n\t\t}\n\n\t\t.blocksi-modal-location-select {\n\t\t\twidth: 100% !important;\n\t\t\tpadding: 12px 15px !important;\n\t\t\tborder: 2px solid #e0e0e0 !important;\n\t\t\tborder-radius: 8px !important;\n\t\t\tfont-size: 16px !important;\n\t\t\tbackground: white !important;\n\t\t\tcolor: #333 !important;\n\t\t\tcursor: pointer !important;\n\t\t\ttransition: all 0.2s !important;\n\t\t\t/* Native appearance kept on purpose: it draws the disclosure arrow,\n\t\t\t   which nothing in this stylesheet supplies. */\n\t\t}\n\n\t\t.blocksi-modal-location-select:focus {\n\t\t\toutline: none !important;\n\t\t\tborder-color: #4477F2 !important;\n\t\t\tcolor: #000 !important;\n\t\t}\n\n\t\t.blocksi-modal-location-loading {\n\t\t\ttext-align: center !important;\n\t\t\tpadding: 16px 8px !important;\n\t\t\tcolor: #6B7280 !important;\n\t\t\tfont-size: 13px !important;\n\t\t}\n\n\t\t.blocksi-modal-time-selector {\n\t\t\tposition: relative !important;\n\t\t}\n\n\t\t.blocksi-modal-time-dropdown {\n\t\t\twidth: 100% !important;\n\t\t\tpadding: 12px 40px 12px 15px !important;\n\t\t\tborder: 2px solid #e0e0e0 !important;\n\t\t\tborder-radius: 8px !important;\n\t\t\tfont-size: 16px !important;\n\t\t\tbackground: white !important;\n\t\t\tcolor: #333 !important;\n\t\t\tcursor: pointer !important;\n\t\t\t-webkit-appearance: none !important;\n\t\t\t-moz-appearance: none !important;\n\t\t\tappearance: none !important;\n\t\t\ttransition: all 0.2s !important;\n\t\t}\n\n\t\t.blocksi-modal-time-dropdown:focus {\n\t\t\toutline: none !important;\n\t\t\tborder-color: #4477F2 !important;\n\t\t\tcolor: #000 !important;\n\t\t}\n\n\t\t.blocksi-modal-time-dropdown.selected {\n\t\t\tborder-color: #4477F2 !important;\n\t\t\tbackground-color: #F0F7FF !important;\n\t\t\tcolor: #000 !important;\n\t\t}\n\n\t\t.blocksi-modal-time-dropdown option {\n\t\t\tcolor: #000 !important;\n\t\t\tbackground: white !important;\n\t\t}\n\n\t\t.blocksi-modal-dropdown-arrow {\n\t\t\tposition: absolute !important;\n\t\t\tright: 15px !important;\n\t\t\ttop: 50% !important;\n\t\t\ttransform: translateY(-50%) !important;\n\t\t\tcolor: #666 !important;\n\t\t\tpointer-events: none !important;\n\t\t}\n\n\t\t.blocksi-modal-custom-time-input-wrapper {\n\t\t\tmargin-top: 8px !important;\n\t\t\twidth: 100% !important;\n\t\t\tbox-sizing: border-box !important;\n\t\t}\n\n\t\t.blocksi-modal-custom-time-input {\n\t\t\twidth: 100% !important;\n\t\t\tpadding: 12px 15px !important;\n\t\t\tborder: 2px solid #e0e0e0 !important;\n\t\t\tborder-radius: 8px !important;\n\t\t\tfont-size: 16px !important;\n\t\t\tbackground-color: #F5F5F5 !important;\n\t\t\tcolor: #333 !important;\n\t\t\tbox-sizing: border-box !important;\n\t\t\ttransition: all 0.2s !important;\n\t\t}\n\n\t\t.blocksi-modal-custom-time-input:focus {\n\t\t\toutline: none !important;\n\t\t\tborder-color: #4477F2 !important;\n\t\t\tbackground-color: white !important;\n\t\t}\n\n\t\t.blocksi-modal-custom-time-input::placeholder {\n\t\t\tcolor: #999 !important;\n\t\t}\n\n\t\t.blocksi-modal-custom-time-hint {\n\t\t\tfont-size: 12px !important;\n\t\t\tcolor: #666 !important;\n\t\t\tmargin-top: 4px !important;\n\t\t\tdisplay: block !important;\n\t\t}\n\n\t\t.blocksi-modal-reason-textarea {\n\t\t\twidth: 100% !important;\n\t\t\tpadding: 12px 15px !important;\n\t\t\tborder: 2px solid #e0e0e0 !important;\n\t\t\tborder-radius: 8px !important;\n\t\t\tfont-size: 16px !important;\n\t\t\tfont-family: inherit !important;\n\t\t\tresize: vertical !important;\n\t\t\tmin-height: 70px !important;\n\t\t\ttext-align: left !important;\n\t\t\tbox-sizing: border-box !important;\n\t\t\tbackground: white !important;\n\t\t\tcolor: #333 !important;\n\t\t\twhite-space: pre-wrap !important;\n\t\t\tword-wrap: break-word !important;\n\t\t\toverflow-wrap: break-word !important;\n\t\t\toverflow-x: hidden !important;\n\t\t\toverflow-y: auto !important;\n\t\t}\n\n\t\t.blocksi-modal-reason-textarea::placeholder {\n\t\t\tcolor: #999 !important;\n\t\t}\n\n\t\t.blocksi-modal-reason-textarea:focus {\n\t\t\toutline: none !important;\n\t\t\tborder-color: #4477F2 !important;\n\t\t}\n\n\t\t.blocksi-modal-footer {\n\t\t\tdisplay: flex !important;\n\t\t\tjustify-content: space-between !important;\n\t\t\tgap: 15px !important;\n\t\t\tmargin-top: 0 !important;\n\t\t\tpadding: 16px 24px 24px !important;\n\t\t\tborder-top: 1px solid #e0e0e0 !important;\n\t\t}\n\n\t\t.blocksi-modal-discard-button {\n\t\t\tflex: 1 !important;\n\t\t\tpadding: 12px 24px !important;\n\t\t\tborder: 2px solid #e0e0e0 !important;\n\t\t\tborder-radius: 8px !important;\n\t\t\tbackground: white !important;\n\t\t\tcolor: #666 !important;\n\t\t\tfont-size: 16px !important;\n\t\t\tfont-weight: 500 !important;\n\t\t\tcursor: pointer !important;\n\t\t\ttransition: all 0.2s !important;\n\t\t}\n\n\t\t.blocksi-modal-discard-button:hover {\n\t\t\tborder-color: #ccc !important;\n\t\t\tbackground-color: #f5f5f5 !important;\n\t\t}\n\n\t\t.blocksi-modal-submit-button {\n\t\t\tflex: 1 !important;\n\t\t\tpadding: 12px 24px !important;\n\t\t\tborder: none !important;\n\t\t\tborder-radius: 8px !important;\n\t\t\tbackground: #4477F2 !important;\n\t\t\tcolor: white !important;\n\t\t\tfont-size: 16px !important;\n\t\t\tfont-weight: 500 !important;\n\t\t\tcursor: pointer !important;\n\t\t\ttransition: all 0.2s !important;\n\t\t}\n\n\t\t.blocksi-modal-submit-button:hover:not(:disabled) {\n\t\t\tbackground: #3566D0 !important;\n\t\t\ttransform: translateY(-1px) !important;\n\t\t\tbox-shadow: 0 4px 12px rgba(68, 119, 242, 0.3) !important;\n\t\t}\n\n\t\t.blocksi-modal-submit-button:disabled {\n\t\t\tbackground: #9CA3AF !important;\n\t\t\tcursor: not-allowed !important;\n\t\t\topacity: 0.6 !important;\n\t\t}\n\n\t\t/* Status Badge Styles */\n\t\t.blocksi-modal-status-badge {\n\t\t\tdisplay: inline-flex !important;\n\t\t\talign-items: center !important;\n\t\t\tgap: 8px !important;\n\t\t\tpadding: 8px 16px !important;\n\t\t\tborder-radius: 20px !important;\n\t\t\tborder: none !important;\n\t\t\tfont-size: 14px !important;\n\t\t\tfont-weight: 500 !important;\n\t\t\tcursor: default !important;\n\t\t\tpointer-events: none !important;\n\t\t}\n\n\t\t.blocksi-modal-status-badge.blocksi-hp-status-pending {\n\t\t\tbackground-color: #FFE5D0 !important;\n\t\t\tcolor: #F68A37 !important;\n\t\t}\n\n\t\t.blocksi-modal-status-badge.blocksi-hp-status-approved {\n\t\t\tbackground-color: #4CAF50 !important;\n\t\t\tcolor: white !important;\n\t\t}\n\n\t\t.blocksi-modal-status-badge.blocksi-hp-status-rejected {\n\t\t\tbackground-color: #FFEBEE !important;\n\t\t\tborder: 1px solid #F44336 !important;\n\t\t\tcolor: #F44336 !important;\n\t\t}\n\n\t\t.blocksi-modal-status-icon {\n\t\t\twidth: 17px !important;\n\t\t\theight: 17px !important;\n\t\t\tdisplay: inline-block !important;\n\t\t\tflex-shrink: 0 !important;\n\t\t}\n\n\t\t.blocksi-modal-status-badge.blocksi-hp-status-pending .blocksi-modal-status-icon {\n\t\t\t/* Icon color is already set in SVG (#F68A37) */\n\t\t}\n\n\t\t.blocksi-modal-status-badge.blocksi-hp-status-rejected .blocksi-modal-status-icon {\n\t\t\t/* Icon color is already set in SVG (#DF382B) */\n\t\t}\n\n\t\t.blocksi-modal-status-text {\n\t\t\tfont-weight: 500 !important;\n\t\t}\n\t\t\n\t\t.blocksi-modal-status-badge.blocksi-hp-status-rejected .blocksi-modal-status-text {\n\t\t\tfont-weight: 400 !important;\n\t\t}\n\n\t\t/* Rejection Reason Styles - text must start from top-left, not centered */\n\t\t.blocksi-modal-rejection-reason,\n\t\t.blocksi-hall-pass-modal .blocksi-modal-rejection-reason {\n\t\t\tdisplay: block !important;\n\t\t\tpadding: 12px 15px !important;\n\t\t\tborder: 2px solid #E0E0E0 !important;\n\t\t\tborder-radius: 2px !important;\n\t\t\tbackground-color: #FAFAFA !important;\n\t\t\tcolor: #333 !important;\n\t\t\tfont-size: 16px !important;\n\t\t\tline-height: 1.5 !important;\n\t\t\ttext-align: left !important;\n\t\t\tdirection: ltr !important;\n\t\t\tmin-height: 60px !important;\n\t\t\tmax-height: 200px !important;\n\t\t\twidth: 100% !important;\n\t\t\tbox-sizing: border-box !important;\n\t\t\twhite-space: pre-wrap !important;\n\t\t\tword-wrap: break-word !important;\n\t\t\toverflow-wrap: break-word !important;\n\t\t\toverflow-x: hidden !important;\n\t\t\toverflow-y: auto !important;\n\t\t}\n\n\t\t/* Edit Button Styles */\n\t\t.blocksi-modal-edit-button {\n\t\t\tflex: 1 !important;\n\t\t\tpadding: 12px 24px !important;\n\t\t\tborder: 2px solid #4477F2 !important;\n\t\t\tborder-radius: 8px !important;\n\t\t\tbackground: white !important;\n\t\t\tcolor: #4477F2 !important;\n\t\t\tfont-size: 16px !important;\n\t\t\tfont-weight: 500 !important;\n\t\t\tcursor: pointer !important;\n\t\t\ttransition: all 0.2s !important;\n\t\t}\n\n\t\t.blocksi-modal-edit-button:hover {\n\t\t\tbackground-color: #EFF6FF !important;\n\t\t\tborder-color: #3566D0 !important;\n\t\t}\n\n\t\t.blocksi-modal-edit-button-footer {\n\t\t\tflex: 1 !important;\n\t\t\tpadding: 12px 24px !important;\n\t\t\tborder: 2px solid #4477F2 !important;\n\t\t\tborder-radius: 8px !important;\n\t\t\tbackground: white !important;\n\t\t\tcolor: #4477F2 !important;\n\t\t\tfont-size: 16px !important;\n\t\t\tfont-weight: 500 !important;\n\t\t\tcursor: pointer !important;\n\t\t\ttransition: all 0.2s !important;\n\t\t}\n\n\t\t.blocksi-modal-edit-button-footer:hover {\n\t\t\tbackground-color: #EFF6FF !important;\n\t\t\tborder-color: #2563EB !important;\n\t\t}\n\n\t\t/* Close Button Footer Styles */\n\t\t.blocksi-modal-close-button-footer {\n\t\t\tflex: 1 !important;\n\t\t\tpadding: 12px 24px !important;\n\t\t\tborder: none !important;\n\t\t\tborder-radius: 8px !important;\n\t\t\tbackground: #4477F2 !important;\n\t\t\tcolor: white !important;\n\t\t\tfont-size: 16px !important;\n\t\t\tfont-weight: 500 !important;\n\t\t\tcursor: pointer !important;\n\t\t\ttransition: all 0.2s !important;\n\t\t}\n\n\t\t.blocksi-modal-close-button-footer:hover {\n\t\t\tbackground: #2563EB !important;\n\t\t\ttransform: translateY(-1px) !important;\n\t\t\tbox-shadow: 0 4px 12px rgba(63, 131, 248, 0.3) !important;\n\t\t}\n\n\t\t/* Disabled Form Fields */\n\t\t.blocksi-modal-time-dropdown:disabled,\n\t\t.blocksi-modal-reason-textarea:disabled,\n\t\t.blocksi-modal-location-select:disabled {\n\t\t\tbackground-color: #f5f5f5 !important;\n\t\t\tcursor: not-allowed !important;\n\t\t\topacity: 0.7 !important;\n\t\t}\n\n\t\t/* Approved Request Details */\n\t\t.blocksi-modal-request-detail {\n\t\t\tdisplay: flex !important;\n\t\t\talign-items: flex-start !important;\n\t\t\tgap: 10px !important;\n\t\t\tmargin-bottom: 12px !important;\n\t\t\tpadding: 8px 0 !important;\n\t\t}\n\n\t\t.blocksi-modal-detail-icon {\n\t\t\tfont-size: 18px !important;\n\t\t\twidth: 24px !important;\n\t\t\ttext-align: center !important;\n\t\t}\n\n\t\t.blocksi-modal-detail-icon-img {\n\t\t\twidth: 40px !important;\n\t\t\theight: 40px !important;\n\t\t\tdisplay: inline-block !important;\n\t\t\tflex-shrink: 0 !important;\n\t\t\tbox-sizing: border-box !important;\n\t\t\tobject-fit: contain !important;\n\t\t}\n\n\t\t.blocksi-modal-detail-text-wrapper {\n\t\t\tdisplay: flex !important;\n\t\t\tflex-direction: column !important;\n\t\t\tflex: 1 !important;\n\t\t}\n\n\t\t.blocksi-modal-detail-label {\n\t\t\tfont-weight: 400 !important;\n\t\t\tfont-size: 14px !important;\n\t\t\tcolor: #999 !important;\n\t\t\tmargin-bottom: 4px !important;\n\t\t}\n\n\t\t.blocksi-modal-request-details-row {\n\t\t\tdisplay: flex !important;\n\t\t\tgap: 20px !important;\n\t\t\tmargin-bottom: 12px !important;\n\t\t}\n\n\t\t.blocksi-modal-request-details-row .blocksi-modal-request-detail {\n\t\t\tflex: 1 !important;\n\t\t\tmargin-bottom: 0 !important;\n\t\t}\n\n\t\t.blocksi-modal-detail-value {\n\t\t\tcolor: #333 !important;\n\t\t\tfont-weight: 400 !important;\n\t\t\tfont-size: 16px !important;\n\t\t\tdisplay: block !important;\n\t\t}\n\n\t\t/* Countdown Container */\n\t\t.blocksi-modal-countdown-container {\n\t\t\tdisplay: flex !important;\n\t\t\tflex-direction: column !important;\n\t\t\tgap: 10px !important;\n\t\t}\n\n\t\t.blocksi-modal-countdown-timer {\n\t\t\tfont-size: 32px !important;\n\t\t\tfont-weight: 400 !important;\n\t\t\tcolor: #4477F2 !important;\n\t\t\ttext-align: center !important;\n\t\t\tfont-family: 'Courier New', monospace !important;\n\t\t\tletter-spacing: 2px !important;\n\t\t}\n\n\t\t.blocksi-modal-countdown-progress {\n\t\t\twidth: 100% !important;\n\t\t\theight: 8px !important;\n\t\t\tbackground-color: #E0E0E0 !important;\n\t\t\tborder-radius: 4px !important;\n\t\t\toverflow: hidden !important;\n\t\t}\n\n\t\t.blocksi-modal-countdown-progress-bar {\n\t\t\theight: 100% !important;\n\t\t\tbackground-color: #4477F2 !important;\n\t\t\ttransition: width 0.3s ease !important;\n\t\t\twidth: 0% !important;\n\t\t}\n\n\t\t/* Start Button */\n\t\t.blocksi-modal-start-button {\n\t\t\tflex: 1 !important;\n\t\t\tpadding: 12px 24px !important;\n\t\t\tborder: none !important;\n\t\t\tborder-radius: 8px !important;\n\t\t\tbackground: #4CAF50 !important;\n\t\t\tcolor: white !important;\n\t\t\tfont-size: 16px !important;\n\t\t\tfont-weight: 500 !important;\n\t\t\tcursor: pointer !important;\n\t\t\ttransition: all 0.2s !important;\n\t\t}\n\n\t\t.blocksi-modal-start-button:hover:not(:disabled) {\n\t\t\tbackground: #45a049 !important;\n\t\t\ttransform: translateY(-1px) !important;\n\t\t\tbox-shadow: 0 4px 12px rgba(76, 175, 80, 0.3) !important;\n\t\t}\n\n\t\t.blocksi-modal-start-button:disabled {\n\t\t\tbackground: #9CA3AF !important;\n\t\t\tcursor: not-allowed !important;\n\t\t\topacity: 0.6 !important;\n\t\t}\n\n\t\t/* Countdown Section */\n\t\t.blocksi-modal-countdown-section {\n\t\t\tpadding: 20px 30px !important;\n\t\t\tborder-top: 1px solid #e0e0e0 !important;\n\t\t\ttext-align: center !important;\n\t\t}\n\n\t\t.blocksi-modal-countdown-timer-display {\n\t\t\tdisplay: flex !important;\n\t\t\talign-items: center !important;\n\t\t\tjustify-content: center !important;\n\t\t\tgap: 0 !important;\n\t\t\tmargin-bottom: 16px !important;\n\t\t}\n\n\t\t.blocksi-modal-countdown-box {\n\t\t\tdisplay: inline-block !important;\n\t\t\tpadding: 10px 14px !important;\n\t\t\tbackground: #E3F2FD !important;\n\t\t\tborder-radius: 6px !important;\n\t\t\tfont-size: 28px !important;\n\t\t\tfont-weight: 400 !important;\n\t\t\tcolor: #2196F3 !important;\n\t\t\tmin-width: 60px !important;\n\t\t\ttext-align: center !important;\n\t\t\tfont-family: 'Courier New', monospace !important;\n\t\t\tborder: 1px solid #BBDEFB !important;\n\t\t}\n\n\t\t.blocksi-modal-countdown-separator {\n\t\t\tfont-size: 28px !important;\n\t\t\tfont-weight: 400 !important;\n\t\t\tcolor: #2196F3 !important;\n\t\t\tmargin: 0 4px !important;\n\t\t}\n\n\t\t.blocksi-modal-countdown-progress-bar {\n\t\t\twidth: 100% !important;\n\t\t\theight: 6px !important;\n\t\t\tbackground: #E3F2FD !important;\n\t\t\tborder-radius: 3px !important;\n\t\t\toverflow: hidden !important;\n\t\t}\n\n\t\t.blocksi-modal-countdown-progress-fill {\n\t\t\theight: 100% !important;\n\t\t\tbackground: #1976D2 !important;\n\t\t\tborder-radius: 3px !important;\n\t\t\ttransition: width 0.3s ease !important;\n\t\t\twidth: 0%;\n\t\t\tmin-width: 0 !important;\n\t\t}\n\n\t\t/* Close button in header */\n\t\t.blocksi-modal-header .blocksi-modal-close-button {\n\t\t\tbackground: none !important;\n\t\t\tborder: none !important;\n\t\t\tcolor: white !important;\n\t\t\tfont-size: 28px !important;\n\t\t\tline-height: 1 !important;\n\t\t\tcursor: pointer !important;\n\t\t\tpadding: 0 !important;\n\t\t\twidth: 30px !important;\n\t\t\theight: 30px !important;\n\t\t\tdisplay: flex !important;\n\t\t\talign-items: center !important;\n\t\t\tjustify-content: center !important;\n\t\t\tborder-radius: 4px !important;\n\t\t\ttransition: background-color 0.2s !important;\n\t\t}\n\n\t\t.blocksi-modal-header .blocksi-modal-close-button:hover {\n\t\t\tbackground-color: rgba(255, 255, 255, 0.2) !important;\n\t\t}\n\n\t\t/* Hall Pass History Modal */\n\t\t.blocksi-hall-pass-history-modal {\n\t\t\tbackground: white !important;\n\t\t\tborder-radius: 12px !important;\n\t\t\tbox-shadow: 0 8px 32px rgba(0, 0, 0, 0.2) !important;\n\t\t\tmax-width: 1200px !important;\n\t\t\twidth: 90% !important;\n\t\t\tmax-height: 90vh !important;\n\t\t\tdisplay: flex !important;\n\t\t\tflex-direction: column !important;\n\t\t\toverflow: hidden !important;\n\t\t}\n\n\t\t.blocksi-hall-pass-history-modal .blocksi-modal-header {\n\t\t\tbackground: #4477F2 !important;\n\t\t\tborder-radius: 12px 12px 0 0 !important;\n\t\t}\n\n\t\t.blocksi-hall-pass-history-modal .blocksi-modal-close-button {\n\t\t\tfont-size: 18px !important;\n\t\t\twidth: 20px !important;\n\t\t\theight: 20px !important;\n\t\t\tline-height: 1 !important;\n\t\t}\n\n\t\t.blocksi-hall-pass-history-modal .blocksi-modal-content {\n\t\t\tbackground: white !important;\n\t\t\tpadding: 20px !important;\n\t\t\toverflow-x: auto !important;\n\t\t\toverflow-y: auto !important;\n\t\t\tflex: 1 !important;\n\t\t}\n\n\t\t.blocksi-hall-pass-history-modal .blocksi-modal-footer {\n\t\t\tbackground: white !important;\n\t\t\tborder-top: 1px solid #E5E7EB !important;\n\t\t\tpadding: 16px 30px !important;\n\t\t\tdisplay: flex !important;\n\t\t\tjustify-content: center !important;\n\t\t\tmargin-top: 0 !important;\n\t\t}\n\n\t\t.blocksi-modal-history-class-info {\n\t\t\tdisplay: flex !important;\n\t\t\talign-items: center !important;\n\t\t\tgap: 12px !important;\n\t\t\tmargin-bottom: 20px !important;\n\t\t\tpadding: 12px 16px !important;\n\t\t\tbackground-color: #F5F5F5 !important;\n\t\t\tborder-radius: 8px !important;\n\t\t}\n\n\t\t.blocksi-modal-class-icon {\n\t\t\tfont-size: 24px !important;\n\t\t\twidth: 32px !important;\n\t\t\theight: 32px !important;\n\t\t\tdisplay: flex !important;\n\t\t\talign-items: center !important;\n\t\t\tjustify-content: center !important;\n\t\t\tbackground-color: #E3F2FD !important;\n\t\t\tborder-radius: 50% !important;\n\t\t\tflex-shrink: 0 !important;\n\t\t}\n\n\t\t.blocksi-modal-class-icon-img {\n\t\t\twidth: 32px !important;\n\t\t\theight: 32px !important;\n\t\t\tborder-radius: 50% !important;\n\t\t\tbackground: #E3F2FD !important;\n\t\t\tpadding: 6px !important;\n\t\t\tdisplay: inline-block !important;\n\t\t\tflex-shrink: 0 !important;\n\t\t\tbox-sizing: border-box !important;\n\t\t\tobject-fit: contain !important;\n\t\t}\n\n\t\t.blocksi-modal-class-info-text {\n\t\t\tdisplay: flex !important;\n\t\t\tflex-direction: column !important;\n\t\t\tgap: 2px !important;\n\t\t}\n\n\t\t.blocksi-modal-class-label {\n\t\t\tfont-size: 12px !important;\n\t\t\tcolor: #666 !important;\n\t\t\tfont-weight: 500 !important;\n\t\t}\n\n\t\t.blocksi-modal-class-name {\n\t\t\tfont-size: 16px !important;\n\t\t\tcolor: #333 !important;\n\t\t\tfont-weight: 400 !important;\n\t\t}\n\n\t\t.blocksi-hall-pass-history-modal .blocksi-modal-close-button-footer {\n\t\t\tbackground: #4477F2 !important;\n\t\t\tcolor: white !important;\n\t\t\tborder: none !important;\n\t\t\tborder-radius: 8px !important;\n\t\t\tpadding: 8px 24px !important;\n\t\t\tfont-size: 14px !important;\n\t\t\tfont-weight: 500 !important;\n\t\t\tcursor: pointer !important;\n\t\t\ttransition: all 0.2s !important;\n\t\t}\n\n\t\t.blocksi-hall-pass-history-modal .blocksi-modal-close-button-footer:hover {\n\t\t\tbackground: #3566D0 !important;\n\t\t}\n\n\t\t.blocksi-hall-pass-history-table {\n\t\t\tdisplay: table !important;\n\t\t\twidth: 100% !important;\n\t\t\tborder-collapse: separate !important;\n\t\t\tborder-spacing: 0 !important;\n\t\t\tfont-family: Arial, sans-serif !important;\n\t\t\tfont-size: 14px !important;\n\t\t\tbackground: white !important;\n\t\t\tmargin: 0 !important;\n\t\t\ttable-layout: auto !important;\n\t\t\tword-wrap: break-word !important;\n\t\t\toverflow-wrap: break-word !important;\n\t\t}\n\n\t\t.blocksi-hall-pass-history-table thead {\n\t\t\tbackground-color: #F5F5F5 !important;\n\t\t}\n\n\t\t.blocksi-hall-pass-history-table th {\n\t\t\tpadding: 10px 12px !important;\n\t\t\ttext-align: left !important;\n\t\t\tfont-family: Arial, sans-serif !important;\n\t\t\tfont-weight: 400 !important;\n\t\t\tfont-size: 14px !important;\n\t\t\tborder: none !important;\n\t\t\tbackground-color: #F5F5F5 !important;\n\t\t\tcolor: #333 !important;\n\t\t\ttext-transform: none !important;\n\t\t}\n\n\t\t.blocksi-hall-pass-history-table th:first-child {\n\t\t\tborder-top-left-radius: 0 !important;\n\t\t}\n\n\t\t.blocksi-hall-pass-history-table th:last-child {\n\t\t\tborder-top-right-radius: 0 !important;\n\t\t}\n\n\t\t.blocksi-hall-pass-history-table tbody {\n\t\t\tbackground: white !important;\n\t\t}\n\n\t\t.blocksi-hall-pass-history-table tbody tr {\n\t\t\tborder-bottom: 1px solid #E5E7EB !important;\n\t\t\tbackground: white !important;\n\t\t}\n\n\t\t.blocksi-hall-pass-history-table tbody tr:last-child {\n\t\t\tborder-bottom: none !important;\n\t\t}\n\n\t\t.blocksi-hall-pass-history-table tbody tr:hover {\n\t\t\tbackground-color: #F9FAFB !important;\n\t\t}\n\n\t\t.blocksi-hall-pass-history-table td {\n\t\t\tpadding: 10px 12px !important;\n\t\t\tcolor: #333 !important;\n\t\t\tbackground: white !important;\n\t\t\tfont-family: Arial, sans-serif !important;\n\t\t\tfont-size: 14px !important;\n\t\t\tword-wrap: break-word !important;\n\t\t\toverflow-wrap: break-word !important;\n\t\t\twhite-space: normal !important;\n\t\t\toverflow-x: hidden !important;\n\t\t\tmax-width: 0 !important; /* Allows table to respect column widths */\n\t\t\ttext-transform: none !important;\n\t\t}\n\n\t\t/* Reason column specifically - allow more width but wrap text */\n\t\t.blocksi-hall-pass-history-table td:nth-child(6) {\n\t\t\tmax-width: none !important;\n\t\t\tmin-width: 150px !important;\n\t\t\tword-wrap: break-word !important;\n\t\t\toverflow-wrap: break-word !important;\n\t\t}\n\n\t\t.blocksi-hall-pass-history-table tbody tr:hover td {\n\t\t\tbackground-color: #F9FAFB !important;\n\t\t}\n\n\t\t/* Block floating action icon in google docs print view */\n\t\t@media print {\n\t\t\t#blocksi-helper-icons,\n\t\t\t.blocksi-helper-icons,\n\t\t\t#blocksi-notifications,\n\t\t\t.blocksi-notifications,\n\t\t\t#blocksi-hall-pass-form,\n\t\t\t.blocksi-hall-pass-overlay {\n\t\t\t\tdisplay: none !important;\n\t\t\t\tvisibility: hidden !important;\n\t\t\t}\n\t\t}\n\t",
                        document.head.appendChild(t)
                    }
                    )();
                    const p = document.getElementById("blocksi-helper-icons");
                    if (p && p.classList.contains("expanded")) {
                        const t = p.querySelector(".blocksi-icons-container");
                        if (t) {
                            const n = window.getComputedStyle(t)
                              , o = t.querySelector(".blocksi-icon") && "0" !== n.opacity && "none" !== n.pointerEvents
                              , i = t.querySelector(".blocksi-hall-pass-request-wrapper")
                              , a = t.querySelector(".blocksi-hand")
                              , r = t.querySelector(".blocksi-chat")
                              , s = t.querySelector(".blocksi-ai-chatbot");
                            if (o && m === !!i && l === !!a && d === !!r && u === !!s) {
                                const t = p.querySelector(".blocksi-hand");
                                t && t.classList.toggle("active", e);
                                const n = p.querySelector(".blocksi-hall-pass-request");
                                return void (n && m && (n.style.opacity = c ? "0.5" : "1",
                                c ? (n.style.cursor = "not-allowed",
                                n.title = "Teacher has disabled hall pass requests. Try again later.") : (n.style.cursor = "pointer",
                                n.title = "")))
                            }
                        }
                    }
                    const h = p?.classList.contains("expanded")
                      , b = p?.classList.contains("flipped")
                      , g = p?.classList.contains("expand-down");
                    let f = null
                      , y = null;
                    if (p) {
                        const t = p.getBoundingClientRect();
                        (p.style.left || p.style.top) && (f = {
                            left: p.style.left,
                            top: p.style.top,
                            right: p.style.right,
                            bottom: p.style.bottom
                        },
                        y = {
                            x: t.left + t.width / 2,
                            y: t.top + t.height / 2
                        }),
                        p.remove()
                    }
                    const E = document.createElement("div");
                    E.id = "blocksi-helper-icons",
                    E.className = "blocksi-helper-icons",
                    h && E.classList.add("expanded"),
                    b && E.classList.add("flipped"),
                    g && E.classList.add("expand-down");
                    const v = "35px";
                    f ? (E.style.left = f.left,
                    E.style.top = f.top,
                    E.style.right = f.right || "auto",
                    E.style.bottom = f.bottom || "auto") : (E.style.right = v,
                    E.style.bottom = v);
                    const w = document.createElement("button");
                    w.className = "blocksi-toggle-button",
                    w.innerHTML = "+",
                    h && w.classList.add("active");
                    let S = !1
                      , T = !1
                      , k = {
                        x: 0,
                        y: 0
                    }
                      , C = {
                        x: 0,
                        y: 0
                    }
                      , _ = y || {
                        x: 0,
                        y: 0
                    }
                      , A = {
                        height: window.innerHeight,
                        width: window.innerWidth
                    };
                    const I = 5
                      , R = 70
                      , N = 30
                      , x = 75
                      , O = 55
                      , L = t => {
                        const e = Math.max(t.scrollHeight, t.offsetHeight);
                        if (e > 0)
                            return e;
                        const n = t.querySelectorAll(".blocksi-icon-wrapper").length;
                        return n <= 0 ? 0 : n * R + Math.max(0, n - 1) * N
                    }
                      , D = t => {
                        const e = w.getBoundingClientRect()
                          , n = E.getBoundingClientRect();
                        e.top >= L(t) + 10 ? E.classList.remove("expand-down") : E.classList.add("expand-down");
                        const o = Math.max(n.height, e.height) + 10;
                        if (E.classList.contains("expand-down")) {
                            const t = o - n.height;
                            E.style.setProperty("--drawer-offset", `${O + t}px`)
                        } else
                            E.style.setProperty("--drawer-offset", `${o}px`)
                    }
                    ;
                    w.addEventListener("mousedown", (t => {
                        if (0 === t.button && !E.classList.contains("expanded")) {
                            S = !0,
                            T = !1;
                            const e = E.getBoundingClientRect();
                            k.x = t.clientX - e.left,
                            k.y = t.clientY - e.top,
                            C.x = t.clientX,
                            C.y = t.clientY,
                            E.style.cursor = "grabbing",
                            E.classList.add("dragging"),
                            t.preventDefault()
                        }
                    }
                    )),
                    document.addEventListener("mousemove", (t => {
                        if (S) {
                            const e = Math.abs(t.clientX - C.x)
                              , n = Math.abs(t.clientY - C.y);
                            (e > I || n > I) && (T = !0),
                            _.x = t.clientX,
                            _.y = t.clientY;
                            const o = t.clientX - k.x
                              , i = t.clientY - k.y
                              , a = x
                              , r = E.classList.contains("expanded") ? x + L(P) + 10 : x
                              , s = window.innerWidth - a
                              , c = window.innerHeight - r
                              , l = Math.max(0, Math.min(o, s))
                              , d = Math.max(0, Math.min(i, c));
                            E.style.left = `${l}px`,
                            E.style.top = `${d}px`,
                            E.style.right = "auto",
                            E.style.bottom = "auto"
                        }
                    }
                    )),
                    document.addEventListener("mouseup", ( () => {
                        S && (S = !1,
                        E.style.cursor = "",
                        E.classList.remove("dragging"),
                        setTimeout(( () => {
                            T = !1
                        }
                        ), 50))
                    }
                    )),
                    w.addEventListener("dragstart", (t => {
                        t.preventDefault()
                    }
                    ));
                    const P = document.createElement("div");
                    P.className = "blocksi-icons-container",
                    w.addEventListener("click", (t => {
                        S || T || (D(P),
                        E.classList.toggle("expanded"),
                        w.classList.toggle("active"),
                        Le(E, w),
                        function(t) {
                            const e = t.querySelector(".blocksi-icon.blocksi-chat");
                            if (!e)
                                return;
                            const n = window;
                            n.__blocksiChatIconClearHandlerBound || (n.__blocksiChatIconClearHandlerBound = new WeakSet),
                            n.__blocksiChatIconClearHandlerBound.has(e) || (e.addEventListener("click", ( () => {
                                Me()
                            }
                            )),
                            n.__blocksiChatIconClearHandlerBound.add(e))
                        }(E))
                    }
                    ));
                    const M = () => {
                        const {innerWidth: t, innerHeight: e} = window
                          , n = t !== A.width || e !== A.height;
                        n && (A.width = t,
                        A.height = e);
                        const {style: o} = E;
                        if (!o.left && !o.top)
                            return;
                        if (n)
                            return o.left = "",
                            o.top = "",
                            void (o.right = o.bottom = v);
                        const i = E.getBoundingClientRect()
                          , a = Math.max(0, Math.min(i.left, t - x))
                          , r = Math.max(0, Math.min(i.top, e - x));
                        a === i.left && r === i.top || (o.left = `${a}px`,
                        o.top = `${r}px`)
                    }
                      , q = () => {
                        M(),
                        E.classList.contains("expanded") && D(P)
                    }
                    ;
                    let B = null;
                    const F = () => {
                        B && clearTimeout(B),
                        B = setTimeout(( () => {
                            q()
                        }
                        ), 100)
                    }
                    ;
                    if (window.addEventListener("scroll", F, {
                        passive: !0
                    }),
                    window.addEventListener("resize", F, {
                        passive: !0
                    }),
                    u) {
                        const t = document.createElement("div");
                        t.className = "blocksi-icon-wrapper blocksi-ai-chatbot-wrapper",
                        t.title = "AI Chat Bot";
                        const e = document.createElement("img");
                        e.className = "blocksi-icon blocksi-ai-chatbot",
                        e.src = Gt,
                        e.addEventListener("click", le),
                        t.appendChild(e),
                        P.appendChild(t)
                    }
                    if (l) {
                        const n = document.createElement("div");
                        n.className = "blocksi-icon-wrapper";
                        const o = document.createElement("img");
                        o.className = "blocksi-icon blocksi-hand" + (e ? " active" : ""),
                        o.src = Wt,
                        o.addEventListener("click", se),
                        n.appendChild(o),
                        P.appendChild(n),
                        t || (o.style.opacity = "0.5",
                        o.style.pointerEvents = "none",
                        n.title = "Raise hand is disabled by teacher")
                    }
                    if (d) {
                        const t = document.createElement("div");
                        t.className = "blocksi-icon-wrapper blocksi-chat-wrapper";
                        const e = document.createElement("img");
                        e.className = "blocksi-icon blocksi-chat",
                        e.src = Ut,
                        e.addEventListener("click", ce),
                        t.appendChild(e),
                        P.appendChild(t)
                    }
                    if (m) {
                        const t = document.createElement("div");
                        t.className = "blocksi-icon-wrapper blocksi-hall-pass-request-wrapper";
                        const e = document.createElement("img");
                        e.className = "blocksi-icon blocksi-hall-pass-request",
                        e.src = Kt,
                        e.style.opacity = "0",
                        e.onload = () => {
                            e.style.opacity = c ? "0.5" : "1"
                        }
                        ,
                        c && (e.style.cursor = "not-allowed",
                        e.title = "Teacher has disabled hall pass requests. Try again later."),
                        e.addEventListener("click", de);
                        const n = document.createElement("div");
                        n.className = "blocksi-notification-badge",
                        n.style.setProperty("display", "none", "important"),
                        n.textContent = "",
                        t.appendChild(e),
                        t.appendChild(n),
                        P.appendChild(t);
                        const o = document.createElement("div");
                        o.className = "blocksi-icon-wrapper blocksi-hall-pass-history-wrapper";
                        const i = document.createElement("img");
                        i.className = "blocksi-icon blocksi-hall-pass-history",
                        i.src = Vt,
                        i.style.opacity = "0",
                        i.onload = () => {
                            i.style.opacity = "1"
                        }
                        ,
                        i.addEventListener("click", ue);
                        const a = document.createElement("div");
                        a.className = "blocksi-notification-badge",
                        a.style.setProperty("display", "none", "important"),
                        a.textContent = "",
                        o.appendChild(i),
                        o.appendChild(a),
                        P.appendChild(o)
                    }
                    (async function() {
                        const t = await Se();
                        t <= 0 || await Ie(t)
                    }
                    )().catch((t => {
                        console.warn("[BLOCKSI-CONTENT-SCRIPT] renderChatBadgeFromStorage failed:", t)
                    }
                    )),
                    E.appendChild(P),
                    E.appendChild(w),
                    (document.documentElement || document.body).appendChild(E),
                    M(),
                    D(P)
                } catch (t) {
                    console.warn("[BLOCKSI-CONTENT-SCRIPT] Error adding helper icons:", t.message)
                }
            else
                document.addEventListener("DOMContentLoaded", t)
        },
        addNotificationSystem: ge,
        checkForEmbedYtVideos: rt,
        refreshYoutubeEmbedBlocking: st,
        setupYouTubePreviewBlockersOnResults: bt,
        setupYouTubePreviewBlockersOnWatch: St,
        checkForGoogleGames: function() {
            Ot() && (!0 !== Ro.googleGames && !0 !== Ro.parentGoogleGames || async function() {
                try {
                    if (!window.location.hostname.includes("google.com") || !window.location.pathname.includes("/search"))
                        return;
                    const t = document.getElementsByClassName("cgj45")[0];
                    if (t) {
                        const e = Ct();
                        return t.innerHTML = "",
                        void t.appendChild(e)
                    }
                    for (const t of kt) {
                        if (!document.getElementsByClassName(t.class)[0])
                            continue;
                        const e = document.getElementsByClassName("ifM9O")[0];
                        if (!e)
                            continue;
                        for (; e.firstChild; )
                            e.removeChild(e.firstChild);
                        const n = Ct();
                        e.appendChild(n),
                        _t(e);
                        break
                    }
                } catch (t) {
                    console.error("[BLOCKSI-CONTENT-SCRIPT] Error checking for Google Games:", t)
                }
            }())
        },
        checkForWebChatWidget: function() {
            !0 === Ro.blockWebChat && function() {
                try {
                    if (!Nt)
                        return;
                    if (document.documentElement?.setAttribute("data-blocksi-block-web-chat", ""),
                    function(t) {
                        if (document.getElementById(Rt) || 0 === t.entrySelectors.length)
                            return;
                        const e = document.createElement("style");
                        e.id = Rt,
                        e.textContent = `\n\t\t${t.entrySelectors.join(",\n\t\t")} {\n\t\t\tdisplay: none !important;\n\t\t\tpointer-events: none !important;\n\t\t}\n\t`,
                        (document.head || document.documentElement).appendChild(e)
                    }(Nt),
                    function(t) {
                        if (xt || 0 === t.entrySelectors.length)
                            return;
                        xt = !0;
                        const e = t.entrySelectors.join(",");
                        document.addEventListener("click", (t => {
                            const n = t.target;
                            n && "function" == typeof n.closest && n.closest(e) && (t.preventDefault(),
                            t.stopPropagation())
                        }
                        ), {
                            capture: !0
                        })
                    }(Nt),
                    0 === Nt.styleMarkers.length)
                        return;
                    const t = Nt.styleMarkers.map((t => `[style*="${t}"]`)).join(",");
                    document.querySelectorAll(t).forEach((t => {
                        (function(t) {
                            if (t === document.body || t === document.documentElement)
                                return !1;
                            if (t.querySelector('[role="feed"], [role="main"], [role="banner"]'))
                                return !1;
                            const e = t.getBoundingClientRect()
                              , n = window.innerWidth * window.innerHeight;
                            return !(n > 0 && e.width * e.height > .6 * n)
                        }
                        )(t) && t.remove()
                    }
                    ))
                } catch (t) {
                    console.warn("[BLOCKSI-CONTENT-SCRIPT] Error removing chat widget:", t)
                }
            }()
        },
        handleCheckContent: async function() {
            Ht()
        },
        handleCheckAiContent: async function() {
            $t()
        }
    };
    function Be(t) {
        let e = 0;
        for (let n = 0; n < t.length; n++)
            e = (e << 5) - e + t.charCodeAt(n),
            e |= 0;
        return `datahash-${e}`
    }
    A("Scanner", "#9B59B6");
    const Fe = 65;
    function He(t) {
        return t instanceof HTMLVideoElement ? t.videoWidth >= Fe && t.videoHeight >= Fe : t.naturalWidth > 0 && t.naturalHeight > 0 ? t.naturalWidth >= Fe && t.naturalHeight >= Fe : t.width >= Fe && t.height >= Fe
    }
    function $e(t) {
        return !!t && (!!t.startsWith("data:image/svg+xml;base64,") || (!!t.startsWith("chrome-extension://") || [/fontawesome/i, /font-awesome/i, /\.(ico|svg)$/i, /favicon/i, /\/icon\.(png|svg)$/i, /emoji/i, /policies\.google\.com/i].some((e => e.test(t)))))
    }
    function We() {
        if (document.getElementById("blocksi-blur-style"))
            return;
        const t = document.createElement("style");
        t.id = "blocksi-blur-style",
        t.textContent = '\n\t\timg:not(.not-blurred):not([src^="chrome-extension://"]) {\n\t\t\tfilter: blur(40px) !important;\n\t\t}\n\t\timg.not-blurred {\n\t\t\tfilter: blur(0px);\n\t\t\ttransition: filter 0.4s ease;\n\t\t}\n\t',
        (document.head || document.documentElement).appendChild(t)
    }
    function Ue() {
        if (document.getElementById("blocksi-aggressive-blur"))
            return;
        const t = document.createElement("style");
        t.id = "blocksi-aggressive-blur",
        t.textContent = '\n\t\timg:not([src^="chrome-extension://"]), video, iframe, canvas,\n\t\timg.not-blurred:not([src^="chrome-extension://"]), video.not-blurred, iframe.not-blurred, canvas.not-blurred {\n\t\t\tfilter: blur(40px) !important;\n\t\t}\n\t\t* {\n\t\t\tbackground-image: none !important;\n\t\t}\n\t',
        (document.head || document.documentElement).appendChild(t),
        document.querySelectorAll("iframe").forEach((t => {
            let e = !1;
            try {
                t.contentDocument || t.contentWindow
            } catch (t) {
                e = !0
            }
            if (e)
                t.remove();
            else
                try {
                    const e = t.contentDocument || t.contentWindow?.document;
                    if (e) {
                        const t = e.createElement("style");
                        t.textContent = "\n\t\t\t\t\t\tbody, img, video {\n\t\t\t\t\t\t\tfilter: blur(40px) !important;\n\t\t\t\t\t\t\ttransition: none !important;\n\t\t\t\t\t\t}\n\t\t\t\t\t",
                        e.head.appendChild(t)
                    }
                } catch (t) {}
        }
        ))
    }
    function Ge(t) {
        t.classList.add("not-blurred")
    }
    function Ke() {
        document.querySelectorAll("img, video, iframe").forEach((t => {
            t.classList.add("not-blurred")
        }
        ))
    }
    class Ve extends Error {
        constructor(t) {
            super(t),
            this.name = "ClassificationTimeoutError"
        }
    }
    const Ye = t => new Promise((e => setTimeout(e, t)))
      , je = "blocksi_img_cache"
      , ze = A("Image Blurring", "#9B59B6")
      , Xe = new class {
        constructor() {
            this.processedImagesCache = new Map,
            this.stats = {
                totalClassifiedCount: 0,
                totalBlurredCount: 0,
                totalFailedCount: 0,
                enableAggressiveBlur: !1
            },
            this.isStorageAvailable = !1,
            this.circuitBreakerTripped = !1,
            this.sessionStartTime = 0,
            this.lastSuccessTime = 0,
            this.processing = !1,
            this.activeProcessingCount = 0,
            this.imageCounter = 0,
            this.priorityQueue = [],
            this.normalQueue = [],
            this.intersectionObserver = null,
            this.mutationObserver = null,
            this.fallbackIntervalId = null,
            this.statsIntervalId = null,
            this.lastStatsLog = "",
            this.currentMode = "off",
            this.handleIntersection = t => {
                if (!this.stats.enableAggressiveBlur)
                    for (const e of t) {
                        const t = e.target;
                        t.classList.contains("not-blurred") || (e.isIntersecting ? this.promoteToPriority(t) : this.demoteToNormal(t))
                    }
            }
            ,
            this.handleMutations = t => {
                for (const e of t)
                    "childList" !== e.type ? "attributes" === e.type && this.handleSrcChange(e) : e.addedNodes.forEach(this.handleNewNode)
            }
            ,
            this.handleSrcChange = t => {
                if (this.stats.enableAggressiveBlur)
                    return;
                if ("src" !== t.attributeName)
                    return;
                const e = t.target;
                "IMG" === e.tagName && e.src !== e.dataset.blocksiLastSrc && (e.dataset.blocksiLastSrc = e.src,
                this.needsBlurForNewSrc(e) ? (e.classList.remove("not-blurred"),
                this.assignId(e),
                this.queueImage(e),
                this.intersectionObserver?.observe(e)) : e.classList.add("not-blurred"))
            }
            ,
            this.handleNewNode = t => {
                if (this.stats.enableAggressiveBlur)
                    return;
                if (t.nodeType !== Node.ELEMENT_NODE)
                    return;
                const e = t;
                "IMG" !== e.tagName ? e.querySelectorAll("img:not(.not-blurred)").forEach((t => {
                    this.registerImage(t)
                }
                )) : this.registerImage(e)
            }
            ,
            this.runFallbackInterval = () => {
                this.stats.enableAggressiveBlur || document.querySelectorAll("img:not(.not-blurred)").forEach((t => {
                    const e = t;
                    this.queueImage(e),
                    this.intersectionObserver?.observe(e)
                }
                ))
            }
        }
        initialize() {
            if (Ro.imageBlur) {
                if (Ro.imageBlurForced)
                    return ze.info("Forced image blur active — skipping NSFW classification"),
                    this.currentMode = "force",
                    void We();
                this.currentMode = "scan";
                try {
                    this.isStorageAvailable = this.checkStorageAvailability()
                } catch {
                    this.isStorageAvailable = !1
                }
                try {
                    We(),
                    this.loadSessionCache(),
                    this.startStatisticsInterval(),
                    this.startProcessingLoop(),
                    "loading" === document.readyState ? document.addEventListener("DOMContentLoaded", ( () => this.setupObserversSafe())) : this.setupObserversSafe(),
                    this.checkPageCategoryForAggressiveBlur()
                } catch (t) {
                    ze.error("Failed to initialize image scanner:", t),
                    Ke()
                }
            } else
                this.currentMode = "off"
        }
        stop() {
            this.intersectionObserver?.disconnect(),
            this.intersectionObserver = null,
            this.mutationObserver?.disconnect(),
            this.mutationObserver = null,
            null !== this.fallbackIntervalId && (window.clearInterval(this.fallbackIntervalId),
            this.fallbackIntervalId = null),
            null !== this.statsIntervalId && (window.clearInterval(this.statsIntervalId),
            this.statsIntervalId = null)
        }
        refresh() {
            const t = Ro.imageBlur ? Ro.imageBlurForced ? "force" : "scan" : "off";
            if (t !== this.currentMode) {
                if (ze.info(`Blur settings changed: ${this.currentMode} -> ${t}`),
                this.stop(),
                this.priorityQueue = [],
                this.normalQueue = [],
                this.circuitBreakerTripped = !1,
                this.stats.enableAggressiveBlur = !1,
                document.getElementById("blocksi-blur-style")?.remove(),
                document.getElementById("blocksi-aggressive-blur")?.remove(),
                "off" === t)
                    return Ke(),
                    void (this.currentMode = "off");
                document.querySelectorAll(".not-blurred").forEach((t => t.classList.remove("not-blurred"))),
                this.initialize()
            }
        }
        checkStorageAvailability() {
            try {
                const t = "__storage_test__";
                return sessionStorage.setItem(t, t),
                sessionStorage.removeItem(t),
                !0
            } catch {
                return !1
            }
        }
        loadSessionCache() {
            if (this.isStorageAvailable)
                try {
                    const t = sessionStorage.getItem(je);
                    if (!t)
                        return;
                    const e = JSON.parse(t);
                    e.forEach(( ([t,e]) => this.processedImagesCache.set(t, e))),
                    ze.info(`Loaded ${e.length} entries from session cache`)
                } catch (t) {
                    ze.warn("Failed to load session cache:", t)
                }
        }
        saveSessionCache() {
            if (this.isStorageAvailable)
                try {
                    const t = [...this.processedImagesCache.entries()].filter(( ([,t]) => t.isFinished)).slice(-300);
                    sessionStorage.setItem(je, JSON.stringify(t))
                } catch (t) {
                    ze.warn("Failed to save session cache:", t)
                }
        }
        checkPageCategoryForAggressiveBlur() {
            chrome.runtime.sendMessage({
                type: t.GET_PAGE_CATEGORY,
                docReceiver: c.SERVICE_WORKER,
                docSender: c.CONTENT_SCRIPT,
                payload: {
                    url: window.location.href
                }
            }, (t => {
                306 === t?.category && (ze.warn("Page is categorized as pornography (306), triggering aggressive blur immediately"),
                this.triggerAggressiveBlur())
            }
            ))
        }
        setupObserversSafe() {
            try {
                this.setupObservers()
            } catch (t) {
                ze.error("Failed to setup observers:", t),
                Ke()
            }
        }
        setupObservers() {
            if (this.intersectionObserver || this.mutationObserver)
                return;
            if (!document.documentElement)
                throw new Error("document.documentElement is not ready");
            this.intersectionObserver = new IntersectionObserver(this.handleIntersection,{
                rootMargin: "500px"
            });
            const t = document.querySelectorAll("img:not(.not-blurred)");
            ze.info(`Found ${t.length} images to scan`),
            t.forEach((t => {
                const e = t;
                this.assignId(e),
                this.intersectionObserver?.observe(e),
                this.queueImage(e)
            }
            )),
            this.mutationObserver = new MutationObserver(this.handleMutations),
            this.mutationObserver.observe(document.documentElement, {
                childList: !0,
                subtree: !0,
                attributes: !0,
                attributeFilter: ["src"]
            }),
            this.fallbackIntervalId = window.setInterval(this.runFallbackInterval, 2e3)
        }
        assignId(t) {
            return t.dataset.blocksiId || (t.dataset.blocksiId = "img_" + ++this.imageCounter),
            t.dataset.blocksiId
        }
        promoteToPriority(t) {
            const e = this.normalQueue.indexOf(t);
            e > -1 && this.normalQueue.splice(e, 1),
            this.priorityQueue.includes(t) || this.priorityQueue.push(t)
        }
        demoteToNormal(t) {
            const e = this.priorityQueue.indexOf(t);
            -1 !== e && (this.priorityQueue.splice(e, 1),
            this.normalQueue.unshift(t))
        }
        registerImage(t) {
            t.classList.contains("not-blurred") || (this.needsBlurForNewSrc(t) ? (this.assignId(t),
            this.queueImage(t),
            this.intersectionObserver?.observe(t)) : t.classList.add("not-blurred"))
        }
        startStatisticsInterval() {
            this.statsIntervalId = window.setInterval(( () => {
                const t = `Classified: ${this.stats.totalClassifiedCount} | Blurred: ${this.stats.totalBlurredCount} | Failed: ${this.stats.totalFailedCount} | Aggressive: ${this.stats.enableAggressiveBlur} | P-Queue: ${this.priorityQueue.length} | N-Queue: ${this.normalQueue.length} | Cache: ${this.processedImagesCache.size}`;
                this.lastStatsLog !== t && (ze.info(`Image Scanner Stats | ${t}`),
                this.lastStatsLog = t)
            }
            ), 5e3)
        }
        queueImage(t) {
            if (this.stats.enableAggressiveBlur || this.circuitBreakerTripped)
                return;
            if (this.priorityQueue.includes(t) || this.normalQueue.includes(t))
                return;
            if ($e(t.src) || !He(t))
                return void Ge(t);
            const e = Be(t.src)
              , n = this.processedImagesCache.get(e);
            n?.isFinished ? n.isBlurred || Ge(t) : (this.normalQueue.push(t),
            this.processedImagesCache.set(e, {
                isBlurred: !0,
                isFinished: !1,
                timestamp: Date.now(),
                predictions: []
            }))
        }
        needsBlurForNewSrc(t) {
            if (this.stats.enableAggressiveBlur)
                return !0;
            if (this.circuitBreakerTripped)
                return !1;
            if ($e(t.src) || !He(t))
                return !1;
            const e = this.processedImagesCache.get(Be(t.src));
            return !e?.isFinished || e.isBlurred
        }
        startProcessingLoop() {
            this.processing || (this.processing = !0,
            this.loop())
        }
        async loop() {
            for (; ; ) {
                if (this.circuitBreakerTripped) {
                    await Ye(200);
                    continue
                }
                this.checkGlobalTimeout();
                const t = 0 === this.priorityQueue.length && 0 === this.normalQueue.length;
                if (!Ro.imageBlur || t && 0 === this.activeProcessingCount)
                    await Ye(200);
                else {
                    if (this.stats.enableAggressiveBlur)
                        return void Ue();
                    this.drainQueues(),
                    await Ye(100)
                }
            }
        }
        drainQueues() {
            for (; (this.priorityQueue.length > 0 || this.normalQueue.length > 0) && this.activeProcessingCount < 3; ) {
                const t = this.priorityQueue.length > 0 ? this.priorityQueue.shift() : this.normalQueue.shift();
                t && (0 === this.activeProcessingCount && (this.sessionStartTime = Date.now()),
                this.activeProcessingCount++,
                this.processImage(t).finally(( () => {
                    this.activeProcessingCount--
                }
                )))
            }
        }
        checkGlobalTimeout() {
            if (0 === this.activeProcessingCount)
                return;
            const t = Math.max(this.sessionStartTime, this.lastSuccessTime);
            Date.now() - t > 12e3 && this.triggerCircuitBreaker("No successful classifications in the last 12 seconds")
        }
        checkAggressiveBlurThreshold() {
            this.stats.enableAggressiveBlur || this.stats.totalClassifiedCount < 10 || this.stats.totalBlurredCount / this.stats.totalClassifiedCount >= .55 && this.triggerAggressiveBlur()
        }
        triggerAggressiveBlur() {
            this.stats.enableAggressiveBlur || (this.stats.enableAggressiveBlur = !0,
            ze.warn("Aggressive blur activated"),
            Ue())
        }
        triggerCircuitBreaker(t) {
            this.circuitBreakerTripped || (this.circuitBreakerTripped = !0,
            this.stop(),
            ze.error(`Circuit breaker tripped: ${t}. Unblurring page.`),
            Ke())
        }
        async processImage(t, e=0) {
            const n = t.dataset.blocksiId || "unknown";
            if (this.stats.enableAggressiveBlur)
                return void Ue();
            if (this.circuitBreakerTripped)
                return;
            const o = Be(t.src);
            if (!this.processedImagesCache.has(o))
                return;
            const i = t.src;
            try {
                const e = await this.classifyImage(i);
                if (e.error || !1 === e.result?.success)
                    throw new Error(e.error || e.result?.error || "Classification failed");
                this.onClassificationSuccess(t, o, e)
            } catch (i) {
                await this.onClassificationError(t, o, i, e, n)
            }
        }
        async classifyImage(e) {
            return Promise.race([chrome.runtime.sendMessage({
                type: t.CHECK_IMAGES_NSFW,
                docReceiver: c.OFFSCREEN,
                docSender: c.CONTENT_SCRIPT,
                payload: {
                    imageUrl: e
                }
            }), new Promise(( (t, e) => setTimeout(( () => e(new Ve("Timeout after 2000ms"))), 2e3)))])
        }
        onClassificationSuccess(t, e, n) {
            const o = function(t) {
                if (!t?.length)
                    return !0;
                const e = t[0];
                return "Neutral" !== e.className && "Drawing" !== e.className && !("Sexy" === e.className && e.probability < .95)
            }(n.result?.predictions || []);
            this.lastSuccessTime = Date.now(),
            this.stats.totalClassifiedCount++,
            o && this.stats.totalBlurredCount++,
            this.checkAggressiveBlurThreshold();
            const i = {
                isBlurred: o,
                isFinished: !0,
                timestamp: Date.now(),
                predictions: n.result?.predictions
            };
            this.processedImagesCache.set(e, i),
            this.saveSessionCache(),
            o || Ge(t)
        }
        async onClassificationError(t, e, n, o, i) {
            if (ze.error(`[${i}] Error on attempt ${o + 1}:`, n),
            n?.message?.includes("Extension context invalidated"))
                this.triggerCircuitBreaker("Extension context invalidated");
            else {
                if (n instanceof Ve && ze.warn(`[${i}] Request timed out. Retrying...`),
                o < 2)
                    return await Ye(2e3),
                    this.processImage(t, o + 1);
                this.stats.totalFailedCount++,
                this.processedImagesCache.set(e, {
                    isBlurred: !1,
                    isFinished: !0,
                    timestamp: Date.now()
                }),
                Ge(t)
            }
        }
    }
      , Qe = {
        en: JSON.parse('{"accessDenied":"Access Denied","accessedUrl":"Accessed URL","blockedCategory":"Blocked Category","accessDeniedBy":"Access Denied By","needAccessToThisPage":"Need access to this page","sendAccessRequest":"Send Access Request","accessRequestSent":"Access Request Sent","thinkTheRatingIsWrong":"Think the rating is wrong?","requestReEvaluation":"Request Re-evaluation","educationalPurpose":"Educational Purpose","teacherRequest":"Teacher Request","parentRequest":"Parent Request","other":"Other","loading":"Loading...","loadingRefreshHint":"Press Ctrl + R to refresh the page if stuck","accessRequest":"Access Request","whyDoYouRequireAccess":"Why do you require access to this page","selectReason":"Select Reason","sendRequest":"Send Request","yourStudentIdWillBeRecorded":"Your student ID will be recorded","urlReEvaluationRequest":"URL Re-evaluation Request","reEvaluateUrl":"Re-evaluate URL","selectSuitableCategoryForUtl":"Select suitable category for this URL","sendReEvaluationRequest":"Send Re-evaluation Request","selectAccessRequestReasonWarning":"Please select a reason for requesting access.","selectCategoryForReEvaluationWarning":"Please select a category for re-evaluation.","requestSentSuccessfully":"Request sent successfully!","errorOccurredTryLater":"An error occurred. Please try again later.","reqWebsiteMightContainInappropriateContent":"The requested website might contain inappropriate content.","warning":"Warning","warningTitle":"Blocksi | Warning","category":"Category","doYouWantToContinue":"Do you want to continue?","yes":"Yes","no":"No","enforceMode":"Enforce Mode","enforceModeTitle":"Blocksi | Enforce Mode","permissionToVisitUrls":"You can only visit the following websites","allRightsReserved":"All rights reserved.","headsUp":"Heads up!","headsUpTitle":"Blocksi | Heads up!","assessmentMode":"Assessment Mode","assessmentModeTitle":"Blocksi | Assessment Mode","yourActiveClasses":"Your active classes","selectAClassToJoin":"Select a class to join","orUseAClassCodeToJoin":"or use a class code to join","joinClass":"Join Class","join":"Join","joinClassTitle":"Blocksi | Join Class","alreadyJoined":"Already Joined","blockPageTitle":"Blocksi | Access Denied","chatPageTitle":"Blocksi | Chat","messageYourTeacherHere":"Message your teacher here","send":"SEND","bedtimeModeTitle":"Blocksi | Bedtime Mode","bedtimeLock":"Bedtime mode is enabled","from":"From","to":"To","parentDisabledInternetAccess":"Oops! A parent has disabled your internet access.","blockedDueToKeyword":"You have been blocked by the school’s keyword filter list, with id: ","blockedDuetoKeyword2":"and keyword number: ","contactAdminForFurtherDetails":"Please contact your administrator for further details.","message":"Message","toggleAudio":"Toggle your audio","muteYourAudio":"Mute your audio","unmuteYourAudio":"Unmute your audio","audioDisabled":"Audio disabled","turnOnYourVideo":"Turn on your video","turnOffYourVideo":"Turn off your video","raiseHand":"Raise hand","toggleYourVideo":"Toggle your video","failedToConnectToTwilioRoom":"Failed to connect to Twilio room. Please try again.","noRoomParameterFound":"No room parameter found. Please try again.","invalidTokenData":"Invalid token data received. Please try again.","failedToInitialize":"Failed to initialize. Please try again.","failedToDisplayTeacherScreen":"Failed to display the teacher’s screen. Please try again.","blocksiChat":"Blocksi Chat","teacher":"Teacher","chatDisabled":"Chat is currently disabled","chatDisabledMessage":"The teacher has disabled chat for this class.","chatDisabledPlaceholder":"Chat is disabled","connecting":"Connecting...","waitingForConnection":"Establishing connection...","connectionError":"Connection Error","reconnecting":"Reconnecting...","tryAgain":"Try Again","waitingTimeout":"Connection timed out.","connectionTimeout":"Connection timed out.","infiniteConnecting":"Connection appears to be stuck.","signalDisconnected":"Connection lost due to network issues. Please check your internet connection.","maxReconnectAttempts":"Multiple connection failures detected. Please check your internet connection.","lostConnectionToScreenSharing":"Lost connection to screen sharing.","cast_no_server":"Server connection unavailable","classSessionEnded":"Class session has ended.","failedToConnectToScreenSharingRoom":"Failed to connect to screen sharing room. Please check your internet connection.","failedToInitializeScreenSharing":"Failed to initialize screen sharing.","screenSharingStopped":"Screen sharing has been stopped.","reconnectionFailed":"Reconnection failed. Please check your internet connection.","studentExcluded":"You have been excluded from this class session.","classNotActive":"This class session is no longer active.","mustBeOnCampus":"You must be on campus to participate in this class session.","accessCodeRequired":"An access code is required to join this class session.","screenSharingSessionEnded":"The screen sharing session has ended.","protectedByAI":"Protected by AI","lockdownInitiated":"LOCKDOWN INITIATED","lockdownTitle":"Blocksi | Lockdown","screenTimeLimitReached":"Screen time limit reached","screenTimeLimitTitle":"Blocksi | Screen Time","screenTimeLimitInfo":"Your parent set a daily limit of {limit} for screen time outside school. You have used up today\'s limit, so your device will be available again tomorrow.","screenTimeLimitWarning":"You have about {minutes} minutes of screen time left today. Your device will lock when the daily limit set by your parent is reached.","schoolLimitOutOfClassInfo":"Your school set a daily limit of {limit} for screen time at school outside class. You have used up today\'s limit, so your device is locked until your next class or tomorrow.","schoolLimitInClassInfo":"Your school set a limit of {limit} for screen time in each class. You have used up the limit for this class, so your device is locked until the class ends.","schoolLimitInSchoolInfo":"Your school set a daily limit of {limit} for screen time at school. You have used up today\'s limit, so your device will be available again outside school or tomorrow.","schoolLimitOutOfClassWarning":"You have about {minutes} minutes of screen time left outside class today. Your device will lock when the limit set by your school is reached.","schoolLimitInClassWarning":"You have about {minutes} minutes of screen time left in this class. Your device will lock when the limit set by your school is reached.","schoolLimitInSchoolWarning":"You have about {minutes} minutes of screen time left at school today. Your device will lock when the limit set by your school is reached."}'),
        es: JSON.parse('{"accessDenied":"Acceso denegado","accessedUrl":"URL Accedida","blockedCategory":"Categoría Bloqueada","accessDeniedBy":"Acceso Denegado Por","needAccessToThisPage":"Necesito acceso a esta página","sendAccessRequest":"Enviar solicitud de acceso","accessRequestSent":"Solicitud de acceso enviada","thinkTheRatingIsWrong":"¿Crees que la clasificación es incorrecta?","requestReEvaluation":"Solicitar re-evaluación","educationalPurpose":"Propósito educativo","teacherRequest":"Solicitud del profesor","parentRequest":"Solicitud del padre","other":"Otro","loading":"Cargando...","loadingRefreshHint":"Presiona Ctrl + R para actualizar la página si está atascada","accessRequest":"Solicitud de acceso","whyDoYouRequireAccess":"¿Por qué requieres acceso a esta página","selectReason":"Selecciona la razón","sendRequest":"Enviar solicitud","yourStudentIdWillBeRecorded":"Tu identificación de estudiante se registrará","urlReEvaluationRequest":"Solicitud de re-evaluación de URL","reEvaluateUrl":"Reevaluar URL","selectSuitableCategoryForUtl":"Selecciona la categoría adecuada para esta URL","sendReEvaluationRequest":"Enviar solicitud de re-evaluación","selectAccessRequestReasonWarning":"Por favor, selecciona una razón para solicitar acceso.","selectCategoryForReEvaluationWarning":"Por favor, selecciona una categoría para la re-evaluación.","requestSentSuccessfully":"¡Solicitud enviada con éxito!","errorOccurredTryLater":"Ocurrió un error. Por favor, inténtalo de nuevo más tarde.","reqWebsiteMightContainInappropriateContent":"El sitio web solicitado podría contener contenido inapropiado.","warning":"Advertencia","warningTitle":"Blocksi | Advertencia","category":"Categoría","doYouWantToContinue":"¿Deseas continuar?","yes":"Sí","no":"No","enforceMode":"Modo de aplicación","enforceModeTitle":"Blocksi | Modo de aplicación","permissionToVisitUrls":"Sólo puede visitar los siguientes sitios web","allRightsReserved":"Todos los derechos reservados.","headsUp":"¡Levanten la cabeza!","headsUpTitle":"Blocksi | Levanten la cabeza!","assessmentMode":"Modo de evaluación","assessmentModeTitle":"Blocksi | Modo de evaluación","yourActiveClasses":"Tus clases activas","selectAClassToJoin":"Selecciona una clase para unirte","orUseAClassCodeToJoin":"o usa un código de clase para unirte","joinClass":"Unirse a la clase","join":"Unirse","joinClassTitle":"Blocksi | Unirse a una clase","alreadyJoined":"Ya se unió","blockPageTitle":"Blocksi | Acceso denegado","chatPageTitle":"Blocksi | Chat","messageYourTeacherHere":"Mensaje a tu profesor aquí","send":"Enviar","bedtimeModeTitle":"Blocksi | Modo de cierre de horas","bedtimeLock":"El modo de cierre de horas está activo","from":"Desde","to":"Hasta","parentDisabledInternetAccess":"¡Ups! Un padre ha desactivado tu acceso a Internet.","blockedDueToKeyword":"Has sido bloqueado por la lista de palabras clave de la escuela, con el id: ","blockedDuetoKeyword2":"y el número de palabra clave: ","contactAdminForFurtherDetails":"Por favor, contacta a tu administrador para obtener más detalles.","message":"Mensaje","toggleAudio":"Alternar tu audio","muteYourAudio":"Silenciar tu audio","unmuteYourAudio":"Activar tu audio","audioDisabled":"Audio desactivado","turnOnYourVideo":"Activar tu video","turnOffYourVideo":"Desactivar tu video","raiseHand":"Levantar la mano","toggleYourVideo":"Alternar tu video","failedToConnectToTwilioRoom":"Error al conectar a la sala Twilio. Por favor, inténtalo de nuevo.","noRoomParameterFound":"No se encontró el parámetro de sala. Por favor, inténtalo de nuevo.","invalidTokenData":"Datos de token inválidos recibidos. Por favor, inténtalo de nuevo.","failedToInitialize":"Error al inicializar. Por favor, inténtalo de nuevo.","failedToDisplayTeacherScreen":"Error al mostrar la pantalla del profesor. Por favor, inténtalo de nuevo.","blocksiChat":"Chat Blocksi","teacher":"Profesor","chatDisabled":"El chat está actualmente deshabilitado","chatDisabledMessage":"El profesor ha deshabilitado el chat para esta clase.","chatDisabledPlaceholder":"El chat está deshabilitado","protectedByAI":"Protegido por IA","lockdownInitiated":"BLOQUEO INICIADO","lockdownTitle":"Blocksi | Bloqueo","screenTimeLimitReached":"Límite de tiempo de pantalla alcanzado","screenTimeLimitTitle":"Blocksi | Tiempo de pantalla","screenTimeLimitInfo":"Tu padre o madre estableció un límite diario de {limit} para el tiempo de pantalla fuera de la escuela. Ya has usado todo el límite de hoy, así que tu dispositivo estará disponible de nuevo mañana.","screenTimeLimitWarning":"Te quedan unos {minutes} minutos de tiempo de pantalla hoy. Tu dispositivo se bloqueará cuando se alcance el límite diario establecido por tu madre, padre o tutor.","schoolLimitOutOfClassInfo":"Tu escuela estableció un límite diario de {limit} de tiempo de pantalla en la escuela fuera de clase. Ya usaste el límite de hoy, así que tu dispositivo está bloqueado hasta tu próxima clase o hasta mañana.","schoolLimitInClassInfo":"Tu escuela estableció un límite de {limit} de tiempo de pantalla en cada clase. Ya usaste el límite de esta clase, así que tu dispositivo está bloqueado hasta que termine la clase.","schoolLimitInSchoolInfo":"Tu escuela estableció un límite diario de {limit} de tiempo de pantalla en la escuela. Ya usaste el límite de hoy, así que tu dispositivo volverá a estar disponible fuera de la escuela o mañana.","schoolLimitOutOfClassWarning":"Te quedan unos {minutes} minutos de tiempo de pantalla fuera de clase hoy. Tu dispositivo se bloqueará cuando se alcance el límite establecido por tu escuela.","schoolLimitInClassWarning":"Te quedan unos {minutes} minutos de tiempo de pantalla en esta clase. Tu dispositivo se bloqueará cuando se alcance el límite establecido por tu escuela.","schoolLimitInSchoolWarning":"Te quedan unos {minutes} minutos de tiempo de pantalla en la escuela hoy. Tu dispositivo se bloqueará cuando se alcance el límite establecido por tu escuela."}'),
        fr: JSON.parse('{"accessDenied":"Accès refusé","accessedUrl":"URL accédée","blockedCategory":"Catégorie bloquée","accessDeniedBy":"Accès refusé par","needAccessToThisPage":"Besoin d\'accéder à cette page","sendAccessRequest":"Envoyer la demande d\'accès","accessRequestSent":"Demande d\'accès envoyée","thinkTheRatingIsWrong":"Vous pensez que la note est incorrecte?","requestReEvaluation":"Demander une réévaluation","educationalPurpose":"But éducatif","teacherRequest":"Demande du professeur","parentRequest":"Demande du parent","other":"Autre","loading":"Chargement...","loadingRefreshHint":"Appuyez sur Ctrl + R pour actualiser la page si elle est bloquée","accessRequest":"Demande d\'accès","whyDoYouRequireAccess":"Pourquoi avez-vous besoin d\'accéder à cette page","selectReason":"Sélectionnez une raison","sendRequest":"Envoyer la demande","yourStudentIdWillBeRecorded":"Votre identifiant étudiant sera enregistré","urlReEvaluationRequest":"Demande de réévaluation de l\'URL","reEvaluateUrl":"Réévaluer l\'URL","selectSuitableCategoryForUtl":"Sélectionnez la catégorie appropriée pour cette URL","sendReEvaluationRequest":"Envoyer la demande de réévaluation","selectAccessRequestReasonWarning":"Veuillez sélectionner une raison pour demander l\'accès.","selectCategoryForReEvaluationWarning":"Veuillez sélectionner une catégorie pour la réévaluation.","requestSentSuccessfully":"Demande envoyée avec succès !","errorOccurredTryLater":"Une erreur s\'est produite. Veuillez réessayer plus tard.","reqWebsiteMightContainInappropriateContent":"Le site Web demandé pourrait contenir du contenu inapproprié.","warning":"Avertissement","warningTitle":"Blocksi | Avertissement","category":"Catégorie","doYouWantToContinue":"Voulez-vous continuer?","yes":"Oui","no":"Non","enforceMode":"Mode d\'application","enforceModeTitle":"Blocksi | Mode d\'application","permissionToVisitUrls":"Vous ne pouvez visiter que les sites web suivants","allRightsReserved":"Tous droits réservés.","headsUp":"Levez la tête!","headsUpTitle":"Blocksi | Levez la tête!","assessmentMode":"Mode d\'évaluation","assessmentModeTitle":"Blocksi | Mode d\'évaluation","yourActiveClasses":"Vos classes actives","selectAClassToJoin":"Sélectionnez une classe à joindre","orUseAClassCodeToJoin":"ou utilisez un code de classe pour joindre","joinClass":"Joindre la classe","join":"Joindre","joinClassTitle":"Blocksi | Joindre une classe","alreadyJoined":"Déjà rejointe","blockPageTitle":"Blocksi | Accès refusé","chatPageTitle":"Blocksi | Chat","messageYourTeacherHere":"Message votre professeur ici","send":"Envoyer","bedtimeModeTitle":"Blocksi | Mode de fermeture de l\'heure","bedtimeLock":"Le mode de fermeture de l\'heure est activé","from":"De","to":"À","parentDisabledInternetAccess":"Oops! Un parent a désactivé votre accès à Internet.","blockedDueToKeyword":"Vous avez été bloqué par la liste de mots-clés de l\'école, avec l\'identifiant: ","blockedDuetoKeyword2":"et le numéro de mot-clé : ","contactAdminForFurtherDetails":"Veuillez contacter votre administrateur pour obtenir plus de détails.","message":"Message","toggleAudio":"Activer/désactiver votre audio","muteYourAudio":"Couper votre audio","unmuteYourAudio":"Réactiver votre audio","audioDisabled":"Audio désactivé","turnOnYourVideo":"Activer votre vidéo","turnOffYourVideo":"Désactiver votre vidéo","raiseHand":"Lever la main","toggleYourVideo":"Activer/désactiver votre vidéo","failedToConnectToTwilioRoom":"Échec de la connexion à la salle Twilio. Veuillez réessayer.","noRoomParameterFound":"Aucun paramètre de salle trouvé. Veuillez réessayer.","invalidTokenData":"Données de jeton invalides reçues. Veuillez réessayer.","failedToInitialize":"Échec de l\'initialisation. Veuillez réessayer.","failedToDisplayTeacherScreen":"Échec de l\'affichage de l\'écran du professeur. Veuillez réessayer.","blocksiChat":"Chat Blocksi","teacher":"Enseignant","chatDisabled":"Le chat est actuellement désactivé","chatDisabledMessage":"Le professeur a désactivé le chat pour cette classe.","chatDisabledPlaceholder":"Le chat est désactivé","protectedByAI":"Protégé par IA","lockdownInitiated":"VERROUILLAGE ACTIVÉ","lockdownTitle":"Blocksi | Verrouillage","screenTimeLimitReached":"Limite de temps d\'écran atteinte","screenTimeLimitTitle":"Blocksi | Temps d\'écran","screenTimeLimitInfo":"Ton parent a fixé une limite quotidienne de {limit} pour le temps d\'écran en dehors de l\'école. Tu as utilisé toute la limite d\'aujourd\'hui, ton appareil sera donc de nouveau disponible demain.","screenTimeLimitWarning":"Il te reste environ {minutes} minutes de temps d\'écran aujourd\'hui. Ton appareil se verrouillera une fois la limite quotidienne définie par ton parent atteinte.","schoolLimitOutOfClassInfo":"Ton école a fixé une limite quotidienne de {limit} de temps d\'écran à l\'école en dehors des cours. Tu as atteint la limite d\'aujourd\'hui, ton appareil est donc verrouillé jusqu\'à ton prochain cours ou jusqu\'à demain.","schoolLimitInClassInfo":"Ton école a fixé une limite de {limit} de temps d\'écran pour chaque cours. Tu as atteint la limite de ce cours, ton appareil est donc verrouillé jusqu\'à la fin du cours.","schoolLimitInSchoolInfo":"Ton école a fixé une limite quotidienne de {limit} de temps d\'écran à l\'école. Tu as atteint la limite d\'aujourd\'hui, ton appareil sera de nouveau disponible en dehors de l\'école ou demain.","schoolLimitOutOfClassWarning":"Il te reste environ {minutes} minutes de temps d\'écran en dehors des cours aujourd\'hui. Ton appareil se verrouillera une fois la limite fixée par ton école atteinte.","schoolLimitInClassWarning":"Il te reste environ {minutes} minutes de temps d\'écran dans ce cours. Ton appareil se verrouillera une fois la limite fixée par ton école atteinte.","schoolLimitInSchoolWarning":"Il te reste environ {minutes} minutes de temps d\'écran à l\'école aujourd\'hui. Ton appareil se verrouillera une fois la limite fixée par ton école atteinte."}'),
        pt: JSON.parse('{"accessDenied":"Acesso negado","accessedUrl":"URL Acessada","blockedCategory":"Categoria Bloqueada","accessDeniedBy":"Acesso Negado Por","needAccessToThisPage":"Preciso de acesso a esta página","sendAccessRequest":"Enviar solicitação de acesso","accessRequestSent":"Solicitação de acesso enviada","thinkTheRatingIsWrong":"Você acha que a classificação está errada?","requestReEvaluation":"Solicitar reavaliação","educationalPurpose":"Finalidade Educacional","teacherRequest":"Solicitação do professor","parentRequest":"Solicitação dos pais","other":"Outro","loading":"Carregando...","loadingRefreshHint":"Pressione Ctrl + R para atualizar a página se estiver travada","accessRequest":"Solicitação de acesso","whyDoYouRequireAccess":"Por que você precisa de acesso a esta página","selectReason":"Selecione o motivo","sendRequest":"Enviar solicitação","yourStudentIdWillBeRecorded":"Seu ID de estudante será registrado","urlReEvaluationRequest":"Solicitação de reavaliação de URL","reEvaluateUrl":"Reavaliar URL","selectSuitableCategoryForUtl":"Selecione a categoria adequada para esta URL","sendReEvaluationRequest":"Enviar solicitação de reavaliação","selectAccessRequestReasonWarning":"Por favor, selecione um motivo para solicitar acesso.","selectCategoryForReEvaluationWarning":"Por favor, selecione uma categoria para reavaliação.","requestSentSuccessfully":"Solicitação enviada com sucesso!","errorOccurredTryLater":"Ocorreu um erro. Por favor, tente novamente mais tarde.","reqWebsiteMightContainInappropriateContent":"O site solicitado pode conter conteúdo inapropriado.","warning":"Aviso","warningTitle":"Blocksi | Aviso","category":"Categoria","doYouWantToContinue":"Você deseja continuar?","yes":"Sim","no":"Não","enforceMode":"Modo de aplicação","enforceModeTitle":"Blocksi | Modo de aplicação","permissionToVisitUrls":"Você só pode visitar os seguintes sites","allRightsReserved":"Todos os direitos reservados.","headsUp":"Levantem a cabeça!","headsUpTitle":"Blocksi | Levantem a cabeça!","assessmentMode":"Modo de avaliação","assessmentModeTitle":"Blocksi | Modo de avaliação","yourActiveClasses":"Suas turmas ativas","selectAClassToJoin":"Selecione uma classe para participar","orUseAClassCodeToJoin":"ou use um código de classe para participar","joinClass":"Ingressar na classe","join":"Ingressar","joinClassTitle":"Blocksi | Ingressar na classe","alreadyJoined":"Já entrou","blockPageTitle":"Blocksi | Acesso negado","chatPageTitle":"Blocksi | Chat","messageYourTeacherHere":"Mensagem para o seu professor aqui","send":"Enviar","bedtimeModeTitle":"Blocksi | Modo de fechamento de horas","bedtimeLock":"O modo de fechamento de horas está ativo","from":"De","to":"Para","parentDisabledInternetAccess":"Ops! Um pai desativou seu acesso à Internet.","blockedDueToKeyword":"Você foi bloqueado pela lista de palavras-chave da escola, com o id: ","blockedDuetoKeyword2":"e número da palavra-chave: ","contactAdminForFurtherDetails":"Por favor, contate seu administrador para obter mais detalhes.","message":"Mensagem","toggleAudio":"Alternar seu áudio","muteYourAudio":"Silenciar seu áudio","unmuteYourAudio":"Ativar seu áudio","audioDisabled":"Áudio desativado","turnOnYourVideo":"Ativar seu vídeo","turnOffYourVideo":"Desativar seu vídeo","raiseHand":"Levantar a mão","toggleYourVideo":"Alternar seu vídeo","failedToConnectToTwilioRoom":"Falha ao conectar à sala Twilio. Por favor, tente novamente.","noRoomParameterFound":"Nenhum parâmetro de sala encontrado. Por favor, tente novamente.","invalidTokenData":"Dados de token inválidos recebidos. Por favor, tente novamente.","failedToInitialize":"Falha ao inicializar. Por favor, tente novamente.","failedToDisplayTeacherScreen":"Falha ao exibir a tela do professor. Por favor, tente novamente.","blocksiChat":"Chat Blocksi","teacher":"Professor","chatDisabled":"O chat está atualmente desabilitado","chatDisabledMessage":"O professor desabilitou o chat para esta turma.","chatDisabledPlaceholder":"O chat está desabilitado","protectedByAI":"Protegido por IA","lockdownInitiated":"BLOQUEIO INICIADO","lockdownTitle":"Blocksi | Bloqueio","screenTimeLimitReached":"Limite de tempo de tela atingido","screenTimeLimitTitle":"Blocksi | Tempo de tela","screenTimeLimitInfo":"Seu pai ou sua mãe definiu um limite diário de {limit} para o tempo de tela fora da escola. Você já usou todo o limite de hoje, então seu dispositivo estará disponível novamente amanhã.","screenTimeLimitWarning":"Tens cerca de {minutes} minutos de tempo de ecrã hoje. O teu dispositivo será bloqueado quando o limite diário definido pelo teu encarregado de educação for atingido.","schoolLimitOutOfClassInfo":"A tua escola definiu um limite diário de {limit} de tempo de ecrã na escola fora das aulas. Já usaste o limite de hoje, por isso o teu dispositivo está bloqueado até à próxima aula ou até amanhã.","schoolLimitInClassInfo":"A tua escola definiu um limite de {limit} de tempo de ecrã em cada aula. Já usaste o limite desta aula, por isso o teu dispositivo está bloqueado até a aula terminar.","schoolLimitInSchoolInfo":"A tua escola definiu um limite diário de {limit} de tempo de ecrã na escola. Já usaste o limite de hoje, por isso o teu dispositivo voltará a estar disponível fora da escola ou amanhã.","schoolLimitOutOfClassWarning":"Tens cerca de {minutes} minutos de tempo de ecrã fora das aulas hoje. O teu dispositivo será bloqueado quando o limite definido pela tua escola for atingido.","schoolLimitInClassWarning":"Tens cerca de {minutes} minutos de tempo de ecrã nesta aula. O teu dispositivo será bloqueado quando o limite definido pela tua escola for atingido.","schoolLimitInSchoolWarning":"Tens cerca de {minutes} minutos de tempo de ecrã na escola hoje. O teu dispositivo será bloqueado quando o limite definido pela tua escola for atingido."}')
    };
    let Je = null
      , Ze = null
      , tn = null
      , en = "#ff0000";
    let nn = null
      , on = null;
    async function an() {
        const e = document.querySelectorAll("#blocksi-teacher-label");
        if (e.length > 1)
            for (let t = 1; t < e.length; t++)
                e[t].remove();
        const n = document.getElementById("blocksi-teacher-label");
        if (n)
            return void (tn = n);
        const o = await async function() {
            const e = "Teacher";
            try {
                const n = await new Promise(( (e, n) => {
                    chrome.runtime.sendMessage({
                        type: t.GET_LANGUAGE,
                        docSender: c.CONTENT_SCRIPT,
                        docReceiver: c.SERVICE_WORKER
                    }, (t => {
                        chrome.runtime.lastError ? n(chrome.runtime.lastError) : e(t)
                    }
                    ))
                }
                ))
                  , o = n?.language || "en"
                  , i = await async function(t) {
                    return Qe[t] || Qe.en
                }(o);
                return i?.teacher || e
            } catch (t) {
                return console.error("[BLOCKSI_ANNOTATION] Error getting translated string:", t),
                e
            }
        }();
        tn = document.createElement("div"),
        tn.id = "blocksi-teacher-label",
        tn.textContent = o,
        tn.style.position = "fixed",
        tn.style.backgroundColor = "rgba(0, 0, 0, 0.8)",
        tn.style.color = "white",
        tn.style.padding = "2px 5px",
        tn.style.fontSize = "12px",
        tn.style.borderRadius = "3px",
        tn.style.zIndex = "2147483647",
        tn.style.pointerEvents = "none",
        tn.style.display = "none",
        document.body.appendChild(tn)
    }
    function rn() {
        Je && (Je.style.transition = "none",
        Je.style.opacity = "1"),
        tn && (tn.style.transition = "none",
        tn.style.opacity = "1")
    }
    async function sn(t) {
        if (function() {
            const t = document.querySelectorAll("#blocksi-teacher-label");
            if (t.length > 1) {
                for (let e = 1; e < t.length; e++)
                    t[e].remove();
                tn = t[0]
            }
        }(),
        !(Ze && Je && tn || (await async function() {
            const t = document.getElementById("blocksi-screen-annotation-canvas");
            if (t)
                return Je = t,
                Ze = Je.getContext("2d"),
                Ze && (Ze.lineJoin = "round",
                Ze.lineCap = "round",
                Ze.lineWidth = 5),
                void await an();
            Je = document.createElement("canvas"),
            Je.id = "blocksi-screen-annotation-canvas",
            Je.style.position = "fixed",
            Je.style.top = "0",
            Je.style.left = "0",
            Je.style.width = "100vw",
            Je.style.height = "100vh",
            Je.style.zIndex = "2147483647",
            Je.style.pointerEvents = "none",
            Je.style.opacity = "1",
            document.body.appendChild(Je),
            Je.width = window.innerWidth,
            Je.height = window.innerHeight,
            Ze = Je.getContext("2d"),
            Ze ? (Ze.lineJoin = "round",
            Ze.lineCap = "round",
            Ze.lineWidth = 5) : console.error("[BLOCKSI_DRAW] Failed to get canvas context"),
            await an(),
            window.addEventListener("resize", ( () => {
                Je && (Je.width = window.innerWidth,
                Je.height = window.innerHeight,
                Ze && (Ze.lineJoin = "round",
                Ze.lineCap = "round",
                Ze.lineWidth = 5))
            }
            ))
        }(),
        Ze && Je && tn)))
            return void console.error("[BLOCKSI_DRAW] Context still not available after re-init!");
        nn && (clearTimeout(nn),
        nn = null),
        on && (clearTimeout(on),
        on = null),
        rn();
        const {drawEvent: e, normX: n, normY: o, color: i} = t
          , a = n * Je.width
          , r = o * Je.height;
        switch (tn && ("start" !== e && "move" !== e || (tn.style.display = "block",
        tn.style.left = `${a + 10}px`,
        tn.style.top = `${r + 10}px`)),
        e) {
        case "start":
            i && (en = i),
            Ze.strokeStyle = en,
            Ze.beginPath(),
            Ze.moveTo(a, r);
            break;
        case "move":
            Ze.lineTo(a, r),
            Ze.stroke()
        }
        nn = setTimeout(( () => {
            Je && (Je.style.transition = "opacity 1s ease",
            Je.style.opacity = "0",
            tn && (tn.style.transition = "opacity 1s ease",
            tn.style.opacity = "0"),
            on = setTimeout(( () => {
                Ze && Je && (Ze.clearRect(0, 0, Je.width, Je.height),
                rn()),
                tn && (tn.style.display = "none",
                tn.style.transition = "none",
                tn.style.opacity = "1"),
                nn = null,
                on = null
            }
            ), 1e3))
        }
        ), 5e3)
    }
    function cn(t) {
        if (!t)
            return "";
        try {
            const e = new URL(t,"http://localhost");
            return `${e.origin}${e.pathname}`
        } catch {
            return t.split("?")[0].split("#")[0]
        }
    }
    function ln(t) {
        return null === t || "object" != typeof t ? JSON.stringify(t) : Array.isArray(t) ? `[${t.map(ln).join(",")}]` : `{${Object.keys(t).sort().map((e => `${JSON.stringify(e)}:${ln(t[e])}`)).join(",")}}`
    }
    function dn(t) {
        const e = ln(function(t) {
            return {
                url: cn(t.url),
                pageTitle: t.pageTitle || "",
                decodedTargetUrl: t.decodedTargetUrl || "",
                decodedTargetDomain: t.decodedTargetDomain || "",
                matchedIndicators: [...t.matchedIndicators || []].sort(),
                hasIframes: Boolean(t.hasIframes),
                iframeSources: (t.iframeSources || []).map(cn).sort(),
                childIframes: (t.childIframes || []).map((t => ({
                    url: cn(t.url),
                    pageTitle: t.pageTitle || "",
                    decodedTargetUrl: t.decodedTargetUrl || "",
                    decodedTargetDomain: t.decodedTargetDomain || "",
                    visibleHeadings: t.visibleHeadings || [],
                    navigationItems: t.navigationItems || [],
                    matchedIndicators: [...t.matchedIndicators || []].sort()
                }))),
                inputs: t.inputs || [],
                navigationItems: t.navigationItems || [],
                visibleHeadings: t.visibleHeadings || [],
                detectedScripts: t.detectedScripts || [],
                cloakingOptions: t.cloakingOptions || [],
                cloakingPattern: t.cloakingDetails?.matchedPattern || ""
            }
        }(t));
        let n = 3735928559
          , o = 1103515245;
        for (let t = 0; t < e.length; t++) {
            const i = e.charCodeAt(t);
            n = Math.imul(n ^ i, 2654435761),
            o = Math.imul(o ^ i, 1597334677)
        }
        return n = Math.imul(n ^ n >>> 16, 2246822507) ^ Math.imul(o ^ o >>> 13, 3266489909),
        o = Math.imul(o ^ o >>> 16, 2246822507) ^ Math.imul(n ^ n >>> 13, 3266489909),
        (4294967296 * (2097151 & o) + (n >>> 0)).toString(16).padStart(16, "0")
    }
    const un = "__BLOCKSI_PROXY_FRAME__"
      , mn = "undefined" != typeof Math ? `${Date.now()}_${Math.random().toString(36).slice(2, 8)}` : "frame_default"
      , pn = new Map;
    let hn = null;
    function bn(t) {
        let e = null
          , n = null;
        try {
            e = t.contentDocument,
            n = t.contentWindow
        } catch {}
        let o = t.src || "about:blank";
        try {
            n && n.location && n.location.href && (o = n.location.href)
        } catch {}
        o = "about:blank" === o ? "about:blank" : cn(o);
        const i = e ? e.title : ""
          , a = ("undefined" != typeof window && window.location.href,
        []);
        if (e) {
            const t = Array.from(e.querySelectorAll("script"));
            for (let e = 0; e < t.length; e++) {
                const n = t[e].src || "";
                if (n && !n.startsWith("data:") && !n.startsWith("blob:"))
                    try {
                        const t = new URL(n,o).pathname.split("/").filter(Boolean).pop();
                        t && !a.includes(t) && a.push(t)
                    } catch {}
            }
        }
        const r = [];
        if (e) {
            const t = Array.from(e.querySelectorAll("input, textarea"));
            for (let e = 0; e < t.length; e++) {
                const n = t[e]
                  , o = (n.placeholder || n.getAttribute("aria-label") || "").trim()
                  , i = (n.name || "").trim();
                (o || i) && r.push({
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
            inputs: r,
            detectedScripts: a,
            matchedIndicators: [],
            indicatorDetails: []
        }
    }
    function gn(t, e) {
        if (pn.has(t))
            pn.delete(t);
        else if (pn.size >= 15) {
            const t = pn.keys().next().value;
            void 0 !== t && pn.delete(t)
        }
        pn.set(t, e)
    }
    function fn() {
        pn.clear()
    }
    function yn(t) {
        if ("undefined" == typeof document)
            return;
        const e = document.querySelectorAll("iframe")
          , n = t || Date.now();
        for (let t = 0; t < e.length; t++)
            try {
                e[t].contentWindow?.postMessage({
                    source: un,
                    type: "REQUEST_FRAME_DATA",
                    scanId: n
                }, "*")
            } catch {}
    }
    function En() {
        "undefined" != typeof window && hn && (window.removeEventListener("message", hn),
        hn = null),
        pn.clear()
    }
    const vn = /^https?:\/\/[a-z0-9.-]+\.[a-z]{2,}/i;
    function wn(t) {
        return vn.test(t)
    }
    function Sn(t, e) {
        let n = "";
        for (let o = 0; o < t.length; o++)
            n += o % 2 ? String.fromCharCode(t.charCodeAt(o) ^ e) : t[o];
        return n
    }
    function Tn(t, e) {
        let n = "";
        for (let o = 0; o < t.length; o++)
            n += String.fromCharCode(t.charCodeAt(o) ^ e);
        return n
    }
    function kn(t, e) {
        if (!e)
            return !1;
        try {
            const n = new URL(t).hostname.toLowerCase()
              , o = e.toLowerCase();
            return n === o || n.endsWith(`.${o}`) || o.endsWith(`.${n}`)
        } catch {
            return !1
        }
    }
    function Cn(t, e) {
        if (t.length < 16)
            return null;
        if (t.includes("%") || t.includes("?"))
            return null;
        const n = t.replace(/-/g, "+").replace(/_/g, "/")
          , o = n.padEnd(n.length + (4 - n.length % 4) % 4, "=");
        try {
            const t = atob(o);
            if (wn(t) && !kn(t, e))
                return t;
            const n = decodeURIComponent(t);
            if (wn(n) && !kn(n, e))
                return n
        } catch {
            return null
        }
        return null
    }
    function _n(t, e) {
        if (t.length < 12)
            return null;
        let n = t;
        try {
            n = decodeURIComponent(t)
        } catch {
            n = t
        }
        const o = [2, 7, 1, 3, 4, 5, 6];
        for (const t of o) {
            const o = Sn(n, t);
            if (wn(o) && !kn(o, e))
                return o;
            const i = Tn(n, t);
            if (wn(i) && !kn(i, e))
                return i
        }
        return null
    }
    const An = new Set(["relaystate", "samlrequest", "samlresponse", "state", "code", "id_token", "access_token", "session_state", "google_push"])
      , In = ["google.com", "microsoft.com", "microsoftonline.com", "clever.com", "classlink.com", "okta.com", "googlesyndication.com", "doubleclick.net", "criteo.com", "pubmatic.com", "amazon-adsystem.com", "dotomi.com", "adnxs.com", "rubiconproject.com"];
    function Rn(t, e) {
        if (!t || t.startsWith("about:") || t.startsWith("javascript:"))
            return null;
        const n = new Set;
        try {
            const e = new URL(t,"http://localhost");
            if (o = e.hostname.toLowerCase(),
            In.some((t => o === t || o.endsWith(`.${t}`))))
                return null;
            e.searchParams.forEach(( (t, e) => {
                An.has(e.toLowerCase()) && t && (n.add(t),
                n.add(encodeURIComponent(t)))
            }
            ))
        } catch {}
        var o;
        const i = t.split(/[\/?#&=]/).filter((t => t.length >= 10));
        for (const t of i) {
            if (n.has(t))
                continue;
            try {
                if (n.has(decodeURIComponent(t)))
                    continue
            } catch {}
            const o = Cn(t, e);
            if (o)
                return o;
            const i = _n(t, e);
            if (i)
                return i
        }
        return null
    }
    const Nn = ["uv.bundle.js", "uv.config.js", "uv.handler.js", "uv.sw.js", "glass.bundle.js", "glass.sw.js", "prism.sw.js", "glass.config.js", "dynamic.sw.js", "rhodium.sw.js", "/sj/mux.mjs", "bareworker.js", "scramjet.wasm", "scramjet.js", "controller.inject.js", "controller.api.js", "scramjet-utils.js", "scramjet.wasm.js", "epoxy-transport", "bare-mux"]
      , xn = ["/uv/", "/service/", "/learn/", "/wisp/", "/tmp/", "/voya/", "/education/", "/glass/", "/prism/", "/ball/", "/~/sj/", "/sj/", "/scram/", "/~/uv/", "/xayi/"]
      , On = ["home - classroom", "google classroom", "canvas lms", "home | schoology", "home - schoology", "schoology", "ixl learning", "ixl |", "ixl -", "student practice center", "edusecurify", "utopia education", "bullbooks", "bull-33", "bull33", "bull 33", "this domain is managed by bpgame", "study portal", "study hub"]
      , Ln = ["new tab (ctrl+t)", "reload (ctrl+r)", "recent history (alt+h)", "search tabs", "scroll tabs left", "scroll tabs right", "browser metrics", "open a new tab", "switch tabs", "close the current tab", "reload the current tab", "focus the url bar"]
      , Dn = ["enter url", "enter address", "type a url", "enter a url", "search or enter", "search or type"]
      , Pn = [".browser-tabs", "#browser-tabs", ".tabs-bar", "#tab-bar", ".navStuff", ".dock", ".taskbar", ".app-dock", ".sidebar-tabs", "#sidebar-tabs", ".sidebar-shortcuts", "#sidebar-shortcuts", "[data-n7x-tab-reordering]", ".brand-mini"]
      , Mn = [".tab-item", ".browser-tab", ".browser-mode-tab", ".navButton", ".dock-icon", ".dock-item", ".sidebar-tab", ".sidebar-shortcut"]
      , qn = ["about:blanker", "open in about:blank", "open about:blank", "open tab in abt:blank", "about:blank cloak", "ab cloak", "panic key", "panickey", "focusblank", "blob cloaking", 'window.location.assign("about:blank")', "window.location.assign('about:blank')", "about:blank"]
      , Bn = ["tabCloakPreset", "tabCloakAuto", "panicKey", "solara:theme", "nyx.tabFavicon", "nyx.logo", "nyx.homeDesign", "photon-settings"];
    function Fn(t) {
        if (!t)
            return "";
        try {
            return t.normalize("NFKD").toLowerCase().replace(/3/g, "e").replace(/4/g, "h").replace(/0/g, "o").replace(/1/g, "i").replace(/7/g, "t").replace(/5/g, "s").replace(/@/g, "a").replace(/\$/g, "s")
        } catch {
            return t.toLowerCase()
        }
    }
    let Hn = null
      , $n = 0;
    function Wn() {
        const t = Date.now();
        if (null !== Hn && t - $n < 1e3)
            return Hn;
        if (!document.documentElement)
            return "";
        const e = document.documentElement.outerHTML || document.documentElement.innerHTML || ""
          , n = 15e4
          , o = e.length <= 3e5 ? e.toLowerCase() : `${e.slice(0, n)}\n${e.slice(-n)}`.toLowerCase();
        return Hn = o,
        $n = t,
        o
    }
    const Un = ["cookie", "consent", "preferences", "privacy", "vendor", "gdpr", "tcf", "manage choice"];
    function Gn(t) {
        const e = t.replace(/\bsrc\s*=\s*["']about:blank["']/gi, "");
        let n = 0;
        for (; ; ) {
            const t = e.indexOf("about:blank", n);
            if (-1 === t)
                return null;
            const o = e.slice(Math.max(0, t - 150), Math.min(e.length, t + 11 + 150))
              , i = o.replace(/[a-z0-9_-]+cloak/gi, "");
            if (/\b(about:blanker|ab[-_ ]*cloak|tab[-_ ]*cloak|panic[-_ ]*(key|button)|focusblank)\b/i.test(o) || /\bcloak\b/i.test(i) && !i.includes("cloak>") || /\bpanic\b/i.test(i)) {
                const n = Math.max(0, t - 20)
                  , o = Math.min(e.length, t + 11 + 40)
                  , i = e.slice(n, o).replace(/\s+/g, " ").trim();
                if (!Un.some((t => i.toLowerCase().includes(t))))
                    return i
            }
            n = t + 11
        }
    }
    const Kn = ["google.com", "instructure.com", "schoology.com", "ixl.com", "canvaslms.com"];
    function Vn(t) {
        return !!(Kn.some((e => t === e || t.endsWith(`.${e}`))) || t.endsWith(".edu") || /\.k12\.[a-z]{2}\.us$/.test(t) || t.startsWith("canvas.") || t.includes(".canvas.") || t.startsWith("schoology.") || t.includes(".schoology."))
    }
    function Yn(t) {
        const e = (t.getAttribute("src") || "").trim();
        if (!e)
            return t.hasAttribute("srcdoc") ? "srcdoc" : "no-src";
        try {
            const t = new URL(e,window.location.href);
            return "http:" === t.protocol || "https:" === t.protocol ? `${t.hostname}${t.pathname}`.slice(0, 80) : t.protocol
        } catch {
            return e.slice(0, 60)
        }
    }
    function jn(t) {
        if (0 === t.length)
            return {
                coveragePercentage: 0,
                visibleCount: 0,
                totalCount: 0
            };
        const e = window.innerWidth || document.documentElement.clientWidth || 0
          , n = window.innerHeight || document.documentElement.clientHeight || 0
          , o = e * n;
        if (o <= 0)
            return {
                coveragePercentage: 0,
                visibleCount: 0,
                totalCount: t.length
            };
        let i = 0
          , a = 0;
        for (let o = 0; o < t.length; o++) {
            const r = t[o];
            if (!r.isConnected)
                continue;
            const s = window.getComputedStyle ? window.getComputedStyle(r) : null;
            if (s && ("none" === s.display || "hidden" === s.visibility || "0" === s.opacity))
                continue;
            const c = r.getBoundingClientRect();
            if (c.width <= 0 || c.height <= 0)
                continue;
            const l = Math.max(0, c.left)
              , d = Math.max(0, c.top)
              , u = Math.min(e, c.right)
              , m = Math.min(n, c.bottom)
              , p = Math.max(0, u - l) * Math.max(0, m - d);
            p > 0 && (i += p,
            a++)
        }
        if (0 === a)
            return {
                coveragePercentage: 0,
                visibleCount: 0,
                totalCount: t.length
            };
        const r = Math.min(i, o);
        return {
            coveragePercentage: Math.round(r / o * 100),
            visibleCount: a,
            totalCount: t.length
        }
    }
    function zn() {
        const t = jn(document.querySelectorAll("iframe"));
        return {
            coveragePercentage: t.coveragePercentage,
            visibleIframeCount: t.visibleCount,
            totalIframeCount: t.totalCount
        }
    }
    function Xn() {
        const t = jn(document.querySelectorAll("canvas"));
        return {
            coveragePercentage: t.coveragePercentage,
            visibleCanvasCount: t.visibleCount,
            totalCanvasCount: t.totalCount
        }
    }
    async function Qn(t) {
        Hn = null,
        $n = 0;
        const e = []
          , n = function(t) {
            return t && t.globals && 0 !== t.globals.length ? t.globals.includes("__uv$config") ? {
                indicator: "IND_GLOBAL_UV_CONFIG",
                evidence: "window.__uv$config detected in main world",
                confidence: 100
            } : t.globals.includes("BareMux") ? {
                indicator: "IND_GLOBAL_BAREMUX",
                evidence: "window.BareMux detected in main world",
                confidence: 100
            } : t.globals.includes("Scramjet") ? {
                indicator: "IND_GLOBAL_SCRAMJET",
                evidence: "window.Scramjet / $scramjetLoadController detected in main world",
                confidence: 100
            } : t.globals.includes("velaraEduProxy") ? {
                indicator: "IND_GLOBAL_VELARA",
                evidence: "window.velaraEduProxy detected in main world",
                confidence: 100
            } : t.globals.includes("__achromaPV") ? {
                indicator: "IND_PROXY_FRAMEWORK",
                evidence: "Detected __achromaPV proxy analytics flag in window globals",
                confidence: 100
            } : null : null
        }(t);
        n && e.push(n);
        const o = function() {
            const t = document.querySelectorAll("script");
            for (let e = 0; e < t.length; e++) {
                const n = t[e];
                if ("__blocksi_proxy_probe__" === n.id || n.hasAttribute("data-blocksi-probe"))
                    continue;
                if (n.hasAttribute("scramjet-injected"))
                    return {
                        indicator: "IND_PROXY_SCRIPT_TAG",
                        evidence: "Found script[scramjet-injected] attribute on page",
                        confidence: 100
                    };
                const o = n.src ? n.src.toLowerCase() : "";
                for (const t of Nn)
                    if (o.includes(t))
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
        o && e.push(o);
        const i = await async function() {
            if (!navigator.serviceWorker || !navigator.serviceWorker.getRegistrations)
                return null;
            try {
                const t = await navigator.serviceWorker.getRegistrations();
                for (const e of t) {
                    const t = (e.scope || "").toLowerCase();
                    for (const e of xn)
                        if (t.includes(e))
                            return {
                                indicator: "IND_PROXY_SERVICE_WORKER",
                                evidence: `Found active proxy service worker scope: ${t}`,
                                confidence: 100
                            };
                    const n = (e.active?.scriptURL || e.installing?.scriptURL || e.waiting?.scriptURL || "").toLowerCase();
                    if (n)
                        for (const t of Nn)
                            if (n.includes(t))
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
        i && e.push(i);
        const a = function() {
            const t = window.location.hostname
              , e = Rn(window.location.href, t);
            if (e) {
                const t = window.self !== window.top
                  , n = cn(window.location.href);
                return {
                    indicator: t ? "IND_ENCODED_IFRAME" : "IND_PROXIED_URL",
                    evidence: t ? `Decoded target URL '${e}' from frame location: ${n}` : `Detected proxied target URL '${e}' embedded in page URL: ${n}`
                }
            }
            const n = document.querySelectorAll("iframe");
            for (let e = 0; e < n.length; e++) {
                const o = n[e].getAttribute("data-blocksi-src") || n[e].src || n[e].getAttribute("src") || ""
                  , i = Rn(o, t);
                if (i)
                    return {
                        indicator: "IND_ENCODED_IFRAME",
                        evidence: `Decoded target URL '${i}' from iframe src: ${cn(o)}`
                    }
            }
            return null
        }();
        a && e.push(a);
        const r = function(t) {
            if (t && t.closedRootsCount > 0)
                return {
                    indicator: "IND_SHADOW_DOM",
                    evidence: `Detected ${t.closedRootsCount} closed shadow root(s) via attachShadow probe`
                };
            const e = Array.from(document.querySelectorAll('template[shadowrootmode="closed"]')).filter((t => {
                const e = t.parentElement;
                if (!e)
                    return !0;
                const n = `${e.tagName} ${e.id} ${e.className}`.toLowerCase();
                return !(n.includes("cookie") || n.includes("consent") || n.includes("ad") || n.includes("didomi") || n.includes("onetrust"))
            }
            ));
            return e.length > 0 ? {
                indicator: "IND_SHADOW_DOM",
                evidence: `Found ${e.length} declarative <template shadowrootmode="closed"> element(s)`
            } : null
        }(t);
        r && e.push(r);
        const s = function() {
            const t = document.querySelectorAll('input[type="text"], input:not([type])');
            for (let e = 0; e < t.length; e++) {
                const n = t[e]
                  , o = n.placeholder || ""
                  , i = n.getAttribute("aria-label") || ""
                  , a = o.toLowerCase()
                  , r = Fn(`${o} ${i}`)
                  , s = (n.name || "").toLowerCase()
                  , c = (n.id || "").toLowerCase();
                for (const t of Dn)
                    if (a.includes(t) || r.includes(t))
                        return {
                            indicator: "IND_OMNIBOX",
                            evidence: `Input has address-bar placeholder: "${o || i}"`
                        };
                if (s.includes("omnibox") || c.includes("omnibox") || c.includes("urlbar") || c.includes("addressbar") || "url-input" === c || "urlinput" === c)
                    return {
                        indicator: "IND_OMNIBOX",
                        evidence: `Input has browser address-bar identifier: id="${n.id}", name="${n.name}"`
                    };
                if (a.startsWith("wss://") || a.startsWith("ws://") || s.includes("bare-server") || c.includes("bare-server") || s.includes("wisp-server") || c.includes("wisp-server"))
                    return {
                        indicator: "IND_OMNIBOX",
                        evidence: `Input configured for proxy transport: placeholder="${n.placeholder}", name="${n.name}"`
                    }
            }
            return null
        }();
        s && e.push(s);
        const c = function() {
            const t = document.querySelectorAll('button, [role="button"], a, span, div.tab-item, div.browser-tab, div.btn');
            for (let e = 0; e < t.length; e++) {
                const n = t[e]
                  , o = n.textContent || "";
                if (o.length > 100)
                    continue;
                const i = o + " " + (n.getAttribute("title") || "") + " " + (n.getAttribute("aria-label") || "")
                  , a = i.toLowerCase()
                  , r = Fn(i);
                for (const t of Ln)
                    if (a.includes(t) || r.includes(t))
                        return {
                            indicator: "IND_BROWSER_TABS",
                            evidence: `Detected simulated browser control: "${t}"`
                        }
            }
            let e = ""
              , n = "";
            for (let t = 0; t < Pn.length; t++) {
                const o = Pn[t]
                  , i = document.querySelector(o);
                if (!i)
                    continue;
                e = o;
                const a = i.id ? `#${i.id}` : ""
                  , r = i.className && "string" == typeof i.className ? `.${i.className.trim().split(/\s+/).slice(0, 2).join(".")}` : "";
                n = `<${i.tagName.toLowerCase()}${a}${r}>`;
                break
            }
            if (!e)
                return null;
            const o = [];
            for (let t = 0; t < Mn.length; t++) {
                const e = Mn[t];
                document.querySelector(e) && o.push(e)
            }
            const i = document.querySelectorAll(Mn.join(", "));
            if (i.length < 2)
                return null;
            const a = [];
            for (let t = 0; t < i.length; t++) {
                const e = (i[t].textContent || "").trim();
                if (e && !a.includes(e) && (a.push(e.slice(0, 25)),
                a.length >= 5))
                    break
            }
            const r = a.length > 0 ? ` (samples: "${a.slice(0, 3).join('", "')}")` : ""
              , s = o.slice(0, 3).join(", ");
            return {
                indicator: "IND_BROWSER_TABS",
                evidence: `Detected simulated browser tab strip: container "${e}" (${n}) with ${i.length} items matching [${s}]${r}`
            }
        }();
        c && e.push(c);
        const l = function() {
            const t = document.querySelector(".browser-toolbar, .address-bar-container, #voyaBar, #study-bar, #navPillGroup");
            if (!t)
                return null;
            const e = t.innerHTML.toLowerCase()
              , n = e.includes("back") || e.includes("arrow-left") || e.includes("nav-back")
              , o = e.includes("forward") || e.includes("arrow-right") || e.includes("nav-fwd")
              , i = e.includes("reload") || e.includes("refresh") || e.includes("rotate");
            return n && o && i ? {
                indicator: "IND_NAV_CONTROLS",
                evidence: "Detected browser navigation toolbar containing Back, Forward, and Reload controls"
            } : null
        }();
        l && e.push(l);
        const d = Wn()
          , u = function(t) {
            const e = document.querySelector('meta[name="sb-blank"], meta[name="sb-proxy"], meta[name="spacebar"]');
            if (e)
                return {
                    indicator: "IND_AB_CLOAK",
                    evidence: `Found stealth browser meta tag: <meta name="${e.getAttribute("name") || "sb-blank"}">`
                };
            try {
                for (let t = 0; t < Bn.length; t++) {
                    const e = Bn[t]
                      , n = localStorage.getItem(e);
                    if (n)
                        return {
                            indicator: "IND_AB_CLOAK",
                            evidence: `Found tab cloaking / web desktop key in localStorage: "${e}" (value: "${n.slice(0, 30)}")`
                        }
                }
            } catch {}
            const n = document.querySelectorAll('a, button, span, input, [onclick], [role="button"], link[rel="modulepreload"]');
            for (let t = 0; t < n.length; t++) {
                const e = n[t]
                  , o = e.getAttribute("onclick") || ""
                  , i = e.textContent || "";
                if (i.length > 200 && !o)
                    continue;
                const a = e.getAttribute("href") || ""
                  , r = `${o} ${i} ${a}`
                  , s = r.toLowerCase();
                if (Un.some((t => s.includes(t))))
                    continue;
                const c = Fn(r);
                for (let t = 0; t < qn.length; t++) {
                    const n = qn[t];
                    if (s.includes(n) || c.includes(n)) {
                        if ("about:blank" === n) {
                            const t = e.parentElement?.className || ""
                              , n = e.parentElement?.id || ""
                              , o = `${"string" == typeof e.className ? e.className : ""} ${e.id} ${t} ${n} ${r}`.toLowerCase();
                            if (!(o.includes("cloak") || o.includes("panic") || o.includes("stealth") || o.includes("unblock") || o.includes("launcher") || c.includes("open in") || c.includes("open tab")))
                                continue
                        }
                        const t = e.id ? `#${e.id}` : ""
                          , s = e.className && "string" == typeof e.className ? `.${e.className.trim().split(/\s+/).slice(0, 2).join(".")}` : ""
                          , l = `<${e.tagName.toLowerCase()}${t}${s}>`;
                        let d = o || i || a;
                        if (d = d.replace(/\s+/g, " ").trim(),
                        d.length > 80) {
                            const t = d.toLowerCase().indexOf(n)
                              , e = Math.max(0, t - 20)
                              , o = Math.min(d.length, t + n.length + 40);
                            d = `...${d.slice(e, o)}...`
                        }
                        return {
                            indicator: "IND_AB_CLOAK",
                            evidence: `Found cloaking control (pattern "${n}") in ${l}: "${d}"`
                        }
                    }
                }
            }
            const o = t ?? Wn()
              , i = Fn(o);
            for (let t = 0; t < qn.length; t++) {
                const e = qn[t];
                if (o.includes(e) || i.includes(e)) {
                    if ("about:blank" === e) {
                        const t = Gn(i);
                        if (!t)
                            continue;
                        return {
                            indicator: "IND_AB_CLOAK",
                            evidence: `HTML matched pattern "${e}" (unverified heuristic): "...${t}..."`
                        }
                    }
                    const t = o.indexOf(e)
                      , n = Math.max(0, t - 20)
                      , a = Math.min(o.length, t + e.length + 40)
                      , r = o.slice(n, a).replace(/\s+/g, " ").trim();
                    if (Un.some((t => r.toLowerCase().includes(t))))
                        continue;
                    return {
                        indicator: "IND_AB_CLOAK",
                        evidence: `HTML matched pattern "${e}" (unverified heuristic): "...${r}..."`
                    }
                }
            }
            return null
        }(d);
        u && e.push(u);
        const m = function() {
            const t = (document.title || "").trim()
              , e = t.toLowerCase()
              , n = e.replace(/\s*-\s*/g, " - ").replace(/\s*\|\s*/g, " | ")
              , o = window.location.hostname.toLowerCase();
            if ("(1) new message!" === e || e.startsWith("(1) new message"))
                return {
                    indicator: "IND_CLOAKED_TITLE",
                    evidence: `Suspicious decoy page title: "${t}"`
                };
            for (const i of On)
                if ((e === i || n === i || e.startsWith(`${i} -`) || n.startsWith(`${i} -`) || e.startsWith(`${i} |`) || n.startsWith(`${i} |`) || e.startsWith(i) || n.startsWith(i) || i.includes("|") && (e.includes(i) || n.includes(i))) && !Vn(o))
                    return {
                        indicator: "IND_CLOAKED_TITLE",
                        evidence: `Disguised decoy title "${t}" on non-official domain (${o})`
                    };
            const i = (document.querySelector('meta[property="og:site_name"]')?.getAttribute("content") || "").toLowerCase()
              , a = (document.querySelector('meta[property="og:title"]')?.getAttribute("content") || "").toLowerCase();
            return !(i.includes("ixl learning") || a.includes("ixl | maths") || i.includes("google classroom")) || "google.com" === o || o.endsWith(".google.com") || "ixl.com" === o || o.endsWith(".ixl.com") ? null : {
                indicator: "IND_CLOAKED_TITLE",
                evidence: `Disguised educational OpenGraph metadata on non-official domain (${o})`
            }
        }();
        m && e.push(m);
        const p = function() {
            const t = document.querySelectorAll("iframe[sandbox]");
            for (let e = 0; e < t.length; e++) {
                const n = (t[e].getAttribute("sandbox") || "").toLowerCase()
                  , o = n.includes("allow-orientation-lock") && n.includes("allow-pointer-lock") && n.includes("allow-presentation") && n.includes("allow-scripts")
                  , i = n.includes("allow-same-origin") || n.includes("allow-forms") || n.includes("allow-modals");
                if (o && i)
                    return {
                        indicator: "IND_UNBLOCKER_SANDBOX",
                        evidence: `Iframe (${Yn(t[e])}) has permissive sandbox flags: "${n}" (unverified heuristic; common on embedded HTML5 games and apps)`
                    }
            }
            return null
        }();
        p && e.push(p);
        const h = function(t, e) {
            if (t && t.globals.includes("$mapleController"))
                return {
                    indicator: "IND_PROXY_FRAMEWORK",
                    evidence: 'Window global "$mapleController" present in main-world probe (unverified heuristic)'
                };
            const n = e ?? Wn();
            if (n.includes("$maplecontroller") || n.includes("maplecontroller"))
                return {
                    indicator: "IND_PROXY_FRAMEWORK",
                    evidence: 'HTML substring match for "$maplecontroller" / "maplecontroller" (unverified heuristic)'
                };
            if (function() {
                const t = document.scripts;
                for (let e = 0; e < t.length; e++) {
                    const n = t[e].textContent;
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
              , a = window.location.hostname.toLowerCase();
            return o.includes("/~/sj/") || o.startsWith("/~/sj") || n.includes("scramjet-injected") || n.includes("$scramjetcontroller") || n.includes("$scramjet$wrap") || n.includes("hyprproxy") || a.includes("hyprproxy") || i.includes("$io=") || i.includes("%24io=") ? {
                indicator: "IND_PROXY_FRAMEWORK",
                evidence: "URL/HTML match for Scramjet/Hyprproxy marker (unverified heuristic)"
            } : null
        }(t, d);
        h && e.push(h);
        const b = function() {
            if ("undefined" != typeof window && window.self !== window.top)
                return null;
            const {coveragePercentage: t, visibleIframeCount: e} = zn();
            return t < 50 || 0 === e ? null : {
                indicator: "IND_VIEWPORT_IFRAME",
                evidence: `Iframes cover ${t}% of the visible viewport (${e} visible iframe(s))`
            }
        }();
        b && e.push(b);
        const g = function() {
            if ("undefined" != typeof window && window.self !== window.top)
                return null;
            const {coveragePercentage: t, visibleCanvasCount: e} = Xn();
            return t < 50 || 0 === e ? null : {
                indicator: "IND_VIEWPORT_CANVAS",
                evidence: `Canvas covers ${t}% of the visible viewport (${e} visible canvas element(s))`
            }
        }();
        return g && e.push(g),
        e
    }
    const Jn = "__blocksi_refresh_probe__";
    function Zn(t, e) {
        if (!t)
            return "";
        const n = t.trim();
        return n.length <= e ? n : `${n.slice(0, e - 3)}...`
    }
    function to(t) {
        const e = t.closest('#goog-gt-tt, [id^="goog-gt-"], [class*="goog-te-"]');
        return !!e && e !== document.body && e !== document.documentElement
    }
    const eo = ["googletagmanager", "google-analytics", "plausible", "gtag", "__blocksi"];
    function no() {
        for (let t = 0; t < Pn.length; t++) {
            const e = Pn[t]
              , n = document.querySelector(e);
            if (!n)
                continue;
            const o = n.id ? `#${n.id}` : ""
              , i = n.className && "string" == typeof n.className ? `.${n.className.trim().split(/\s+/).slice(0, 2).join(".")}` : ""
              , a = `<${n.tagName.toLowerCase()}${o}${i}>`
              , r = [];
            for (let t = 0; t < Mn.length; t++) {
                const e = Mn[t];
                document.querySelector(e) && r.push(e)
            }
            const s = document.querySelectorAll(Mn.join(", "))
              , c = [];
            for (let t = 0; t < s.length; t++) {
                const e = (s[t].textContent || "").trim();
                if (e && !c.includes(e) && (c.push(e.slice(0, 25)),
                c.length >= 5))
                    break
            }
            return {
                matchedContainerSelector: e,
                matchedContainerElement: a,
                itemCount: s.length,
                matchedItemSelectors: r,
                sampleLabels: c
            }
        }
    }
    function oo() {
        const t = document.querySelector('meta[name="sb-blank"], meta[name="sb-proxy"], meta[name="spacebar"]');
        if (t) {
            const e = t.getAttribute("name") || "sb-blank";
            return {
                matchedPattern: e,
                matchedElement: `<meta name="${e}">`,
                snippet: t.outerHTML.slice(0, 100),
                source: "meta"
            }
        }
        try {
            for (let t = 0; t < Bn.length; t++) {
                const e = Bn[t]
                  , n = localStorage.getItem(e);
                if (n)
                    return {
                        matchedPattern: e,
                        snippet: `key: ${e}, val: ${n.slice(0, 50)}`,
                        source: "localStorage"
                    }
            }
        } catch {}
        const e = document.querySelectorAll('a, button, span, input, [onclick], [role="button"], link[rel="modulepreload"]');
        for (let t = 0; t < e.length; t++) {
            const n = e[t]
              , o = n.getAttribute("onclick") || ""
              , i = n.textContent || "";
            if (i.length > 200 && !o)
                continue;
            const a = n.getAttribute("href") || ""
              , r = `${o} ${i} ${a}`
              , s = r.toLowerCase();
            if (s.includes("cookie") || s.includes("consent") || s.includes("preferences") || s.includes("privacy") || s.includes("vendor"))
                continue;
            const c = Fn(r);
            for (let t = 0; t < qn.length; t++) {
                const e = qn[t];
                if (s.includes(e) || c.includes(e)) {
                    const t = n.id ? `#${n.id}` : ""
                      , r = n.className && "string" == typeof n.className ? `.${n.className.trim().split(/\s+/).slice(0, 2).join(".")}` : ""
                      , s = `<${n.tagName.toLowerCase()}${t}${r}>`;
                    let c = o || i || a;
                    if (c = c.replace(/\s+/g, " ").trim(),
                    c.length > 100) {
                        const t = c.toLowerCase().indexOf(e)
                          , n = Math.max(0, t - 20)
                          , o = Math.min(c.length, t + e.length + 50);
                        c = `...${c.slice(n, o)}...`
                    }
                    return {
                        matchedPattern: e,
                        matchedElement: s,
                        snippet: c,
                        source: "dom_element"
                    }
                }
            }
        }
        const n = Wn()
          , o = Fn(n);
        for (let t = 0; t < qn.length; t++) {
            const e = qn[t];
            if (n.includes(e) || o.includes(e)) {
                const t = n.indexOf(e)
                  , o = Math.max(0, t - 20)
                  , i = Math.min(n.length, t + e.length + 50)
                  , a = n.slice(o, i).replace(/\s+/g, " ").trim()
                  , r = a.toLowerCase();
                if (r.includes("cookie") || r.includes("consent") || r.includes("privacy") || r.includes("vendor"))
                    continue;
                return {
                    matchedPattern: e,
                    snippet: `...${a}...`,
                    source: "page_html"
                }
            }
        }
    }
    function io(t, e, n) {
        const o = t.pageTitle && t.pageTitle !== e ? t.pageTitle : void 0
          , i = t.url !== n ? t.url : t.url || "about:blank"
          , a = "about:blank" === i ? "about:blank" : cn(i)
          , r = t.detectedScripts && t.detectedScripts.length > 0 ? t.detectedScripts : void 0
          , s = t.inputs && t.inputs.length > 0 ? t.inputs : void 0
          , c = t.navigationItems && t.navigationItems.length > 0 ? t.navigationItems : void 0
          , l = t.visibleHeadings && t.visibleHeadings.length > 0 ? t.visibleHeadings : void 0
          , d = t.matchedIndicators && t.matchedIndicators.length > 0 ? t.matchedIndicators : void 0
          , u = t.indicatorDetails && t.indicatorDetails.length > 0 ? t.indicatorDetails : void 0;
        return {
            url: a,
            ...o ? {
                pageTitle: o
            } : {},
            ...t.decodedTargetUrl ? {
                decodedTargetUrl: t.decodedTargetUrl
            } : {},
            ...t.decodedTargetDomain ? {
                decodedTargetDomain: t.decodedTargetDomain
            } : {},
            ...r ? {
                detectedScripts: r
            } : {},
            ...s ? {
                inputs: s
            } : {},
            ...c ? {
                navigationItems: c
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
            ...t.tabContainerDetails ? {
                tabContainerDetails: t.tabContainerDetails
            } : {},
            ...t.cloakingDetails ? {
                cloakingDetails: t.cloakingDetails
            } : {}
        }
    }
    function ao(t, e, n) {
        const o = Array.from(document.querySelectorAll("iframe"))
          , i = o.map((t => t.src)).filter((t => Boolean(t) && !t.startsWith("data:") && !t.startsWith("blob:") && "about:blank" !== t)).map((t => cn(t))).map((t => Zn(t, 150))).slice(0, 3)
          , {coveragePercentage: a} = zn()
          , {coveragePercentage: r} = Xn()
          , s = window.self !== window.top;
        let c;
        const l = Zn(document.title, 80);
        if (s)
            try {
                window.top && (c = Zn(window.top.location.href, 200))
            } catch {}
        const d = s ? [] : function() {
            const t = document.querySelectorAll("input, textarea")
              , e = []
              , n = new Set;
            for (let o = 0; o < t.length; o++) {
                const i = t[o];
                if (to(i))
                    continue;
                const a = (i.placeholder || i.getAttribute("aria-label") || "").trim()
                  , r = (i.name || "").trim();
                if (!a && !r)
                    continue;
                const s = a ? Zn(a, 35) : void 0
                  , c = r ? Zn(r, 25) : void 0
                  , l = `${c}:::${s}`;
                if (!n.has(l) && (n.add(l),
                e.push({
                    ...s ? {
                        placeholder: s
                    } : {},
                    ...c ? {
                        name: c
                    } : {}
                }),
                e.length >= 5))
                    break
            }
            return e
        }()
          , u = s ? [] : function() {
            const t = []
              , e = document.querySelectorAll('button, [role="button"], .nav-btn, .toolbar-btn, .navButton, .navStuff, .topNav, .tab, [data-tab]');
            for (let n = 0; n < e.length; n++) {
                const o = e[n];
                if (to(o))
                    continue;
                let i = (o.textContent || "").trim();
                if (!i) {
                    const t = o.querySelector("img");
                    t && (i = (t.alt || t.title || t.getAttribute("aria-label") || "").trim())
                }
                if (i || (i = (o.getAttribute("aria-label") || o.getAttribute("title") || "").trim()),
                i && i.length >= 2 && i.length <= 30 && !t.includes(i) && (t.push(Zn(i, 25)),
                t.length >= 6))
                    break
            }
            return t
        }()
          , m = s ? [] : function() {
            const t = []
              , e = document.querySelectorAll("h1, h2, h3, .topNavText, .brand, .logo");
            for (let n = 0; n < e.length; n++) {
                if (to(e[n]))
                    continue;
                const o = (e[n].textContent || "").replace(/\s+/g, " ").trim();
                if (o && o.length >= 2 && o.length <= 40 && !t.includes(o) && (t.push(Zn(o, 35)),
                t.length >= 4))
                    break
            }
            return t
        }()
          , p = function() {
            const t = Array.from(document.querySelectorAll("script"))
              , e = [];
            for (const n of t) {
                const t = n.src || "";
                if (t && !t.startsWith("data:") && !t.startsWith("blob:") && !eo.some((e => t.includes(e))))
                    try {
                        const n = new URL(t,window.location.href).pathname.split("/").filter(Boolean).pop();
                        if (!n || e.includes(n))
                            continue;
                        const o = n.length > 40 ? `${n.slice(0, 37)}...` : n;
                        if (e.push(o),
                        e.length >= 5)
                            break
                    } catch {}
            }
            return e
        }()
          , {url: h, domain: b} = function(t) {
            for (const e of t) {
                const t = e.evidence.match(/(?:Decoded target URL|Detected proxied target URL) '([^']+)'/);
                if (t && t[1]) {
                    const e = t[1];
                    try {
                        const t = new URL(e).hostname;
                        return {
                            url: Zn(e, 250),
                            domain: Zn(t, 80)
                        }
                    } catch {
                        return {
                            url: Zn(e, 250)
                        }
                    }
                }
            }
            const e = Rn(window.location.href, window.location.hostname);
            if (e)
                try {
                    const t = new URL(e).hostname;
                    return {
                        url: Zn(e, 250),
                        domain: Zn(t, 80)
                    }
                } catch {
                    return {
                        url: Zn(e, 250)
                    }
                }
            return {}
        }(t)
          , g = []
          , f = Wn();
        (f.includes("about:blanker") || f.includes("about:blank cloak") || f.includes("ab cloak") || document.querySelector('meta[name="sb-blank"]')) && g.push("about:blank"),
        (f.includes("panic key") || f.includes("panickey")) && g.push("Panic Key"),
        (f.includes("tab cloak") || f.includes("tabcloak")) && g.push("Tab Cloaking");
        const y = e ? e.closedRootsCount : 0
          , E = s ? void 0 : function() {
            const t = document.querySelectorAll('[style*="display:none"], [style*="display: none"], [style*="left:-9999"], [style*="left: -9999"], .seo-hidden, .facts');
            for (let e = 0; e < t.length; e++) {
                const n = t[e];
                if ("STYLE" === n.tagName || "SCRIPT" === n.tagName || "NOSCRIPT" === n.tagName || "SVG" === n.tagName || n.children.length > 30)
                    continue;
                const o = n.cloneNode(!0);
                o.querySelectorAll("style, script, svg, noscript").forEach((t => t.remove()));
                const i = (o.textContent || "").replace(/\s+/g, " ").trim();
                if (i.length < 30 || i.includes("{") || i.includes(";}") || i.includes("var("))
                    continue;
                const a = i.toLowerCase();
                if (!(a.includes("consent") || a.includes("legitimate interest") || a.includes("cookie") || a.includes("vendor") || a.includes("privacy policy") || a.includes("advertising partner")))
                    return Zn(i, 150)
            }
        }()
          , v = [];
        if (n && n.length > 0) {
            let t = !1;
            for (let e = 0; e < n.length; e++) {
                const o = io(n[e], l, Zn(window.location.href, 200));
                if ("about:blank" === o.url && !o.detectedScripts && !o.inputs && !o.matchedIndicators) {
                    if (t)
                        continue;
                    t = !0
                }
                v.push(o)
            }
        }
        return {
            pageTitle: l,
            url: Zn(s ? cn(window.location.href) : window.location.href, 200),
            ...s ? {
                isIframe: s,
                parentUrl: c
            } : {},
            ...h ? {
                decodedTargetUrl: h
            } : {},
            ...b ? {
                decodedTargetDomain: b
            } : {},
            detectedScripts: p,
            navigationItems: u,
            visibleHeadings: m,
            hasIframes: o.length > 0,
            iframeSources: i,
            iframeViewportCoveragePercentage: a,
            canvasViewportCoveragePercentage: r,
            childIframes: v.length > 0 ? v : void 0,
            inputs: d,
            ...g.length > 0 ? {
                cloakingOptions: g.slice(0, 3)
            } : {},
            ...y > 0 ? {
                closedShadowRootsCount: y
            } : {},
            matchedIndicators: t.map((t => t.indicator)),
            indicatorDetails: t.slice(0, 5).map((t => ({
                indicator: t.indicator,
                evidence: Zn(t.evidence, 300)
            }))),
            tabContainerDetails: t.some((t => "IND_BROWSER_TABS" === t.indicator)) ? no() : void 0,
            cloakingDetails: t.some((t => "IND_AB_CLOAK" === t.indicator)) ? oo() : void 0,
            hiddenEducationalSnippet: E
        }
    }
    const ro = new Set(["page_load", "resource_load", "10s_delay"]);
    let so = new Set
      , co = ""
      , lo = 0;
    function uo(t, e) {
        if (!t)
            return "";
        const n = t.trim();
        return n.length <= e ? n : n.slice(0, e)
    }
    let mo = ""
      , po = ""
      , ho = !1
      , bo = null
      , go = null
      , fo = null
      , yo = null
      , Eo = null
      , vo = 0
      , wo = 0
      , So = 0
      , To = !1;
    function ko(t) {
        null !== Eo && window.clearTimeout(Eo),
        Eo = window.setTimeout(( () => {
            Eo = null,
            _o(t)
        }
        ), 1200)
    }
    function Co(t) {
        To = t,
        t || (null !== bo && (window.clearTimeout(bo),
        bo = null),
        null !== go && (window.clearInterval(go),
        go = null),
        null !== yo && (window.clearTimeout(yo),
        yo = null),
        null !== fo && (fo.disconnect(),
        fo = null),
        null !== Eo && (window.clearTimeout(Eo),
        Eo = null),
        En(),
        window.__blocksi_proxy_detection_active__ = !1)
    }
    async function _o(e="page_load") {
        if (!To)
            return;
        const n = function() {
            try {
                window.dispatchEvent(new CustomEvent(Jn))
            } catch {}
            const t = document.documentElement.dataset.blocksiProxyProbe;
            if (!t)
                return null;
            try {
                return JSON.parse(t)
            } catch {
                return null
            }
        }();
        if (window.self !== window.top) {
            const t = await Qn(n);
            if (0 === t.length)
                return;
            return void function(t, e, n) {
                if ("undefined" != typeof window && window.self !== window.top && window.top)
                    try {
                        window.top.postMessage({
                            source: un,
                            type: t,
                            frameId: mn,
                            scanId: void 0,
                            url: cn(window.location.href),
                            payload: e,
                            matches: n
                        }, "*")
                    } catch {}
            }("dom_mutation" === e ? "IFRAME_STATE_CHANGED" : "FRAME_DATA_REPORT", ao(t, n), t)
        }
        const o = "undefined" != typeof window && window.location?.href || "";
        po && o && o !== po && (so.clear(),
        co = "",
        lo = 0,
        fn()),
        po = o,
        "undefined" != typeof document && document.querySelectorAll("iframe").length > 0 && "iframe_report" !== e && "iframe_state_changed" !== e && yn();
        const i = await Qn(n)
          , a = function() {
            const t = Array.from(pn.values());
            if ("undefined" == typeof document)
                return t;
            const e = Array.from(document.querySelectorAll("iframe"));
            if (0 === e.length)
                return t;
            if (t.length >= e.length && t.length > 0)
                return t;
            const n = [...t]
              , o = new Set(t.map((t => t.url)));
            for (let t = 0; t < e.length; t++) {
                const i = bn(e[t]);
                o.has(i.url) && "about:blank" !== i.url || n.length < e.length && (n.push(i),
                o.add(i.url))
            }
            return n
        }()
          , r = function(t, e) {
            const n = [...t]
              , o = new Set(t.map((t => t.indicator)));
            for (let t = 0; t < e.length; t++) {
                const i = e[t].indicatorDetails || [];
                for (let t = 0; t < i.length; t++) {
                    const e = i[t];
                    o.has(e.indicator) || (o.add(e.indicator),
                    n.push(e))
                }
            }
            return n
        }(i, a);
        if (r.length > 0) {
            const o = r.map((t => t.indicator)).sort().join(",")
              , i = !mo || "10s_delay" === e || "iframe_report" === e || "iframe_state_changed" === e || o !== mo
              , s = ao(r, n, a);
            return i && (mo = o),
            void function(e, n, o="page_load") {
                if (0 === n.length)
                    return !1;
                const i = dn(e)
                  , a = Date.now();
                if (ro.has(o)) {
                    if (so.has(o))
                        return !1;
                    if (i === co)
                        return so.add(o),
                        !1;
                    so.add(o),
                    co = i,
                    lo = a
                } else {
                    if (a - lo < 6e4)
                        return !1;
                    if (i === co)
                        return !1;
                    co = i,
                    lo = a
                }
                const r = function(t, e) {
                    const n = [];
                    if (e.decodedTargetUrl || e.decodedTargetDomain) {
                        const t = [];
                        e.decodedTargetUrl && t.push(`Target URL: ${uo(e.decodedTargetUrl, 250)}`),
                        e.decodedTargetDomain && t.push(`Target Domain: ${uo(e.decodedTargetDomain, 80)}`),
                        n.push(`[DECODED_PROXIED_TARGET]\n${t.join("\n")}`)
                    }
                    if (e.childIframes && e.childIframes.length > 0) {
                        const t = void 0 !== e.iframeViewportCoveragePercentage && e.iframeViewportCoveragePercentage > 0 ? `\nTotal Viewport Coverage: ${e.iframeViewportCoveragePercentage}%\n` : "\n"
                          , o = []
                          , i = Math.min(e.childIframes.length, 3);
                        for (let t = 0; t < i; t++) {
                            const n = e.childIframes[t]
                              , i = [`Iframe #${t + 1}: ${uo(n.url, 150)}`];
                            if (n.pageTitle && i.push(`Title: ${uo(n.pageTitle, 100)}`),
                            n.decodedTargetUrl && i.push(`Decoded Target URL: ${uo(n.decodedTargetUrl, 200)}`),
                            n.decodedTargetDomain && i.push(`Decoded Target Domain: ${uo(n.decodedTargetDomain, 60)}`),
                            n.visibleHeadings && n.visibleHeadings.length > 0) {
                                const t = n.visibleHeadings.slice(0, 5).map((t => uo(t, 80)));
                                i.push(`Headings: ${t.join(" | ")}`)
                            }
                            if (n.navigationItems && n.navigationItems.length > 0) {
                                const t = n.navigationItems.slice(0, 5).map((t => uo(t, 40)));
                                i.push(`Navigation: ${t.join(" | ")}`)
                            }
                            if (n.inputs && n.inputs.length > 0) {
                                const t = n.inputs.slice(0, 4).map((t => uo(t.placeholder || t.name || "", 40))).filter(Boolean);
                                t.length > 0 && i.push(`Inputs: ${t.join(", ")}`)
                            }
                            o.push(i.join("\n"))
                        }
                        n.push(`[EMBEDDED_IFRAMES]${t}${o.join("\n\n")}`)
                    } else if (e.iframeSources && e.iframeSources.length > 0) {
                        const t = void 0 !== e.iframeViewportCoveragePercentage && e.iframeViewportCoveragePercentage > 0 ? `\nTotal Viewport Coverage: ${e.iframeViewportCoveragePercentage}%\n` : "\n"
                          , o = e.iframeSources.slice(0, 3).map((t => `- ${uo(t, 150)}`));
                        n.push(`[EMBEDDED_IFRAMES]${t}Sources:\n${o.join("\n")}`)
                    }
                    return t && t.trim() ? n.push(t.trim()) : e.pageTitle && n.push(`[TITLE]\n${uo(e.pageTitle, 120)}`),
                    n.join("\n\n")
                }(Mt(), e)
                  , s = {
                    type: t.AI_CONTENT_CHECK,
                    payload: {
                        content: r,
                        url: window.location.href,
                        cleanedBodyCharacterCount: r.length,
                        withCache: !1,
                        bypassCache: !0,
                        isProxyTriggered: !0,
                        candidateLlmPayload: e,
                        payloadHash: i,
                        proxyContext: {
                            indicators: n.map((t => t.indicator)),
                            decodedTargetUrl: e.decodedTargetUrl,
                            childIframesCount: e.childIframes?.length || 0
                        }
                    },
                    docSender: c.CONTENT_SCRIPT,
                    docReceiver: c.SERVICE_WORKER
                };
                try {
                    return "undefined" != typeof chrome && chrome.runtime?.sendMessage && chrome.runtime.sendMessage(s, ( () => {
                        chrome.runtime
                    }
                    )),
                    !0
                } catch {
                    return !1
                }
            }(s, r, e)
        }
        ho || "complete" !== document.readyState || (ho = !0)
    }
    function Ao() {
        if (!To)
            return;
        if (window.__blocksi_proxy_detection_active__)
            return;
        var t;
        window.__blocksi_proxy_detection_active__ = !0,
        t = {
            onIframeReportReceived: () => {
                ko("iframe_report")
            }
            ,
            onIframeStateChanged: (t, e) => {
                t && e && gn(t, e);
                const n = Date.now();
                n - So >= 15e3 && (So = n,
                fn(),
                t && e && gn(t, e),
                yn()),
                ko("iframe_state_changed")
            }
            ,
            onRequestScan: () => {
                _o("page_load")
            }
        },
        "undefined" != typeof window && (En(),
        hn = e => {
            const n = e.data;
            if (n && n.source === un)
                if (window.self !== window.top)
                    e.source !== window.top && e.source !== window.parent || function(t, e) {
                        "REQUEST_FRAME_DATA" === t.type && e.onRequestScan(t.scanId)
                    }(n, t);
                else {
                    if (!e.source || e.source === window)
                        return;
                    let o = !1;
                    try {
                        e.source.top === window && (o = !0)
                    } catch {}
                    if (o || "undefined" == typeof document || (o = Array.from(document.querySelectorAll("iframe")).some((t => t.contentWindow === e.source))),
                    !o)
                        return;
                    !function(t, e) {
                        const n = t.frameId || t.url || "frame_unknown";
                        if ("FRAME_DATA_REPORT" === t.type)
                            return t.payload && gn(n, t.payload),
                            void e.onIframeReportReceived();
                        "IFRAME_STATE_CHANGED" === t.type && e.onIframeStateChanged(n, t.payload)
                    }(n, t)
                }
        }
        ,
        window.addEventListener("message", hn)),
        function() {
            try {
                window.dispatchEvent(new CustomEvent(Jn))
            } catch {}
        }(),
        "loading" === document.readyState ? document.addEventListener("DOMContentLoaded", ( () => {
            _o("page_load")
        }
        ), {
            once: !0
        }) : "interactive" === document.readyState && _o("page_load");
        const e = () => {
            null === bo && (bo = window.setTimeout(( () => {
                _o("10s_delay")
            }
            ), 1e4))
        }
        ;
        if ("complete" === document.readyState ? (_o("resource_load"),
        e()) : window.addEventListener("load", ( () => {
            _o("resource_load"),
            e()
        }
        ), {
            once: !0
        }),
        go = window.setInterval(( () => {
            _o("periodic_45s")
        }
        ), 6e4),
        "undefined" != typeof MutationObserver && "undefined" != typeof document) {
            let t = document.title;
            try {
                fo = new MutationObserver((e => {
                    if (vo >= 3)
                        return fo?.disconnect(),
                        void (fo = null);
                    let n = !1;
                    if ("undefined" != typeof document && document && document.title !== t && (t = document.title,
                    n = !0),
                    !n)
                        for (let t = 0; t < e.length; t++) {
                            const o = e[t];
                            if ("childList" === o.type && o.addedNodes.length > 0)
                                for (let t = 0; t < o.addedNodes.length; t++) {
                                    const e = o.addedNodes[t];
                                    if (1 === e.nodeType) {
                                        const t = e.tagName;
                                        if ("TITLE" === t || "IFRAME" === t || "SCRIPT" === t || "BODY" === t || "root" === e.id) {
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
                    null !== yo && window.clearTimeout(yo);
                    const o = Date.now() - wo
                      , i = Math.max(2e3, 6e3 - o);
                    yo = window.setTimeout(( () => {
                        yo = null,
                        wo = Date.now(),
                        vo < 3 && (vo++,
                        _o("dom_mutation"))
                    }
                    ), i)
                }
                )),
                fo.observe(document, {
                    childList: !0,
                    subtree: !0
                })
            } catch {}
        }
    }
    const Io = A("Core", "#5C6BC0");
    let Ro = {
        ytSettings: {
            autoplay: !1,
            comments: !1,
            sidebar: !1,
            shorts: !1,
            restricted: "Unrestricted"
        },
        chatBubble: !1,
        aiChatbot: !1,
        raiseHand: !1,
        raiseHandState: !1,
        cast: !1,
        hallPassState: !1,
        hallPassEnabled: !1,
        teacherHallPassEnabled: !0,
        hallPassPaused: !1,
        imageBlur: !1,
        imageBlurForced: !1,
        googleGames: !1,
        proxyDetection: !1,
        googleSearchAIDisable: !1,
        atProfile: [],
        parentGoogleGames: !1,
        dePseudonimization: {
            enabled: !1,
            displayName: null,
            displayNameDecoded: null
        },
        classActive: !1,
        showEmbeddedContent: !1,
        maxViolationMinutes: 30
    };
    const No = async () => {
        try {
            const e = await chrome.runtime.sendMessage({
                type: t.GET_CONTENT_SETTINGS,
                payload: {
                    url: window.location.href
                },
                docSender: c.CONTENT_SCRIPT,
                docReceiver: c.SERVICE_WORKER
            });
            if (!e)
                throw new Error("No response from service worker");
            Ro = e,
            qe.addHelperIcons(),
            window.location.hostname.includes("google.com") && window.location.pathname.includes("/search") && (Ro.googleGames || Ro.parentGoogleGames) && qe.checkForGoogleGames(),
            qe.checkForWebChatWidget()
        } catch (t) {
            Io.error("Error getting content settings:", t.message)
        }
    }
    ;
    function xo(t) {
        chrome.runtime.sendMessage(t)
    }
    const Oo = A("DePseud Anonymisation", "#2ECC71");
    async function Lo(t) {
        if (!t)
            return "";
        try {
            let e = t.replace(/-/g, "+").replace(/_/g, "/");
            for (; e.length % 4; )
                e += "=";
            const n = (new TextEncoder).encode("G7a9L+Yq5X3cTgJp0VqR2uM8dNxBzWfK")
              , o = (new TextEncoder).encode("2746499426363873");
            let i = n;
            n.length < 32 ? (i = new Uint8Array(32),
            i.set(n)) : n.length > 32 && (i = n.slice(0, 32));
            const a = await crypto.subtle.importKey("raw", i, {
                name: "AES-CBC"
            }, !1, ["decrypt"])
              , r = atob(e)
              , s = new Uint8Array(r.length);
            for (let t = 0; t < r.length; t++)
                s[t] = r.charCodeAt(t);
            const c = await crypto.subtle.decrypt({
                name: "AES-CBC",
                iv: o
            }, a, s)
              , l = new Uint8Array(c);
            return (new TextDecoder).decode(l)
        } catch (e) {
            return t
        }
    }
    function Do(t) {
        return t.length >= 22 && t.endsWith("@")
    }
    function Po(t) {
        return /^[A-Za-z0-9+/_-]{22,}@[^@]+$/.test(t)
    }
    function Mo(t) {
        const e = t.match(/^([A-Za-z0-9+/_-]{22,})@/);
        return e ? e[1] : null
    }
    async function qo() {
        if (!Ro.dePseudonimization.enabled)
            return;
        const {displayName: t, displayNameDecoded: e} = Ro.dePseudonimization;
        if (!t || !e)
            return;
        const n = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
            acceptNode: e => {
                const n = e.textContent;
                return n && (n.includes(t) || Do(n) || Po(n)) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT
            }
        });
        let o;
        const i = new Set;
        for (; o = n.nextNode(); ) {
            if (i.has(o))
                continue;
            const n = o.textContent;
            if (n) {
                let a = n
                  , r = !1;
                if (n.includes(t) && (a = a.replace(new RegExp(Bo(t),"g"), e),
                r = !0),
                Do(n)) {
                    const t = await Lo(n);
                    t !== n && (a = t,
                    r = !0)
                }
                if (Po(n)) {
                    const t = Mo(n);
                    if (t) {
                        const e = await Lo(t);
                        e !== t && (a = e + n.substring(n.indexOf("@")),
                        r = !0)
                    }
                }
                const s = /[A-Za-z0-9+/_-]{22,}@/g
                  , c = n.match(s);
                if (c)
                    for (const t of c)
                        if (n.match(new RegExp(Bo(t) + "[^@]*@[^@]+"))) {
                            const e = Mo(t);
                            if (e) {
                                const n = await Lo(e);
                                if (n !== e) {
                                    const e = n + t.substring(t.indexOf("@"));
                                    a = a.replace(t, e),
                                    r = !0
                                }
                            }
                        } else {
                            const e = await Lo(t);
                            e !== t && (a = a.replace(t, e),
                            r = !0)
                        }
                r && a !== n && (o.textContent = a,
                i.add(o))
            }
        }
    }
    function Bo(t) {
        return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    }
    const Fo = A("Core", "#5C6BC0");
    let Ho = 0
      , $o = null
      , Wo = !1;
    function Uo() {
        if (Wo)
            return;
        Wo = !0;
        const t = 1e4 + 11e4 * Math.random();
        Fo.warn(`Scheduling recovery in ${Math.round(t / 1e3)}s`),
        setTimeout(( () => {
            !function() {
                if (!document.body)
                    return;
                const t = Date.now()
                  , e = function(t) {
                    const e = `${t}:b10ck51_sw_rec0v3ry`;
                    let n = 0;
                    for (let t = 0; t < e.length; t++)
                        n = Math.imul(31, n) + e.charCodeAt(t) | 0;
                    return (n >>> 0).toString(36)
                }(t)
                  , n = `${h}?source=contentScript&ts=${t}&token=${e}`;
                Fo.error("Opening hidden iframe for recovery");
                const o = document.createElement("iframe");
                o.src = n,
                o.style.position = "absolute",
                o.style.left = "-9999px",
                o.style.width = "1px",
                o.style.height = "1px",
                o.style.border = "none",
                o.style.visibility = "hidden",
                o.style.pointerEvents = "none",
                document.body.appendChild(o),
                setTimeout(( () => {
                    o.parentNode && o.parentNode.removeChild(o)
                }
                ), 1e4)
            }()
        }
        ), t)
    }
    async function Go() {
        try {
            if (await (chrome.runtime && chrome.runtime.sendMessage ? new Promise((e => {
                let n = !1;
                const o = setTimeout(( () => {
                    n || (n = !0,
                    Fo.warn("Ping timeout"),
                    e(!1))
                }
                ), 2e3);
                try {
                    chrome.runtime.sendMessage({
                        type: t.SERVICE_WORKER_PING,
                        docSender: c.CONTENT_SCRIPT,
                        docReceiver: c.SERVICE_WORKER
                    }, (i => {
                        if (n)
                            return;
                        if (clearTimeout(o),
                        n = !0,
                        chrome.runtime.lastError)
                            return void e(!1);
                        const a = i && i.type === t.SERVICE_WORKER_PONG;
                        e(a)
                    }
                    ))
                } catch {
                    n || (clearTimeout(o),
                    n = !0,
                    e(!1))
                }
            }
            )) : Promise.resolve(!1)))
                return void (Ho = 0);
            Ho++,
            Ho >= 3 && (null !== $o && (clearInterval($o),
            $o = null),
            Fo.error("Service worker failed, scheduling recovery"),
            Uo())
        } catch (t) {
            Fo.error("Error in performPing:", t),
            Ho++,
            Ho >= 3 && (null !== $o && (clearInterval($o),
            $o = null),
            Uo())
        }
    }
    function Ko(t) {
        "BLOCKSI_SW_RELOAD_TRIGGERED" !== t.data?.type ? "BLOCKSI_SW_RELOAD_REJECTED" !== t.data?.type || Fo.warn(`Recovery rejected by block page: ${t.data.reason}`) : Fo.error("Recovery iframe confirmed SW unresponsive. chrome.runtime.reload() executed.")
    }
    const Vo = c.CONTENT_SCRIPT
      , Yo = [/google images/i, /search the web/i, /search.*image/i];
    let jo = !1;
    const zo = new WeakMap;
    let Xo = null;
    function Qo() {
        try {
            const t = window.top && window.top !== window.self ? window.top.location.href : "";
            if (t && "about:blank" !== t)
                return t
        } catch {}
        const t = window.location.href;
        return t && "about:blank" !== t ? t : document.referrer || t
    }
    function Jo(t) {
        if (!(t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement))
            return !1;
        const e = function(t) {
            return `${t.getAttribute("aria-label") || ""} ${t.getAttribute("placeholder") || ""} ${t.getAttribute("title") || ""}`.trim()
        }(t);
        if (Yo.some((t => t.test(e))))
            return !0;
        const n = (t.getAttribute("role") || "").toLowerCase();
        return "search" === (t.getAttribute("type") || "").toLowerCase() || "combobox" === n || "searchbox" === n || /search/i.test(e)
    }
    function Zo(e) {
        const n = e.value.trim();
        if (!n || zo.get(e) === n)
            return;
        zo.set(e, n);
        const o = {
            type: t.PAGE_CONTENT_CHECK,
            payload: {
                content: n,
                structuredContent: "",
                url: Qo()
            },
            docSender: Vo,
            docReceiver: c.SERVICE_WORKER
        };
        console.log("[BLOCKSI_CONTENT_SCRIPT] Google Docs image search query check", n),
        xo(o)
    }
    function ti(t, e) {
        Xo && (clearTimeout(Xo),
        Xo = null),
        e ? Zo(t) : Xo = setTimeout(( () => {
            Xo = null,
            Zo(t)
        }
        ), 400)
    }
    function ei(t) {
        Jo(t.target) && ti(t.target, !1)
    }
    function ni(t) {
        "Enter" === t.key && Jo(t.target) && ti(t.target, !0)
    }
    const oi = A("Core", "#5C6BC0")
      , ii = 100;
    async function ai() {
        const e = performance.now();
        try {
            const {cachedImageBlur: n} = await chrome.storage.local.get(["cachedImageBlur"]);
            !0 === n && We(),
            Fo.info("Starting monitoring"),
            null === $o ? (window.addEventListener("message", Ko),
            Ho = 0,
            Go(),
            $o = window.setInterval(Go, 5e3)) : Fo.info("Monitoring already started"),
            await No(),
            Ro.proxyDetection ? (Co(!0),
            Ao()) : Co(!1),
            qe.addNotificationSystem(),
            chrome.storage.local.set({
                cachedImageBlur: Ro.imageBlur
            }),
            !0 !== n || Ro.imageBlur || (function() {
                const t = document.getElementById("blocksi-blur-style");
                t && t.remove()
            }(),
            Ke()),
            qe.addHelperIcons(),
            ge(),
            chrome.runtime.onMessage.addListener(( (e, n, o) => {
                if (e.docSender === c.SERVICE_WORKER || e.docReceiver === c.CONTENT_SCRIPT)
                    switch (e.type) {
                    case t.REFRESH_CONTENT_SETTINGS:
                        return Io.info("Refreshing content settings asked by service worker"),
                        o(),
                        function() {
                            const t = function() {
                                try {
                                    return new URL("https://student.blocksi.net/#chat").origin
                                } catch {
                                    return ""
                                }
                            }();
                            t && window === window.top && window.location.origin === t && window.postMessage({
                                source: "BLOCKSI_AI_CHATBOT_SETTINGS_CHANGED"
                            }, t)
                        }(),
                        No().finally(( () => {
                            Ro.proxyDetection ? (Co(!0),
                            Ao()) : Co(!1),
                            window.location.hostname.includes("google.com") && window.location.pathname.includes("/search") && qe.checkForGoogleGames(),
                            st().catch((t => {
                                Io.warn("refreshYoutubeEmbedBlocking failed:", t)
                            }
                            )),
                            Xe.refresh()
                        }
                        )),
                        !1;
                    case t.STUDENT_DRAW_EVENT:
                        return sn(e.payload),
                        o(),
                        !1;
                    case t.PAGE_CONTENT_CHECK:
                        return qe.handleCheckContent().then((t => {
                            o()
                        }
                        )),
                        !1;
                    case t.AI_CONTENT_CHECK:
                        return qe.handleCheckAiContent().then((t => {
                            o()
                        }
                        )),
                        !1;
                    default:
                        return Io.info("Unrecognized message received", e),
                        o(),
                        !1
                    }
            }
            )),
            function() {
                const t = Ot() ? 0 : 2e3
                  , e = () => setTimeout(Ft, t);
                "loading" === document.readyState ? document.addEventListener("DOMContentLoaded", e) : e()
            }(),
            !jo && "docs.google.com" === window.location.hostname && window.location.pathname.includes("/picker/") && (jo = !0,
            document.addEventListener("input", ei, {
                capture: !0
            }),
            document.addEventListener("keydown", ni, {
                capture: !0
            })),
            Xe.initialize(),
            await async function() {
                const t = async () => {
                    try {
                        await qo()
                    } catch (t) {
                        Oo.error("Initial check failed:", t)
                    }
                    new MutationObserver((async t => {
                        let e = !1;
                        for (const n of t)
                            if ("childList" === n.type || "characterData" === n.type) {
                                e = !0;
                                break
                            }
                        e && (clearTimeout(window.dePseudonimizationTimeout),
                        window.dePseudonimizationTimeout = setTimeout((async () => {
                            try {
                                await qo()
                            } catch (t) {
                                Oo.error("Mutation check failed:", t)
                            }
                        }
                        ), 100))
                    }
                    )).observe(document.body, {
                        childList: !0,
                        subtree: !0,
                        characterData: !0
                    })
                }
                ;
                document.body ? await t() : document.addEventListener("DOMContentLoaded", t)
            }(),
            oi.info(`Initialization finished in ${Math.round(performance.now() - e)}ms`)
        } catch (t) {
            oi.error("Failed to initialize, retrying...", t.message),
            setTimeout(( () => {
                ai()
            }
            ), 500)
        }
    }
    oi.info("Content script loaded"),
    document.prerendering ? document.addEventListener("prerenderingchange", ai, {
        once: !0
    }) : ai()
}
)();
