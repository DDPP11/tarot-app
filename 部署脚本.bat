@echo off
chcp 65001 >nul
cls

echo ==========================================
echo    塔罗智慧 - 部署脚本
echo ==========================================
echo.

REM 检查是否在正确的目录
if not exist "package.json" (
    echo [错误] 请在 tarot-app 目录下运行此脚本
    echo 当前目录: %CD%
    pause
    exit /b 1
)

echo [1/5] 检查 Git 安装...
git --version >nul 2>&1
if errorlevel 1 (
    echo [错误] 未检测到 Git，请先安装 Git
    echo 下载地址: https://git-scm.com/download/win
    pause
    exit /b 1
)
echo √ Git 已安装

echo.
echo [2/5] 初始化 Git 仓库...
if not exist ".git" (
    git init
    git branch -M main
    echo √ Git 仓库初始化完成
) else (
    echo √ Git 仓库已存在
)

echo.
echo [3/5] 配置 Git 用户信息...
echo 请输入你的 GitHub 用户名（用于提交代码）:
set /p GIT_USERNAME=
echo.
echo 请输入你的 GitHub 邮箱:
set /p GIT_EMAIL=

git config user.name "%GIT_USERNAME%"
git config user.email "%GIT_EMAIL%"
echo √ Git 用户信息配置完成

echo.
echo [4/5] 添加文件并提交...
git add .
git commit -m "Initial commit: Tarot app with Vue 3 + TypeScript"
echo √ 代码已提交到本地仓库

echo.
echo [5/5] 连接远程仓库...
echo.
echo 请先在 GitHub 上创建一个新的仓库：
echo   1. 访问 https://github.com/new
echo   2. 仓库名称建议: tarot-app
echo   3. 保持 Public 或选择 Private
echo   4. 不要勾选 "Initialize this repository with a README"
echo   5. 点击 "Create repository"
echo.
echo 创建完成后，请输入你的 GitHub 用户名:
set /p GITHUB_USER=
echo.

git remote remove origin 2>nul
git remote add origin https://github.com/%GITHUB_USER%/tarot-app.git

echo.
echo 正在推送代码到 GitHub...
git push -u origin main

if errorlevel 1 (
    echo.
    echo [错误] 推送失败，可能原因：
    echo   1. 仓库不存在，请先在 GitHub 创建
    echo   2. 用户名输入错误
    echo   3. 未登录 GitHub 账号
    echo.
    echo 解决方案：
    echo   1. 访问 https://github.com/%GITHUB_USER%/tarot-app
    echo   2. 确认仓库存在
    echo   3. 重新运行此脚本
    pause
    exit /b 1
)

echo.
echo ==========================================
echo    🎉 部署准备完成！
echo ==========================================
echo.
echo 你的代码已推送到：
echo   https://github.com/%GITHUB_USER%/tarot-app
echo.
echo 下一步：部署到 Vercel
echo   1. 访问 https://vercel.com
echo   2. 用 GitHub 账号登录
echo   3. 点击 "Add New Project"
echo   4. 选择 tarot-app 仓库
echo   5. 点击 Deploy
echo.
echo 详细步骤请参考：部署指南.md
echo.
pause
