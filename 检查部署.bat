@echo off
chcp 65001 >nul
cls

echo ==========================================
echo    塔罗智慧 - 部署检查工具
echo ==========================================
echo.

cd /d D:\szu\skill\塔罗牌\tarot-app

echo [1/5] 检查项目结构...
echo.

if not exist "package.json" (
    echo [错误] 找不到 package.json！
    pause
    exit /b 1
)
echo √ package.json 存在

if not exist "src" (
    echo [错误] 找不到 src 目录！
    pause
    exit /b 1
)
echo √ src 目录存在

if not exist "src\main.ts" (
    echo [错误] 找不到 src\main.ts！
    pause
    exit /b 1
)
echo √ src\main.ts 存在

echo.
echo [2/5] 检查关键文件...
echo.

set "files=src\App.vue src\router\index.ts src\stores\tarot.ts src\types\index.ts src\data\majorArcana.ts src\data\spreads.ts"

for %%f in (%files%) do (
    if exist "%%f" (
        echo √ %%f
    ) else (
        echo [缺失] %%f
    )
)

echo.
echo [3/5] 检查 Git 仓库...
echo.

if exist ".git" (
    echo √ Git 仓库已初始化

    git remote -v 2>nul | findstr "origin" >nul
    if errorlevel 1 (
        echo [提示] 未配置远程仓库
    ) else (
        echo √ 远程仓库已配置
        git remote -v | findstr "origin"
    )
) else (
    echo [提示] 未初始化 Git 仓库
    echo 请运行: git init
)

echo.
echo [4/5] 检查 npm 依赖...
echo.

if exist "node_modules" (
    echo √ node_modules 存在
) else (
    echo [提示] 未安装依赖
    echo 请运行: npm install
)

echo.
echo [5/5] 部署准备检查清单...
echo.
echo ==========================================
echo 部署前请确保：
echo ==========================================
echo.
echo [ ] 1. 已创建 GitHub 仓库
echo [ ] 2. 已推送代码到 GitHub
echo [ ] 3. 已在 Vercel 注册账号
echo [ ] 4. 已在 Vercel 导入项目
echo [ ] 5. 部署成功并可以访问
echo.
echo ==========================================
echo.

echo 快速部署步骤：
echo 1. 在 GitHub 创建新仓库: https://github.com/new
echo 2. 推送代码: git push origin main
echo 3. 在 Vercel 部署: https://vercel.com/new
echo.

pause
