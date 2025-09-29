var e = require("../../@babel/runtime/helpers/objectSpread2.js"),
  t = a(require("../../C51B5254C94C4F2FA37D3A53FB183CA3.js")),
  r = a(require("../../799FD964C94C4F2F1FF9B16320583CA3.js"));

function a(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var s = {
  baseUrl: "https://cx.misaka-network.top",
  proxyUrl: "https://cx.misaka-network.top/edge/proxy",
  imUrl: "https://cx.misaka-network.top",
  shareAppId: "wxb42fe32e6e071916",
  shareAppPath: "/pages/share/share",
  whiteList: ["wx0ba7981861be3afc"],
  needVip: {
    signCode: !1
  }
};
module.exports = function() {
  return e(e(e({}, (0, t.default)()), s), r.default.getStorage("app.config", {}))
};