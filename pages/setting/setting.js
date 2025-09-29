var e = require("../../@babel/runtime/helpers/objectSpread2");
require("../../@babel/runtime/helpers/Arrayincludes");
var a = t(require("../../C51B5254C94C4F2FA37D3A53FB183CA3.js")),
  i = t(require("../../799FD964C94C4F2F1FF9B16320583CA3.js"));

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var l = (0, a.default)(),
  n = [{
    label: "爱学习",
    default: !l.whiteAppId.includes(i.default.info.miniProgram.appId) || i.default.info.miniapp,
    disabled: ["wxb42fe32e6e071916"].includes(i.default.info.miniProgram.appId) && !i.default.info.miniapp,
    description: "请前往公众号获取最新小程序"
  }, {
    label: "计算器",
    default: !0
  }, {
    label: "在线答题",
    default: !0
  }, {
    label: "坐标拾取",
    default: !1,
    disabled: !["wxb42fe32e6e071916"].includes(i.default.info.miniProgram.appId) && !i.default.info.miniapp
  }, {
    label: "运动健身",
    default: !Boolean(i.default.info.miniapp),
    disabled: Boolean(i.default.info.miniapp)
  }, {
    label: "王者战力",
    default: !0
  }, {
    label: "扫码器",
    default: !1
  }];
Page({
  data: {
    home: [],
    logo: __wxConfig.accountInfo.icon
  },
  onShow: function() {
    var a = i.default.getStorage("home-switch", {});
    this.setData({
      env: {
        develop: "开发版",
        trial: "体验版",
        release: "线上版"
      } [i.default.info.miniProgram.envVersion],
      version: i.default.info.miniProgram.version || l.version || "无法获取",
      home_switch: a,
      home: n.map((function(i) {
        var t, l;
        return e(e({}, i), {}, {
          value: null !== (t = null !== (l = a[i.label]) && void 0 !== l ? l : i.default) && void 0 !== t && t
        })
      }))
    })
  },
  onReady: function() {
    var a = this;
    this.switch = function(t) {
      var l, o = t.currentTarget.dataset.switch;
      a.data.home_switch[o] = !(null !== (l = a.data.home.find((function(e) {
        return e.label == o
      }))) && void 0 !== l && l.value), i.default.setStorage("home-switch", a.data.home_switch), a.setData({
        home: n.map((function(i) {
          var t, l;
          return e(e({}, i), {}, {
            value: null !== (t = null !== (l = a.data.home_switch[i.label]) && void 0 !== l ? l : i.default) && void 0 !== t && t
          })
        }))
      })
    }, this.clear = function(e) {
      wx.disabledModal({
        title: "确定注销小程序吗？",
        content: "注销将会清除小程序数据"
      }).then((function(e) {
        e.confirm && (wx.clearStorageSync(), wx.exitMiniProgram())
      }))
    }, this.help = function(e) {
      return wx.redirectTo({
        url: "/packages/sign-package/pages/help/help"
      })
    }
  }
});