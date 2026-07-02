# ✈️ 机上代码寻宝

在万米高空展开一场代码解密之旅！纯前端离线游戏，双击即可游玩。

## 玩法

1. **下载本项目**，双击 `index.html` 在浏览器中打开
2. 每关遇到难题时，**右键 → 查看网页源代码**
3. 解密线索分别藏在 HTML、CSS、JavaScript 文件中
4. 解开所有关卡，找到最终宝藏！

## 关卡一览

| 关卡 | 类型 | 线索位置 | 解法 |
|------|------|----------|------|
| 第一关 | HTML 隐写 | `index.html` 中的注释 | 找到 class 含 `secret` 的云朵 |
| 第二关 | CSS 隐写 | `style.css` 中的注释 | 密码：蓝天白云 |
| 第三关 | JS 隐写 | `script.js` 中的变量名首字母 | 密码：fly (fortune → f, light → l, youth → y) |

## 技术栈

- 纯 HTML + CSS + JavaScript
- 零依赖，零 npm 包，零后端
- localStorage 自动存档
- 响应式设计，适配手机屏幕
- 蓝白航空风格配色

## 运行要求

- 任意现代浏览器（Chrome / Firefox / Safari / Edge）
- 双击 `index.html` 即可运行
- 宝藏页的风景图需要联网加载（Unsplash），其余关卡完全离线可用
