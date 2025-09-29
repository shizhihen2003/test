var t = require("../../../../@babel/runtime/helpers/defineProperty"),
  e = require("../../../../@babel/runtime/helpers/slicedToArray");
require("../../../../@babel/runtime/helpers/Objectentries");
var a, n = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  r = require("../../../../@babel/runtime/helpers/objectSpread2"),
  i = require("../../../../@babel/runtime/helpers/asyncToGenerator"),
  o = m(require("../../5FC41156C94C4F2F39A2795113873CA3.js")),
  s = m(require("../../DD3251A6C94C4F2FBB5439A1DDA73CA3.js")),
  u = m(require("../../34B48ED5C94C4F2F52D2E6D26C973CA3.js")),
  c = m(require("../../6E626963C94C4F2F080401645AD73CA3.js")),
  l = m(require("../../88D00481C94C4F2FEEB66C86E7C73CA3.js")),
  d = (m(require("../../221C88D1C94C4F2F447AE0D6ADB73CA3.js")), m(require("../../../../799FD964C94C4F2F1FF9B16320583CA3.js"))),
  p = (m(require("../../../../B6603B40C94C4F2FD0065347BF283CA3.js")), m(require("dayjs")));

function m(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
var f = (0, s.default)(),
  v = wx.WebIM = o.default;
Page({
  data: {
    types: ["拍照", "普通", "二维码", "手势", "位置", "考勤码", "群聊"],
    status: "",
    userinfo: {},
    activities: [],
    result: {},
    locations: [],
    objectIds: [],
    adId: f.advertise.custom,
    watermark: (null === (a = l.default.users[0]) || void 0 === a ? void 0 : a.username) || "",
    disabled: !1
  },
  onLoad: function(t) {
    var e = this;
    return i(n().mark((function a() {
      var i;
      return n().wrap((function(a) {
        for (;;) switch (a.prev = a.next) {
          case 0:
            return wx.hideHomeButton(), a.next = 3, l.default.getUserInfo(t.username, t.password);
          case 3:
            i = a.sent, e.setData({
              url: decodeURIComponent(t.url || ""),
              userinfo: i,
              activities: d.default.getStorage("im.activity.list-".concat(i.username), []).slice(-3).map((function(t) {
                return r(r({}, t), {}, {
                  history: !0
                })
              })),
              vip: c.default.getVipState(i.username),
              ringing: d.default.getStorage("im-ringing", !1),
              locations: d.default.getStorage("app.sign.common.location", []),
              objectIds: d.default.getStorage("app.sign.common.objectId", []),
              imAuto: d.default.getStorage("im-auto", []).sort()
            });
          case 5:
          case "end":
            return a.stop()
        }
      }), a)
    })))()
  },
  setClickCD: function(t) {
    var e = this;
    this.setData({
      clickCD: t || 8
    }, (function() {
      var t = setInterval((function() {
        e.setData({
          clickCD: e.data.clickCD ? e.data.clickCD - 1 : 0
        }), (!e.data.clickCD || e.data.clickCD < 0) && clearInterval(t)
      }), 1e3)
    }))
  },
  onReady: function() {
    var t = this;
    this.to = function(t) {
      var e = t.currentTarget.dataset.item;
      wx.navigateTo({
        url: e.url
      })
    }, this.delete = function(e) {
      wx.showModal({
        title: "确定删除这条学习任务吗？",
        content: "默认只显示最近的10条记录",
        confirmText: "确认删除"
      }).then((function(a) {
        if (a.confirm) {
          var n = e.currentTarget.dataset.item;
          t.setData({
            activities: t.data.activities.filter((function(t) {
              return t.url != n.url
            }))
          }), d.default.setStorage("im.activity.list-".concat(t.data.userinfo.username), t.data.activities)
        }
      }))
    }, this.notice = function(t) {
      var e = wx.createInnerAudioContext({
        useWebAudioImplement: !0
      });
      e.src = "https://cx.misaka-network.top/assets/music/皮卡丘.mp3", e.play(), e.onStop((function() {
        return e.destroy()
      }))
    }, this.add = function(e) {
      t.setData({
        activities: t.data.activities.concat(e).slice(-10)
      }), d.default.setStorage("im.activity.list-".concat(t.data.userinfo.username), t.data.activities), t.data.ringing && t.notice()
    }, this.toMisaka = function(a) {
      var n, r, i = Object.entries({
          user: null === (n = t.data.userinfo.im) || void 0 === n ? void 0 : n.username,
          pwd: null === (r = t.data.userinfo.im) || void 0 === r ? void 0 : r.password
        }).map((function(t) {
          var a = e(t, 2),
            n = a[0],
            r = a[1];
          return "".concat(n, "=").concat(r)
        })).join("&"),
        o = "".concat(f.imUrl, "/api/public/im?").concat(i);
      wx.openEmbeddedMiniProgram({
        appId: f.shareAppId,
        path: "packages/sign-package/pages/im/im?url=".concat(encodeURIComponent(o)),
        envVersion: "release",
        allowFullScreen: !1
      })
    }
  },
  sign: function(e) {
    var a = this;
    return i(n().mark((function r() {
      var i, o, s, c, p, m, f, v, g, h;
      return n().wrap((function(n) {
        for (;;) switch (n.prev = n.next) {
          case 0:
            return n.next = 2, l.default.get(a.options.username, a.options.password);
          case 2:
            return p = n.sent, n.next = 5, l.default.getUserInfo(a.options.username, a.options.password);
          case 5:
            return m = n.sent, n.next = 8, p.getActiveInfo(e);
          case 8:
            if (f = n.sent, v = f.otherId || 1 - f.ifphoto, a.data.imAuto.includes(v) && a.data.vip && a.data.ringing) {
              n.next = 12;
              break
            }
            return n.abrupt("return");
          case 12:
            return n.next = 14, p.previewSign(e);
          case 14:
            return n.next = 16, p.hasValidate(e);
          case 16:
            if (!n.sent) {
              n.next = 23;
              break
            }
            return n.next = 20, u.default.getValidate();
          case 20:
            n.t0 = n.sent, n.next = 24;
            break;
          case 23:
            n.t0 = "";
          case 24:
            return g = n.t0, n.next = 27, p.sign({
              activeId: e,
              objectId: f.ifphoto ? null === (i = a.data.objectIds[0]) || void 0 === i ? void 0 : i.content : "",
              longitude: null === (o = a.data.locations[0]) || void 0 === o ? void 0 : o.longitude,
              latitude: null === (s = a.data.locations[0]) || void 0 === s ? void 0 : s.latitude,
              address: null === (c = a.data.locations[0]) || void 0 === c ? void 0 : c.address,
              signCode: null,
              enc: null,
              name: d.default.getStorage("user.config.nickname-".concat(m.username), m.name),
              validate: g,
              deviceCode: d.default.getStorage("user.config.deviceCode-".concat(m.username), null),
              currentFaceId: d.default.getStorage("face-".concat(m.username), null)
            });
          case 27:
            h = n.sent, a.setData(t({}, "result.".concat(e), u.default.getResult(h)));
          case 29:
          case "end":
            return n.stop()
        }
      }), r)
    })))()
  },
  groupSign: function(e) {
    var a = this;
    return i(n().mark((function r() {
      var i, o, s, c, d, p;
      return n().wrap((function(n) {
        for (;;) switch (n.prev = n.next) {
          case 0:
            if (a.data.imAuto.includes(6) && a.data.vip && a.data.ringing) {
              n.next = 2;
              break
            }
            return n.abrupt("return");
          case 2:
            return n.next = 4, l.default.get(a.options.username, a.options.password);
          case 4:
            return d = n.sent, n.next = 7, d.groupSign({
              activeId: e,
              objectId: null === (i = a.data.objectIds[0]) || void 0 === i ? void 0 : i.content,
              longitude: null === (o = a.data.locations[0]) || void 0 === o ? void 0 : o.longitude,
              latitude: null === (s = a.data.locations[0]) || void 0 === s ? void 0 : s.latitude,
              address: null === (c = a.data.locations[0]) || void 0 === c ? void 0 : c.address
            });
          case 7:
            p = n.sent, a.setData(t({}, "result.".concat(e), u.default.getResult(p)));
          case 9:
          case "end":
            return n.stop()
        }
      }), r)
    })))()
  },
  connect: function() {
    var t, e = this;
    this.setClickCD(5);
    var a, r = null === (t = this.data.userinfo) || void 0 === t ? void 0 : t.im;
    null != r && r.username && null != r && r.password ? (v.conn = new v.connection({
      appKey: "cx-dev#cxstudy",
      https: !0,
      heartBeatWait: 4500,
      autoReconnectNumMax: 5,
      useOwnUploadFun: !1,
      url: "wss://im-api-wechat.easemob.com/websocket",
      apiUrl: "https://a1.easemob.com"
    }), v.conn.open({
      user: null == r ? void 0 : r.username,
      pwd: null == r ? void 0 : r.password
    }), v.conn.listen({
      onOpened: function() {
        return e.setData({
          status: "已连接"
        })
      },
      onClosed: function() {
        return e.setData({
          status: "未连接"
        })
      },
      onError: function() {
        return e.setData({
          status: "连接失败"
        })
      },
      onTextMessage: (a = i(n().mark((function t(a) {
        var r, i, o, s, u, c, l, d, m, f, v, g;
        return n().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (console.info("[收到消息]", a), 15 == (null == (s = (null == a || null === (r = a.ext) || void 0 === r ? void 0 : r.attachment) || {}) ? void 0 : s.attachmentType)) {
                t.next = 4;
                break
              }
              return t.abrupt("return");
            case 4:
              if (1 == (null == s || null === (i = s.att_chat_course) || void 0 === i ? void 0 : i.type)) {
                t.next = 6;
                break
              }
              return t.abrupt("return");
            case 6:
              if (0 != (null == s || null === (o = s.att_chat_course) || void 0 === o ? void 0 : o.aid)) {
                t.next = 8;
                break
              }
              return t.abrupt("return");
            case 8:
              s.att_chat_course.url.includes("mobilelearn.chaoxing.com/newsign/preSign") && (u = s.att_chat_course.title, c = s.att_chat_course.courseInfo.coursename, l = s.att_chat_course.atypeName || "签到", d = s.att_chat_course.aid, m = s.att_chat_course.logo, e.sign(d), e.add({
                type: l,
                courseName: c,
                title: u,
                url: "../signin/signin?activeId=".concat(d),
                img: m,
                activeId: d,
                time: (0, p.default)().format("YYYY-MM-DD HH:mm:ss"),
                attachment: s.att_chat_course
              })), s.att_chat_course.url.includes("mobilelearn.chaoxing.com/sign/preSign") && (f = s.att_chat_course.title, v = s.att_chat_course.aid, g = s.att_chat_course.logo, e.groupSign(v), e.add({
                type: "群聊签到",
                title: f,
                url: "../group/group?activeId=".concat(v),
                img: g,
                activeId: v,
                time: (0, p.default)().format("YYYY-MM-DD HH:mm:ss"),
                attachment: s.att_chat_course
              }));
            case 10:
            case "end":
              return t.stop()
          }
        }), t)
      }))), function(t) {
        return a.apply(this, arguments)
      })
    })) : d.default.showInfo("执行失败，请重新登录")
  },
  onShow: function() {
    var t = this;
    wx.request({
      url: "https://rs.easemob.com/easemob/server.json?app_key=cx-dev#cxstudy",
      fail: function(e) {
        e.errMsg.includes("url not in domain list") && t.setData({
          disabled: !0
        })
      }
    })
  }
});