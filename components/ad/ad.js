require("../../@babel/runtime/helpers/Arrayincludes");
var e = wx.getDeviceInfo(),
  t = wx.getAccountInfoSync();
Component({
  properties: {
    text: {
      type: String,
      value: "开发者为您关闭了广告"
    },
    aid: {
      type: null,
      value: null
    },
    margin: {
      type: String,
      value: "0"
    }
  },
  lifetimes: {
    attached: function() {
      this.setData({
        ad_text: this.data.text
      })
    }
  },
  methods: {
    showText: function(e) {
      this.setData({
        close: !0,
        ad_text: e || this.data.ad_text || this.data.text
      })
    },
    reopen: function() {
      var i = this,
        s = 10;
      this.showText();
      var a = setInterval((function() {
        (s -= 1) <= 0 ? i.setData({
          close: !1
        }, (function() {
          return clearInterval(a)
        })) : "release" != t.miniProgram.envVersion && "devtools" != (null == e ? void 0 : e.platform) || i.showText("".concat(i.data.text, " ").concat(s, "s"))
      }), 1e3)
    },
    error: function(e) {
      t.miniapp || (console.info("广告加载失败", e), [1e3, 1003].includes(e.detail.errCode) && (this.reopen(), this.showText("尊享免广告体验")), [1001].includes(e.detail.errCode) && this.showText("广告使用有误"), [1002].includes(e.detail.errCode) && this.showText("广告单元不匹配"), [1004].includes(e.detail.errCode) && this.showText("尊享免广告体验"), [1005, 1006, 1007].includes(e.detail.errCode) && this.showText("广告还在等待审核[".concat(e.detail.errCode, "]")), [1004].includes(e.detail.errCode) && this.showText("运营者为您关闭广告"))
    }
  }
});