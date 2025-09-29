Component({
  properties: {
    text: {
      type: String,
      value: ""
    }
  },
  data: {
    _text: ""
  },
  lifetimes: {
    attached: function() {
      var t = wx.getDeviceInfo(),
        e = wx.getAccountInfoSync(),
        n = function(t) {
          if ("string" != typeof t || !/^\d+$/.test(t)) return "";
          for (var e = BigInt(t), n = ""; e > 0n;) {
            n = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ" [Number(e % 36n)] + n, e /= 36n
          }
          return n || ""
        };
      wx.decimalToBase36 = n, wx.base36ToDecimal = function(t) {
        for (var e = 0n, n = 0; n < t.length; n++) {
          var a = t[n],
            r = BigInt("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ".indexOf(a));
          if (-1n === r) throw new Error("非法字符：".concat(a, "，请检查输入哦~"));
          e = 36n * e + r
        }
        return e.toString()
      };
      var a = "";
      a = this.data.text ? "devtools" != (null == t ? void 0 : t.platform) ? n(this.data.text).repeat(3) : "开发环境 ".concat(n(this.data.text)) : e.miniProgram.appId, this.setData({
        _text: a
      })
    }
  },
  methods: {}
});