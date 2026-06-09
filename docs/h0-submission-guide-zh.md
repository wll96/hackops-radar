# H0 提交指南

这次不是分别提交前端、后端、数据库代码。

你最终提交的是 **一个完整项目**，主要由下面几样材料组成。

## 你最终要准备的东西

1. `GitHub 仓库链接`
   - 这是整个项目代码的唯一入口。
   - 前端、API、DynamoDB 相关代码都放在同一个仓库里。

2. `线上演示链接`
   - 建议使用 Vercel 部署后的公开地址。
   - Devpost 评委点这个链接就能直接看到项目。

3. `Demo 视频链接`
   - 按 [`docs/demo-script.md`](C:/Users/PC/OneDrive/文档/副业/docs/demo-script.md) 录制。
   - 时长控制在 3 分钟内。

4. `DynamoDB 配置证明截图`
   - 需要能证明项目的主数据库是 AWS 数据库。
   - 最简单的是截一张 Vercel 环境变量页或 AWS DynamoDB 控制台相关配置图。

5. `Devpost 表单文案`
   - 直接使用 [`docs/submission-copy.md`](C:/Users/PC/OneDrive/文档/副业/docs/submission-copy.md) 里的标题、简介和说明。

6. `Vercel Team ID`
   - H0 规则要求填写。

## 你提交时的实际操作顺序

1. 登录 Devpost，并进入 H0 的 submission 页面。
2. 新建一个项目或选择已有项目草稿。
3. 填项目名称：
   - `HackOps Radar`
4. 按 [`docs/submission-copy.md`](C:/Users/PC/OneDrive/文档/副业/docs/submission-copy.md) 逐段粘贴：
   - Tagline
   - Inspiration
   - What it does
   - How we built it
   - Challenges
   - Accomplishments
   - What's next
5. 填 GitHub 仓库链接。
6. 填线上演示链接。
7. 填 Demo 视频链接。
8. 上传或补充 DynamoDB 配置证明截图。
9. 填写 Vercel Team ID。
10. 最后检查所有字段，再点提交。

## 你不需要做的事

- 不需要把前端代码单独打包上传。
- 不需要把后端代码单独打包上传。
- 不需要把数据库脚本拆成另一份提交。
- 不需要分别建多个 Devpost 项目。

## 一句话理解

你提交的不是“很多模块”，而是“一个项目的几个入口材料”：

- 一个代码入口：GitHub
- 一个运行入口：Vercel
- 一个演示入口：视频
- 一个表单入口：Devpost 文案和截图
