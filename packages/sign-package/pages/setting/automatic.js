var t = require("../../../../@babel/runtime/helpers/objectSpread2"),
  e = require("../../../../@babel/runtime/helpers/defineProperty"),
  n = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  a = require("../../../../@babel/runtime/helpers/asyncToGenerator"),
  o = (s(require("../../DD3251A6C94C4F2FBB5439A1DDA73CA3.js")), s(require("../../34B48ED5C94C4F2F52D2E6D26C973CA3.js"))),
  r = (s(require("../../6E626963C94C4F2F080401645AD73CA3.js")), s(require("../../88D00481C94C4F2FEEB66C86E7C73CA3.js"))),
  u = s(require("../../../../799FD964C94C4F2F1FF9B16320583CA3.js")),
  i = s(require("../../../../B6603B40C94C4F2FD0065347BF283CA3.js"));

function s(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
Page({
  data: {
    courses: [],
    signConfig: []
  },
  onLoad: function(t) {
    var e = this;
    return a(n().mark((function t() {
      var a, o, i;
      return n().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return t.next = 2, r.default.getUserInfo(null, null);
          case 2:
            a = t.sent, o = u.default.getStorage("course.list-".concat(a.username), []), i = u.default.getStorage("course.sign.config-".concat(a.username), []), e.setData({
              userinfo: a,
              courses: o,
              signConfig: o.map((function(t) {
                var e = i.find((function(e) {
                  return e.courseId == t.courseId && e.classId == t.classId
                }));
                return e || {}
              }))
            });
          case 6:
          case "end":
            return t.stop()
        }
      }), t)
    })))()
  },
  onReady: function() {
    var s = this;
    this.openPopup = function(t) {
      var e = t.currentTarget.dataset.index;
      s.setData({
        "popup.show": !0,
        "popup.index": e
      })
    }, this.closePopup = function(t) {
      var e;
      s.setData({
        "popup.show": !(null !== (e = s.data.popup) && void 0 !== e && e.show)
      })
    }, this.getLocation = function(t) {
      var n = s.data.popup.index;
      u.default.getLocation({
        type: "gcj02"
      }).then((function(t) {
        i.default.info("获取用户位置", t), o.default.allToBaidu(t.longitude, t.latitude).then((function(t) {
          var a;
          return s.setData((e(a = {}, "signConfig[".concat(n, "].location.longitude"), t.x), e(a, "signConfig[".concat(n, "].location.latitude"), t.y), a))
        })), o.default.getAddressText(t.longitude, t.latitude).then((function(t) {
          return s.setData(e({}, "signConfig[".concat(n, "].location.address"), t))
        }))
      })).catch((function(t) {
        u.default.showInfo("定位取消"), i.default.error("定位取消", t)
      }))
    }, this.chooseLocation = function(t) {
      var n = s.data.popup.index;
      wx.chooseLocation().then((function(t) {
        i.default.info("地图选点", t), o.default.allToBaidu(t.longitude, t.latitude).then((function(t) {
          var a;
          return s.setData((e(a = {}, "signConfig[".concat(n, "].location.longitude"), t.x), e(a, "signConfig[".concat(n, "].location.latitude"), t.y), a))
        })), o.default.getAddressText(t.longitude, t.latitude).then((function(t) {
          return s.setData(e({}, "signConfig[".concat(n, "].location.address"), t))
        }))
      })).catch((function(t) {
        u.default.showInfo("定位取消"), i.default.error("定位取消", t)
      }))
    }, this.getToken = a(n().mark((function t() {
      var e;
      return n().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (!s.data.token) {
              t.next = 2;
              break
            }
            return t.abrupt("return", s.data.token);
          case 2:
            return t.next = 4, r.default.get(null, null);
          case 4:
            return e = t.sent, t.next = 7, e.getToken();
          case 7:
            return s.data.token = t.sent, t.abrupt("return", s.data.token);
          case 9:
          case "end":
            return t.stop()
        }
      }), t)
    }))), this.photo = function(t) {
      var o = s.data.popup.index;
      wx.chooseMedia({
        mediaType: ["image"],
        sizeType: ["original"],
        camera: "front",
        count: 1
      }).then(function() {
        var t = a(n().mark((function t(a) {
          return n().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                return t.t0 = wx, t.t1 = "https://pan-yz.chaoxing.com/upload?_token=", t.next = 4, s.getToken();
              case 4:
                t.t2 = t.sent, t.t3 = t.t1.concat.call(t.t1, t.t2), t.t4 = a.tempFiles[0].tempFilePath, t.t5 = {
                  puid: s.data.userinfo.puid
                }, t.t6 = function(t) {
                  var n = JSON.parse(t.data);
                  i.default.info("上传图片", n), s.setData(e({}, "signConfig[".concat(o, "].objectId"), n.objectId))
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
          }), t)
        })));
        return function(e) {
          return t.apply(this, arguments)
        }
      }()).catch((function(t) {
        return u.default.showInfo("用户取消拍摄")
      }))
    }, this.input = function(t) {
      var n = t.currentTarget.dataset.input;
      s.setData(e({}, n, t.detail.value))
    }, this.save = function() {
      var e = a(n().mark((function e(a) {
        var o, i;
        return n().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return o = s.data.courses.map((function(e, n) {
                return t(t({}, e), s.data.signConfig[n])
              })).filter((function(t) {
                var e;
                return (null === (e = t.location) || void 0 === e ? void 0 : e.longitude) || t.objectId
              })), console.info("保存的配置", o), e.next = 4, r.default.getUserInfo(null, null);
            case 4:
              i = e.sent, u.default.setStorage("course.sign.config-".concat(i.username), o);
            case 6:
            case "end":
              return e.stop()
          }
        }), e)
      })));
      return function(t) {
        return e.apply(this, arguments)
      }
    }()
  }
});