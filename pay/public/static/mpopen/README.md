# mpopen 皮肤资源（来自 origin/develop）

同步自：`civ-payment-page/slimvue-website/static/mpopen/`

## 目录说明

| 路径 | 用途 |
|------|------|
| `images/` | 背景、档位、底栏、弹层等 PNG |
| `wap/common/{lang}/` | 多语言 Banner |
| `favor/` | PWA 图标 |
| `main*.css` | 旧站响应式皮肤（相对路径 `url("images/...")`） |
| `wap.css` / `diamond.svg` | **当前 Vue3 页仍在用的简化皮肤**（勿删） |
| `_legacy-simple/` | 简化皮肤备份 |

## 使用约定（保证 Vue3 可用）

1. **现阶段**：`index.html` 仍挂 `wap.css`（控件样式）；PayPage 挂载时动态加载 `MPOPEN_SHELL_CSS`（`main*.css` + `skin-bridge.css`）。
2. **DOM**：PayPage 已套 `shopping-wrapper` / `left-part` / `right-part` / `mobile-footer-wrapper`。
3. 组件内图片路径用 `src/config/mpopenAssets.js`。
4. 旧 CSS 的 `url("images/xxx.png")` 相对本目录解析，无需改路径。

## 访问示例（dev）

```
http://localhost:8091/static/mpopen/images/wap-home-bg.png
http://localhost:8091/static/mpopen/wap/common/en/banner1.png
http://localhost:8091/static/mpopen/mainMax940.css
http://localhost:8091/?gid=mpopen&lang=en
```
