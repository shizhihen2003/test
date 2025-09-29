require("./@babel/runtime/helpers/Arrayincludes.js");
var e, r = require("./@babel/runtime/helpers/createClass.js"),
  a = require("./@babel/runtime/helpers/classCallCheck.js"),
  l = (e = require("799FD964C94C4F2F1FF9B16320583CA3.js")) && e.__esModule ? e : {
    default: e
  };
var i = ["wxb42fe32e6e071916", "wx0ba7981861be3afc", "wx41e4a5f024aed629"],
  u = r((function e() {
    a(this, e)
  }));
u.info = function() {
  var e;
  i.includes(l.default.info.miniProgram.appId) && (e = console).info.apply(e, arguments)
}, u.error = function() {
  var e;
  return (e = console).error.apply(e, arguments)
}, module.exports = u;