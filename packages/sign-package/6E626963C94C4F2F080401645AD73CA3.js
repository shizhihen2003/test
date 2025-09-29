var e = require("../../@babel/runtime/helpers/createClass.js"),
  t = require("../../@babel/runtime/helpers/classCallCheck.js"),
  a = (l(require("../../B2B54735C94C4F2FD4D32F3245283CA3.js")), l(require("../../799FD964C94C4F2F1FF9B16320583CA3.js"))),
  r = l(require("../../B6603B40C94C4F2FD0065347BF283CA3.js"));

function l(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}(0, l(require("DD3251A6C94C4F2FBB5439A1DDA73CA3.js")).default)();
var i = e((function e() {
  t(this, e)
}));
i.getVipState = function() {
  var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
    t = Math.max(a.default.getStorage("vip.user-expire-all", 0), a.default.getStorage("vip.user-expire-".concat(e || "all"), 0)),
    l = Math.floor((new Date).getTime() / 1e3),
    i = a.default.getStorage("safe.lasttime", 0);
  return i > l ? (wx.clearStorage(), r.default.info("时间校验异常，请重新进入", l, i), !1) : (a.default.setStorage("safe.lasttime", l), t > l)
}, i.getVipExpire = function() {
  var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
    t = Math.max(a.default.getStorage("vip.user-expire-all", 0), a.default.getStorage("vip.user-expire-".concat(e), 0)),
    r = Math.floor((new Date).getTime() / 1e3);
  if (t < r) return "已过期";
  if (t - r < 60) return "".concat(t - r, "秒");
  var l = new Date(1e3 * t);
  return "".concat(l.getFullYear(), "/").concat(l.getMonth() + 1, "/").concat(l.getDate()) + " " + "".concat(("0" + String(l.getHours())).slice(-2), ":").concat(("0" + String(l.getMinutes())).slice(-2))
}, i.adGetVip = function() {
  var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
  if (!e || e == a.default.info.miniProgram.appId) {
    var t, r = new Date;
    t = r.getHours() < 23 ? new Date(r.getFullYear(), r.getMonth(), r.getDate(), 22, 59, 59, 999) : new Date(r.getFullYear(), r.getMonth(), r.getDate() + 1, 22, 59, 59, 999), a.default.setStorage("vip.user-expire-all", Math.floor(t.getTime() / 1e3)), a.default.showInfo("获得奖励")
  }
}, module.exports = i;