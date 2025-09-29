var t = require("../../../../@babel/runtime/helpers/toConsumableArray"),
  e = require("../../../../@babel/runtime/helpers/slicedToArray");
require("../../../../@babel/runtime/helpers/Objectentries");
var n = require("../../../../@babel/runtime/helpers/defineProperty"),
  a = u(require("../../../../C51B5254C94C4F2FA37D3A53FB183CA3.js")),
  i = u(require("../../../../799FD964C94C4F2F1FF9B16320583CA3.js")),
  r = u(require("../../../../B2B54735C94C4F2FD4D32F3245283CA3.js")),
  o = u(require("../../../../B6603B40C94C4F2FD0065347BF283CA3.js")),
  s = u(require("../../598C61D3C94C4F2F3FEA09D47AE73CA3.js"));

function u(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
var c = (0, a.default)();
Page({
  data: {
    adId: c.advertise.custom,
    questions: [],
    list: [],
    link: "",
    score: "0.00",
    nowIndex: 0,
    confirm: !1
  },
  onLoad: function(t) {
    o.default.info("题库", s.default), this.setData({
      list: s.default.map((function(t) {
        return {
          id: t.id,
          name: t.name,
          author: t.author,
          desc: t.desc
        }
      })),
      link: t.link || ""
    })
  },
  onReady: function() {
    var a = this;
    this.input = function(t) {
      a.setData(n({}, t.currentTarget.dataset.input, t.detail.value))
    }, this.click = function(t) {
      a.data.confirm || a.setData(n({}, "questions[".concat(a.data.nowIndex, "].choose"), t.currentTarget.dataset.key))
    }, this.confirm = function(t) {
      var e;
      a.setData({
        confirm: !0,
        score: (100 * a.data.questions.filter((function(t) {
          return t.choose == t.correct
        })).length / a.data.questions.length).toFixed(2)
      }), e = 2, a.setData({
        clickCD: e || 3
      }, (function() {
        var t = setInterval((function() {
          a.setData({
            clickCD: a.data.clickCD ? a.data.clickCD - 1 : 0
          }), a.data.clickCD || clearInterval(t)
        }), 1e3)
      }))
    }, this.next = function(t) {
      a.setData({
        confirm: !1,
        nowIndex: (a.data.nowIndex + 1) % a.data.questions.length
      })
    }, this.finish = function(t) {
      var e = a.data.score,
        n = function(t) {
          var e = function(t) {
              var e = t >= 0 ? 1 : -1,
                n = 1 / (1 + .3275911 * (t = Math.abs(t)));
              return e * (1 - ((((1.061405429 * n - 1.453152027) * n + 1.421413741) * n - .284496736) * n + .254829592) * n * Math.exp(-t * t))
            },
            n = .5 * (1 + e((Number(t) - 80) / 10 / Math.sqrt(2))),
            a = .5 * (1 + e(-2 / Math.sqrt(2))),
            i = .5 * (1 + e(2 / Math.sqrt(2))) - a;
          return Math.min(100, Math.max(.01, (n - a) / i * 100))
        }(e).toFixed(2),
        i = e >= 90 ? "至尊答题侠" : e >= 80 ? "答题侠" : e >= 60 ? "小天才" : "菜鸟";
      a.setData({
        dialog: "您的答题得分为 ".concat(e, "分！\n恭喜您超越了 ").concat(n, "% 的人，\n获得【").concat(i, "】称号！")
      })
    }, this.begin = function(t) {
      wx.hideHomeButton(), a.setData({
        questions: JSON.parse(JSON.stringify(s.default))[t.currentTarget.dataset.index].content.map((function(t) {
          return Object.assign(t, {
            options: Object.entries(t.options).map((function(t) {
              var n = e(t, 2);
              return {
                key: n[0],
                value: n[1]
              }
            })).sort((function() {
              return Math.random() - .5
            }))
          })
        })).sort((function() {
          return Math.random() - .5
        })).slice(0, 20)
      })
    }, this.closeDialog = function(t) {
      a.setData({
        dialog: !1,
        questions: []
      })
    }, this.add = function(e) {
      var n = a.data.link;
      n ? r.default.get({
        url: i.default.info.miniapp ? n : "https://proxy.yangrucheng.top/".concat(n)
      }).then((function(e) {
        o.default.info("导入题库", e), a.setData({
          list: [].concat(t(e.questions.map((function(t) {
            return Object.assign(t, {
              name: "【导入】".concat(t.name)
            })
          }))), t(a.data.list))
        })
      })) : i.default.showInfo("链接不能为空")
    }
  }
});