var t = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  e = require("../../../../@babel/runtime/helpers/asyncToGenerator"),
  a = require("../../../../@babel/runtime/helpers/slicedToArray");
require("../../../../@babel/runtime/helpers/Objectentries");
var n = require("../../../../@babel/runtime/helpers/objectSpread2"),
  r = require("../../../../@babel/runtime/helpers/defineProperty"),
  i = c(require("../../../../C51B5254C94C4F2FA37D3A53FB183CA3.js")),
  o = c(require("../../../../799FD964C94C4F2F1FF9B16320583CA3.js")),
  s = c(require("../../../../B2B54735C94C4F2FD4D32F3245283CA3.js")),
  u = c(require("../../../../B6603B40C94C4F2FD0065347BF283CA3.js"));
c(require("../../../../F4090CC4C94C4F2F926F64C3F0083CA3.js"));

function c(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
var l = (0, i.default)();
Page({
  data: {
    adId: l.advertise.custom,
    questions: [],
    list: {},
    begin: !1,
    score: "0.00",
    nowIndex: 0,
    confirm: !1
  },
  onLoad: function(t) {
    var e = this;
    "wxb42fe32e6e071916" == o.default.info.miniProgram.appId ? s.default.get({
      url: "https://cx-api.waadri.top/cx-signin-question.json"
    }).then((function(a) {
      return e.setData({
        list: a.data,
        mobile: t.mobile || "",
        url: decodeURIComponent(t.q || ""),
        time: parseInt(t.scancode_time || null)
      })
    })) : wx.redirectTo({
      url: "/pages/home/home"
    })
  },
  onReady: function() {
    var i = this;
    this.input = function(t) {
      i.setData(r({}, t.currentTarget.dataset.input, t.detail.value))
    }, this.click = function(t) {
      i.data.confirm || i.setData(r({}, "questions[".concat(i.data.nowIndex, "].choose"), t.currentTarget.dataset.key))
    }, this.confirm = function(t) {
      var e;
      i.setData({
        confirm: !0,
        score: (100 * i.data.questions.filter((function(t) {
          return t.choose == t.correct
        })).length / i.data.questions.length).toFixed(2)
      }), e = 2, i.setData({
        clickCD: e || 3
      }, (function() {
        var t = setInterval((function() {
          i.setData({
            clickCD: i.data.clickCD ? i.data.clickCD - 1 : 0
          }), i.data.clickCD || clearInterval(t)
        }), 1e3)
      }))
    }, this.next = function(t) {
      i.setData({
        confirm: !1,
        nowIndex: (i.data.nowIndex + 1) % i.data.questions.length
      })
    }, this.finish = function(t) {
      var e = i.data.score,
        a = function(t) {
          var e = function(t) {
              var e = t >= 0 ? 1 : -1,
                a = 1 / (1 + .3275911 * (t = Math.abs(t)));
              return e * (1 - ((((1.061405429 * a - 1.453152027) * a + 1.421413741) * a - .284496736) * a + .254829592) * a * Math.exp(-t * t))
            },
            a = .5 * (1 + e((Number(t) - 80) / 10 / Math.sqrt(2))),
            n = .5 * (1 + e(-2 / Math.sqrt(2))),
            r = .5 * (1 + e(2 / Math.sqrt(2))) - n;
          return Math.min(100, Math.max(.01, (a - n) / r * 100))
        }(e).toFixed(2),
        n = e >= 90 ? "答题侠" : "菜鸟";
      i.setData({
        dialog: "您的答题得分为 ".concat(e, "分！\n恭喜您超越了 ").concat(a, "% 的人，\n获得【").concat(n, "】称号！")
      })
    }, this.begin = function(t) {
      var e = i.data.list["必答题"].concat(i.data.list["随机题"].sort((function() {
        return Math.random() - .5
      })).slice(0, i.data.list["题数"] - i.data.list["必答题"].length));
      i.setData({
        questions: e.map((function(t) {
          return n(n({}, t), {}, {
            options: Object.entries(t.options).map((function(t) {
              var e = a(t, 2);
              return {
                key: e[0],
                value: e[1]
              }
            })),
            choose: ""
          })
        })).sort((function() {
          return Math.random() - .5
        })),
        confirm: !1,
        nowIndex: 0
      })
    }, this.award = function() {
      var a = e(t().mark((function e(a) {
        var r;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (r = i.data.mobile) {
                t.next = 4;
                break
              }
              return o.default.showInfo("请填写手机号"), t.abrupt("return");
            case 4:
              s.default.post({
                url: "https://cx.waadri.top/submit_exam",
                body: n(n({}, i.options), {}, {
                  phone: r,
                  url: i.data.url,
                  time: i.data.time,
                  score: Number(i.data.score),
                  info: o.default.info,
                  device: o.default.device
                })
              }).then((function(t) {
                u.default.info("领取答题奖励", t), o.default.showInfo(t.msg), t.result && i.closeDialog()
              }));
            case 5:
            case "end":
              return t.stop()
          }
        }), e)
      })));
      return function(t) {
        return a.apply(this, arguments)
      }
    }(), this.closeDialog = function(t) {
      i.setData({
        dialog: !1,
        questions: []
      })
    }
  },
  onShow: function() {
    wx.hideHomeButton()
  }
});