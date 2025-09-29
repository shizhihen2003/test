var t = require("../../../../@babel/runtime/helpers/defineProperty"),
  e = u(require("../../../../C51B5254C94C4F2FA37D3A53FB183CA3.js")),
  i = u(require("../../../../799FD964C94C4F2F1FF9B16320583CA3.js")),
  a = u(require("../../../../B2B54735C94C4F2FD4D32F3245283CA3.js"));
u(require("../../../../B6603B40C94C4F2FD0065347BF283CA3.js"));

function u(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}(0, e.default)();
Page({
  data: {
    ip: "",
    info: {}
  },
  onReady: function() {
    var e = this;
    this.input = function(i) {
      e.setData(t({}, i.currentTarget.dataset.input, i.detail.value))
    }, this.query = function(t) {
      e.data.ip && 4 == e.data.ip.split(".").length ? a.default.get({
        url: "https://api.vore.top/api/IPdata",
        params: {
          ip: e.data.ip
        }
      }).then((function(t) {
        return e.setData({
          info: t
        })
      })) : i.default.showInfo("请输入正确的地址")
    }
  }
});