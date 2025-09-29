require("../../@babel/runtime/helpers/Arrayincludes");
var a = i(require("../../C51B5254C94C4F2FA37D3A53FB183CA3.js")),
  t = i(require("../../799FD964C94C4F2F1FF9B16320583CA3.js")),
  e = i(require("../../B2B54735C94C4F2FD4D32F3245283CA3.js")),
  n = i(require("../../B6603B40C94C4F2FD0065347BF283CA3.js"));

function i(a) {
  return a && a.__esModule ? a : {
    default: a
  }
}
var d = (0, a.default)(),
  o = null;
Page({
  data: {
    text: "",
    signture: null,
    info: "若长时间未加载，请返回重进",
    adId: d.advertise.custom || "adunit-2af6b71381dd9394",
    rewardId: d.advertise.reward || "adunit-bcc86fb2a2db4d18",
    backApp: 1069 == t.default.options.scene
  },
  onLoad: function(a) {
    var e = this;
    wx.hideHomeButton(), setTimeout((function() {
      a.appid && e.play(), e.setData({
        isLoad: !0,
        text: e.data.rewardId ? "激励广告" : "前往播放"
      })
    }), 1200), this.data.rewardId && ((o = wx.createRewardedVideoAd({
      adUnitId: this.data.rewardId
    })).onError((function(a) {
      n.default.info("激励广告失败事件", a), [1002].includes(a.errCode) ? e.toAd() : [1e3, 1003].includes(a.errCode) ? t.default.showInfo("请稍后再试") : [1004].includes(a.errCode) ? (e.noAd(), t.default.showInfo("无合适的广告")) : t.default.showInfo("广告故障，开发者正在修复")
    })), o.onClose((function(a) {
      n.default.info("激励广告结束事件", a), a && a.isEnded && e.sign()
    })), o.load())
  },
  sign: function() {
    var a = this;
    wx.login().then((function(a) {
      return e.default.post({
        url: "".concat(d.baseUrl, "/api/main/user/vip/advertise"),
        body: {
          code: a.code
        }
      })
    })).then((function(t) {
      return a.setData(t.data)
    }))
  },
  noAd: function() {
    var a = this;
    this.data.noAdCD = 10;
    var t = setInterval((function() {
      a.data.noAdCD = Math.max(a.data.noAdCD - 1, 0), a.setData({
        info: "由于广告加载失败，".concat(a.data.noAdCD, " 秒后下发补偿")
      }), a.data.noAdCD || a.setData({
        info: "由于广告加载失败，已下发补偿"
      }, (function() {
        clearInterval(t), a.sign()
      }))
    }), 1e3)
  },
  toAd: function() {
    t.default.info.miniapp ? wx.miniapp.launchMiniProgram({
      userName: d.advertiseAppName,
      path: "".concat(d.advertiseAppPath, "?appid=").concat(t.default.info.miniProgram.appId),
      miniprogramType: 0
    }) : wx.openEmbeddedMiniProgram({
      appId: d.advertiseAppId,
      path: "".concat(d.advertiseAppPath, "?appid=").concat(t.default.info.miniProgram.appId),
      envVersion: "release",
      allowFullScreen: !0
    })
  },
  onShow: function() {
    var a, e = wx.getEnterOptionsSync(),
      n = (null == e || null === (a = e.referrerInfo) || void 0 === a ? void 0 : a.extraData) || null;
    n && n.appid == t.default.info.miniProgram.appId && this.setData({
      signture: n.signture
    })
  },
  play: function() {
    var a = this;
    this.data.rewardId && !t.default.info.miniapp && (t.default.showLoading("正在加载广告"), o.load().then((function() {
      return o.show()
    })).then((function() {
      return t.default.hideLoading()
    })).then((function() {
      return a.setData({
        text: "重新播放"
      })
    })).catch((function(a) {
      n.default.info("激励广告加载/播放失败", a), t.default.showInfo("广告加载失败"), t.default.hideLoading()
    }))), this.data.rewardId && !t.default.info.miniapp || this.toAd()
  },
  onUnload: function() {
    o.destroy()
  },
  back: function() {
    var a = {
      result: Boolean(this.data.signture),
      type: "ad",
      appid: this.options.appid,
      signture: this.data.signture
    };
    this.options.appid && t.default.info.miniProgram.appId != this.options.appid ? wx.navigateBackMiniProgram({
      extraData: a
    }) : (wx.navigateBack(), this.getOpenerEventChannel().emit("extraData", a))
  }
});