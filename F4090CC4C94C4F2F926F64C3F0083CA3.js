var e = require("./@babel/runtime/helpers/regeneratorRuntime.js"),
  r = require("./@babel/runtime/helpers/asyncToGenerator.js"),
  t = require("./@babel/runtime/helpers/createClass.js"),
  a = require("./@babel/runtime/helpers/classCallCheck.js"),
  n = l(require("C51B5254C94C4F2FA37D3A53FB183CA3.js")),
  u = l(require("B2B54735C94C4F2FD4D32F3245283CA3.js")),
  i = l(require("799FD964C94C4F2F1FF9B16320583CA3.js")),
  o = l(require("B6603B40C94C4F2FD0065347BF283CA3.js"));

function l(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var s = (0, n.default)(),
  p = t((function e() {
    a(this, e)
  }));
p.getSysConfig = r(e().mark((function r() {
  var t, a;
  return e().wrap((function(e) {
    for (;;) switch (e.prev = e.next) {
      case 0:
        if (t = Object.assign(s, i.default.getStorage("app.config", {})), !(i.default.getStorage("app.config.expire", 0) > Math.floor(new Date / 1e4))) {
          e.next = 4;
          break
        }
        return e.abrupt("return", t);
      case 4:
        return e.next = 6, u.default.get({
          url: "".concat(s.baseUrl, "/api/public/config"),
          params: {
            appid: i.default.info.miniProgram.appId
          }
        });
      case 6:
        return a = e.sent, o.default.info("获取系统配置", a.data), t = Object.assign(s, i.default.getStorage("app.config", {}), a.data || {}), i.default.setStorage("app.config", t), i.default.setStorage("app.config.expire", Math.floor(new Date / 1e4) + 1200), e.abrupt("return", t);
      case 12:
      case "end":
        return e.stop()
    }
  }), r)
}))), module.exports = p;