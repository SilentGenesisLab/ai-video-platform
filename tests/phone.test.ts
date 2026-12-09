// 测试·QA 12-08 A1 / A2：粘贴带空格或 +86 的手机号不被截短；发验证码前先校验 11 位大陆手机号。
import { describe, expect, it } from "vitest";
import { isMainlandMobile, normalizePhoneInput } from "../src/lib/phone";

describe("normalizePhoneInput", () => {
  it("去空格、去 +86 / 86、截到 11 位", () => {
    expect(normalizePhoneInput("138 0013 8000")).toBe("13800138000");
    expect(normalizePhoneInput("+86 13800138000")).toBe("13800138000");
    expect(normalizePhoneInput("86-138-0013-8000")).toBe("13800138000");
    expect(normalizePhoneInput("1380013800099")).toBe("13800138000");
    expect(normalizePhoneInput("")).toBe("");
  });
});

describe("isMainlandMobile", () => {
  it("只认 11 位 1[3-9] 开头", () => {
    expect(isMainlandMobile("13800138000")).toBe(true);
    expect(isMainlandMobile("123")).toBe(false);
    expect(isMainlandMobile("12800138000")).toBe(false);
  });
});
