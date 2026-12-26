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
/**
 * 以指令字串查表取得對應的 EnumRebaseCommands 成員
 *
 * @param cmd - 指令字串（如 pick）
 * @returns 對應的成員值；查無對應時回傳 undefined
 */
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
/**
 * 依列型別過濾 rebase todo 清單
 *
 * @param lines - 已解析的 rebase 列清單
 * @param type - 要保留的列型別
 * @returns 僅含指定型別的列清單
 */

function filterRebaseListByType(lines, type) {
  // @ts-ignore
  return lines.filter(line => line.type === type);
}

function validRebaseCommand(cmd) {
  var _toRebaseCommand;
  return ((_toRebaseCommand = toRebaseCommand(cmd)) === null || _toRebaseCommand === void 0 ? void 0 : _toRebaseCommand.length) > 0;
}
/**
 * 斷言字串為合法的 rebase 指令 (Command)
 *
 * @throws RangeError 指令不在 EnumRebaseCommands 支援清單內
 */
function assertRebaseCommand(cmd) {
  if (!validRebaseCommand(cmd)) {
    throw new RangeError(`${cmd} is not valid rebase command`);
  }
}

/**
 * 解析單一指令列 (Command Line) 為指令、hash 與訊息
 *
 * @param raw - 原始指令列字串（如 `pick 1a2b3c4 message`）
 * @throws RangeError 指令不在 EnumRebaseCommands 支援清單內
 */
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
/**
 * 解析單一列：依內容分派為註解列 (Comment) 或指令列 (Command)
 *
 * @param raw - 原始列字串
 * @returns 帶 type 標記的解析結果
 */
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
/**
 * 以逐行讀取 (Line By Line) 解析 rebase todo 緩衝區，回傳生成器 (Generator)
 *
 * @param context - todo 內容字串或 Uint8Array
 */
function generatorParseRebaseTodoFromBuffer(context) {
  const liner = new readlines.LineByLine(context);
  return generatorParseRebaseTodoFromIterable(liner.generator());
}
/**
 * 逐列解析 iterable 來源的 rebase todo，yield 每列的解析結果
 *
 * @param iterator - 列字串或 Uint8Array 的 iterable
 */
function* generatorParseRebaseTodoFromIterable(iterator) {
  for (let line of iterator) {
    yield parseRebaseLine(line.toString());
  }
}
/**
 * 陣列來源版本：逐列解析 rebase todo 陣列
 *
 * @param lines - 列字串或 Uint8Array 陣列
 * @throws TypeError 輸入非陣列
 */
function generatorParseRebaseTodoFromArray(lines) {
  if (!Array.isArray(lines)) {
    throw new TypeError(`lines must be an array`);
  }
  return generatorParseRebaseTodoFromIterable(lines);
}
/**
 * 解析 rebase todo 全文為列陣列
 *
 * @param context - todo 內容：字串/緩衝區，或列陣列
 * @returns 依序解析的列 (Line) 陣列
 */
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
