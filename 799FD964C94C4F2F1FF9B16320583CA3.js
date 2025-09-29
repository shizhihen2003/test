var n = require("./@babel/runtime/helpers/objectSpread2.js"),
  e = {};
try {
  e = require("99C36EF4C94C4F2FFFA506F362483CA3.js")
} catch (n) {}
module.exports = n({
  setStorage: function(n, e) {
    wx.setStorageSync("".concat("v3", ".").concat(n), e)
  },
  getStorage: function(n) {
    var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
      t = wx.getStorageSync("".concat("v3", ".").concat(n));
    return "" === t ? e : t
  },
  info: wx.getAccountInfoSync(),
  device: wx.getDeviceInfo(),
  options: wx.getLaunchOptionsSync(),
  appInfo: wx.getAppBaseInfo(),
  showLoading: function(n) {
    wx.showLoading({
      title: n,
      mask: !0
    })
  },
  hideLoading: function() {
    wx.hideLoading({
      noConflict: !0
    })
  },
  showInfo: function(n) {
    var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "none",
      t = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
      o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1.5;
    wx.showToast({
      title: n,
      mask: t,
      icon: e,
      duration: 1e3 * o
    })
  },
  back: function() {
    getCurrentPages().length > 1 ? wx.navigateBack() : wx.reLaunch({
      url: "/pages/home/home"
    })
  }
}, e);