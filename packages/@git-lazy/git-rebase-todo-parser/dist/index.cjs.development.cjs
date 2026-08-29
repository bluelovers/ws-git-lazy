'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

var readlines = require('@lazy-node/readlines');

let EnumRebaseLineType = /*#__PURE__*/function (EnumRebaseLineType) {
  EnumRebaseLineType[EnumRebaseLineType["COMMENT"] = 0] = "COMMENT";
  EnumRebaseLineType[EnumRebaseLineType["COMMAND"] = 1] = "COMMAND";
  return EnumRebaseLineType;
}({});
let EnumRebaseCommands = /*#__PURE__*/function (EnumRebaseCommands) {
  EnumRebaseCommands["pick"] = "pick";
  EnumRebaseCommands["reword"] = "reword";
  EnumRebaseCommands["edit"] = "edit";
  EnumRebaseCommands["squash"] = "squash";
  EnumRebaseCommands["fixup"] = "fixup";
  EnumRebaseCommands["exec"] = "exec";
  return EnumRebaseCommands;
}({});
function toRebaseCommand(cmd) {
  // @ts-ignore
  return EnumRebaseCommands[cmd];
}

const re = /^(\w+)\s(\w+)\s(.*)$/;
function isRebaseCommentLineString(line) {
  return /^(?:\s*)(?:#.*)?$/.test(line);
}
function isRebaseCommentLine(line) {
  return line.type === EnumRebaseLineType.COMMENT;
}
function isRebaseCommandLine(line) {
  return line.type === EnumRebaseLineType.COMMAND;
}
function filterRebaseListByType(lines, type) {
  // @ts-ignore
  return lines.filter(line => line.type === type);
}

function validRebaseCommand(cmd) {
  var _toRebaseCommand;
  return ((_toRebaseCommand = toRebaseCommand(cmd)) === null || _toRebaseCommand === void 0 ? void 0 : _toRebaseCommand.length) > 0;
}
function assertRebaseCommand(cmd) {
  if (!validRebaseCommand(cmd)) {
    throw new RangeError(`${cmd} is not valid rebase command`);
  }
}

function parseRebaseCommandLine(raw) {
  const m = re.exec(raw);
  const [, cmd, hash, message] = m;
  assertRebaseCommand(cmd);
  return {
    raw,
    cmd: cmd,
    hash,
    message
  };
}
function parseRebaseLine(raw) {
  if (isRebaseCommentLineString(raw)) {
    return {
      type: EnumRebaseLineType.COMMENT,
      raw
    };
  }
  return {
    type: EnumRebaseLineType.COMMAND,
    ...parseRebaseCommandLine(raw)
  };
}
function generatorParseRebaseTodoFromBuffer(context) {
  const liner = new readlines.LineByLine(context);
  return generatorParseRebaseTodoFromIterable(liner.generator());
}
function* generatorParseRebaseTodoFromIterable(iterator) {
  for (let line of iterator) {
    yield parseRebaseLine(line.toString());
  }
}
function generatorParseRebaseTodoFromArray(lines) {
  if (!Array.isArray(lines)) {
    throw new TypeError(`lines must be an array`);
  }
  return generatorParseRebaseTodoFromIterable(lines);
}
function parseRebaseTodo(context) {
  return [...(Array.isArray(context) ? generatorParseRebaseTodoFromArray : generatorParseRebaseTodoFromBuffer)(context)];
}

exports.EnumRebaseCommands = EnumRebaseCommands;
exports.EnumRebaseLineType = EnumRebaseLineType;
exports.assertRebaseCommand = assertRebaseCommand;
exports.default = parseRebaseTodo;
exports.filterRebaseListByType = filterRebaseListByType;
exports.generatorParseRebaseTodoFromArray = generatorParseRebaseTodoFromArray;
exports.generatorParseRebaseTodoFromBuffer = generatorParseRebaseTodoFromBuffer;
exports.generatorParseRebaseTodoFromIterable = generatorParseRebaseTodoFromIterable;
exports.isRebaseCommandLine = isRebaseCommandLine;
exports.isRebaseCommentLine = isRebaseCommentLine;
exports.isRebaseCommentLineString = isRebaseCommentLineString;
exports.parseRebaseCommandLine = parseRebaseCommandLine;
exports.parseRebaseLine = parseRebaseLine;
exports.parseRebaseTodo = parseRebaseTodo;
exports.re = re;
exports.toRebaseCommand = toRebaseCommand;
exports.validRebaseCommand = validRebaseCommand;
//# sourceMappingURL=index.cjs.development.cjs.map
