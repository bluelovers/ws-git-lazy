"use strict";

Object.defineProperty(exports, "__esModule", {
  value: !0
});

var e = require("@lazy-node/readlines");

let r = /*#__PURE__*/ function(e) {
  return e[e.COMMENT = 0] = "COMMENT", e[e.COMMAND = 1] = "COMMAND", e;
}({}), a = /*#__PURE__*/ function(e) {
  return e.pick = "pick", e.reword = "reword", e.edit = "edit", e.squash = "squash", 
  e.fixup = "fixup", e.exec = "exec", e;
}({});

function toRebaseCommand(e) {
  return a[e];
}

const o = /^(\w+)\s(\w+)\s(.*)$/;

function isRebaseCommentLineString(e) {
  return /^(?:\s*)(?:#.*)?$/.test(e);
}

function validRebaseCommand(e) {
  var r;
  return (null === (r = toRebaseCommand(e)) || void 0 === r ? void 0 : r.length) > 0;
}

function assertRebaseCommand(e) {
  if (!validRebaseCommand(e)) throw new RangeError(`${e} is not valid rebase command`);
}

function parseRebaseCommandLine(e) {
  const r = o.exec(e), [, a, s, n] = r;
  return assertRebaseCommand(a), {
    raw: e,
    cmd: a,
    hash: s,
    message: n
  };
}

function parseRebaseLine(e) {
  return isRebaseCommentLineString(e) ? {
    type: r.COMMENT,
    raw: e
  } : {
    type: r.COMMAND,
    ...parseRebaseCommandLine(e)
  };
}

function generatorParseRebaseTodoFromBuffer(r) {
  return generatorParseRebaseTodoFromIterable(new e.LineByLine(r).generator());
}

function* generatorParseRebaseTodoFromIterable(e) {
  for (let r of e) yield parseRebaseLine(r.toString());
}

function generatorParseRebaseTodoFromArray(e) {
  if (!Array.isArray(e)) throw new TypeError("lines must be an array");
  return generatorParseRebaseTodoFromIterable(e);
}

function parseRebaseTodo(e) {
  return [ ...(Array.isArray(e) ? generatorParseRebaseTodoFromArray : generatorParseRebaseTodoFromBuffer)(e) ];
}

exports.EnumRebaseCommands = a, exports.EnumRebaseLineType = r, exports.assertRebaseCommand = assertRebaseCommand, 
exports.default = parseRebaseTodo, exports.filterRebaseListByType = function filterRebaseListByType(e, r) {
  return e.filter(e => e.type === r);
}, exports.generatorParseRebaseTodoFromArray = generatorParseRebaseTodoFromArray, 
exports.generatorParseRebaseTodoFromBuffer = generatorParseRebaseTodoFromBuffer, 
exports.generatorParseRebaseTodoFromIterable = generatorParseRebaseTodoFromIterable, 
exports.isRebaseCommandLine = function isRebaseCommandLine(e) {
  return e.type === r.COMMAND;
}, exports.isRebaseCommentLine = function isRebaseCommentLine(e) {
  return e.type === r.COMMENT;
}, exports.isRebaseCommentLineString = isRebaseCommentLineString, exports.parseRebaseCommandLine = parseRebaseCommandLine, 
exports.parseRebaseLine = parseRebaseLine, exports.parseRebaseTodo = parseRebaseTodo, 
exports.re = o, exports.toRebaseCommand = toRebaseCommand, exports.validRebaseCommand = validRebaseCommand;
//# sourceMappingURL=index.cjs.production.min.cjs.map
