var t = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  e = require("../../../../@babel/runtime/helpers/asyncToGenerator"),
  n = d(require("../../34B48ED5C94C4F2F52D2E6D26C973CA3.js")),
  a = d(require("../../DD3251A6C94C4F2FBB5439A1DDA73CA3.js")),
  i = d(require("../../E8F98645C94C4F2F8E9FEE42B0973CA3.js")),
  o = d(require("../../../../799FD964C94C4F2F1FF9B16320583CA3.js")),
  r = d(require("../../../../B2B54735C94C4F2FD4D32F3245283CA3.js")),
  u = d(require("../../../../B6603B40C94C4F2FD0065347BF283CA3.js"));

function d(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
var s = (0, a.default)();
Page({
  data: {
    adId: s.advertise.custom
  },
  onLoad: function(t) {
    var e = this;
    this.data.count = 0, setInterval((function() {
      e.data.aid && e.data.count++ < 20 && e.getSignRoster(e.data.aid)
    }), 2e3), this.getUserLocation()
  },
  getUserLocation: function() {
    var t, e, a = this;
    null !== (t = this.data.location) && void 0 !== t && t.longitude && null !== (e = this.data.location) && void 0 !== e && e.latitude || o.default.getLocation({
      type: "gcj02"
    }).then((function(t) {
      u.default.info("获取用户位置", t), n.default.allToBaidu(t.longitude, t.latitude).then((function(t) {
        return a.setData({
          "location.longitude": t.x,
          "location.latitude": t.y
        })
      })), n.default.getAddressText(t.longitude, t.latitude).then((function(t) {
        return a.setData({
          "location.address": t
        })
      }))
    })).catch((function(t) {
      o.default.showInfo("定位取消"), u.default.error("定位取消", t)
    }))
  },
  exit: function() {
    wx.exitMiniProgram()
  },
  scan: function() {
    var n = this;
    return new Promise((function(a) {
      wx.scanCode().then(function() {
        var i = e(t().mark((function e(i) {
          var d, s, c, l, f;
          return t().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                return u.default.info("扫码结果", i), l = {}, i.result.split("?")[1].split("&").forEach((function(t) {
                  var e = t.split("="),
                    n = decodeURIComponent(e[0]),
                    a = decodeURIComponent(e[1]);
                  l[n] = a
                })), f = l.id || l.activeId, t.next = 6, r.default.post({
                  url: "https://cx-sign.waadri.top/api/submit_qrcode",
                  body: {
                    auth_key: "2321WW4pIvqNRQvr",
                    aid: f,
                    t: Math.round(new Date / 1e3),
                    enc: l.enc,
                    signCode: l.c,
                    qrcode_info: i.result,
                    address: (null === (d = n.data.location) || void 0 === d ? void 0 : d.address) || "",
                    longitude: String((null === (s = n.data.location) || void 0 === s ? void 0 : s.longitude) || ""),
                    latitude: String((null === (c = n.data.location) || void 0 === c ? void 0 : c.latitude) || "")
                  },
                  showLoading: !1
                });
              case 6:
                n.getSignRoster(f), n.setData({
                  aid: f,
                  count: 0,
                  text: "活动ID: ".concat(f, "\nENC: ").concat(l.enc)
                }), o.default.showInfo("提交成功"), a();
              case 10:
              case "end":
                return t.stop()
            }
          }), e)
        })));
        return function(t) {
          return i.apply(this, arguments)
        }
      }())
    }))
  },
  changeCollapse: function(t) {
    this.setData({
      collapses: t.detail.value
    })
  },
  autoScan: function() {
    var t = this;
    this.scan().then((function() {
      return t.autoScan()
    }))
  },
  getSignRoster: function(n) {
    var a = this;
    return e(t().mark((function e() {
      var o;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            o = Math.round(new Date / 1e3), wx.request({
              url: "https://cx.waadri.top/get_qrcode_status",
              method: "POST",
              data: {
                aid: n.toString(),
                t: o,
                token: (0, i.default.MD5)("R8Vq3sNKdxGQwlyNCpw6J49SOFAC982X" + n.toString() + "CJpgxaT" + o.toString()).toString()
              },
              success: function(t) {
                var e, i;
                u.default.info("获取签到结果", n, t), a.setData({
                  yiqian: (null === (e = t.data) || void 0 === e ? void 0 : e.yiqian) || [],
                  weiqian: (null === (i = t.data) || void 0 === i ? void 0 : i.weiqian) || []
                })
              }
            });
          case 2:
          case "end":
            return t.stop()
        }
      }), e)
    })))()
  },
  onShareAppMessage: function() {
    var t = getCurrentPages(),
      e = t[t.length - 1];
    return {
      path: "/".concat(e.route),
      title: "扫码小助手",
      imageUrl: "https://cdn.micono.eu.org/icon/logo.png"
    }
  }
});