var e, a = p(require("../../6E626963C94C4F2F080401645AD73CA3.js")),
  t = p(require("../../DD3251A6C94C4F2FBB5439A1DDA73CA3.js")),
  i = p(require("../../88D00481C94C4F2FEEB66C86E7C73CA3.js")),
  r = p(require("../../../../799FD964C94C4F2F1FF9B16320583CA3.js")),
  n = p(require("../../../../B6603B40C94C4F2FD0065347BF283CA3.js"));

function p(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var u = (0, t.default)();
Page({
  data: {
    expire: "正在获取",
    hasAccount: Boolean(r.default.getStorage("user.list", []).length),
    isApp: Boolean(r.default.info.miniapp),
    adId: u.advertise.custom,
    watermark: (null === (e = i.default.users[0]) || void 0 === e ? void 0 : e.username) || ""
  },
  onReady: function() {
    var e = this;
    this.showDialog = function(a) {
      return e.setData({
        dialog: !0
      })
    }, this.closeDialog = function(a) {
      return e.setData({
        dialog: !1
      })
    }, this.vipDoc = function(a) {
      e.data.isApp ? wx.navigateTo({
        url: "/packages/static-package/pages/web/web?url=".concat(u.vipUrl)
      }) : wx.setClipboardData({
        data: u.vipUrl
      })
    }
  },
  toAd: function() {
    r.default.info.miniapp ? wx.miniapp.openUrl({
      url: "weixin://dl/business/?appid=".concat(u.advertiseAppId, "&path=pages/advertise/advertise")
    }) : r.default.info.miniProgram.appId == u.advertiseAppId ? wx.navigateTo({
      url: "".concat(u.advertiseAppPath, "?appid=").concat(r.default.info.miniProgram.appId),
      events: {
        extraData: function(e) {
          e.appid === r.default.info.miniProgram.appId && e.result ? (a.default.adGetVip(e.appid), r.default.setStorage("vip.signture", e.signture || "")) : r.default.showInfo("未获得奖励")
        }
      }
    }) : wx.openEmbeddedMiniProgram({
      appId: u.advertiseAppId,
      path: "".concat(u.advertiseAppPath, "?appid=").concat(r.default.info.miniProgram.appId),
      envVersion: u.whiteList.includes(r.default.info.miniProgram.appId) ? "trial" : "release",
      allowFullScreen: !0
    })
  },
  onShow: function() {
    var e, t = wx.getEnterOptionsSync(),
      p = (null == t || null === (e = t.referrerInfo) || void 0 === e ? void 0 : e.extraData) || null;
    n.default.info("进入VIP页面", p), p && "ad" === p.type && (p.appid === r.default.info.miniProgram.appId && p.result ? (a.default.adGetVip(p.appid), r.default.setStorage("vip.signture", p.signture || "")) : r.default.showInfo("未获得奖励")), this.setData({
      vip: a.default.getVipState(),
      expire: a.default.getVipExpire(),
      accounts: i.default.users.map((function(e) {
        return Object.assign(e, {
          expire: a.default.getVipExpire(e.username)
        })
      }))
    })
  }
});