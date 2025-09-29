var t, e = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  i = require("../../../../@babel/runtime/helpers/asyncToGenerator"),
  a = (s(require("../../34B48ED5C94C4F2F52D2E6D26C973CA3.js")), s(require("../../DD3251A6C94C4F2FBB5439A1DDA73CA3.js"))),
  r = s(require("../../88D00481C94C4F2FEEB66C86E7C73CA3.js")),
  n = s(require("../../../../799FD964C94C4F2F1FF9B16320583CA3.js"));
s(require("../../../../B6603B40C94C4F2FD0065347BF283CA3.js"));

function s(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
var u = (0, a.default)(),
  l = null;
Page({
  data: {
    notice: "聚合课程消耗资源较大，每周有次数限制~",
    activities: [],
    clickCD: 0,
    adId: u.advertise.custom,
    interstitialId: u.advertise.interstitial,
    watermark: (null === (t = r.default.users[0]) || void 0 === t ? void 0 : t.username) || ""
  },
  onLoad: function(t) {
    var a = this;
    return i(e().mark((function i() {
      var s, u, o;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, r.default.get(null, null);
          case 2:
            l = e.sent, s = t.classIds.split(","), u = t.courseIds.split(","), Promise.all(s.map((function(t, e) {
              return l.getActivity(u[e], t)
            }))).then((function(t) {
              var e = t.flat();
              console.info("所有课程的活动", e), a.setData({
                activities: e.sort((function(t, e) {
                  return e.startTime - t.startTime
                })).slice(0, 20),
                isLoad: !0
              })
            })), a.data.interstitialId && "release" == n.default.info.miniProgram.envVersion && ((o = wx.createInterstitialAd({
              adUnitId: a.data.interstitialId
            })).onError((function(t) {})), o.onError((function(t) {})), o.load(), o.show()), setInterval((function() {
              return a.setData({
                clickCD: Math.max(a.data.clickCD - 1, 0)
              })
            }), 1e3);
          case 8:
          case "end":
            return e.stop()
        }
      }), i)
    })))()
  },
  onReady: function() {
    var t = this;
    this.to = function(e) {
      var i = e.currentTarget.dataset.item;
      t.data.clickCD && "devtools" != n.default.device.platform ? n.default.showInfo("请在".concat(t.data.clickCD, "秒后再试")) : (t.data.clickCD = 10, wx.navigateTo({
        url: "../signin/signin?activeId=".concat(i.activeId)
      }))
    }
  }
});