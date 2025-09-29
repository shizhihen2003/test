require("../../../../../@babel/runtime/helpers/Objectentries");
var t = require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  e = require("../../../../../@babel/runtime/helpers/slicedToArray"),
  a = require("../../../../../@babel/runtime/helpers/asyncToGenerator"),
  n = require("../../../../../@babel/runtime/helpers/defineProperty"),
  r = c(require("../../../DD3251A6C94C4F2FBB5439A1DDA73CA3.js")),
  i = c(require("../../../../../B2B54735C94C4F2FD4D32F3245283CA3.js")),
  o = c(require("../../../../../799FD964C94C4F2F1FF9B16320583CA3.js"));

function c(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
var u = (0, r.default)(),
  s = new Date;
Page({
  data: {
    agree: [{
      title: "我已知晓修改配置需要 3 小时生效",
      description: "由于采用 CDN 缓存设计，需要至多 3 小时配置才能下发到各用户，具体时效请以实际为准。"
    }, {
      title: "我承诺不包含学习通相关产品、违法违规内容",
      description: "由于本产品依靠广告获得收益，因此不支持用于引流同类产品。公众号卡片亦不支持去除，除非给我付钱。"
    }, {
      title: "我已知晓修改配置需要 3 小时生效",
      description: "为防止小程序被篡改，所有线上版小程序都将被公示。\n除特别标注禁止截屏分享的页面，其余页面可以非商业用途截屏分享转发。"
    }]
  },
  onLoad: function(t) {
    var e, a;
    wx.hideHomeButton(), this.setData({
      appid: (null === (e = wx.getLaunchOptionsSync()) || void 0 === e || null === (a = e.referrerInfo) || void 0 === a ? void 0 : a.appId) || ""
    })
  },
  onShow: function() {
    this.setData(o.default.getStorage("app.admin.cache", {}))
  },
  onHide: function() {
    o.default.setStorage("app.admin.cache", {
      appid: this.data.appid || "",
      secret: this.data.secret || ""
    })
  },
  onReady: function() {
    var r = this;
    this.setCD = function(t) {
      r.setData({
        clickCD: t || 6
      }, (function() {
        var t = setInterval((function() {
          r.data.clickCD ? r.setData({
            clickCD: r.data.clickCD - 1
          }) : t && clearInterval(t)
        }), 1e3)
      }))
    }, this.input = function(t) {
      r.setData(n({}, t.currentTarget.dataset.input, t.detail.value))
    }, this.dialog = function(t) {
      r.setData({
        "config.dialog.id": "misaka-".concat(s.getFullYear(), "/").concat(s.getMonth(), "/").concat(s.getDate(), "-").concat(Math.floor(1e6 * Math.random() + 1e5)),
        dialog: !0
      })
    }, this.load = function(t) {
      i.default.get({
        url: "".concat(u.baseUrl, "/api/admin/config"),
        params: {
          appid: r.data.appid
        }
      }).then((function(t) {
        return r.setData({
          config: t.data
        }, (function() {
          return r.setCD(6)
        }))
      }))
    }, this.verify = function(t) {
      r.data.appid && r.data.secret && 18 == r.data.appid.length && 32 == r.data.secret.length ? i.default.post({
        url: "https://proxy.yangrucheng.top/api.weixin.qq.com/cgi-bin/stable_token",
        body: {
          grant_type: "client_credential",
          appid: r.data.appid,
          secret: r.data.secret,
          force_refresh: !1
        }
      }).then((function(t) {
        t.access_token && t.expires_in && r.setData({
          verify: !0
        }, (function() {
          return r.load() && o.default.showInfo("校验通过，可以修改")
        }))
      })) : o.default.showInfo("小程序 AppID 或 Secret 错误")
    }, this.swiper = function(t) {
      r.setData({
        "config.swiperList": r.data.swiper.split("\n").map((function(t) {
          return t.trim()
        }))
      })
    }, this.preview = function(t) {
      wx.previewImage({
        urls: r.data.config.swiperList,
        current: t.currentTarget.dataset.url
      })
    }, this.save = function() {
      var n = a(t().mark((function a(n) {
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (r.data.agree.every((function(t) {
                  return t.value
                }))) {
                t.next = 2;
                break
              }
              return t.abrupt("return", o.default.showInfo("很抱歉，我们拒绝为您提供服务"));
            case 2:
              return t.next = 4, wx.showModal({
                title: "确认保存吗？",
                content: "二次确认：您是否已阅读使用协议？"
              });
            case 4:
              if (t.sent.confirm) {
                t.next = 7;
                break
              }
              return t.abrupt("return", o.default.showInfo("取消操作"));
            case 7:
              i.default.post({
                url: "".concat(u.baseUrl, "/api/admin/config"),
                params: {
                  appid: r.data.appid,
                  secret: r.data.secret
                },
                body: Object.fromEntries(Object.entries(r.data.config).filter((function(t) {
                  var a = e(t, 2);
                  a[0];
                  return a[1]
                })))
              }).then((function(t) {
                return o.default.showInfo(t.msg) && r.setCD(6)
              }));
            case 8:
            case "end":
              return t.stop()
          }
        }), a)
      })));
      return function(t) {
        return n.apply(this, arguments)
      }
    }(), this.openPopup = function(t) {
      r.setData({
        popup: !0
      }, (function() {
        return r.setCD(6)
      }))
    }, this.closePopup = function(t) {
      r.setData({
        popup: !1
      })
    }, this.agree = function(t) {
      var e = t.currentTarget.dataset.index;
      r.setData(n({}, "agree[".concat(e, "].value"), t.detail.value))
    }
  }
});