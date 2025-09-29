var e = require("./@babel/runtime/helpers/slicedToArray"),
  t = a(require("C51B5254C94C4F2FA37D3A53FB183CA3.js")),
  o = a(require("799FD964C94C4F2F1FF9B16320583CA3.js")),
  n = (a(require("B2B54735C94C4F2FD4D32F3245283CA3.js")), a(require("B6603B40C94C4F2FD0065347BF283CA3.js")));

function a(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
App({
  onLaunch: function(e) {
    console.info("App 启动参数", e, o.default.info, o.default.device, o.default.appInfo), this.autoUpdate(), this.checkPlatform(), this.setCaptureListener(), this.loadFonts(), this.loadSDK(), this.checkAppVersion(), this.initSetting()
  },
  autoUpdate: function() {
    if (!o.default.info.miniapp) {
      var e = wx.getUpdateManager();
      e.onCheckForUpdate((function(t) {
        t.hasUpdate && (e.onUpdateReady((function() {
          e.applyUpdate()
        })), e.onUpdateFailed((function() {
          wx.showModal({
            title: "已经有新版本了哟~",
            content: "请您重新打开当前小程序哟~",
            showCancel: !1
          })
        })))
      }))
    }
  },
  initSetting: function() {
    wx.setInnerAudioOption({
      mixWithOther: !0,
      obeyMuteSwitch: !1,
      speakerOn: !0
    })
  },
  setCaptureListener: function() {
    wx.onUserCaptureScreen((function() {
      return {
        query: "from=capture",
        promise: new Promise((function(t) {
          var a = getCurrentPages(),
            i = a[a.length - 1],
            r = i.options.map((function(t) {
              var o = e(t, 2),
                n = o[0],
                a = o[1];
              return "".concat(n, "=").concat(a)
            })).join("&");
          n.default.info("用户截屏", {
            route: i.route,
            query: r
          }), o.default.showInfo("您已截屏\n请注意隐私安全"), t({
            query: "".concat(r, "&from=capture")
          })
        }))
      }
    })), wx.onScreenRecordingStateChanged((function(e) {
      "start" == e.state && o.default.showInfo("您正在录屏\n请注意隐私安全", "none", !1, 6), "stop" == e.state && o.default.showInfo("录屏完成\n请注意隐私安全")
    }))
  },
  onPageNotFound: function() {
    wx.redirectTo({
      url: "/pages/home/home"
    })
  },
  loadFonts: function() {
    wx.loadFontFace({
      global: !0,
      family: "DingTalk-JinBuTi",
      source: 'url("https://cdn.micono.eu.org/fonts/钉钉进步体.woff")',
      scopes: ["webview", "native"]
    }), wx.loadFontFace({
      global: !0,
      family: "MiSans",
      source: 'url("https://cdn.micono.eu.org/fonts/小米字体.ttf")',
      scopes: ["webview", "native"]
    }), wx.loadFontFace({
      global: !0,
      family: "SourceHan",
      source: 'url("https://cdn.micono.eu.org/fonts/思源黑体.woff2")',
      scopes: ["webview", "native"]
    }), wx.loadFontFace({
      global: !0,
      family: "DeYiHei",
      source: 'url("https://cdn.micono.eu.org/fonts/得意黑.ttf")',
      scopes: ["webview", "native"]
    })
  },
  loadSDK: function() {
    if ("devtools" != o.default.device.platform) require("896F52B6C94C4F2FEF093AB1FC683CA3.js")
  },
  checkPlatform: function() {
    var e = o.default.device.platform,
      t = o.default.info.miniProgram.envVersion;
    "windows" != e && "mac" != e || "release" != t || (wx.redirectTo({
      url: "/packages/static-package/pages/error/error?reason=暂不支持电脑版"
    }), setInterval((function() {
      return o.default.showInfo("小程序暂不支持电脑端", "none", !0)
    }), 1e3))
  },
  checkAppVersion: function() {
    var e = function() {
      var e, n = (0, t.default)().appVersion;
      null !== (e = o.default.appInfo.host) && void 0 !== e && e.appVersion && n && o.default.appInfo.host.appVersion !== n && wx.redirectTo({
        url: "/packages/static-package/pages/error/error?reason=请升级到 v".concat(n)
      })
    };
    o.default.info.miniapp && (e(), setInterval(e, 1e4))
  }
});