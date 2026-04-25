# DRTI Web

面向《龙族》读者的 DRTI Web 应用，采用 Next.js App Router 构建，提供：

- 移动端优先的单题人格测试流程
- 即时结果页
- 学院秘档风格的海报导出
- 本地会话恢复

## Commands

- `npm install`
- `npm run dev`
- `npm run test`
- `npm run build`

## Getting Started

启动开发服务器：

```bash
npm run dev
```

在浏览器打开 [http://localhost:3000](http://localhost:3000)。

## Content Source

DRTI 的维度、题库、计分规则、16 型文案与海报摘要都应以仓库根目录的下列文件为准：

`../drti_龙族人格测试_产品文案与题库.md`

## Verification

- `npm run test`
- `npm run build`

## Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Vitest
