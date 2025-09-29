require("../../../../@babel/runtime/helpers/Objectentries");
var e, t = require("../../../../@babel/runtime/helpers/toConsumableArray"),
  r = require("../../../../@babel/runtime/helpers/slicedToArray"),
  a = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  n = require("../../../../@babel/runtime/helpers/asyncToGenerator"),
  s = d(require("../../DD3251A6C94C4F2FBB5439A1DDA73CA3.js")),
  o = (d(require("../../34B48ED5C94C4F2F52D2E6D26C973CA3.js")), d(require("../../6E626963C94C4F2F080401645AD73CA3.js"))),
  u = d(require("../../88D00481C94C4F2FEEB66C86E7C73CA3.js")),
  i = d(require("../../221C88D1C94C4F2F447AE0D6ADB73CA3.js")),
  c = d(require("../../../../799FD964C94C4F2F1FF9B16320583CA3.js")),
  l = d(require("../../../../B6603B40C94C4F2FD0065347BF283CA3.js"));

function d(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var f = (0, s.default)(),
  h = null,
  m = {},
  g = null;
Page({
  data: {
    courses: [],
    search: {
      courses: [],
      query: ""
    },
    batch: {
      flag: !1,
      courses: []
    },
    adId: f.advertise.custom,
    interstitialId: f.advertise.interstitial,
    watermark: (null === (e = u.default.users[0]) || void 0 === e ? void 0 : e.username) || ""
  },
  onShow: function() {
    this.setData({
      vip: o.default.getVipState(m.username),
      "batch.flag": c.default.getStorage("batch-flag", !1),
      "batch.courses": c.default.getStorage("batch-course", [])
    })
  },
  onLoad: function(e) {
    var t = this;
    return n(a().mark((function e() {
      var r;
      return a().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, u.default.get(t.options.username, t.options.password);
          case 2:
            return h = e.sent, e.next = 5, u.default.getUserInfo(t.options.username, t.options.password);
          case 5:
            m = e.sent, t.setData({
              courses: c.default.getStorage("course.list-".concat(m.username), [])
            }, (function() {
              t.data.courses.length ? t.setData({
                isLoad: !0
              }) : t.load()
            })), t.data.interstitialId && "release" == c.default.info.miniProgram.envVersion && ((r = wx.createInterstitialAd({
              adUnitId: t.data.interstitialId
            })).onError((function(e) {})), r.onError((function(e) {})), r.load(), r.show());
          case 8:
          case "end":
            return e.stop()
        }
      }), e)
    })))()
  },
  load: function() {
    var e, a, n = this;
    h ? (g = new i.default((null === (e = m.im) || void 0 === e ? void 0 : e.username) || "", (null === (a = m.im) || void 0 === a ? void 0 : a.password) || ""), Promise.all([h.getCourse().then((function(e) {
      return e
    })).catch((function(e) {
      return c.default.showInfo(String(e)), []
    })), g.getCourse().then((function(e) {
      return e
    }))]).then((function(e) {
      var a = r(e, 2),
        s = a[0],
        o = a[1],
        u = [].concat(t(s), t(o.filter((function(e) {
          return !s.some((function(t) {
            return e.classId == t.classId && t.courseId == e.courseId
          }))
        }))));
      n.setData({
        courses: u
      }), c.default.setStorage("course.list-".concat(m.username), u), c.default.showInfo("获取课程成功")
    })).finally((function() {
      return n.setData({
        isLoad: !0
      })
    }))) : wx.redirectTo({
      url: "../login/login"
    })
  },
  onReady: function() {
    var e = this;
    this.search = function(t) {
      var r = t.detail.value;
      e.setData({
        "search.courses": function(e, t) {
          var r = ["courseName", "className", "teacherName", "folder"];
          if (!e || !t.length) return [];
          var a = new RegExp(e.split("").join(".*"), "i");
          return t.filter((function(e) {
            return r.some((function(t) {
              var r;
              return a.test(null === (r = e[t]) || void 0 === r ? void 0 : r.toString())
            }))
          }))
        }(r, e.data.courses),
        "search.query": r
      })
    }, this.to = function(t) {
      var a = t.currentTarget.dataset.item,
        n = Object.entries({
          username: e.options.username || m.username || m.phone || "",
          password: e.options.password || m.password || "",
          classId: a.classId,
          courseId: a.courseId,
          name: a.courseName || ""
        }).map((function(e) {
          var t = r(e, 2),
            a = t[0],
            n = t[1];
          return "".concat(a, "=").concat(n)
        })).join("&");
      wx.navigateTo({
        url: "../activity/activity?".concat(n)
      })
    }, this.batch = function(r) {
      var a, n = r.currentTarget.dataset.item,
        s = (null === (a = e.data.batch) || void 0 === a ? void 0 : a.courses) || [],
        o = [];
      e.data.batch.flag ? ((s = s.filter((function(t) {
        return e.data.courses.some((function(e) {
          return e.courseId == t.courseId && e.classId == t.classId
        }))
      }))).some((function(e) {
        return e.courseId == n.courseId && e.classId == n.classId
      })) ? (o = s.filter((function(e) {
        return e.courseId != n.courseId && e.classId != n.classId
      })), c.default.showInfo("取消聚合 ".concat(n.courseName))) : s.length >= 6 ? (o = s, c.default.showInfo("已达聚合数量限制")) : (o = [].concat(t(s), [n]), c.default.showInfo("聚合 ".concat(n.courseName))), e.setData({
        "batch.courses": o
      }, (function() {
        return c.default.setStorage("batch-course", o)
      }))) : c.default.showInfo("请先开启聚合课程")
    }, this.toBatch = function(t) {
      var a = e.data.batch.courses.filter((function(t) {
        return e.data.courses.some((function(e) {
          return e.courseId == t.courseId && e.classId == t.classId
        }))
      }));
      if (a.length < 2) c.default.showInfo("至少择聚合2门课程");
      else {
        var n = Object.entries({
          classIds: a.map((function(e) {
            return String(e.classId)
          })).join(","),
          courseIds: a.map((function(e) {
            return String(e.courseId)
          })).join(",")
        }).map((function(e) {
          var t = r(e, 2),
            a = t[0],
            n = t[1];
          return "".concat(a, "=").concat(n)
        })).join("&");
        wx.navigateTo({
          url: "../activity/batch?".concat(n)
        })
      }
    }
  },
  onShareAppMessage: function() {
    var e = Object.entries(this.options).map((function(e) {
      var t = r(e, 2),
        a = t[0],
        n = t[1];
      return "".concat(a, "=").concat(n)
    })).join("&");
    l.default.info("分享", e);
    var t = getCurrentPages(),
      a = t[t.length - 1];
    return {
      path: "/".concat(a.route, "?").concat(e),
      title: f.shareTitle,
      imageUrl: f.shareImage
    }
  },
  onPullDownRefresh: function() {
    var e = this;
    wx.showModal({
      title: "确认重新获取课程吗?",
      content: ""
    }).then((function(t) {
      t.confirm && e.load()
    }))
  }
});