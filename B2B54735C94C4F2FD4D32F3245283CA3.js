require("./@babel/runtime/helpers/Objectentries.js");
var e = require("./@babel/runtime/helpers/regeneratorRuntime.js"),
  r = require("./@babel/runtime/helpers/asyncToGenerator.js"),
  t = require("./@babel/runtime/helpers/objectSpread2.js"),
  n = require("./@babel/runtime/helpers/slicedToArray.js"),
  a = require("./@babel/runtime/helpers/createClass.js"),
  i = require("./@babel/runtime/helpers/classCallCheck.js"),
  o = u(require("C51B5254C94C4F2FA37D3A53FB183CA3.js")),
  s = u(require("799FD964C94C4F2F1FF9B16320583CA3.js"));

function u(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}(0, o.default)();
var c = function(e) {
    e.errMsg.includes("url not in domain list") && ("release" == s.default.info.miniProgram.envVersion ? wx.redirectTo({
      url: "/packages/static-package/pages/error/error?reason=请联系Misaka配置域名"
    }) : wx.redirectTo({
      url: "/packages/static-package/pages/error/error?reason=未打开调试"
    }))
  },
  l = a((function e() {
    var r = this,
      t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
    i(this, e), this.toJSON = function() {
      return r.data
    }, this.toString = function() {
      return e.stringify(r.data)
    }, Array.isArray(t) ? this.data = e.parse(t) : this.data = t
  }));
l.parse = function() {
  for (var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [], r = {}, t = 0; t < e.length; t++) {
    var n = e[t].split(";"),
      a = n[0].split("="),
      i = a[0].trim(),
      o = decodeURIComponent(a[1]);
    r[i] = o
  }
  return r
}, l.stringify = function() {
  var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
  return Object.entries(e).map((function(e) {
    var r = n(e, 2),
      t = r[0],
      a = r[1];
    return "".concat(t, "=").concat(encodeURIComponent(a))
  })).join(";")
};
var d = a((function e() {
  i(this, e)
}));
d.__request = function() {
  for (var e = arguments.length, r = new Array(e), n = 0; n < e; n++) r[n] = arguments[n];
  return !1 !== r[0].showLoading && s.default.showLoading("请稍候"), new Promise((function(e, n) {
    wx.request(t(t({}, r[0]), {}, {
      url: r[0].url,
      timeout: 1e3 * r[0].timeout,
      header: t({
        cookie: l.stringify(r[0].cookies || {}),
        appid: s.default.info.miniProgram.appId || "",
        env: s.default.info.miniProgram.envVersion || "",
        version: s.default.info.miniProgram.version || ""
      }, r[0].header || r[0].headers || {}),
      useHighPerformanceMode: !0,
      enableHttp2: !0,
      enableQuic: !0,
      enableCache: !0,
      success: function(r) {
        r = "string" == typeof r.data ? r.data.slice(0, 30) : t(t({}, r.data), {}, {
          cookies: l.parse(r.cookies)
        }), e(r)
      },
      fail: function(e) {
        c(e), n(e)
      },
      complete: function() {
        s.default.hideLoading()
      }
    }))
  }))
}, d.get = r(e().mark((function r() {
  var n, a, i, o = arguments;
  return e().wrap((function(e) {
    for (;;) switch (e.prev = e.next) {
      case 0:
        for (n = o.length, a = new Array(n), i = 0; i < n; i++) a[i] = o[i];
        return e.next = 3, d.__request(t(t({}, a[0]), {}, {
          method: "GET",
          data: a[0].params || {}
        }));
      case 3:
        return e.abrupt("return", e.sent);
      case 4:
      case "end":
        return e.stop()
    }
  }), r)
}))), d.post = r(e().mark((function r() {
  var a, i, o, s, u = arguments;
  return e().wrap((function(e) {
    for (;;) switch (e.prev = e.next) {
      case 0:
        for (a = u.length, i = new Array(a), o = 0; o < a; o++) i[o] = u[o];
        return s = Object.entries(i[0].params || {}).map((function(e) {
          var r = n(e, 2),
            t = r[0],
            a = r[1];
          return "".concat(encodeURIComponent(t), "=").concat(encodeURIComponent(a))
        })).join("&"), e.next = 4, d.__request(t(t({}, i[0]), {}, {
          method: "POST",
          url: "".concat(i[0].url, "?").concat(s),
          data: i[0].body || {}
        }));
      case 4:
        return e.abrupt("return", e.sent);
      case 5:
      case "end":
        return e.stop()
    }
  }), r)
}))), module.exports = d;