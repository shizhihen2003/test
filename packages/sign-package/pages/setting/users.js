var e = require("../../../../@babel/runtime/helpers/defineProperty"),
  t = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  a = require("../../../../@babel/runtime/helpers/asyncToGenerator"),
  n = require("../../../../@babel/runtime/helpers/objectSpread2"),
  r = (i(require("../../34B48ED5C94C4F2F52D2E6D26C973CA3.js")), i(require("../../88D00481C94C4F2FEEB66C86E7C73CA3.js"))),
  u = i(require("../../../../799FD964C94C4F2F1FF9B16320583CA3.js")),
  c = i(require("../../../../B6603B40C94C4F2FD0065347BF283CA3.js"));

function i(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var o = null,
  s = {};
Page({
  data: {
    users: [],
    edits: [{
      label: "姓名",
      value: "nickname",
      description: "考勤时教师端显示的名字\n改成 TA 的名字让 TA 帮你答到 ~"
    }, {
      label: "设备码",
      value: "deviceCode",
      description: "不了解的用户请勿随意修改"
    }]
  },
  onShow: function() {
    this.setData({
      users: JSON.parse(JSON.stringify(r.default.users)).map((function(e, t) {
        return n(n({}, e), {}, {
          index: t,
          face: u.default.getStorage("face-".concat(e.username), null),
          nickname: u.default.getStorage("user.config.nickname-".concat(e.username), e.name),
          deviceCode: u.default.getStorage("user.config.deviceCode-".concat(e.username), "")
        })
      }))
    }), this.data.users.length || wx.navigateBack()
  },
  getToken: function() {
    var e = this;
    return a(t().mark((function a() {
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (!e.data.token) {
              t.next = 2;
              break
            }
            return t.abrupt("return", e.data.token);
          case 2:
            return t.next = 4, r.default.get();
          case 4:
            return o = t.sent, t.next = 7, r.default.getUserInfo();
          case 7:
            return s = t.sent, t.next = 10, o.getToken();
          case 10:
            return e.data.token = t.sent, t.abrupt("return", e.data.token);
          case 12:
          case "end":
            return t.stop()
        }
      }), a)
    })))()
  },
  onReady: function() {
    var n = this;
    this.photo = function(r) {
      var i = r.currentTarget.dataset.item;
      wx.chooseMedia({
        mediaType: ["image"],
        sourceType: ["camera"],
        sizeType: ["original"],
        camera: "front",
        count: 1
      }).then(function() {
        var r = a(t().mark((function a(r) {
          return t().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                return t.t0 = wx, t.t1 = "https://pan-yz.chaoxing.com/upload?_token=", t.next = 4, n.getToken();
              case 4:
                t.t2 = t.sent, t.t3 = t.t1.concat.call(t.t1, t.t2), t.t4 = r.tempFiles[0].tempFilePath, t.t5 = {
                  puid: s.puid
                }, t.t6 = function(t) {
                  var a = JSON.parse(t.data);
                  c.default.info("拍摄图片", a), u.default.setStorage("face-".concat(n.data.users[i.index].username), a.objectId), n.setData(e({}, "users[".concat(i.index, "].face"), a.objectId))
                }, t.t7 = {
                  url: t.t3,
                  filePath: t.t4,
                  name: "file",
                  formData: t.t5,
                  success: t.t6
                }, t.t0.uploadFile.call(t.t0, t.t7);
              case 11:
              case "end":
                return t.stop()
            }
          }), a)
        })));
        return function(e) {
          return r.apply(this, arguments)
        }
      }()).catch((function(e) {
        return u.default.showInfo("用户取消拍摄")
      }))
    }, this.input = function(t) {
      var a = t.currentTarget.dataset.item,
        r = t.currentTarget.dataset.input;
      wx.showModal({
        title: "您正在修改 ".concat(r.label),
        content: a[r.value],
        editable: !0,
        placeholderText: ""
      }).then((function(t) {
        t.confirm && (n.setData(e({}, "users[".concat(a.index, "].").concat(r.value), t.content || a[r.value])), u.default.setStorage("user.config.".concat(r.value, "-").concat(a.username), t.content || a[r.value]))
      }))
    }
  }
});