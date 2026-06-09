# H0 部署指南

这份文档只讲你为了提交 H0 需要自己完成的外部部署动作。

## 目标

部署完成后，你需要得到下面 3 个结果：

- 一个公开 GitHub 仓库地址
- 一个可访问的 Vercel 演示地址
- 一张能证明使用了 DynamoDB 的截图

## 第 1 步：把代码放到 GitHub

目标：得到一个公开仓库链接。

建议仓库名：

- `hackops-radar`

你需要做的事：

1. 在 GitHub 新建一个公开仓库。
2. 把当前本地项目推上去。
3. 确认仓库首页能看到：
   - `README.md`
   - `src/`
   - `docs/`

你最后要拿到的字段：

- `Public GitHub repository URL`

## 第 2 步：准备 DynamoDB

目标：让线上环境真正连接 AWS 数据库。

按 [`README.md`](C:/Users/PC/OneDrive/文档/副业/README.md) 创建一个 DynamoDB 表：

- Table name：你自己取，例如 `hackops-radar-prod`
- Partition key：`PK`，类型 `String`
- Sort key：`SK`，类型 `String`

你最后要记住这个值：

- `AWS_DYNAMODB_TABLE`

## 第 3 步：部署到 Vercel

目标：得到一个公开演示地址。

在 Vercel 导入 GitHub 仓库后，按下列环境变量填写：

```text
AWS_DYNAMODB_TABLE=你的 DynamoDB 表名
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=你的 AWS Access Key
AWS_SECRET_ACCESS_KEY=你的 AWS Secret Key
HACKOPS_TEAM_ID=demo-team
```

部署完成后，确认首页能打开，并看到：

- `HackOps Radar`
- `H0 submission workspace`
- 机会卡片列表

你最后要拿到的字段：

- `Live Vercel URL`
- `Vercel Team ID`

## 第 4 步：截证明图

目标：满足 H0 对 AWS 数据库证明的要求。

推荐截图方式二选一：

1. `Vercel 环境变量页`
   - 截出 `AWS_DYNAMODB_TABLE` 和 `AWS_REGION`
   - 不要把密钥完整暴露在截图里

2. `AWS DynamoDB 控制台`
   - 截出表名和主键结构

你最后要拿到的字段：

- `Storage configuration screenshot`

## 第 5 步：录制视频

目标：得到一个公开视频链接。

直接按 [`docs/demo-script.md`](C:/Users/PC/OneDrive/文档/副业/docs/demo-script.md) 录。

建议视频结构：

1. 介绍问题
2. 展示 dashboard 指标
3. 展示 checklist 更新
4. 新增一个机会
5. 说明技术栈和 DynamoDB

你最后要拿到的字段：

- `Demo video URL`

## 你在 Devpost 里实际填写的东西

到最后，你在 Devpost 里主要填的是：

- Project Name
- Tagline
- Inspiration
- What it does
- How we built it
- Challenges
- Accomplishments
- What's next
- Built With
- Public GitHub repository URL
- Live Vercel URL
- Demo video URL
- Vercel Team ID
- Storage configuration screenshot

文案来源：

- [`docs/submission-copy.md`](C:/Users/PC/OneDrive/文档/副业/docs/submission-copy.md)

## 你最容易出错的点

- 不要把前后端拆成多个项目提交。
- 不要只交代码，不给线上链接。
- 不要忘记视频链接。
- 不要忘记截图。
- 不要忘记 Vercel Team ID。
