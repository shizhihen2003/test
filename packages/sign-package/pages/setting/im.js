var e = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../../../../@babel/runtime/helpers/asyncToGenerator"),
  n = r(require("../../DD3251A6C94C4F2FBB5439A1DDA73CA3.js")),
  a = (r(require("../../88D00481C94C4F2FEEB66C86E7C73CA3.js")), r(require("../../../../799FD964C94C4F2F1FF9B16320583CA3.js")));

function r(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}(0, n.default)();
Page({
  data: {
    types: ["拍照学习", "普通学习", "二维码学习", "手势学习", "位置学习", "考勤码学习", "群聊学习"],
    ext: [{
      canUse: !0,
      desc: "提交第1张常用照片，若未设置则提交空图片"
    }, {
      canUse: !0,
      desc: "完美适配"
    }, {
      canUse: !1,
      desc: "不支持"
    }, {
      canUse: !1,
      desc: "不支持"
    }, {
      canUse: !0,
      desc: "使用第1个常用位置，若不匹配则执行失败"
    }, {
      canUse: !1,
      desc: "不支持"
    }, {
      canUse: !0,
      desc: "使用第1张常用照片和第1个常用位置"
    }]
  },
  onShow: function() {
    this.setData({
      ringing: a.default.getStorage("im-ringing", !1),
      auto: a.default.getStorage("im-auto", [])
    })
  },
  onReady: function() {
    var n = this;
    this.ringing = function() {
      var r = t(e().mark((function t(r) {
        var i;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (!(i = r.detail.value)) {
                e.next = 6;
                break
              }
              return e.next = 4, wx.showModal({
                title: "确认开启吗？",
                content: "开启后接收到新学习任务会响铃提醒"
              });
            case 4:
              e.sent.confirm || (i = !1);
            case 6:
              n.setData({
                ringing: i
              }, (function() {
                return a.default.setStorage("im-ringing", i)
              }));
            case 7:
            case "end":
              return e.stop()
          }
        }), t)
      })));
      return function(e) {
        return r.apply(this, arguments)
      }
    }(), this.auto = function(e) {
      var t = e.currentTarget.dataset.index,
        r = e.detail.value ? n.data.auto.concat(t) : n.data.auto.filter((function(e) {
          return e != t
        }));
      n.setData({
        auto: r
      }, (function() {
        return a.default.setStorage("im-auto", r)
      }))
    }
  }
});