"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.encode = encode;
exports.decode = decode;
exports.decode2 = decode2;
const uni_string_1 = require("uni-string");
const util_1 = require("./lib/util");
/**
 * 以八進位跳脫 (Octal Escape) 轉義非 ASCII 字元的 UTF-8 位元組（如 `\350`），
 * ASCII 可印字元維持原樣
 */
function encode(s) {
    return uni_string_1.UString.split(s, '')
        .map(function (v) {
        let s = Buffer.from(v);
        if (s.length > 1 || (s.length == 1 && s[0] >= 0x7F)) {
            let t = '';
            for (let b of s.entries()) {
                t = t + '\\' + b[1].toString(8);
            }
            return t;
        }
        return v;
    })
        .join('');
}
/**
 * 還原 encode 產生的八進位跳脫 (Octal Escape) 序列，
 * 將 `\nnn` 解析回原始位元組並組回字串
 */
function decode(s) {
    let matches = [];
    let t = '';
    let i2 = 0, b = [];
    let arr;
    let r = /(?:\\(\d{3}))/g;
    /**
     * 連續跳脫序列先累積於位元組緩衝 (Byte Buffer)，
     * 遇到非跳脫的原文區段才將緩衝轉為字串刷出，避免逐段切碎多位元組字元
     */
    while (arr = r.exec(s)) {
        //let extras = arr.splice(-2);
        /*
         arr.i2 = i2;
         arr.lastIndex = r.lastIndex;
         console.log([arr, s.length, t, b, s.substr(i2, arr.index)]);
         */
        if (i2 != arr.index) {
            if (b.length) {
                t += Buffer.from(b).toString();
                b = [];
            }
            t += s.substr(i2, arr.index - i2);
        }
        //i2 = arr.index + arr[0].length;
        i2 = r.lastIndex;
        b.push(parseInt(arr[1], 8));
    }
    //console.log([t, b]);
    if (b.length) {
        t += Buffer.from(b).toString();
        b = [];
    }
    if (i2 > -1 && i2 < s.length) {
        t += s.substr(i2, s.length - i2);
    }
    return t;
}
function decode2(input) {
    if (/(?:\\(\d{3}))/.test(input)) {
        input = decode(input);
    }
    return (0, util_1.removeQuote)(input);
}
exports.default = exports;
//# sourceMappingURL=index.js.map