# DRTI | Dragon Raja Type Indicator

面向《龙族》读者的社区同人人格测试项目。  
这是一个轻量传播型 H5：完成 24 道题后，会得到 16 型 DRTI 结果之一，并可生成学院秘档风格的结果海报。  
DRTI is a fan-made Dragon Raja personality quiz for the community.  
It delivers a 24-question mobile-first test, 16 result archetypes, and a shareable archive-style poster.

## 功能 Features

- 24 题单题推进测试流程，支持返回上一题
- 16 型结果页，包含代表人物、人格侧写、相似人格与反面人格
- 档案海报导出，可生成适合分享的结果图片
- 移动端优先，同时兼容桌面端浏览

## 本地运行 Local Development

项目应用代码位于 `web/`。

```bash
cd web
npm install
npm run dev
```

常用命令：

```bash
cd web
npm run test
npm run build
```

## 部署 Deployment

本仓库使用 GitHub Pages + GitHub Actions 自动部署。

- Repository: `YXlukarov/drti_test`
- Live URL: `https://yxlukarov.github.io/drti_test/`

当 `main` 分支更新后，GitHub Actions 会自动构建并发布静态站点。

## 说明 Notes

- 本项目为《龙族》主题社区同人创作，不涉及任何盈利，仅供娱乐。
- All Dragon Raja related references remain the property of their original creators. This repository is a non-commercial fan project for entertainment only.
