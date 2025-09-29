var e = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../../../../@babel/runtime/helpers/asyncToGenerator"),
  a = i(require("../../DD3251A6C94C4F2FBB5439A1DDA73CA3.js")),
  n = i(require("../../88D00481C94C4F2FEEB66C86E7C73CA3.js")),
  r = i(require("../../../../799FD964C94C4F2F1FF9B16320583CA3.js"));

function i(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var o = (0, a.default)();
Page({
  data: {
    accounts: n.default.users
  },
  onShow: function() {
    this.setData({
      env: {
        develop: "开发版",
        trial: "体验版",
        release: "线上版"
      } [r.default.info.miniProgram.envVersion],
      version: r.default.info.miniProgram.version || o.version || "无法获取",
      location: r.default.getStorage("location-safe", !0),
      batch: r.default.getStorage("batch-flag", !1),
      isAdmin: this.data.accounts.some((function(e) {
        return e.username == o.username && e.password
      })) && "release" == r.default.info.miniProgram.envVersion
    })
  },
  onReady: function() {
    var a = this;
    this.close = function(e) {
      return wx.exitMiniProgram()
    }, this.location = function() {
      var n = t(e().mark((function t(n) {
        var i;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (i = n.detail.value) {
                e.next = 6;
                break
              }
              return e.next = 4, wx.showModal({
                title: "确认关闭吗？",
                content: "关闭后您的位置签到均会标记为使用虚拟定位作弊"
              });
            case 4:
              e.sent.confirm || (i = !0);
            case 6:
              r.default.setStorage("location-safe", i), a.setData({
                location: i
              });
            case 8:
            case "end":
              return e.stop()
          }
        }), t)
      })));
      return function(e) {
        return n.apply(this, arguments)
      }
    }(), this.batch = function() {
      var n = t(e().mark((function t(n) {
        var i;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (!(i = n.detail.value)) {
                e.next = 6;
                break
              }
              return e.next = 4, wx.showModal({
                title: "确认开启吗？",
                content: "开启后长按课程可聚合多门课程"
              });
            case 4:
              e.sent.confirm || (i = !1);
            case 6:
              r.default.setStorage("batch-flag", i), a.setData({
                batch: i
              });
            case 8:
            case "end":
              return e.stop()
          }
        }), t)
      })));
      return function(e) {
        return n.apply(this, arguments)
      }
    }(), this.feedback = function(e) {
      return a.setData({
        "dialog.title": "问题反馈",
        "dialog.content": "点击反馈，前往反馈BUG",
        "dialog.show": !0,
        "dialog.confirm": {
          openType: "feedback",
          content: "反馈"
        }
      })
    }, this.closeDialog = function(e) {
      return a.setData({
        "dialog.show": !1
      })
    }, this.bind = function(e) {
      var t = a.data.accounts.find((function(e) {
        return e.username == o.username && e.password
      }));
      t && wx.openEmbeddedMiniProgram({
        appId: o.shareAppId,
        path: "/packages/sign-package/pages/login/login?username=".concat(t.username, "&password=").concat(t.password)
      })
    }, this.admin = function(e) {
      var t = e.currentTarget.dataset.page;
      wx.openEmbeddedMiniProgram({
        appId: o.shareAppId,
        path: "/packages/sign-package/pages/admin/".concat(t, "/").concat(t)
      })
    }, this.subscribe = function(e) {
      wx.requestSubscribeMessage({
        tmplIds: o.tmplIds || []
      }).then((function(e) {}))
    }
  }
});