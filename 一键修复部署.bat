@echo off
chcp 65001 >nul
setlocal EnableDelayedExpansion
cls

echo ==========================================
echo    一键修复部署 - 塔罗智慧
echo ==========================================
echo.

cd /d D:\szu\skill\塔罗牌

echo [分析] 检查当前项目结构...
echo.

REM 检查 tarot-app 目录
if not exist "tarot-app" (
    echo [提示] 未找到 tarot-app 目录
echo.

    if exist "package.json" (
        echo √ 项目文件已在根目录
echo.
        goto :GIT_CHECK
    ) else (
        echo [错误] 找不到项目文件！
        pause
        exit /b 1
    )
)

echo √ 发现 tarot-app 目录
echo.

REM 检查 tarot-app 中的文件
if not exist "tarot-app\package.json" (
    echo [错误] tarot-app 中没有 package.json！
    pause
    exit /b 1
)

echo √ tarot-app 包含有效的项目文件
echo.
echo ==========================================
echo    开始移动项目文件到根目录
echo ==========================================
echo.

echo [步骤 1/4] 复制文件到根目录...
echo.

set "copyCount=0"
set "errorCount=0"

REM 复制普通文件（不包括目录）
for %%f in ("tarot-app\*") do (
    set "fname=%%~nxf"
    if "!fname!" neq ".git" (
        if "!fname!" neq "node_modules" (
            copy "%%f" ".\" /y >nul 2>&1
            if errorlevel 1 (
                echo [错误] 复制失败: !fname!
                set /a errorCount+=1
            ) else (
                echo   [OK] !fname!
                set /a copyCount+=1
            )
        )
    )
)

echo.
echo [步骤 2/4] 复制子目录...
echo.

REM 复制子目录
for /d %%d in ("tarot-app\*") do (
    set "dname=%%~nxd"
    if "!dname!" neq ".git" (
        if "!dname!" neq "node_modules" (
            if "!dname!" neq "dist" (
                if "!dname!" neq ".vscode" (
                    echo   [复制] !dname!\
                    xcopy "%%d\*" "!dname!\" /s /e /i /y /q >nul 2>&1
                    if errorlevel 1 (
                        echo   [警告] 可能部分文件未复制: !dname!
                    )
                ) else (
                    echo   [跳过] !dname!\
                )
            ) else (
                echo   [跳过] !dname!\
            )
        ) else (
            echo   [跳过] !dname!\
        )
    )
)

echo.
echo 文件复制统计: %copyCount% 个文件
echo.

echo [步骤 3/4] 验证文件完整性...
echo.

set "checkPass=1"

if not exist "package.json" (
    echo [错误] package.json 不存在！
    set "checkPass=0"
) else (
    echo [OK] package.json
)

if not exist "vite.config.ts" (
    echo [错误] vite.config.ts 不存在！
    set "checkPass=0"
) else (
    echo [OK] vite.config.ts
)

if not exist "src" (
    echo [错误] src 目录不存在！
    set "checkPass=0"
) else (
    echo [OK] src\
)

if "%checkPass%"=="0" (
    echo.
    echo [严重错误] 关键文件缺失！
    echo 请检查移动过程或从备份恢复。
    pause
    exit /b 1
)

echo.
echo √ 文件完整性验证通过
echo.

echo [步骤 4/4] 清理临时文件...
echo.

REM 删除 tarot-app 目录
if exist "tarot-app" (
    rmdir /s /q "tarot-app" >nul 2>&1
    if not exist "tarot-app" (
        echo √ 已删除 tarot-app 目录
    ) else (
        echo [警告] 无法删除 tarot-app 目录，请手动检查
    )
)

REM 删除备份目录（如果存在）
if exist "backup" (
    rmdir /s /q "backup" >nul 2>&1
    echo √ 已清理临时备份
)

echo.
echo ==========================================
echo    ✓ 项目文件移动完成！
echo ==========================================
echo.

:GIT_CHECK
echo [检查] Git 仓库状态...
echo.

if not exist ".git" (
    echo [提示] 未初始化 Git 仓库
echo.
    echo 是否初始化 Git 仓库？
    set /p initGit="输入 y 初始化，或按 Enter 跳过: "
    if "!initGit!"=="y" (
        git init
        echo √ Git 仓库已初始化
    )
) else (
    echo √ Git 仓库已存在
)

echo.
echo [检查] 远程仓库配置...
echo.

git remote -v 2>nul | findstr "origin" >nul
if errorlevel 1 (
    echo [提示] 未配置远程仓库
echo.
    echo 请先在 GitHub 创建仓库，然后运行：
    echo   git remote add origin https://github.com/你的用户名/你的仓库名.git
) else (
    echo √ 远程仓库已配置：
    git remote -v | findstr "origin"
)

echo.
echo [检查] 未提交的更改...
echo.

REM 检查是否有未提交的更改
set "hasChanges=0"
for /f "tokens=*" %%a in ('git status --porcelain 2^>nul') do (
    set "hasChanges=1"
)

if "%hasChanges%"=="0" (
    echo [提示] 没有需要提交的更改
echo.
) else (
    echo 检测到以下未提交的更改：
    echo.
    git status --short
echo.
    echo 是否提交这些更改？
    set /p doCommit="输入 y 提交，或按 Enter 跳过: "

    if "!doCommit!"=="y" (
        git add -A
        git commit -m "重构: 将项目文件移动到仓库根目录"
echo.
        echo √ 提交完成

        REM 询问是否推送
        git remote -v 2>nul | findstr "origin" >nul
        if not errorlevel 1 (
            echo.
            echo 是否推送到 GitHub？
            set /p doPush="输入 y 推送，或按 Enter 稍后推送: "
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
echo    ✓ 修复完成！
echo ==========================================
echo.
echo 下一步操作：
echo.
echo 1. 如果尚未推送，请运行：
echo    git push origin main
echo.
echo 2. 在 Vercel 重新部署：
echo    - 打开 https://vercel.com/dashboard
echo    - 找到你的项目
echo    - 点击 "Redeploy"
echo.
echo 3. 确保 Vercel 设置正确：
echo    - Framework Preset: Vite
echo    - Build Command: npm run build
echo    - Output Directory: dist
echo.
pause
