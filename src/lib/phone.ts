// 手机号输入框的取值规则（注册 / 登录 / 找回密码共用）。
// 先去掉非数字、再去掉 +86 / 86 国家码、最后截到 11 位：粘贴「138 0013 8000」「+86 13800138000」也能得到完整号码
// （测试·QA 12-08 A1；与 chorify 官网 QA 补丁 normalizePhoneInput 同一规则）。
export function normalizePhoneInput(raw: string): string {
  let d = String(raw ?? "").replace(/\D/g, "");
  if (d.length > 11 && d.startsWith("86")) d = d.slice(2);
  return d.slice(0, 11);
}

/** 中国大陆手机号：1 开头、第二位 3–9、共 11 位（发验证码前先校验，QA 12-08 A2）。 */
export const isMainlandMobile = (phone: string) => /^1[3-9]\d{9}$/.test(phone);
