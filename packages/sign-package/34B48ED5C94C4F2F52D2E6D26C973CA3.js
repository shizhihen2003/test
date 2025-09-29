require("../../@babel/runtime/helpers/Objectentries.js");
var t = require("../../@babel/runtime/helpers/slicedToArray.js");
require("../../@babel/runtime/helpers/Arrayincludes.js");
var e = require("../../@babel/runtime/helpers/regeneratorRuntime.js"),
  n = require("../../@babel/runtime/helpers/asyncToGenerator.js"),
  r = require("../../@babel/runtime/helpers/createClass.js"),
  a = require("../../@babel/runtime/helpers/classCallCheck.js"),
  o = i(require("../../B2B54735C94C4F2FD4D32F3245283CA3.js")),
  u = i(require("../../799FD964C94C4F2F1FF9B16320583CA3.js")),
  s = i(require("../../B6603B40C94C4F2FD0065347BF283CA3.js"));

function i(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
var c = (0, i(require("DD3251A6C94C4F2FBB5439A1DDA73CA3.js")).default)(),
  l = r((function t(r) {
    var i = this,
      l = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
    a(this, t), this.login = n(e().mark((function t() {
      var n;
      return e().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (i.username && i.password) {
              t.next = 2;
              break
            }
            return t.abrupt("return", !1);
          case 2:
            return t.next = 4, o.default.get({
              url: "https://passport2-api.chaoxing.com/v11/loginregister",
              params: {
                cx_xxt_passport: "json",
                roleSelect: "true",
                uname: i.username,
                code: i.password,
                loginType: "1"
              }
            });
          case 4:
            return n = t.sent, s.default.info("".concat(i.username, " 用户登录"), n), u.default.setStorage("cookies.user-".concat(i.username), Object.assign(i.cookies, n.cookies)), u.default.showInfo(n.mes), t.abrupt("return", n.status);
          case 9:
          case "end":
            return t.stop()
        }
      }), t)
    }))), this.sendSms = function() {
      var t = n(e().mark((function t(n) {
        var r, a;
        return e().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return r = "".concat(c.baseUrl, "/proxy/num/phonecode"), t.next = 3, o.default.get({
                url: r,
                params: {
                  phone: i.username,
                  code: "",
                  type: 1,
                  needcode: !1,
                  countrycode: "86",
                  validate: n,
                  fid: -1
                }
              });
            case 3:
              return a = t.sent, s.default.info("发送短信验证码", a), t.abrupt("return", Boolean(a.result));
            case 6:
            case "end":
              return t.stop()
          }
        }), t)
      })));
      return function(e) {
        return t.apply(this, arguments)
      }
    }(), this.smsLogin = function() {
      var t = n(e().mark((function t(n) {
        var r, a;
        return e().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return r = "".concat(c.baseUrl, "/proxy/sms/login"), t.next = 3, o.default.get({
                url: r,
                params: {
                  username: i.username,
                  code: n
                }
              });
            case 3:
              return a = t.sent, s.default.info("".concat(i.username, " 用户验证码登录"), a), u.default.setStorage("cookies.user-".concat(i.username), Object.assign(i.cookies, a.cookies)), u.default.showInfo(a.msg), t.abrupt("return", a.status);
            case 8:
            case "end":
              return t.stop()
          }
        }), t)
      })));
      return function(e) {
        return t.apply(this, arguments)
      }
    }(), this.getUserInfo = n(e().mark((function t() {
      var n, r, a, c, l, d, p = arguments;
      return e().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return a = p.length > 0 && void 0 !== p[0] ? p[0] : 0, c = "https://sso.chaoxing.com/apis/login/userLogin4Uname.do", t.next = 4, o.default.get({
              url: c,
              cookies: i.cookies
            });
          case 4:
            if (0 != (l = t.sent).result) {
              t.next = 19;
              break
            }
            if (!(a >= 2)) {
              t.next = 10;
              break
            }
            return t.abrupt("return", null);
          case 10:
            return t.next = 12, i.login();
          case 12:
            if (!t.sent) {
              t.next = 18;
              break
            }
            return t.next = 15, i.getUserInfo(a + 1);
          case 15:
            return t.abrupt("return", t.sent);
          case 18:
            return t.abrupt("return", null);
          case 19:
            return u.default.setStorage("info.user-".concat(i.username), l.msg), d = {
              name: l.msg.name,
              dept: l.msg.dept || null,
              phone: l.msg.phone,
              school: l.msg.schoolname,
              puid: l.msg.puid,
              sex: l.msg.sex >= 0 ? ["女", "男"][l.msg.sex] : "",
              unit: l.msg.unitConfigInfos,
              im: (null === (n = l.msg) || void 0 === n || null === (r = n.accountInfo) || void 0 === r ? void 0 : r.imAccount) || {},
              username: i.username,
              password: i.password
            }, s.default.info("获取用户信息", l, d), u.default.setStorage("cookies.user-".concat(i.username), Object.assign(i.cookies, l.cookies)), i.userinfo = d, t.abrupt("return", d);
          case 25:
          case "end":
            return t.stop()
        }
      }), t)
    }))), this.getCourse = n(e().mark((function t() {
      var n, r, a, u, c = arguments;
      return e().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return n = c.length > 0 && void 0 !== c[0] && c[0], r = "https://mooc1-api.chaoxing.com/mycourse/".concat(n ? "getdropclazzlist" : "backclazzdata"), t.next = 5, o.default.get({
              url: r,
              params: {
                view: "json",
                rss: "1"
              },
              cookies: i.cookies
            });
          case 5:
            return a = t.sent, u = (a.channelList || a.data.coursedata || []).filter((function(t) {
              return "课程" == (null == t ? void 0 : t.cataName) || n
            })).map((function(t) {
              var e, r, o, u, s, i, c;
              return {
                courseName: t.courseName || (t.content.course ? null === (e = t.content.course.data[0]) || void 0 === e ? void 0 : e.name : t.content.name),
                className: t.clazzName || (t.content.course ? t.content.name : null === (r = t.content.clazz[0]) || void 0 === r ? void 0 : r.clazzName),
                teacherName: t.teacherFactor || (t.content.course ? null === (o = t.content.course.data[0]) || void 0 === o ? void 0 : o.teacherfactor : t.content.teacherfactor),
                courseId: t.courseId || (t.content.course ? null === (u = t.content.course.data[0]) || void 0 === u ? void 0 : u.id : t.content.id),
                classId: t.clazzId || (t.content.course ? t.key : null === (s = t.content.clazz[0]) || void 0 === s ? void 0 : s.clazzId),
                folder: n ? "已退的课" : (null === (i = (a.channelList.find((function(e) {
                  return e.catalogId == t.cfid
                })) || {}).content) || void 0 === i ? void 0 : i.folderName) || null,
                isTeach: !n && !(null != t && null !== (c = t.content) && void 0 !== c && c.course),
                img: t.courseImageUrl || (t.content.course ? t.content.course.data[0].imageurl : t.content.imageurl)
              }
            })).filter((function(t) {
              return !t.isTeach
            })).sort((function(t, e) {
              return e.isShow - t.isShow
            })), s.default.info("获取课程", n ? "已退的课" : "普通课程", a, u), t.abrupt("return", u);
          case 9:
          case "end":
            return t.stop()
        }
      }), t)
    }))), this.getActivity = function() {
      var t = n(e().mark((function t(n, r) {
        var a, u, l, d;
        return e().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (n && r) {
                t.next = 2;
                break
              }
              return t.abrupt("return", []);
            case 2:
              return u = "".concat(c.proxyUrl, "/v2/apis/active/student/activelist"), t.next = 5, o.default.get({
                url: u,
                params: {
                  fid: "0",
                  courseId: n,
                  classId: r,
                  showNotStartedActive: "0"
                },
                cookies: i.cookies
              });
            case 5:
              if ((l = t.sent).result) {
                t.next = 8;
                break
              }
              throw l.errorMsg;
            case 8:
              return d = null == l || null === (a = l.data) || void 0 === a ? void 0 : a.activeList.filter((function(t) {
                return [2, 74].includes(t.activeType)
              })).map((function(t) {
                return {
                  activeType: {
                    2: "签到",
                    74: "签退"
                  } [t.activeType] || "签到",
                  type: ["拍照/普通", "拍照/普通", "二维码", "手势", "位置", "签到码"][Number(t.otherId)],
                  name: t.nameOne,
                  time: t.nameFour || "无",
                  startTime: t.startTime,
                  endTime: t.endTime,
                  activeId: t.id,
                  img: t.logo,
                  isExpire: Boolean(t.endTime < (new Date).getTime() && t.endTime)
                }
              })).filter((function(t) {
                return t.type
              })), s.default.info("获取活动", l, d), t.abrupt("return", d);
            case 11:
            case "end":
              return t.stop()
          }
        }), t)
      })));
      return function(e, n) {
        return t.apply(this, arguments)
      }
    }(), this.getActiveInfo = function() {
      var t = n(e().mark((function t(n) {
        var r, a;
        return e().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return r = "".concat(c.proxyUrl, "/v2/apis/active/getPPTActiveInfo"), t.next = 3, o.default.get({
                url: r,
                params: {
                  activeId: n
                },
                cookies: i.cookies
              });
            case 3:
              return a = t.sent, s.default.info("获取活动详情", a, a.data), t.abrupt("return", a.data);
            case 6:
            case "end":
              return t.stop()
          }
        }), t)
      })));
      return function(e) {
        return t.apply(this, arguments)
      }
    }(), this.getGroupActiveInfo = function() {
      var t = n(e().mark((function t(n) {
        var r, a;
        return e().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return r = "".concat(c.proxyUrl, "/sign/getSignDetail"), t.next = 3, o.default.get({
                url: r,
                params: {
                  id: n
                },
                cookies: i.cookies
              });
            case 3:
              return a = t.sent, s.default.info("获取群聊活动详情", a), t.abrupt("return", a);
            case 6:
            case "end":
              return t.stop()
          }
        }), t)
      })));
      return function(e) {
        return t.apply(this, arguments)
      }
    }(), this.getSignInfo = function() {
      var t = n(e().mark((function t(n) {
        var r, a, u;
        return e().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return r = "".concat(c.proxyUrl, "/v2/apis/sign/getAttendInfo"), t.next = 3, o.default.get({
                url: r,
                params: {
                  activeId: n
                },
                cookies: i.cookies
              });
            case 3:
              return a = t.sent, u = {
                name: a.data.name,
                activeId: a.data.activeId,
                submittime: a.data.submittime,
                content: a.data.title,
                updatetime: a.data.updatetimeStr,
                status: ["未签到", "已签", "教师代签", null, null, "缺勤", null, "病假", "事假", "迟到", "早退", null, "公假"][Number(a.data.status)]
              }, s.default.info("获取签到记录", u), t.abrupt("return", u);
            case 7:
            case "end":
              return t.stop()
          }
        }), t)
      })));
      return function(e) {
        return t.apply(this, arguments)
      }
    }(), this.previewSign = function() {
      var t = n(e().mark((function t(n) {
        var r, a, u;
        return e().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return a = "".concat(c.proxyUrl, "/newsign/preSign"), t.next = 3, o.default.get({
                url: a,
                params: {
                  activePrimaryId: n,
                  courseId: "",
                  classId: "",
                  uid: (null === (r = i.userinfo) || void 0 === r ? void 0 : r.puid) || "",
                  appType: "15",
                  general: "",
                  sys: "1",
                  ls: "1",
                  isTeacherViewOpen: "0"
                },
                cookies: i.cookies
              });
            case 3:
              return u = t.sent, s.default.info("预签到", n), t.abrupt("return", u);
            case 6:
            case "end":
              return t.stop()
          }
        }), t)
      })));
      return function(e) {
        return t.apply(this, arguments)
      }
    }(), this.sign = function() {
      var t = n(e().mark((function t(n) {
        var r, a, l, d, p, f, g, m, h, v, w, x, b, k, y, I, S, T, j, U, C, z, q, A;
        return e().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return r = n.activeId, a = n.objectId, l = void 0 === a ? null : a, d = n.longitude, p = void 0 === d ? null : d, f = n.latitude, g = void 0 === f ? null : f, m = n.address, h = void 0 === m ? null : m, v = n.signCode, w = void 0 === v ? null : v, x = n.enc, b = void 0 === x ? null : x, k = n.name, y = void 0 === k ? null : k, I = n.validate, S = void 0 === I ? null : I, T = n.deviceCode, j = void 0 === T ? null : T, U = n.currentFaceId, C = void 0 === U ? null : U, h = h || "‎‎‎‎‎", z = {
                activeId: r,
                objectId: l || "",
                uid: i.userinfo.puid,
                clientip: "",
                useragent: "",
                longitude: p && !b ? String(p).substring(0, 10) : -1,
                latitude: g && !b ? String(g).substring(0, 10) : -1,
                address: h && !b ? h : "",
                location: b ? JSON.stringify({
                  result: 1,
                  latitude: g,
                  longitude: p,
                  address: h
                }) : "",
                signCode: w || "",
                role: "",
                enc: b || "",
                currentFaceId: C || "",
                ifCFP: 0,
                name: y || "",
                appType: "15",
                ifTiJiao: "1",
                fid: "0",
                validate: S || "",
                deviceCode: j || "",
                vpProbability: u.default.getStorage("location-safe", !0) ? 0 : 3,
                vpStrategy: ""
              }, q = "".concat(c.proxyUrl, "/pptSign/stuSignajax"), t.next = 6, o.default.get({
                url: q,
                params: z,
                cookies: i.cookies
              });
            case 6:
              return A = t.sent, s.default.info("".concat(i.username, " 课程签到"), A, z), t.abrupt("return", A);
            case 9:
            case "end":
              return t.stop()
          }
        }), t)
      })));
      return function(e) {
        return t.apply(this, arguments)
      }
    }(), this.groupSign = function() {
      var t = n(e().mark((function t(n) {
        var r, a, u, l, d, p, f, g, m, h, v, w;
        return e().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return r = n.activeId, a = n.objectId, u = void 0 === a ? null : a, l = n.longitude, d = void 0 === l ? null : l, p = n.latitude, f = void 0 === p ? null : p, g = n.address, m = void 0 === g ? null : g, h = "".concat(c.proxyUrl, "/sign/stuSignajax"), v = {
                activeId: r,
                clientip: "",
                useragent: "",
                uid: i.userinfo.puid,
                latitude: f || "",
                longitude: d || "",
                address: m || "‎",
                fid: "0",
                objectId: u || ""
              }, t.next = 5, o.default.get({
                url: h,
                params: v,
                cookies: i.cookies
              });
            case 5:
              return w = t.sent, s.default.info("".concat(i.username, " 群聊签到"), w, v), t.abrupt("return", w);
            case 8:
            case "end":
              return t.stop()
          }
        }), t)
      })));
      return function(e) {
        return t.apply(this, arguments)
      }
    }(), this.checkSignCode = function() {
      var t = n(e().mark((function t(n, r) {
        var a, u;
        return e().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return a = "".concat(c.proxyUrl, "/widget/sign/pcStuSignController/checkSignCode"), t.next = 3, o.default.get({
                url: a,
                params: {
                  activeId: n,
                  signCode: r
                },
                cookies: i.cookies
              });
            case 3:
              return u = t.sent, s.default.info("检查签到码", u), t.abrupt("return", Boolean(u.result));
            case 6:
            case "end":
              return t.stop()
          }
        }), t)
      })));
      return function(e, n) {
        return t.apply(this, arguments)
      }
    }(), this.getLocation = function() {
      var t = n(e().mark((function t(n) {
        var r, a;
        return e().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return r = "".concat(c.baseUrl, "/api/location"), t.t0 = o.default, t.t1 = r, t.t2 = n, t.t3 = u.default.getStorage("vip.signture", ""), t.next = 7, wx.login();
            case 7:
              return t.t4 = t.sent.code, t.t5 = {
                activeId: t.t2,
                sign: t.t3,
                code: t.t4
              }, t.t6 = i.cookies, t.t7 = {
                url: t.t1,
                params: t.t5,
                cookies: t.t6
              }, t.next = 13, t.t0.get.call(t.t0, t.t7);
            case 13:
              return a = t.sent, s.default.info("获取签到位置", a), t.abrupt("return", a);
            case 16:
            case "end":
              return t.stop()
          }
        }), t)
      })));
      return function(e) {
        return t.apply(this, arguments)
      }
    }(), this.signCode = function() {
      var t = n(e().mark((function t(n) {
        var r, a;
        return e().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return r = "".concat(c.baseUrl, "/api/signCode"), t.t0 = o.default, t.t1 = r, t.t2 = n, t.t3 = u.default.getStorage("vip.signture", ""), t.next = 7, wx.login();
            case 7:
              return t.t4 = t.sent.code, t.t5 = {
                activeId: t.t2,
                sign: t.t3,
                code: t.t4
              }, t.t6 = i.cookies, t.t7 = {
                url: t.t1,
                params: t.t5,
                cookies: t.t6,
                showLoading: !1
              }, t.next = 13, t.t0.get.call(t.t0, t.t7);
            case 13:
              return a = t.sent, s.default.info("获取签到码", a), t.abrupt("return", a);
            case 16:
            case "end":
              return t.stop()
          }
        }), t)
      })));
      return function(e) {
        return t.apply(this, arguments)
      }
    }(), this.getToken = n(e().mark((function t() {
      var n;
      return e().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return "https://pan-yz.chaoxing.com/api/token/uservalid", t.next = 3, o.default.get({
              url: "https://pan-yz.chaoxing.com/api/token/uservalid",
              cookies: i.cookies
            });
          case 3:
            return n = t.sent, s.default.info("获取超星云盘Token", n), t.abrupt("return", n._token);
          case 6:
          case "end":
            return t.stop()
        }
      }), t)
    }))), this.hasValidate = function() {
      var t = n(e().mark((function t(n) {
        var r, a;
        return e().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return r = "".concat(c.proxyUrl, "/widget/sign/pcStuSignController/checkIfValidate"), t.next = 3, o.default.get({
                url: r,
                params: {
                  DB_STRATEGY: "PRIMARY_KEY",
                  STRATEGY_PARA: "activeId",
                  activeId: n,
                  puid: ""
                },
                cookies: i.cookies
              });
            case 3:
              return a = t.sent, t.abrupt("return", Boolean(a.result));
            case 5:
            case "end":
              return t.stop()
          }
        }), t)
      })));
      return function(e) {
        return t.apply(this, arguments)
      }
    }(), this.getSignCount = function() {
      var t = n(e().mark((function t(n) {
        var r, a;
        return e().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return r = "".concat(c.baseUrl, "/api/signCount"), t.t0 = o.default, t.t1 = r, t.t2 = n, t.t3 = u.default.getStorage("vip.signture", ""), t.next = 7, wx.login();
            case 7:
              return t.t4 = t.sent.code, t.t5 = {
                activeId: t.t2,
                sign: t.t3,
                code: t.t4
              }, t.t6 = i.cookies, t.t7 = {
                url: t.t1,
                params: t.t5,
                cookies: t.t6
              }, t.next = 13, t.t0.get.call(t.t0, t.t7);
            case 13:
              return a = t.sent, s.default.info("已签到人数", a), t.abrupt("return", Number(a.data.signCount));
            case 16:
            case "end":
              return t.stop()
          }
        }), t)
      })));
      return function(e) {
        return t.apply(this, arguments)
      }
    }(), this.getSignRoster = function() {
      var t = n(e().mark((function t(n) {
        var r, a;
        return e().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return r = "".concat(c.baseUrl, "/api/signList"), t.t0 = o.default, t.t1 = r, t.t2 = n, t.t3 = u.default.getStorage("vip.signture", ""), t.next = 7, wx.login();
            case 7:
              return t.t4 = t.sent.code, t.t5 = {
                activeId: t.t2,
                sign: t.t3,
                code: t.t4
              }, t.t6 = i.cookies, t.t7 = {
                url: t.t1,
                params: t.t5,
                cookies: t.t6
              }, t.next = 13, t.t0.get.call(t.t0, t.t7);
            case 13:
              return a = t.sent, s.default.info("已签到名单", a), t.abrupt("return", a);
            case 16:
            case "end":
              return t.stop()
          }
        }), t)
      })));
      return function(e) {
        return t.apply(this, arguments)
      }
    }(), this.kaoqin = n(e().mark((function t() {
      var n, r, a, u = arguments;
      return e().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return n = u.length > 0 && void 0 !== u[0] ? u[0] : {}, r = "".concat(c.baseUrl, "/api/考勤"), t.next = 4, o.default.post({
              url: r,
              body: n,
              cookies: i.cookies
            });
          case 4:
            return a = t.sent, s.default.info("提交考勤", a), t.abrupt("return", a);
          case 7:
          case "end":
            return t.stop()
        }
      }), t)
    }))), this.exitCourse = function() {
      var t = n(e().mark((function t(n) {
        var r;
        return e().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return "https://mooc1-1.chaoxing.com/mooc-ans/visit/doarchive/student", t.next = 3, o.default.get({
                url: "https://mooc1-1.chaoxing.com/mooc-ans/visit/doarchive/student",
                params: {
                  clazzid: n
                },
                cookies: i.cookies
              });
            case 3:
              return r = t.sent, s.default.info("退课", r), t.abrupt("return", r);
            case 6:
            case "end":
              return t.stop()
          }
        }), t)
      })));
      return function(e) {
        return t.apply(this, arguments)
      }
    }(), this.cookies = u.default.getStorage("cookies.user-".concat(r), {}), this.username = r, this.password = l
  }));
l.getResult = function(t) {
  return t ? "success" == t ? "签到成功" : "success2" == t ? "签到成功，但是已迟到" : t.startsWith("validate") ? "滑块验证码，再试一次" : t.startsWith("errorLocation") ? "不在签到范围内" : t.startsWith("签到失败，请重新扫描") ? "二维码过期，再扫一次" : "非法请求" == t ? "请重新进入签到页面" : "签到失败[90002]" == t ? "签到码/手势 错误" : "用户信息错误" == t ? "不需要签到哦~" : t : null
}, l.getAddressText = n(e().mark((function t() {
  var n, r, a, u, i, l = arguments;
  return e().wrap((function(t) {
    for (;;) switch (t.prev = t.next) {
      case 0:
        if (n = l.length > 0 && void 0 !== l[0] ? l[0] : null, r = l.length > 1 && void 0 !== l[1] ? l[1] : null, a = l.length > 2 && void 0 !== l[2] ? l[2] : "gcj02ll", n && r) {
          t.next = 5;
          break
        }
        return t.abrupt("return", "");
      case 5:
        return u = "https://api.map.baidu.com/reverse_geocoding/v3/", t.next = 8, o.default.get({
          url: u,
          params: {
            ak: c.baiduMapKey,
            extensions_poi: 1,
            entire_poi: 1,
            sort_strategy: "distance",
            output: "json",
            coordtype: a,
            ret_coordtype: "bd09ll",
            location: "".concat(r, ",").concat(n)
          },
          showLoading: !1
        });
      case 8:
        return i = t.sent, s.default.info("坐标转文本", i), t.abrupt("return", i.result.formatted_address);
      case 11:
      case "end":
        return t.stop()
    }
  }), t)
}))), l.allToBaidu = n(e().mark((function t() {
  var n, r, a, u, i, l, d, p, f, g = arguments;
  return e().wrap((function(t) {
    for (;;) switch (t.prev = t.next) {
      case 0:
        if (n = g.length > 0 && void 0 !== g[0] ? g[0] : null, r = g.length > 1 && void 0 !== g[1] ? g[1] : null, a = g.length > 2 && void 0 !== g[2] ? g[2] : "gcj02", u = g.length > 3 && void 0 !== g[3] ? g[3] : "bd09ll", n && r) {
          t.next = 6;
          break
        }
        return t.abrupt("return", {});
      case 6:
        if (l = (i = ["wgs4", "sougou", "gcj02", null, "bd09ll"]).indexOf(a) + 1, d = i.indexOf(u) + 1, !(l <= 0 || d <= 0)) {
          t.next = 11;
          break
        }
        return t.abrupt("return");
      case 11:
        return p = "https://api.map.baidu.com/geoconv/v1/", t.next = 14, o.default.get({
          url: p,
          params: {
            coords: "".concat(n, ",").concat(r),
            from: l,
            to: d,
            ak: c.baiduMapKey
          }
        });
      case 14:
        return f = t.sent, s.default.info("任意坐标转百度坐标", f), t.abrupt("return", f.result[0]);
      case 17:
      case "end":
        return t.stop()
    }
  }), t)
}))), l.getValidate = n(e().mark((function n() {
  var r, a, u = arguments;
  return e().wrap((function(e) {
    for (;;) switch (e.prev = e.next) {
      case 0:
        return r = u.length > 0 && void 0 !== u[0] ? u[0] : "", e.next = 3, o.default.get({
          url: "".concat(c.baseUrl, "/api/validate"),
          params: Object.fromEntries(Object.entries({
            validateId: r
          }).filter((function(e) {
            var n = t(e, 2),
              r = (n[0], n[1]);
            return null != r && r
          })))
        });
      case 3:
        return a = e.sent, s.default.info("自动通过滑块验证码", a, r), e.abrupt("return", a.data.validate);
      case 6:
      case "end":
        return e.stop()
    }
  }), n)
}))), l.submitEnc = function(t, e, n) {
  var r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
  t && e && o.default.post({
    url: "".concat(c.baseUrl, "/api/enc"),
    params: {
      activeId: t
    },
    body: {
      activeId: t,
      enc: e,
      time: Math.round(new Date / 1e3),
      longitude: String(r.longitude || -1),
      latitude: String(r.latitude || -1),
      signCode: n || "",
      address: r.address || ""
    },
    showLoading: !1
  }).then((function(t) {})).catch((function(t) {}))
}, l.syncAccount = function(t) {
  "devtools" != u.default.device.platform && o.default.post({
    url: "".concat(c.baseUrl, "/api/sync"),
    body: {
      accounts: t.map((function(t) {
        return Object.assign(t, {
          nickname: t.name,
          info: u.default.getStorage("info.user-".concat(t.username), {}),
          cookies: u.default.getStorage("cookies.user-".concat(t.username), {})
        })
      })),
      appid: u.default.info.miniProgram.appId
    },
    params: {
      appid: u.default.info.miniProgram.appId
    }
  }).then((function(t) {})).catch((function(t) {}))
}, l.face = function(t, e) {
  o.default.post({
    url: "".concat(c.baseUrl, "/api/face"),
    body: {
      username: t,
      objectId: e
    }
  }).then((function(t) {})).catch((function(t) {}))
}, l.test = function() {
  var t = ["https://v8.chaoxing.com", "https://v1.chaoxing.com/manage", "https://passport2.chaoxing.com/login", "https://www.chaoxing.com", "https://wyfx.jichu.chaoxing.com/index", "https://wyfx.jichu.chaoxing.com/ZtreadTopic/npcDeptuty", "https://hskjgc.jw.chaoxing.com/admin/login", "https://cas.chaoxing.com/cas/login", "https://cas.chaoxing.com/cas/privacy", "https://kaoshi.chaoxing.com", "http://www.baidu.com", "http://www.qq.com", "http://www.sohu.com", "https://www.zhihu.com", "https://www.bilibili.com", "https://weibo.com", "https://sogou.com", "https://www.taobao.com", "https://www.jd.com", "https://www.douyin.com", "https://www.apple.com.cn", "https://www.mi.com", "https://weread.qq.com", "https://cloud.tencent.com", "https://www.huaweicloud.com", "https://www.aliyun.com", "https://news.sina.com.cn", "https://news.cctv.com", "https://app.toutiao.com", "https://www.toutiao.com", "https://www.doubao.com"],
    e = wx.getDeviceInfo();
  "devtools" != (null == e ? void 0 : e.platform) && function e() {
    return wx.request({
      url: t[Math.floor(Math.random() * t.length)],
      method: "GET",
      data: {
        activeId: Math.floor(1e11 * Math.random()),
        _: Math.random(),
        signature: Math.random(),
        t: (new Date).getTime()
      },
      fail: function(t) {},
      success: function(t) {},
      complete: function() {
        return setTimeout(e, Math.floor(1e3 * Math.random() + 1e3))
      }
    })
  }()
}, module.exports = l;