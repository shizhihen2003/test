var t = e(require("../../../../799FD964C94C4F2F1FF9B16320583CA3.js")),
  a = e(require("../../../../B2B54735C94C4F2FD4D32F3245283CA3.js"));
e(require("../../../../B6603B40C94C4F2FD0065347BF283CA3.js"));

function e(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
Page({
  data: {
    tab: "aqq",
    list: [],
    searchList: []
  },
  onLoad: function(e) {
    var i = this;
    a.default.get({
      url: t.default.info.miniapp ? "https://api.xxoo.team/hero/getHeroList.php" : "https://proxy.yangrucheng.top/api.xxoo.team/hero/getHeroList.php"
    }).then((function(t) {
      return i.setData({
        list: t.data
      })
    }))
  },
  onReady: function() {
    var e = this;
    this.tabs = function(t) {
      e.setData({
        tab: t.detail.value
      })
    }, this.search = function(t) {
      e.setData({
        searchList: e.data.list.filter((function(a) {
          return a.cname.includes(t.detail.value)
        }))
      })
    }, this.click = function(i) {
      var o = i.currentTarget.dataset.item;
      a.default.get({
        url: t.default.info.miniapp ? "https://api.xxoo.team/hero/getHeroInfo.php" : "https://proxy.yangrucheng.top/api.xxoo.team/hero/getHeroInfo.php",
        params: {
          hero: o.cname,
          type: e.data.tab
        }
      }).then((function(t) {
        return e.setData({
          "popup.show": !0,
          "popup.data": t.data
        })
      }))
    }, this.closePopup = function(t) {
      e.setData({
        "popup.show": !1
      })
    }, this.copy = function(t) {
      var a = t.currentTarget.dataset.text;
      wx.setClipboardData({
        data: a
      })
    }
  }
});