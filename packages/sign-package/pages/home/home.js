var t, i = n(require("../../../../F4090CC4C94C4F2F926F64C3F0083CA3.js")),
  e = n(require("../../../../799FD964C94C4F2F1FF9B16320583CA3.js")),
  a = (n(require("../../../../B6603B40C94C4F2FD0065347BF283CA3.js")), n(require("../../DD3251A6C94C4F2FBB5439A1DDA73CA3.js"))),
  r = n(require("../../88D00481C94C4F2FEEB66C86E7C73CA3.js")),
  s = n(require("../../34B48ED5C94C4F2F52D2E6D26C973CA3.js"));

function n(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
var l = (0, a.default)();
Page({
  data: {
    swiperList: l.swiperList,
    official: l.official,
    path: "/packages/sign-package",
    adId: l.advertise.custom,
    interstitialId: l.advertise.interstitial,
    watermark: (null === (t = r.default.users[0]) || void 0 === t ? void 0 : t.username) || ""
  },
  onLoad: function(t) {
    var a = this;
    if (wx.hideHomeButton(), i.default.getSysConfig().then((function(t) {
        var i, r, s;
        a.setData({
          swiperList: t.swiperList,
          official: t.official
        }), wx.setNavigationBarTitle({
          title: t.title || l.title
        }), e.default.getStorage("last-dialog-id", null) != (null == t || null === (i = t.dialog) || void 0 === i ? void 0 : i.id) && null != t && null !== (r = t.dialog) && void 0 !== r && r.id && a.setData({
          dialog: t.dialog || {}
        }, (function() {
          return a.confirm = function() {
            a.setData({
              "dialog.content": ""
            })
          }
        }), e.default.setStorage("last-dialog-id", null == t || null === (s = t.dialog) || void 0 === s ? void 0 : s.id))
      })), e.default.setStorage("home-switch", Object.assign(e.default.getStorage("home-switch", {}), {
        "爱学习": !0
      })), s.default.test(), this.data.interstitialId && "release" == e.default.info.miniProgram.envVersion) {
      var r = wx.createInterstitialAd({
        adUnitId: this.data.interstitialId
      });
      r.onError((function(t) {})), r.onError((function(t) {})), r.load(), r.show()
    }
  },
  onShow: function() {
    var t;
    this.setData({
      watermark: (null === (t = r.default.users[0]) || void 0 === t ? void 0 : t.username) || ""
    })
  },
  onReady: function() {
    var t = this;
    this.click = function(i) {
      t.data.swiperList.every((function(t) {
        return t.startsWith("http")
      })) && wx.previewImage({
        urls: t.data.swiperList,
        current: t.data.swiperList[i.detail.index],
        showmenu: !0
      })
    }
  },
  navigate: function(t) {
    wx.navigateTo({
      url: t.currentTarget.dataset.url
    })
  },
  onShareAppMessage: function() {
    return {
      title: l.shareTitle,
      imageUrl: l.shareImage,
      path: "/packages/sign-package/pages/home/home"
    }
  }
});