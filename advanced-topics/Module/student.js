"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getOnsiteStudents = void 0;
const data_1 = __importDefault(require("./data"));
getAllStudent = () => {
    const result2 = data_1.default.filter((x) => !x.isOnsiteAllowed === true);
    return data_1.default;
};
const getOnsiteStudents = () => {
    const result = abc.filter((student) => student.isOnsiteAllowed);
    return result;
};
exports.getOnsiteStudents = getOnsiteStudents;
