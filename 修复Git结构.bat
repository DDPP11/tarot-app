@echo off
chcp 65001 >nul
cls

echo ==========================================
echo    修复 Git 仓库结构
echo ==========================================
echo.

cd /d D:\szu\skill\塔罗牌

echo [1/5] 检查当前目录结构...
echo.

if not exist "tarot-app" (
    echo [错误] 找不到 tarot-app 文件夹！
    pause
    exit /b 1
)

if not exist "tarot-app\package.json" (
    echo [错误] tarot-app 文件夹内没有 package.json！
    pause
    exit /b 1
)

echo √ tarot-app 文件夹存在且包含项目文件
echo.

echo [2/5] 检查 Git 仓库位置...
echo.

if exist ".git" (
    echo 发现 Git 仓库在父目录 (D:\szu\skill\塔罗牌)
    echo 需要将项目文件移到正确的位置...

    echo.
    set /p CONFIRM="是否移动项目文件到正确的位置? (y/n): "

    if /I not "%CONFIRM%"=="y" (
        echo 操作已取消
        pause
        exit /b 0
    )

    echo.
    echo [3/5] 移动文件到正确的位置...

    REM 创建临时目录
    mkdir temp_tarot_app 2>nul

    REM 复制所有文件到临时目录
    xcopy /E /I /Y tarot-app\* temp_tarot_app\

    REM 删除原来的 tarot-app 文件夹
    rmdir /S /Q tarot-app

    REM 将临时目录重命名为 tarot-app
    move temp_tarot_app tarot-app

    echo √ 文件已移动到正确位置

) else (
    echo 没有在父目录发现 Git 仓库
    echo 检查 tarot-app 内是否有 Git...

    if exist "tarot-app\.git" (
        echo 发现 Git 仓库在 tarot-app 内，这是正确的！
    ) else (
        echo tarot-app 内也没有 Git 仓库
        echo 需要先初始化 Git
    )
)

echo.
echo [4/5] 检查 GitHub 远程仓库...
cd tarot-app

git remote -v 2>nul
if errorlevel 1 (
    echo 未配置远程仓库
    echo 请运行部署脚本配置 GitHub
) else (
    echo √ 远程仓库已配置
)

echo.
echo [5/5] 检查 package.json...

if exist "package.json" (
    echo √ package.json 存在

    REM 检查关键字段
    findstr /C:"\"name\"" package.json >nul && echo   - name 字段 √
    findstr /C:"\"scripts\"" package.json >nul && echo   - scripts 字段 √
    findstr /C:"\"dependencies\"" package.json >nul && echo   - dependencies 字段 √
) else (
    echo [错误] package.json 不存在！
)

echo.
echo ==========================================
echo    修复完成！
echo ==========================================
echo.
echo 下一步：
echo   1. 运行 部署脚本.bat 完成 GitHub 推送
echo   2. 在 Vercel 上导入项目并部署
echo.
pause
