require("../../../../@babel/runtime/helpers/Objectentries");
var t, e = require("../../../../@babel/runtime/helpers/defineProperty"),
  a = require("../../../../@babel/runtime/helpers/toConsumableArray"),
  n = require("../../../../@babel/runtime/helpers/objectSpread2"),
  r = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  o = require("../../../../@babel/runtime/helpers/slicedToArray"),
  i = require("../../../../@babel/runtime/helpers/asyncToGenerator"),
  s = p(require("../../34B48ED5C94C4F2F52D2E6D26C973CA3.js")),
  c = p(require("../../6E626963C94C4F2F080401645AD73CA3.js")),
  u = p(require("../../DD3251A6C94C4F2FBB5439A1DDA73CA3.js")),
  d = p(require("../../88D00481C94C4F2FEEB66C86E7C73CA3.js")),
  f = p(require("../../../../799FD964C94C4F2F1FF9B16320583CA3.js")),
  l = p(require("../../../../B6603B40C94C4F2FD0065347BF283CA3.js"));

function p(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
var h = (0, u.default)(),
  g = null,
  v = {};
Page({
  data: {
    types: ["拍照学习", "普通学习", "二维码学习", "手势学习", "位置学习", "考勤码学习"],
    adId: h.advertise.custom,
    watermark: (null === (t = d.default.users[0]) || void 0 === t ? void 0 : t.username) || "",
    isApp: Boolean(f.default.info.miniapp),
    accounts: [],
    checked: [],
    fileList: [],
    srcList: [],
    location: {},
    info: {},
    locations: [],
    objectIds: [],
    roster: [],
    signCount: "正在获取",
    needVip: h.needVip,
    host: h.baseUrl,
    night: 0 <= (new Date).getHours() && (new Date).getHours() < 6,
    loading: !0,
    signCodeNotice: "学习码与手势学习的区别，请参考数字9键",
    locationSafe: f.default.getStorage("location-safe", !0)
  },
  onLoad: function(t) {
    var e = this;
    return i(r().mark((function a() {
      return r().wrap((function(a) {
        for (;;) switch (a.prev = a.next) {
          case 0:
            return l.default.info("签到页", t), e.getUserLocation(), a.next = 4, d.default.get(t.username, t.password);
          case 4:
            if (g = a.sent) {
              a.next = 7;
              break
            }
            return a.abrupt("return", wx.redirectTo({
              url: "../login/login"
            }));
          case 7:
            return a.next = 9, d.default.getUserInfo(t.username, t.password);
          case 9:
            if (v = a.sent, e.setData({
                accounts: d.default.users,
                vip: c.default.getVipState(v.username),
                checked: e.data.checked.length ? e.data.checked : [v],
                approve: h.approve,
                options: t,
                loading: Boolean(t.activeId),
                locations: f.default.getStorage("app.sign.common.location", []),
                objectIds: f.default.getStorage("app.sign.common.objectId", [])
              }), t.activeId) {
              a.next = 13;
              break
            }
            return a.abrupt("return");
          case 13:
            Promise.all([g.previewSign(t.activeId), g.hasValidate(t.activeId), g.getActiveInfo(t.activeId), g.getToken()]).then((function(a) {
              var n = o(a, 4),
                r = (n[0], n[1]),
                i = n[2],
                s = n[3];
              return e.setData({
                hasValidate: r,
                info: i,
                token: s,
                loading: !1
              }, (function() {
                e.getNowTime(), e.getSignCount(t.activeId), e.getSignInfo(t.activeId)
              }))
            })).catch((function(t) {
              l.default.error(t)
            }));
          case 14:
          case "end":
            return a.stop()
        }
      }), a)
    })))()
  },
  onShow: function() {
    wx.setNavigationBarTitle({
      title: h.title
    })
  },
  getUserLocation: function() {
    var t = this;
    this.data.location.longitude && this.data.location.latitude || f.default.getLocation({
      type: "gcj02"
    }).then((function(e) {
      l.default.info("获取用户位置", e), s.default.allToBaidu(e.longitude, e.latitude).then((function(e) {
        return t.setData({
          "location.longitude": e.x,
          "location.latitude": e.y
        })
      })), s.default.getAddressText(e.longitude, e.latitude).then((function(e) {
        return t.setData({
          "location.address": e
        })
      }))
    })).catch((function(t) {
      f.default.showInfo("定位取消"), l.default.error("定位取消", t)
    }))
  },
  chooseLocation: function() {
    var t = this;
    wx.chooseLocation().then((function(e) {
      l.default.info("用户选择位置", e), s.default.allToBaidu(e.longitude, e.latitude).then((function(a) {
        return t.setData({
          "location.latitude": a.y,
          "location.longitude": a.x,
          "location.address": e.name + e.address
        })
      }))
    })).catch((function(t) {
      f.default.showInfo("取消位置选择"), l.default.error("取消位置选择", t)
    }))
  },
  getNowTime: function() {
    var t = this,
      e = function() {
        return t.setData({
          nowTime: Math.floor(new Date / 1e3)
        })
      };
    setInterval(e, 1e3), e()
  },
  getSignRoster: function(t) {
    var e = this;
    return i(r().mark((function a() {
      var n;
      return r().wrap((function(a) {
        for (;;) switch (a.prev = a.next) {
          case 0:
            if (!e.data.vip || e.data.night) {
              a.next = 16;
              break
            }
            return a.t0 = e, a.next = 4, g.getSignRoster(t);
          case 4:
            if (a.t2 = n = a.sent, a.t1 = null === a.t2, a.t1) {
              a.next = 8;
              break
            }
            a.t1 = void 0 === n;
          case 8:
            if (!a.t1) {
              a.next = 12;
              break
            }
            a.t3 = void 0, a.next = 13;
            break;
          case 12:
            a.t3 = n.data.signList;
          case 13:
            a.t4 = a.t3, a.t5 = {
              roster: a.t4
            }, a.t0.setData.call(a.t0, a.t5);
          case 16:
          case "end":
            return a.stop()
        }
      }), a)
    })))()
  },
  getSignCount: function() {
    var t = this;
    return i(r().mark((function e() {
      var a;
      return r().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (null === (a = t.data.info) || void 0 === a || !a.attendNum) {
              e.next = 4;
              break
            }
            t.setData({
              signCount: "".concat(t.data.info.attendNum, " 位")
            }), e.next = 14;
            break;
          case 4:
            if (!t.data.vip || t.data.night) {
              e.next = 14;
              break
            }
            return e.t0 = t, e.t1 = "", e.next = 9, g.getSignCount(t.options.activeId);
          case 9:
            e.t2 = e.sent, e.t3 = e.t1.concat.call(e.t1, e.t2, " 位"), e.t4 = Math.floor(new Date / 1e3), e.t5 = {
              signCount: e.t3,
              signCountTime: e.t4
            }, e.t0.setData.call(e.t0, e.t5);
          case 14:
          case "end":
            return e.stop()
        }
      }), e)
    })))()
  },
  getSignInfo: function(t) {
    var e = this;
    return i(r().mark((function a() {
      var o, s;
      return r().wrap((function(a) {
        for (;;) switch (a.prev = a.next) {
          case 0:
            if (!e.data.vip) {
              a.next = 4;
              break
            }
            Promise.all(e.data.accounts.map(function() {
              var e = i(r().mark((function e(a) {
                var n;
                return r().wrap((function(e) {
                  for (;;) switch (e.prev = e.next) {
                    case 0:
                      return e.next = 2, d.default.get(a.username, a.password);
                    case 2:
                      return n = e.sent, e.next = 5, n.getSignInfo(t);
                    case 5:
                      return e.abrupt("return", e.sent);
                    case 6:
                    case "end":
                      return e.stop()
                  }
                }), e)
              })));
              return function(t) {
                return e.apply(this, arguments)
              }
            }())).then((function(t) {
              return e.setData({
                signInfo: t.map((function(t, a) {
                  var r, o;
                  return n(n({}, t), {}, {
                    name: t.name || (null === (r = e.data.accounts[a]) || void 0 === r ? void 0 : r.name) || (null === (o = e.data.accounts[a]) || void 0 === o ? void 0 : o.nickname)
                  })
                }))
              })
            })), a.next = 11;
            break;
          case 4:
            return a.next = 6, d.default.get(e.options.username, e.options.password);
          case 6:
            return o = a.sent, a.next = 9, d.default.getUserInfo(e.options.username, e.options.password);
          case 9:
            s = a.sent, o.getSignInfo(t).then((function(t) {
              return e.setData({
                signInfo: [n(n({}, t), {}, {
                  name: t.name || s.name || s.nickname
                })]
              })
            }));
          case 11:
          case "end":
            return a.stop()
        }
      }), a)
    })))()
  },
  auto: function() {
    var t = this;
    return i(r().mark((function e() {
      var a, n, o, c, u, d, p, h, v, m, I;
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
                return t.data.vip || f.default.showInfo("您还不是会员用户"), t.data.vip
              }, !(0 <= (o = (new Date).getHours()) && o < 6)) {
              e.next = 6;
              break
            }
            return f.default.showInfo("凌晨 0:00 - 5:59 不支持使用进阶功能"), e.abrupt("return");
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
            return c = t.data.checked.length, u = t.data.roster.filter((function(t) {
              return Boolean(t.content)
            })), d = function() {
              t.data.checked.forEach((function() {
                var e = u[Math.floor(u.length * Math.random())];
                f.default.showInfo("使用了".concat(e.name, "的照片")), t.setData({
                  fileList: t.data.fileList.concat([{
                    type: "image",
                    status: "done",
                    url: "https://p.cldisk.com/star3/origin/".concat(e.content, ".jpg")
                  }]).slice(-c),
                  srcList: t.data.srcList.concat([e.content]).slice(-c)
                })
              }))
            }, u.length ? d() : t.getSignRoster(t.options.activeId).then((function() {
              if (!(u = t.data.roster.filter((function(t) {
                  return Boolean(t.content)
                }))).length) return f.default.showInfo("还没有人签到，请15秒后再试"), void a(15);
              d()
            })), e.abrupt("return");
          case 14:
            if (![2, 4].some((function(e) {
                return e == t.data.info.otherId
              })) && t.options.activeId) {
              e.next = 30;
              break
            }
            if (n()) {
              e.next = 17;
              break
            }
            return e.abrupt("return");
          case 17:
            if (p = function() {
                var t = i(r().mark((function t() {
                  var e, a;
                  return r().wrap((function(t) {
                    for (;;) switch (t.prev = t.next) {
                      case 0:
                        return t.next = 2, wx.scanCode();
                      case 2:
                        return e = t.sent, l.default.info("扫码结果", e), a = {}, e.result.split("?")[1].split("&").forEach((function(t) {
                          var e = t.split("="),
                            n = decodeURIComponent(e[0]),
                            r = decodeURIComponent(e[1]);
                          a[n] = r
                        })), s.default.submitEnc(a.id || "", a.enc), t.abrupt("return", a || {});
                      case 8:
                      case "end":
                        return t.stop()
                    }
                  }), t)
                })));
                return function() {
                  return t.apply(this, arguments)
                }
              }(), h = function() {
                var e = m[Math.floor(m.length * Math.random())];
                f.default.showInfo("使用了".concat(e.name, "的位置文本")), t.setData({
                  "location.address": e.content
                })
              }, t.options.activeId) {
              e.next = 25;
              break
            }
            return e.next = 22, p();
          case 22:
            e.t0 = e.sent, e.next = 26;
            break;
          case 25:
            e.t0 = {};
          case 26:
            return v = e.t0, m = t.data.roster.filter((function(t) {
              return Boolean(t.content)
            })), t.data.info.ifopenAddress ? g.getLocation(t.options.activeId || v.id).then((function(e) {
              if (f.default.showInfo(e.msg), 0 != e.status) throw "解析失败 请手动指定";
              t.setData({
                "location.longitude": e.data.longitude || t.data.location.longitude,
                "location.latitude": e.data.latitude || t.data.location.latitude,
                "location.address": e.data.address || t.data.location.address
              })
            })).catch((function(t) {
              l.default.error("自动定位失败", t), f.default.showInfo(String(t))
            })).finally(a) : m.length ? h() : t.getSignRoster(t.options.activeId).then((function() {
              if (!(m = t.data.roster.filter((function(t) {
                  return Boolean(t.content)
                }))).length) return f.default.showInfo("还没有人签到，等一会儿"), void a(15);
              h()
            })).finally(a), e.abrupt("return");
          case 30:
            if (![3, 5].some((function(e) {
                return e == t.data.info.otherId
              }))) {
              e.next = 35;
              break
            }
            return I = setInterval((function() {
              var e = Math.floor(99e4 * Math.random() + 1e4);
              t.setData({
                signCodeNotice: "正在爆破，尝试".concat(e, "失败")
              })
            }), 100), a(20), g.signCode(t.options.activeId).then((function(e) {
              return setTimeout((function() {
                I && clearInterval(I), t.setData({
                  signCodeNotice: "学习码与手势学习的区别，请参考数字9键"
                }), 0 == e.status ? e.data.signCode ? t.setData({
                  signCode: e.data.signCode,
                  signCodeState: !0
                }, (function() {
                  return f.default.showInfo("爆破成功")
                })) : f.default.showInfo("爆破超时 请截屏反馈") : f.default.showInfo("爆破超时 请自行输入")
              }), 1e3 * (2.5 * Math.random() + 2.5))
            })), e.abrupt("return");
          case 35:
          case "end":
            return e.stop()
        }
      }), e)
    })))()
  },
  handleAdd: function(t) {
    var r = this,
      o = t.detail.files,
      i = this.data.fileList;
    o.forEach((function(t) {
      r.setData({
        fileList: [].concat(a(i), [n(n({}, t), {}, {
          status: "loading"
        })])
      });
      var o = i.length;
      wx.compressImage({
        src: t.url,
        quality: Math.floor(10 * Math.random()) + 85
      }).then((function(t) {
        wx.uploadFile({
          url: "https://pan-yz.chaoxing.com/upload?_token=".concat(r.data.token),
          filePath: t.tempFilePath,
          name: "file",
          formData: {
            puid: v.puid
          },
          success: function(t) {
            var a, n = JSON.parse(t.data);
            l.default.info("图片上传结果", n), f.default.showInfo("success" == n.msg ? "图片上传成功" : n.msg), r.setData((e(a = {}, "fileList[".concat(o, "].status"), "done"), e(a, "srcList[".concat(o, "]"), n.objectId), a))
          }
        }).onProgressUpdate((function(t) {
          return r.setData(e({}, "fileList[".concat(o, "].percent"), Math.floor(.99 * t.progress)))
        }))
      }))
    }))
  },
  onReady: function() {
    var t = this;
    this.copy = function(t) {
      wx.setClipboardData({
        data: t.currentTarget.dataset.text
      })
    }, this.input = function(a) {
      t.setData(e({}, a.currentTarget.dataset.input, a.detail.value))
    }, this.checkSignCode = function() {
      var e = i(r().mark((function e(a) {
        var n;
        return r().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (!(n = t.data.signCode)) {
                e.next = 11;
                break
              }
              return e.t0 = t, e.next = 5, g.checkSignCode(t.options.activeId, n);
            case 5:
              e.t1 = e.sent, e.t2 = {
                signCodeState: e.t1
              }, e.t3 = function() {
                return f.default.showInfo(t.data.signCodeState ? "填写正确" : "填写错误")
              }, e.t0.setData.call(e.t0, e.t2, e.t3), e.next = 12;
              break;
            case 11:
              f.default.showInfo("请输入签到码");
            case 12:
            case "end":
              return e.stop()
          }
        }), e)
      })));
      return function(t) {
        return e.apply(this, arguments)
      }
    }(), this.check = function(e) {
      var a = e.currentTarget.dataset.item;
      "all" === e.currentTarget.dataset.type ? t.setData({
        checked: t.data.checked.length == t.data.accounts.length ? [] : t.data.accounts
      }) : t.data.checked.some((function(t) {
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
    }, this.handleRemove = function(e) {
      var a = e.detail.index;
      t.data.fileList.splice(a, 1), t.data.srcList.splice(a, 1), t.setData({
        fileList: t.data.fileList,
        srcList: t.data.srcList
      })
    }, this.toSignOut = function(e) {
      if (t.data.info.signOutId)
        if (t.data.checked.length) {
          var a = Object.entries({
            username: t.data.checked[0].username,
            password: t.data.checked[0].password,
            activeId: t.data.info.signOutId || ""
          }).map((function(t) {
            var e = o(t, 2),
              a = e[0],
              n = e[1];
            return "".concat(a, "=").concat(n)
          })).join("&");
          wx.navigateTo({
            url: "./signin?".concat(a)
          })
        } else f.default.showInfo("至少选中一个账号");
      else f.default.showInfo("签退活动未开始")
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
  signin: function() {
    var t = this;
    return i(r().mark((function e() {
      var a, o, c, u, p, h;
      return r().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (o = function(e) {
                t.setData({
                  signCD: e || 3
                }, (function() {
                  var e = setInterval((function() {
                    t.setData({
                      signCD: t.data.signCD ? t.data.signCD - 1 : 0
                    }), t.data.signCD || clearInterval(e)
                  }), 1e3)
                }))
              }, c = t.data.info, u = "", t.data.checked.length) {
              e.next = 6;
              break
            }
            return f.default.showInfo("请选择签到的用户"), e.abrupt("return");
          case 6:
            if (p = function() {
                var e = i(r().mark((function e() {
                  var a, o, i, c;
                  return r().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                      case 0:
                        return e.next = 2, wx.scanCode();
                      case 2:
                        if (o = e.sent, l.default.info("扫码结果", o), i = {}, o.result.split("?")[1].split("&").forEach((function(t) {
                            var e = t.split("="),
                              a = decodeURIComponent(e[0]),
                              n = decodeURIComponent(e[1]);
                            i[a] = n
                          })), c = i.id || i.activeId || "", s.default.submitEnc(c, i.enc, i.c, t.data.location), !t.options.activeId || t.options.activeId == c) {
                          e.next = 19;
                          break
                        }
                        return e.next = 11, wx.showModal({
                          title: "是否前往二维码签到",
                          content: "二维码与当前签到不一致"
                        });
                      case 11:
                        if (!e.sent.confirm) {
                          e.next = 16;
                          break
                        }
                        return wx.redirectTo({
                          url: "./signin?username=".concat(t.options.username, "&password=").concat(t.options.password, "&activeId=").concat(c)
                        }), e.abrupt("return", {});
                      case 16:
                        throw "二维码与当前签到不一致";
                      case 17:
                        e.next = 20;
                        break;
                      case 19:
                        t.options.activeId || null !== (a = t.data.info) && void 0 !== a && a.id || t.onLoad(n(n({}, t.options), {}, {
                          activeId: c
                        }));
                      case 20:
                        return e.abrupt("return", i || {});
                      case 21:
                      case "end":
                        return e.stop()
                    }
                  }), e)
                })));
                return function() {
                  return e.apply(this, arguments)
                }
              }(), 2 != (null !== (a = c.otherId) && void 0 !== a ? a : 2)) {
              e.next = 13;
              break
            }
            return e.next = 10, p();
          case 10:
            e.t0 = e.sent, e.next = 14;
            break;
          case 13:
            e.t0 = {};
          case 14:
            h = e.t0, t.data.checked.forEach(function() {
              var e = i(r().mark((function e(a, n) {
                var o, i, l, p;
                return r().wrap((function(e) {
                  for (;;) switch (e.prev = e.next) {
                    case 0:
                      return e.next = 2, d.default.get(a.username, a.password);
                    case 2:
                      return o = e.sent, e.next = 5, o.previewSign(h.id || t.options.activeId);
                    case 5:
                      if (i = t.data.srcList[n % t.data.srcList.length] || "", !t.data.hasValidate) {
                        e.next = 12;
                        break
                      }
                      return e.next = 9, s.default.getValidate();
                    case 9:
                      e.t0 = e.sent, e.next = 13;
                      break;
                    case 12:
                      e.t0 = "";
                    case 13:
                      if (l = e.t0, 0 != c.otherId || i || !c.ifphoto) {
                        e.next = 20;
                        break
                      }
                      return e.next = 17, wx.showModal({
                        title: "确认直接签到吗?",
                        content: "你还没有上传图片"
                      });
                    case 17:
                      if (1 == e.sent.confirm) {
                        e.next = 20;
                        break
                      }
                      return e.abrupt("return");
                    case 20:
                      return i && s.default.face(a.username, i), e.next = 23, o.sign({
                        activeId: h.id || h.activeId || t.options.activeId,
                        objectId: i,
                        longitude: t.data.location.longitude,
                        latitude: t.data.location.latitude,
                        address: t.data.location.address,
                        signCode: t.data.signCode || null,
                        enc: h.enc || null,
                        name: f.default.getStorage("user.config.nickname-".concat(a.username), a.name),
                        validate: l,
                        deviceCode: f.default.getStorage("user.config.deviceCode-".concat(a.username), null),
                        currentFaceId: f.default.getStorage("face-".concat(a.username), null)
                      });
                    case 23:
                      p = e.sent, u += "".concat(a.name, " - ").concat(s.default.getResult(p), "\n"), t.setData({
                        result: u
                      });
                    case 26:
                    case "end":
                      return e.stop()
                  }
                }), e)
              })));
              return function(t, a) {
                return e.apply(this, arguments)
              }
            }()), o(3);
          case 17:
          case "end":
            return e.stop()
        }
      }), e)
    })))()
  },
  share: function() {
    if (this.data.isApp) {
      var t = Object.entries({
        username: this.data.checked[0].username,
        password: this.data.checked[0].password,
        activeId: this.options.activeId || this.data.info.id || "",
        package: "sign",
        path: "/signin/signin"
      }).map((function(t) {
        var e = o(t, 2),
          a = e[0],
          n = e[1];
        return "".concat(a, "=").concat(n)
      })).join("&");
      l.default.info("中转分享", t), wx.miniapp.openUrl({
        url: "weixin://dl/business/?appid=".concat(h.shareAppId, "&path=pages/share/share&query=").concat(encodeURIComponent(t))
      })
    }
    if (!this.data.isApp) {
      var e = Object.entries({
        username: this.data.checked[0].username,
        password: this.data.checked[0].password,
        activeId: this.options.activeId || this.data.info.id || ""
      }).map((function(t) {
        var e = o(t, 2),
          a = e[0],
          n = e[1];
        return "".concat(a, "=").concat(n)
      })).join("&");
      l.default.info("中转分享", e), wx.navigateToMiniProgram({
        appId: h.shareAppId,
        path: "".concat(h.shareAppPath, "?").concat(e, "&path=/signin/signin&package=sign"),
        envVersion: "release"
      })
    }
  },
  onShareAppMessage: function() {
    var t = Object.entries({
      username: this.data.checked[0].username,
      password: this.data.checked[0].password,
      activeId: this.options.activeId || this.data.info.id || ""
    }).map((function(t) {
      var e = o(t, 2),
        a = e[0],
        n = e[1];
      return "".concat(a, "=").concat(n)
    })).join("&");
    l.default.info("请人代签", t);
    var e = getCurrentPages(),
      a = e[e.length - 1];
    return {
      path: "/".concat(a.route, "?").concat(t),
      title: h.shareTitle,
      imageUrl: h.shareImage
    }
  }
});