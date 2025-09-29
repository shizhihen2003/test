require("../../@babel/runtime/helpers/Objectentries");
var e = require("../../@babel/runtime/helpers/slicedToArray"),
  t = s(require("../../F4090CC4C94C4F2F926F64C3F0083CA3.js")),
  a = s(require("../../C51B5254C94C4F2FA37D3A53FB183CA3.js")),
  i = s(require("../../799FD964C94C4F2F1FF9B16320583CA3.js")),
  n = s(require("../../B6603B40C94C4F2FD0065347BF283CA3.js"));

function s(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var o = (0, a.default)(),
  r = [{
    name: "爱学习",
    default: !o.whiteAppId.includes(i.default.info.miniProgram.appId) || i.default.info.miniapp,
    desc: "活到老学到老",
    image: "/static/svg/home-icon/sign.svg",
    url: "/packages/sign-package/pages/home/home"
  }, {
    name: "计算器",
    default: !0,
    desc: "遥遥领先",
    image: "/static/svg/home-icon/cal.svg",
    url: "/packages/tools-package/pages/calc/calc"
  }, {
    name: "在线答题",
    default: !0,
    desc: "精选优质题库",
    image: "/static/svg/home-icon/question.svg",
    url: "/packages/tools-package/pages/question/question"
  }, {
    name: "坐标拾取",
    default: !1,
    desc: "获取当前坐标",
    image: "/static/svg/home-icon/location.svg",
    url: "/packages/tools-package/pages/location/location"
  }, {
    name: "运动健身",
    default: !Boolean(i.default.info.miniapp),
    desc: "爱运动身体棒",
    image: "/static/svg/home-icon/sport.svg",
    url: "/packages/tools-package/pages/sport/sport"
  }, {
    name: "王者战力",
    default: !0,
    desc: "查询低战力区",
    image: "/static/svg/home-icon/pay.svg",
    url: "/packages/tools-package/pages/hero/hero"
  }, {
    name: "扫码器",
    default: !1,
    desc: "扫一扫更快乐",
    image: "/static/svg/home-icon/scan.svg",
    url: "/packages/sign-package/pages/scan/scan"
  }, {
    name: "设置",
    default: !0,
    desc: "高级选项",
    image: "/static/svg/home-icon/setting.svg",
    url: "/pages/setting/setting"
  }];
Page({
  data: {
    swiperList: o.swiperList,
    official: o.official,
    notice: o.notice,
    adId: o.advertise.custom,
    interstitialId: o.advertise.interstitial
  },
  onShow: function() {
    var e = i.default.getStorage("home-switch", {});
    this.setData({
      env: i.default.getStorage("env", i.default.info.miniProgram.envVersion),
      home: r.filter((function(t) {
        var a;
        return null !== (a = e[t.name]) && void 0 !== a ? a : t.default
      }))
    }), wx.setNavigationBarTitle({
      title: o.title
    })
  },
  onLoad: function(e) {
    var a = this;
    if (t.default.getSysConfig().then((function(e) {
        var t, n, s;
        a.setData({
          swiperList: e.swiperList,
          official: e.official,
          notice: e.notice
        }), wx.setNavigationBarTitle({
          title: e.title || o.title
        }), i.default.getStorage("last-dialog-id", null) != (null == e || null === (t = e.dialog) || void 0 === t ? void 0 : t.id) && null != e && null !== (n = e.dialog) && void 0 !== n && n.id && a.setData({
          dialog: e.dialog || {}
        }, (function() {
          return a.confirm = function() {
            a.setData({
              "dialog.content": ""
            })
          }
        }), i.default.setStorage("last-dialog-id", null == e || null === (s = e.dialog) || void 0 === s ? void 0 : s.id))
      })), this.data.interstitialId && "release" == i.default.info.miniProgram.envVersion) {
      var n = wx.createInterstitialAd({
        adUnitId: this.data.interstitialId
      });
      n.onError((function(e) {})), n.onError((function(e) {})), n.load(), n.show()
    }
  },
  onReady: function() {
    var e = this;
    this.click = function(t) {
      e.data.swiperList.every((function(e) {
        return e.startsWith("http")
      })) && wx.previewImage({
        urls: e.data.swiperList,
        current: e.data.swiperList[t.detail.index],
        showmenu: !0
      })
    }
  },
  navigate: function(e) {
    wx.navigateTo({
      url: e.currentTarget.dataset.url
    })
  },
  onShareAppMessage: function() {
    var t = Object.entries(this.options).map((function(t) {
      var a = e(t, 2),
        i = a[0],
        n = a[1];
      return "".concat(i, "=").concat(n)
    })).join("&");
    return n.default.info("分享", t), {
      title: o.shareTitle,
      imageUrl: o.shareImage,
      path: "/pages/home/home?".concat(t)
    }
  },
  onShareTimeline: function() {
    var t = Object.entries(this.options).map((function(t) {
      var a = e(t, 2),
        i = a[0],
        n = a[1];
      return "".concat(i, "=").concat(n)
    })).join("&");
    return {
      title: o.shareTitle,
      imageUrl: o.shareImage,
      query: t
    }
  }
});