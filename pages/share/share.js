require("../../@babel/runtime/helpers/Objectentries"), require("../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../@babel/runtime/helpers/slicedToArray"),
  t = n(require("../../C51B5254C94C4F2FA37D3A53FB183CA3.js")),
  a = (n(require("../../799FD964C94C4F2F1FF9B16320583CA3.js")), n(require("../../B6603B40C94C4F2FD0065347BF283CA3.js")));

function n(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var i = (0, t.default)(),
  o = ["青，取之于蓝而青于蓝；冰，水为之而寒于水", "海内存知己，天涯若比邻", "千门万户曈曈日，总把新桃换旧府", "与君初相识，犹如故人归", "有朋自远方来，不亦乐乎", "剑阁峥嵘而崔嵬，一夫当关，万夫莫开", "千门万户曈曈日，总把新桃换旧符", "休对故人思故国，且将新火试新茶"];
Page({
  data: {
    vedioAd: !0,
    type: "share",
    adId: i.advertise.custom
  },
  onLoad: function(e) {
    var t = this;
    if (a.default.info("进入分享页", e), wx.hideHomeButton(), e.q) {
      var n = decodeURIComponent(e.q);
      this.options.timestape = parseInt(e.scancode_time);
      var i = {};
      n.split("?")[1].split("&").forEach((function(e) {
        var t = e.split("="),
          a = decodeURIComponent(t[0]),
          n = decodeURIComponent(t[1]);
        i[a] = n
      })), a.default.info("二维码参数", i), Object.assign(this.options, i)
    }
    if (e.scene) {
      var r = decodeURIComponent(e.scene),
        s = {};
      r.split("&").forEach((function(e) {
        var t = e.split("="),
          a = decodeURIComponent(t[0]),
          n = decodeURIComponent(t[1]);
        s[a] = n
      })), a.default.info("小程序码参数", s), Object.assign(this.options, s)
    }
    setTimeout((function() {
      t.setData({
        path: e.path || "",
        appid: e.appid || "",
        isLoad: !0
      })
    }), 1250);
    var c = function() {
      t.setData({
        title: o[Math.floor(Math.random() * o.length)]
      })
    };
    c(), setInterval(c, 2500), "true" == e.auto && this.to()
  },
  back: function() {
    wx.switchTab({
      url: "/pages/home/home"
    })
  },
  to: function() {
    var t = this.options.path || null,
      a = Object.entries(this.options).map((function(t) {
        var a = e(t, 2),
          n = a[0],
          i = a[1];
        return ["path", "appid", "package", "auto"].includes(n) ? "" : "".concat(n, "=").concat(i)
      })).filter((function(e) {
        return e.length
      })).join("&");
    if (this.options.appid) wx.openEmbeddedMiniProgram({
      appId: this.options.appid,
      path: t ? "".concat(t, "?").concat(a) : "",
      allowFullScreen: !0
    });
    else if (this.options.appid);
    else {
      var n = "".concat(this.options.package, "-package");
      wx.navigateTo({
        url: "/packages/".concat(n, "/pages").concat(t, "?").concat(a)
      })
    }
  },
  onShareAppMessage: function() {
    var t = Object.entries(this.options).map((function(t) {
      var a = e(t, 2),
        n = a[0],
        i = a[1];
      return "".concat(n, "=").concat(i)
    })).join("&");
    return a.default.info("分享", t), {
      path: "/pages/share/share?".concat(t),
      title: i.shareTitle,
      imageUrl: i.shareImage
    }
  },
  onShareTimeline: function() {
    var t = Object.entries(this.options).map((function(t) {
      var a = e(t, 2),
        n = a[0],
        i = a[1];
      return "".concat(n, "=").concat(i)
    })).join("&");
    return a.default.info("分享朋友圈", t), {
      title: i.shareTitle,
      imageUrl: i.shareImage,
      query: t
    }
  },
  onAddToFavorites: function() {
    var t = Object.entries(this.options).map((function(t) {
      var a = e(t, 2),
        n = a[0],
        i = a[1];
      return "".concat(n, "=").concat(i)
    })).join("&");
    return a.default.info("收藏", t), {
      query: t,
      title: i.shareTitle,
      imageUrl: i.shareImage
    }
  }
});