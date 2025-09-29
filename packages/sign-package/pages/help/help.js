var a = t(require("../../../../799FD964C94C4F2F1FF9B16320583CA3.js"));

function t(a) {
  return a && a.__esModule ? a : {
    default: a
  }
}
var e = (0, t(require("../../DD3251A6C94C4F2FBB5439A1DDA73CA3.js")).default)();
Page({
  data: {
    isApp: Boolean(a.default.info.miniapp),
    config: e
  },
  onReady: function() {
    var a = this;
    this.guild = function(t) {
      a.data.isApp ? a.setData({
        image: e.guildImage
      }) : wx.openEmbeddedMiniProgram({
        appId: "wxf6b0c0f50d040b4c",
        path: "pages-guild/index/index?guildId=".concat(e.guildId),
        allowFullScreen: !0
      })
    }, this.doc = function(t) {
      !a.data.isApp && e.document.startsWith("#小程序://") ? wx.openEmbeddedMiniProgram({
        shortLink: e.document
      }) : a.data.isApp ? wx.navigateTo({
        url: "/packages/static-package/pages/web/web?url=".concat(e.document)
      }) : wx.request({
        url: e.document,
        fail: function(a) {
          wx.setClipboardData({
            data: e.document
          })
        },
        success: function(a) {
          wx.navigateTo({
            url: "/packages/static-package/pages/web/web?url=".concat(e.document)
          })
        }
      })
    }, this.group = function(t) {
      e.groupImage ? a.setData({
        image: e.groupImage
      }) : wx.setClipboardData({
        data: e.groupId
      })
    }, this.official = function(t) {
      a.setData({
        image: e.official
      })
    }, this.bilibili = function(a) {
      wx.openEmbeddedMiniProgram({
        shortLink: e.bilibili
      })
    }, this.closeImage = function(t) {
      a.setData({
        image: !1
      })
    }
  },
  onLoad: function() {
    var a = this,
      t = setInterval((function() {
        a.data.title = !Boolean(a.data.title);
        var i = getCurrentPages();
        i[i.length - 1].route.includes("sign-package/pages/help/help") ? wx.setNavigationBarTitle({
          title: a.data.title ? e.title : "使用帮助"
        }) : clearInterval(t)
      }), 2e3)
  }
});