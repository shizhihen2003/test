var t = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  e = require("../../../../@babel/runtime/helpers/asyncToGenerator"),
  a = require("../../../../@babel/runtime/helpers/defineProperty"),
  n = o(require("../../DD3251A6C94C4F2FBB5439A1DDA73CA3.js")),
  r = o(require("../../34B48ED5C94C4F2F52D2E6D26C973CA3.js")),
  s = o(require("../../6E626963C94C4F2F080401645AD73CA3.js")),
  i = o(require("../../88D00481C94C4F2FEEB66C86E7C73CA3.js")),
  u = o(require("../../../../799FD964C94C4F2F1FF9B16320583CA3.js"));
o(require("../../../../B6603B40C94C4F2FD0065347BF283CA3.js"));

function o(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
var c = (0, n.default)(),
  d = [" ", '"', "<", ">", "#", "%", "{", "}", "|", "\\", "^", "~", "[", "]", "`", ",", "?", ";", "/", ":", "@", "=", "&", "+", "$", "!"];
Page({
  data: {
    username: "",
    password: "",
    adId: c.advertise.custom,
    accounts: [],
    disabled: "wxb42fe32e6e071916" == u.default.info.miniProgram.appId && !u.default.info.miniapp && "release" == u.default.info.miniProgram.envVersion
  },
  onLoad: function(t) {
    var e = this;
    this.sync = function() {
      e.setData({
        accounts: i.default.users,
        nowIndex: i.default.nowIndex
      })
    }, this.sync(), setInterval(this.sync, 5e3);
    var a = setInterval((function() {
      e.data.title = !Boolean(e.data.title);
      var t = getCurrentPages();
      t[t.length - 1].route.includes("sign-package/pages/login/login") ? wx.setNavigationBarTitle({
        title: e.data.title ? c.title : "账号管理"
      }) : clearInterval(a)
    }), 2e3);
    t.username && t.password && i.default.add(t.username, t.password)
  },
  onReady: function() {
    var n = this;
    this.showPassword = function() {
      n.setData({
        showPassword: !Boolean(n.data.showPassword)
      })
    }, this.addAccount = function() {
      n.setData({
        addAccount: !0
      })
    }, this.input = function(t) {
      var e = t.currentTarget.dataset.key;
      n.setData(a({}, e, t.detail.value.trim()))
    }, this.back = function() {
      n.setData({
        accounts: i.default.users,
        addAccount: !1
      })
    }, this.login = e(t().mark((function e() {
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (n.data.username) {
              t.next = 3;
              break
            }
            return u.default.showInfo("账号不能为空"), t.abrupt("return");
          case 3:
            if (n.data.smsShow || n.data.password) {
              t.next = 6;
              break
            }
            return u.default.showInfo("密码不能为空"), t.abrupt("return");
          case 6:
            if (n.data.smsShow || 11 == n.data.username.length) {
              t.next = 9;
              break
            }
            return u.default.showInfo("账号不存在，请前往使用帮助"), t.abrupt("return");
          case 9:
            if (n.data.smsShow || !d.some((function(t) {
                return n.data.password.includes(t)
              }))) {
              t.next = 16;
              break
            }
            return t.next = 12, wx.showModal({
              title: "无法使用签到功能",
              content: "密码中包含符号，请先修改密码",
              confirmText: "继续登录",
              cancelText: "取消登录"
            });
          case 12:
            if (t.sent.confirm) {
              t.next = 16;
              break
            }
            return u.default.showInfo("用户取消登录"), t.abrupt("return");
          case 16:
            if (!n.data.smsShow) {
              t.next = 19;
              break
            }
            return t.next = 19, wx.showModal({
              title: "验证码登录无法请人代签",
              confirmText: "知道了",
              showCancel: !1
            });
          case 19:
            if (t.t0 = !n.data.smsShow, !t.t0) {
              t.next = 24;
              break
            }
            return t.next = 23, i.default.add(n.data.username, n.data.password);
          case 23:
            t.t0 = t.sent;
          case 24:
            if (!t.t0) {
              t.next = 26;
              break
            }
            n.back(), n.sync();
          case 26:
            if (t.t1 = n.data.smsShow, !t.t1) {
              t.next = 31;
              break
            }
            return t.next = 30, i.default.add_by_sms(n.data.username, n.data.sms);
          case 30:
            t.t1 = t.sent;
          case 31:
            if (!t.t1) {
              t.next = 33;
              break
            }
            n.back(), n.sync();
          case 33:
          case "end":
            return t.stop()
        }
      }), e)
    }))), this.switch = function() {
      var a = e(t().mark((function e(a) {
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.t0 = n, t.next = 3, i.default.switch(a.currentTarget.dataset.index);
            case 3:
              t.t1 = t.sent, t.t2 = {
                nowIndex: t.t1
              }, t.t0.setData.call(t.t0, t.t2), n.sync();
            case 7:
            case "end":
              return t.stop()
          }
        }), e)
      })));
      return function(t) {
        return a.apply(this, arguments)
      }
    }(), this.privacy = function() {
      wx.openPrivacyContract()
    }, this.agree = function() {
      u.default.showInfo("".concat(n.data.privacy ? "您不同意协议" : "您已同意协议")), n.setData({
        privacy: !Boolean(n.data.privacy)
      })
    }, this.logout = function() {
      var a = e(t().mark((function e(a) {
        var r;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return r = a.currentTarget.dataset.item, t.next = 3, i.default.delete(r.username);
            case 3:
              n.sync();
            case 4:
            case "end":
              return t.stop()
          }
        }), e)
      })));
      return function(t) {
        return a.apply(this, arguments)
      }
    }(), this.toSms = function() {
      var a = e(t().mark((function e(a) {
        var r;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (!(r = !Boolean(n.data.smsShow))) {
                t.next = 7;
                break
              }
              return t.next = 4, wx.showModal({
                title: "确定切换到验证码登录吗？",
                content: "短信验证码登录无法请人代签，且登录有效期约1天"
              });
            case 4:
              if (t.sent.confirm) {
                t.next = 7;
                break
              }
              return t.abrupt("return");
            case 7:
              n.setData({
                smsShow: r
              });
            case 8:
            case "end":
              return t.stop()
          }
        }), e)
      })));
      return function(t) {
        return a.apply(this, arguments)
      }
    }(), this.sendSms = function() {
      var a = e(t().mark((function e(a) {
        var s, i, o;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.next = 2, r.default.getValidate();
            case 2:
              s = t.sent, i = new r.default(n.data.username, null), o = i.sendSms(s), u.default.showInfo(o.msg), n.setData({
                hiddenSend: !0
              });
            case 7:
            case "end":
              return t.stop()
          }
        }), e)
      })));
      return function(t) {
        return a.apply(this, arguments)
      }
    }(), this.toVIP = function(t) {
      return wx.redirectTo({
        url: "../vip/vip"
      })
    }, this.toRegister = function(t) {
      return wx.showModal({
        title: "直接登录，无需注册",
        content: "账号通常是手机号，如有疑问前往【使用帮助】咨询！",
        showCancel: !1,
        confirmText: "知道了"
      })
    }, this.qrcode = function(t) {
      return wx.previewImage({
        urls: ["https://cdn.micono.eu.org/image/小程序码/签到小程序.png"]
      })
    }
  },
  onShow: function() {
    this.setData({
      vip: s.default.getVipState()
    })
  }
});