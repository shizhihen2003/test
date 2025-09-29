Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = function() {
  return Behavior({
    properties: {
      visible: {
        type: Boolean,
        value: null,
        observer: "watchVisible"
      },
      appear: Boolean,
      name: {
        type: String,
        value: "fade"
      },
      durations: {
        type: Number,
        optionalTypes: [Array]
      }
    },
    data: {
      transitionClass: "",
      transitionDurations: 300,
      className: "",
      realVisible: !1
    },
    created: function() {
      this.status = "", this.transitionT = 0
    },
    attached: function() {
      this.durations = this.getDurations(), this.data.visible && this.enter(), this.inited = !0
    },
    detached: function() {
      clearTimeout(this.transitionT)
    },
    methods: {
      watchVisible: function(t, i) {
        this.inited && t !== i && (t ? this.enter() : this.leave())
      },
      getDurations: function() {
        var t = this.data.durations;
        return Array.isArray(t) ? t.map((function(t) {
          return Number(t)
        })) : [Number(t), Number(t)]
      },
      enter: function() {
        var t = this,
          s = this.data,
          a = s.name,
          n = s.transitionDurations,
          r = i(this.durations, 1)[0];
        this.status = "entering", this.setData({
          realVisible: !0,
          transitionClass: "".concat(e, "-").concat(a, "-enter ").concat(e, "-").concat(a, "-enter-active")
        }), clearTimeout(this.transitionT), setTimeout((function() {
          t.setData({
            transitionClass: "".concat(e, "-").concat(a, "-enter-active ").concat(e, "-").concat(a, "-enter-to")
          })
        }), 30), this.transitionT = "number" == typeof r && r > 0 ? setTimeout(this.entered.bind(this), r + 30) : setTimeout("entering" === this.status ? this.entered.bind(this) : null, n + 30)
      },
      entered: function() {
        this.customDuration = !1, clearTimeout(this.transitionT), this.status = "entered", this.setData({
          transitionClass: ""
        })
      },
      leave: function() {
        var t = this,
          s = this.data,
          a = s.name,
          n = s.transitionDurations,
          r = i(this.durations, 2)[1];
        this.status = "leaving", this.setData({
          transitionClass: "".concat(e, "-").concat(a, "-leave  ").concat(e, "-").concat(a, "-leave-active")
        }), clearTimeout(this.transitionT), setTimeout((function() {
          t.setData({
            transitionClass: "".concat(e, "-").concat(a, "-leave-active ").concat(e, "-").concat(a, "-leave-to")
          })
        }), 30), "number" == typeof r && r > 0 ? (this.customDuration = !0, this.transitionT = setTimeout(this.leaved.bind(this), r + 30)) : this.transitionT = setTimeout("leaving" === this.status ? this.leaved.bind(this) : null, n + 30)
      },
      leaved: function() {
        this.customDuration = !1, this.triggerEvent("leaved"), clearTimeout(this.transitionT), this.status = "leaved", this.setData({
          transitionClass: "",
          realVisible: !1
        })
      },
      onTransitionEnd: function() {
        this.customDuration || (clearTimeout(this.transitionT), "entering" === this.status && this.data.visible ? this.entered() : "leaving" !== this.status || this.data.visible || this.leaved())
      }
    }
  })
};
var t, i = require("../../../@babel/runtime/helpers/slicedToArray");
var e = ((t = require("../common/config")) && t.__esModule ? t : {
  default: t
}).default.prefix;