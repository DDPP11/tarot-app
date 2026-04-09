@echo off
chcp 65001 >nul
cls

echo ==========================================
echo    修复项目结构 - 塔罗智慧
echo ==========================================
echo.

cd /d D:\szu\skill\塔罗牌

echo [步骤 1/5] 检查当前目录结构...
echo.

echo 当前目录: %CD%
echo.

REM 检查 tarot-app 目录是否存在
if not exist "tarot-app" (
    echo [错误] 找不到 tarot-app 目录!
    echo 请确认项目位置正确。
    pause
    exit /b 1
)

echo √ tarot-app 目录存在
echo.

REM 检查 package.json 位置
echo [步骤 2/5] 检查 package.json 位置...
echo.

if exist "package.json" (
    echo √ package.json 已在根目录
echo.
) else (
    echo [提示] package.json 不在根目录
echo.

    if exist "tarot-app\package.json" (
        echo 发现 package.json 在 tarot-app 子目录中
echo.
        echo 选择操作：
        echo [1] 将 tarot-app 的内容移动到根目录（推荐）
        echo [2] 取消操作，手动处理
echo.
        set /p choice="请输入选项 (1 或 2): "
echo.

        if "!choice!"=="1" (
            echo [执行] 移动文件...
echo.

            REM 移动所有文件从 tarot-app 到根目录
            for %%f in (tarot-app\*) do (
                if "%%~nxf" neq ".git" (
                    move "%%f" ".\" >nul 2>&1
                    if errorlevel 1 (
                        echo 移动失败: %%f
                    ) else (
                        echo 已移动: %%~nxf
                    )
                )
            )

            REM 移动子目录
            for /d %%d in (tarot-app\*) do (
                if "%%~nxd" neq ".git" (
                    if exist "%%d" (
                        xcopy "%%d\*" "%%~nxd\" /s /e /i /y >nul 2>&1
                        if errorlevel 0 (
                            echo 已复制目录: %%~nxd
                        ) else (
                            echo 复制失败: %%d
                        )
                    )
                )
            )

            REM 删除 tarot-app 目录
            rmdir /s /q tarot-app >nul 2>&1

            echo.
            echo √ 文件移动完成!
        ) else (
            echo 已取消操作
            pause
            exit /b 0
        )
    ) else (
        echo [错误] 找不到 package.json!
        pause
        exit /b 1
    )
)

echo.
echo [步骤 3/5] 验证项目结构...
echo.

REM 检查关键文件
set "requiredFiles=package.json vite.config.ts src"
set "missing=0"

for %%f in (%requiredFiles%) do (
    if exist "%%f" (
        echo √ %%f
    ) else (
        echo [缺失] %%f
        set "missing=1"
    )
)

if "%missing%"=="1" (
    echo.
    echo [警告] 部分文件缺失，可能会导致部署失败
)

echo.
echo [步骤 4/5] 检查 Git 仓库...
echo.

if not exist ".git" (
    echo [提示] 未初始化 Git 仓库
echo.
    echo 是否初始化 Git 仓库？
    set /p initGit="输入 y 初始化: "
    if "!initGit!"=="y" (
        git init
        echo √ Git 仓库已初始化
    )
) else (
    echo √ Git 仓库已存在
echo.

    REM 检查远程仓库
    git remote -v 2>nul | findstr "origin" >nul
    if errorlevel 1 (
        echo [提示] 未配置远程仓库
echo.
        echo 请先在 GitHub 创建仓库，然后运行：
        echo   git remote add origin https://github.com/你的用户名/你的仓库名.git
    ) else (
        echo √ 远程仓库已配置:
        git remote -v | findstr "origin"
    )
)

echo.
echo [步骤 5/5] 准备提交...
echo.

REM 检查是否有改动
set "hasChanges=0"
for /f "tokens=*" %%a in ('git status --porcelain 2^>nul') do (
    set "hasChanges=1"
)

if "%hasChanges%"=="0" (
    echo [提示] 没有需要提交的更改
echo.
) else (
    echo [提示] 检测到未提交的更改
echo.
    git status --short
echo.

    echo 是否提交这些更改？
    set /p doCommit="输入 y 提交: "

    if "!doCommit!"=="y" (
        git add -A
        git commit -m "Fix: Update project structure for Vercel deployment"
        echo.
        echo √ 提交完成
echo.

        REM 推送到远程
        git remote -v 2>nul | findstr "origin" >nul
        if not errorlevel 1 (
            echo 是否推送到 GitHub？
            set /p doPush="输入 y 推送: "
            if "!doPush!"=="y" (
                git push origin main
                if errorlevel 1 (
                    echo [错误] 推送失败
                ) else (
                    echo √ 推送成功！
                )
            )
        )
    )
)

echo.
echo ==========================================
echo    修复完成！
echo ==========================================
echo.
echo 下一步：
echo 1. 确保代码已推送到 GitHub
echo 2. 在 Vercel 重新部署项目
echo.
echo 如果 Vercel 仍报错，请检查：
echo - 项目根目录是否有 package.json
echo - Vercel 项目设置中的 Framework Preset 是否为 Vite
echo.
pause
