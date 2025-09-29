require("../../../../@babel/runtime/helpers/Objectentries");
var e, t = require("../../../../@babel/runtime/helpers/slicedToArray"),
  a = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  r = require("../../../../@babel/runtime/helpers/asyncToGenerator"),
  n = (c(require("../../34B48ED5C94C4F2F52D2E6D26C973CA3.js")), c(require("../../DD3251A6C94C4F2FBB5439A1DDA73CA3.js"))),
  i = c(require("../../88D00481C94C4F2FEEB66C86E7C73CA3.js")),
  o = c(require("../../../../799FD964C94C4F2F1FF9B16320583CA3.js")),
  s = c(require("../../../../B6603B40C94C4F2FD0065347BF283CA3.js"));

function c(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var u = (0, n.default)();
Page({
  data: {
    notice: "开发者提醒您，要按时完成学习计划哦，过期不可补学~",
    activities: [],
    clickCD: 0,
    adId: u.advertise.custom,
    interstitialId: u.advertise.interstitial,
    watermark: (null === (e = i.default.users[0]) || void 0 === e ? void 0 : e.username) || ""
  },
  onLoad: function(e) {
    var t = this;
    return r(a().mark((function r() {
      var n;
      return a().wrap((function(a) {
        for (;;) switch (a.prev = a.next) {
          case 0:
            return a.next = 2, i.default.get(e.username, e.password);
          case 2:
            a.sent.getActivity(e.courseId, e.classId).then((function(e) {
              return t.setData({
                activities: e.slice(0, 20)
              })
            })).catch((function(e) {
              o.default.showInfo(String(e)), s.default.error("获取活动失败", e)
            })).finally((function() {
              return t.setData({
                isLoad: !0
              })
            })), wx.setNavigationBarTitle({
              title: e.name ? "".concat(e.name, " - 活动列表") : "活动列表"
            }), t.data.interstitialId && "release" == o.default.info.miniProgram.envVersion && ((n = wx.createInterstitialAd({
              adUnitId: t.data.interstitialId
            })).onError((function(e) {})), n.onError((function(e) {})), n.load(), n.show()), setInterval((function() {
              return t.setData({
                clickCD: Math.max(t.data.clickCD - 1, 0)
              })
            }), 1e3);
          case 7:
          case "end":
            return a.stop()
        }
      }), r)
    })))()
  },
  onReady: function() {
    var e = this;
    this.to = function(a) {
      var r = a.currentTarget.dataset.item;
      if (e.data.clickCD && "devtools" != o.default.device.platform) o.default.showInfo("请在".concat(e.data.clickCD, "秒后再试"));
      else {
        e.data.clickCD = 10;
        var n = Object.entries({
          username: e.options.username || "",
          password: e.options.password || "",
          activeId: r.activeId
        }).map((function(e) {
          var a = t(e, 2),
            r = a[0],
            n = a[1];
          return "".concat(r, "=").concat(n)
        })).join("&");
        wx.navigateTo({
          url: "../signin/signin?".concat(n)
        })
      }
    }
  },
  onShareAppMessage: function() {
    var e = Object.entries(this.options).map((function(e) {
      var a = t(e, 2),
        r = a[0],
        n = a[1];
      return "".concat(r, "=").concat(n)
    })).join("&");
    s.default.info("分享", e);
    var a = getCurrentPages(),
      r = a[a.length - 1];
    return {
      path: "/".concat(r.route, "?").concat(e),
      title: u.shareTitle,
      imageUrl: u.shareImage
    }
  },
  onPullDownRefresh: function() {
    var e = this;
    wx.showModal({
      title: "确认重新获取活动吗?",
      content: "获取次数过多可能提示【请勿频繁操作】"
    }).then((function(t) {
      t.confirm && e.onLoad(e.options)
    }))
  }
});