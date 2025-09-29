var t = wx.getDeviceInfo();
Component({
  properties: {
    ids: {
      type: Array,
      value: []
    },
    title: {
      type: String,
      value: "请同意通知"
    },
    content: {
      type: String,
      value: "您需要同意通知"
    }
  },
  lifetimes: {
    attached: function() {
      "devtools" != (null == t ? void 0 : t.platform) && this.checkSubscribe()
    }
  },
  pageLifetimes: {},
  methods: {
    subscribe: function(t) {
      var e = this,
        i = this.data.ids;
      i.length && wx.requestSubscribeMessage({
        tmplIds: i
      }).then((function(t) {
        return e.checkSubscribe()
      }))
    },
    openSetting: function(t) {
      var e = this;
      wx.openSetting({
        withSubscriptions: !0
      }).then((function(t) {
        return e.checkSubscribe()
      }))
    },
    checkSubscribe: function() {
      var t = this,
        e = this.data.ids;
      e.length && wx.getSetting({
        withSubscriptions: !0
      }).then((function(i) {
        i.subscriptionsSetting.itemSettings && e.every((function(t) {
          return i.subscriptionsSetting.itemSettings[t]
        })) ? !e.some((function(t) {
          return "reject" == i.subscriptionsSetting.itemSettings[t]
        })) && i.subscriptionsSetting.mainSwitch ? t.setData({
          subscribeVisible: !1
        }) : t.setData({
          subscribeVisible: !0,
          button: {
            content: "前往设置 打开订阅",
            variant: "base",
            confirm: "openSetting"
          }
        }) : t.setData({
          subscribeVisible: !0,
          button: {
            content: "订阅通知",
            variant: "base",
            confirm: "subscribe"
          }
        })
      }))
    }
  }
});