/** @type {import("stylelint").Config} */
export default {
  extends: [
    "stylelint-config-standard",
    // 其他任何配置都要放在前面...为了让它的“关闭”指令能优先生效，从而正确覆盖之前所有配置中可能与之冲突的规则
    //从 Stylelint v15 开始，官方将所有与格式、空白等相关的“样式（stylistic）规则”标记为已废弃（deprecated）;
    // Stylelint 本身已经不会再包含那些会和 Prettier 冲突的规则了
    // "stylelint-config-prettier"
  ],
};
