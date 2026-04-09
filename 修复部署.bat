@echo off
chcp 65001 >nul
echo ==========================================
echo    修复 Vercel 部署问题
echo ==========================================
echo.

cd /d D:\szu\skill\塔罗牌\tarot-app

echo [1/6] 检查当前目录...
echo 当前目录: %CD%
echo.

echo [2/6] 检查 package.json...
if exist "package.json" (
    echo √ package.json 存在
    type package.json | findstr "name"
) else (
    echo [错误] package.json 不存在!
    pause
    exit /b 1
)
echo.

echo [3/6] 检查 src 目录...
if exist "src\" (
    echo √ src 目录存在
    dir src /b | find /c /v "" > temp.txt
    set /p count=<temp.txt
    del temp.txt
    echo   包含 %count% 个文件/文件夹
) else (
    echo [错误] src 目录不存在!
    pause
    exit /b 1
)
echo.

echo [4/6] 检查 Git 状态...
git status --short
echo.

echo [5/6] 添加所有文件...
git add -A
git status --short
echo.

echo [6/6] 提交并推送...
git commit -m "Fix: Add missing config files for Vercel deployment"
git push origin main

if errorlevel 1 (
    echo.
    echo [错误] 推送失败!
    echo 请检查网络连接和 Git 配置
    pause
    exit /b 1
)

echo.
echo ==========================================
echo    ✓ 修复完成！
echo ==========================================
echo.
echo 文件已推送到 GitHub
echo 请回到 Vercel，部署应该会自动开始
echo.
echo 如果 Vercel 没有自动部署：
echo   1. 打开 https://vercel.com/dashboard
echo   2. 点击你的 tarot-app 项目
echo   3. 点击 "Redeploy" 按钮
echo.
pause
