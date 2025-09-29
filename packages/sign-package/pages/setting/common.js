var t = require("../../../../@babel/runtime/helpers/objectSpread2"),
  a = require("../../../../@babel/runtime/helpers/defineProperty"),
  e = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  o = require("../../../../@babel/runtime/helpers/asyncToGenerator"),
  n = s(require("../../DD3251A6C94C4F2FBB5439A1DDA73CA3.js")),
  i = s(require("../../34B48ED5C94C4F2F52D2E6D26C973CA3.js")),
  c = s(require("../../6E626963C94C4F2F080401645AD73CA3.js")),
  r = s(require("../../88D00481C94C4F2FEEB66C86E7C73CA3.js")),
  u = s(require("../../../../799FD964C94C4F2F1FF9B16320583CA3.js"));

function s(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}(0, n.default)();
Page({
  data: {
    tab: "location",
    max: 10,
    locations: [],
    objectIds: [],
    location: {},
    objectId: ""
  },
  onShow: function() {
    this.setData({
      locations: u.default.getStorage("app.sign.common.location", [{
        tag: "示例地址 - 1",
        longitude: 116.32963402885314,
        latitude: 40.009427676377044,
        address: "北京市海淀区双清路30号清华大学"
      }, {
        tag: "示例地址 - 2",
        longitude: 116.31722313582027,
        latitude: 39.99858465730868,
        address: "北京市海淀区颐和园路5号北京大学"
      }]),
      objectIds: u.default.getStorage("app.sign.common.objectId", [{
        tag: "示例照片",
        content: "c6a3ab9dc92648e712265a0724d30d38"
      }]),
      vip: c.default.getVipState()
    })
  },
  onLoad: function(t) {
    var a = this;
    return o(e().mark((function t() {
      var o;
      return e().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return t.next = 2, r.default.get(null, null);
          case 2:
            return o = t.sent, t.next = 5, o.getToken();
          case 5:
            a.data.token = t.sent;
          case 6:
          case "end":
            return t.stop()
        }
      }), t)
    })))()
  },
  onReady: function() {
    var n = this;
    this.tab = function(t) {
      n.setData({
        tab: t.detail.value
      })
    }, this.input = function(t) {
      n.setData(a({}, t.currentTarget.dataset.input, t.detail.value))
    }, this.chooseLocation = function(t) {
      wx.chooseLocation().then((function(t) {
        console.info("用户选择位置", t), i.default.allToBaidu(t.longitude, t.latitude).then((function(a) {
          return n.setData({
            "location.latitude": a.y,
            "location.longitude": a.x,
            "location.address": t.address + t.name
          })
        }))
      })).catch((function(t) {
        u.default.showInfo("取消位置选择"), console.error("取消位置选择", t)
      }))
    }, this.delete = function(t) {
      var a = t.currentTarget.dataset.item;
      "location" == n.data.tab && n.setData({
        locations: n.data.locations.filter((function(t) {
          return t.tag != a.tag
        }))
      }, (function() {
        return u.default.setStorage("app.sign.common.location", n.data.locations)
      })), "objectId" == n.data.tab && n.setData({
        objectIds: n.data.objectIds.filter((function(t) {
          return t.tag != a.tag
        }))
      }, (function() {
        return u.default.setStorage("app.sign.common.objectId", n.data.objectIds)
      }))
    }, this.addLocation = function(a) {
      n.data.location.tag && !n.data.locations.some((function(t) {
        return t.tag == n.data.location.tag
      })) ? n.data.location.longitude && n.data.location.latitude ? n.data.location.address ? n.setData({
        locations: n.data.locations.concat(t({}, n.data.location)),
        "location.tag": ""
      }, (function() {
        return u.default.setStorage("app.sign.common.location", n.data.locations)
      })) : u.default.showInfo("必须设置地址") : u.default.showInfo("必须设置经纬度坐标") : u.default.showInfo("必须设置不重复的标签")
    }, this.addPhoto = function() {
      var t = o(e().mark((function t(a) {
        var o;
        return e().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (n.data.objectId.tag && !n.data.objectIds.some((function(t) {
                  return t.tag == n.data.objectId.tag
                }))) {
                t.next = 3;
                break
              }
              return u.default.showInfo("必须设置不重复的标签"), t.abrupt("return");
            case 3:
              return t.next = 5, r.default.getUserInfo(null, null);
            case 5:
              o = t.sent, wx.chooseMedia({
                mediaType: ["image"],
                sizeType: ["compressed"],
                count: n.data.max - n.data.objectIds.length
              }).then((function(t) {
                console.info("选中图片", t), t.tempFiles.forEach((function(t, a) {
                  return wx.uploadFile({
                    url: "https://pan-yz.chaoxing.com/upload?_token=".concat(n.data.token),
                    filePath: t.tempFilePath,
                    name: "file",
                    formData: {
                      puid: o.puid
                    },
                    success: function(t) {
                      var e = JSON.parse(t.data);
                      console.info("图片上传结果", e), u.default.showInfo("success" == e.msg ? "图片上传成功" : e.msg), n.setData({
                        objectIds: n.data.objectIds.concat({
                          content: e.objectId,
                          tag: a ? "".concat(n.data.objectId.tag, "（").concat(a + 1, "）") : n.data.objectId.tag
                        })
                      }, (function() {
                        return u.default.setStorage("app.sign.common.objectId", n.data.objectIds)
                      }))
                    }
                  })
                }))
              }));
            case 7:
            case "end":
              return t.stop()
          }
        }), t)
      })));
      return function(a) {
        return t.apply(this, arguments)
      }
    }()
  }
});