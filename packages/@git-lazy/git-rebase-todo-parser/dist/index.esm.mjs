import { LineByLine as e } from "@lazy-node/readlines";

let r = /*#__PURE__*/ function(e) {
  return e[e.COMMENT = 0] = "COMMENT", e[e.COMMAND = 1] = "COMMAND", e;
}({}), a = /*#__PURE__*/ function(e) {
  return e.pick = "pick", e.reword = "reword", e.edit = "edit", e.squash = "squash", 
  e.fixup = "fixup", e.exec = "exec", e;
}({});

function toRebaseCommand(e) {
  return a[e];
}

const n = /^(\w+)\s(\w+)\s(.*)$/;

function isRebaseCommentLineString(e) {
  return /^(?:\s*)(?:#.*)?$/.test(e);
}

function isRebaseCommentLine(e) {
  return e.type === r.COMMENT;
}

function isRebaseCommandLine(e) {
  return e.type === r.COMMAND;
}

function filterRebaseListByType(e, r) {
  return e.filter(e => e.type === r);
}

function validRebaseCommand(e) {
  var r;
  return (null === (r = toRebaseCommand(e)) || void 0 === r ? void 0 : r.length) > 0;
}

function assertRebaseCommand(e) {
  if (!validRebaseCommand(e)) throw new RangeError(`${e} is not valid rebase command`);
}

function parseRebaseCommandLine(e) {
  const r = n.exec(e), [, a, o, s] = r;
  return assertRebaseCommand(a), {
    raw: e,
    cmd: a,
    hash: o,
    message: s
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
  return generatorParseRebaseTodoFromIterable(new e(r).generator());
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

export { a as EnumRebaseCommands, r as EnumRebaseLineType, assertRebaseCommand, parseRebaseTodo as default, filterRebaseListByType, generatorParseRebaseTodoFromArray, generatorParseRebaseTodoFromBuffer, generatorParseRebaseTodoFromIterable, isRebaseCommandLine, isRebaseCommentLine, isRebaseCommentLineString, parseRebaseCommandLine, parseRebaseLine, parseRebaseTodo, n as re, toRebaseCommand, validRebaseCommand };
//# sourceMappingURL=index.esm.mjs.map
