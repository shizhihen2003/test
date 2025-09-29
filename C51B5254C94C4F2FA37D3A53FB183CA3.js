var e, a = require("./@babel/runtime/helpers/objectSpread2.js"),
  t = (e = require("799FD964C94C4F2F1FF9B16320583CA3.js")) && e.__esModule ? e : {
    default: e
  };
var i = {
    baseUrl: "https://cx.misaka-network.top",
    swiperList: ["/static/swiper.png"],
    notice: "商务合作请在公众号后台留言，打击黑产等违法违规行为！",
    title: "御坂网络 Misaka",
    document: "https://doc.misaka.waadri.top",
    guildId: "632124374022360129",
    guildImage: "https://p.cldisk.com/star3/origin/df86204b510ea7bf0cc8640acd76b63a.png",
    groupId: "939448085",
    shareImage: "/static/share.png",
    shareTitle: "御坂网络 Misaka",
    vipUrl: "https://doc.micono.eu.org/guide/vip.html",
    official: "/static/official.png",
    advertiseAppId: "wxb42fe32e6e071916",
    advertiseAppName: "gh_98eb6f790ec1",
    advertiseAppPath: "/pages/advertise/advertise",
    shareAppId: "wxb42fe32e6e071916",
    shareAppName: "gh_98eb6f790ec1",
    payAppId: "wxb42fe32e6e071916",
    baiduMapKey: "xYjRz7D6pjc3xV516qReaRgcTdoZTyxP",
    tianMapKey: "974d4b6e0a3e2491163c7d193eaa8dd1",
    advertise: {
      custom: "adunit-2af6b71381dd9394",
      reward: "adunit-bcc86fb2a2db4d18",
      interstitial: "adunit-cddfe6473cebdbe3"
    },
    whiteAppId: ["wxb42fe32e6e071916", "wx0ba7981861be3afc", "wx41e4a5f024aed629", "wxcc1c7f35ffe42a48"],
    approve: !0
  },
  d = {};
try {
  d = require("D6352A54C94C4F2FB0534253D3183CA3.js")
} catch (e) {}
module.exports = function() {
  return a(a(a({}, i), d), t.default.getStorage("app.config", {}))
};