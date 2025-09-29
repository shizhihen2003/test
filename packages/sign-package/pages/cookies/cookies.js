var e = d(require("../../DD3251A6C94C4F2FBB5439A1DDA73CA3.js")),
  o = (d(require("../../34B48ED5C94C4F2F52D2E6D26C973CA3.js")), d(require("../../6E626963C94C4F2F080401645AD73CA3.js"))),
  t = d(require("../../88D00481C94C4F2FEEB66C86E7C73CA3.js")),
  i = d(require("../../../../799FD964C94C4F2F1FF9B16320583CA3.js"));
d(require("../../../../B6603B40C94C4F2FD0065347BF283CA3.js"));

function d(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}(0, e.default)();
Page({
  data: {},
  onLoad: function(e) {
    return e.username ? e.uid && e.uf && e.d && e.vc3 ? e.activeId ? (this.data.cookies = {
      UID: decodeURIComponent(e.uid),
      uf: decodeURIComponent(e.uf),
      _d: decodeURIComponent(e.d),
      vc3: decodeURIComponent(e.vc3)
    }, e.password ? t.default.add(e.username, e.password) : t.default.add_by_cookies(e.username, this.data.cookies), o.default.adGetVip(), void wx.redirectTo({
      url: "../signin/signin?username=".concat(e.username, "&activeId=").concat(e.activeId)
    })) : (i.default.showInfo("无活动 ID"), void this.toHome()) : (i.default.showInfo("无效的登录凭证"), void this.toHome()) : (i.default.showInfo("无账号"), void this.toHome())
  },
  toHome: function() {
    wx.redirectTo({
      url: "../home/home"
    })
  },
  onShow: function() {
    wx.hideHomeButton()
  }
});