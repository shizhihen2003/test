var t, e = require("../../../../@babel/runtime/helpers/objectSpread2"),
  a = require("../../../../@babel/runtime/helpers/toConsumableArray"),
  n = require("../../../../@babel/runtime/helpers/defineProperty"),
  r = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  o = require("../../../../@babel/runtime/helpers/asyncToGenerator"),
  i = f(require("../../34B48ED5C94C4F2F52D2E6D26C973CA3.js")),
  s = f(require("../../6E626963C94C4F2F080401645AD73CA3.js")),
  c = f(require("../../DD3251A6C94C4F2FBB5439A1DDA73CA3.js")),
  u = f(require("../../88D00481C94C4F2FEEB66C86E7C73CA3.js")),
  d = (f(require("../../221C88D1C94C4F2F447AE0D6ADB73CA3.js")), f(require("../../../../799FD964C94C4F2F1FF9B16320583CA3.js"))),
  l = f(require("../../../../B6603B40C94C4F2FD0065347BF283CA3.js"));

function f(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
var h = (0, c.default)(),
  p = null,
  g = {};
Page({
  data: {
    types: ["拍照学习", "普通学习", "二维码学习", "手势学习", "位置学习"],
    adId: h.advertise.custom,
    watermark: (null === (t = u.default.users[0]) || void 0 === t ? void 0 : t.username) || "",
    location: {},
    srcList: [],
    fileList: [],
    roster: [],
    accounts: [],
    checked: []
  },
  onLoad: function(t) {
    var e = this;
    return o(r().mark((function a() {
      return r().wrap((function(a) {
        for (;;) switch (a.prev = a.next) {
          case 0:
            return a.next = 2, u.default.get(t.username, t.password);
          case 2:
            return p = a.sent, a.next = 5, u.default.getUserInfo(t.username, t.password);
          case 5:
            return g = a.sent, a.t0 = e, a.t1 = s.default.getVipState(g.username), a.t2 = u.default.users, a.t3 = e.data.checked.length ? e.data.checked : [g], a.next = 12, p.getToken();
          case 12:
            return a.t4 = a.sent, a.next = 15, p.getGroupActiveInfo(t.activeId);
          case 15:
            a.t5 = a.sent, a.t6 = d.default.getStorage("app.sign.common.location", []), a.t7 = d.default.getStorage("app.sign.common.objectId", []), a.t8 = {
              vip: a.t1,
              accounts: a.t2,
              checked: a.t3,
              token: a.t4,
              info: a.t5,
              locations: a.t6,
              objectIds: a.t7
            }, a.t0.setData.call(a.t0, a.t8);
          case 20:
          case "end":
            return a.stop()
        }
      }), a)
    })))()
  },
  onReady: function() {
    var t = this;
    this.check = function(e) {
      var a = e.currentTarget.dataset.item;
      t.data.checked.some((function(t) {
        return t.username == a.username
      })) ? t.setData({
        checked: t.data.checked.filter((function(t) {
          return t.username != a.username
        }))
      }) : t.setData({
        checked: t.data.checked.concat([a])
      })
    }, this.toVIP = function(t) {
      wx.redirectTo({
        url: "../../pages/vip/vip"
      })
    }, this.input = function(e) {
      t.setData(n({}, e.currentTarget.dataset.input, e.detail.value))
    }, this.commonLocation = function(e) {
      var a = e.currentTarget.dataset.item;
      console.info("使用常用位置", a), t.setData({
        location: a
      })
    }, this.commonPhoto = function(e) {
      var a = e.currentTarget.dataset.item;
      console.info("使用常用照片", a), t.setData({
        srcList: t.data.srcList.concat(a.content),
        fileList: t.data.fileList.concat([{
          type: "image",
          status: "done",
          url: "https://p.cldisk.com/star3/origin/".concat(a.content, ".jpg")
        }]).slice(-t.data.checked.length)
      })
    }
  },
  getSignRoster: function(t) {
    var e = this;
    return o(r().mark((function a() {
      var n, o;
      return r().wrap((function(a) {
        for (;;) switch (a.prev = a.next) {
          case 0:
            if (!e.data.vip || e.data.night) {
              a.next = 19;
              break
            }
            return a.t0 = e, a.next = 4, p.getSignRoster(t);
          case 4:
            if (a.t3 = n = a.sent, a.t2 = null === a.t3, a.t2) {
              a.next = 8;
              break
            }
            a.t2 = void 0 === n;
          case 8:
            if (!a.t2) {
              a.next = 12;
              break
            }
            a.t4 = void 0, a.next = 13;
            break;
          case 12:
            a.t4 = null === (o = n.data) || void 0 === o ? void 0 : o.signList;
          case 13:
            if (a.t1 = a.t4, a.t1) {
              a.next = 16;
              break
            }
            a.t1 = [];
          case 16:
            a.t5 = a.t1, a.t6 = {
              roster: a.t5
            }, a.t0.setData.call(a.t0, a.t6);
          case 19:
          case "end":
            return a.stop()
        }
      }), a)
    })))()
  },
  auto: function() {
    var t = this;
    return o(r().mark((function e() {
      var a, n, o, i, s, c, u, l;
      return r().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (a = function(e) {
                t.setData({
                  autoGetCD: e || 8
                }, (function() {
                  var e = setInterval((function() {
                    t.setData({
                      autoGetCD: t.data.autoGetCD ? t.data.autoGetCD - 1 : 0
                    }), t.data.autoGetCD || clearInterval(e)
                  }), 1e3)
                }))
              }, n = function() {
                return t.data.vip || d.default.showInfo("您还不是会员用户"), t.data.vip
              }, !(0 <= (o = (new Date).getHours()) && o < 6)) {
              e.next = 6;
              break
            }
            return d.default.showInfo("凌晨 0:00 - 5:59 不支持使用进阶功能"), e.abrupt("return");
          case 6:
            if (![0, 1].some((function(e) {
                return e == t.data.info.otherId
              }))) {
              e.next = 14;
              break
            }
            if (n()) {
              e.next = 9;
              break
            }
            return e.abrupt("return");
          case 9:
            return i = t.data.checked.length, s = t.data.roster.filter((function(t) {
              return Boolean(t.content)
            })), c = function() {
              t.data.checked.forEach((function() {
                var e = s[Math.floor(s.length * Math.random())];
                d.default.showInfo("使用了".concat(e.name, "的照片")), t.setData({
                  fileList: t.data.fileList.concat([{
                    type: "image",
                    status: "done",
                    url: "https://p.cldisk.com/star3/origin/".concat(e.content, ".jpg")
                  }]).slice(-i),
                  srcList: t.data.srcList.concat([e.content]).slice(-i)
                })
              }))
            }, s.length ? c() : t.getSignRoster(t.options.activeId).then((function() {
              if (!(s = t.data.roster.filter((function(t) {
                  return Boolean(t.content)
                }))).length) return d.default.showInfo("还没有人签到，请15秒后再试"), void a(15);
              c()
            })), e.abrupt("return");
          case 14:
            if (4 != t.data.info.otherId) {
              e.next = 21;
              break
            }
            if (n()) {
              e.next = 17;
              break
            }
            return e.abrupt("return");
          case 17:
            return u = function() {
              var e = l[Math.floor(l.length * Math.random())];
              d.default.showInfo("使用了".concat(e.name, "的位置文本")), t.setData({
                "location.address": e.content
              })
            }, (l = t.data.roster.filter((function(t) {
              return Boolean(t.content)
            }))).length ? u() : t.getSignRoster(t.options.activeId).then((function() {
              if (!(l = t.data.roster.filter((function(t) {
                  return Boolean(t.content)
                }))).length) return d.default.showInfo("还没有人签到，等一会儿"), void a(15);
              u()
            })).finally(a), e.abrupt("return");
          case 21:
          case "end":
            return e.stop()
        }
      }), e)
    })))()
  },
  signin: function() {
    var t = this,
      e = "";
    this.data.checked.forEach(function() {
      var a = o(r().mark((function a(n, o) {
        var s, c, d;
        return r().wrap((function(a) {
          for (;;) switch (a.prev = a.next) {
            case 0:
              return a.next = 2, u.default.get(n.username, n.password);
            case 2:
              return s = a.sent, c = t.data.srcList[o % t.data.srcList.length] || "", a.next = 6, s.groupSign({
                activeId: t.options.activeId,
                objectId: c,
                longitude: t.data.location.longitude,
                latitude: t.data.location.latitude,
                address: t.data.location.address
              });
            case 6:
              d = a.sent, e += "".concat(n.name, " - ").concat(i.default.getResult(d), "\n"), t.setData({
                result: e
              });
            case 9:
            case "end":
              return a.stop()
          }
        }), a)
      })));
      return function(t, e) {
        return a.apply(this, arguments)
      }
    }())
  },
  handleAdd: function(t) {
    var r = this,
      o = t.detail.files,
      i = this.data.fileList;
    o.forEach((function(t) {
      r.setData({
        fileList: [].concat(a(i), [e(e({}, t), {}, {
          status: "loading"
        })])
      });
      var o = i.length;
      wx.uploadFile({
        url: "https://pan-yz.chaoxing.com/upload?_token=".concat(r.data.token),
        filePath: t.url,
        name: "file",
        formData: {
          puid: g.puid
        },
        success: function(t) {
          var e, a = JSON.parse(t.data);
          l.default.info("图片上传结果", a), d.default.showInfo("success" == a.msg ? "图片上传成功" : a.msg), r.setData((n(e = {}, "fileList[".concat(o, "].status"), "done"), n(e, "srcList[".concat(o, "]"), a.objectId), e))
        }
      }).onProgressUpdate((function(t) {
        return r.setData(n({}, "fileList[".concat(o, "].percent"), Math.floor(.99 * t.progress)))
      }))
    })), this.handleRemove = function(t) {
      var e = t.detail.index;
      r.data.fileList.splice(e, 1), r.data.srcList.splice(e, 1), r.setData({
        fileList: r.data.fileList,
        srcList: r.data.srcList
      })
    }
  },
  chooseLocation: function() {
    var t = this;
    wx.chooseLocation().then((function(e) {
      l.default.info("用户选择位置", e), i.default.allToBaidu(e.longitude, e.latitude).then((function(a) {
        return t.setData({
          "location.latitude": a.y,
          "location.longitude": a.x,
          "location.address": e.name + e.address
        })
      }))
    })).catch((function(t) {
      d.default.showInfo("取消位置选择"), l.default.error("取消位置选择", t)
    }))
  }
});