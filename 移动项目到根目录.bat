@echo off
chcp 65001 >nul
cls

echo ==========================================
echo    移动项目文件到根目录
echo ==========================================
echo.

cd /d D:\szu\skill\塔罗牌

echo [步骤 1/6] 检查当前状态...
echo.
echo 当前目录: %CD%
echo.

REM 检查 tarot-app 目录
if not exist "tarot-app" (
    echo [提示] 未找到 tarot-app 目录
echo.

    REM 检查是否已经在根目录有项目文件
    if exist "package.json" (
        echo [提示] 根目录已有 package.json，可能已移动过
echo.
        pause
        exit /b 0
    ) else (
        echo [错误] 找不到项目文件！
        pause
        exit /b 1
    )
)

echo √ 找到 tarot-app 目录
echo.

REM 检查 tarot-app 中的 package.json
if not exist "tarot-app\package.json" (
    echo [错误] tarot-app 中找不到 package.json！
    pause
    exit /b 1
)

echo √ tarot-app 包含有效的项目文件
echo.

echo [步骤 2/6] 备份重要文件...
echo.

REM 备份 .git 目录（如果存在）
if exist ".git" (
    echo 备份 Git 仓库...
    xcopy ".git" "backup\.git\" /s /e /i /y /q >nul 2>&1
    if errorlevel 1 (
        echo [警告] Git 备份可能不完整，继续执行...
    ) else (
        echo √ Git 仓库已备份到 backup\.git\
    )
)

REM 备份其他可能重要的文件
if exist "README.md" (
    copy "README.md" "backup\" /y >nul
    echo √ README.md 已备份
)

echo.
echo [步骤 3/6] 移动 tarot-app 文件到根目录...
echo.

REM 移动所有文件（除了.git）
set "movedCount=0"
set "errorCount=0"

REM 移动普通文件
for %%f in (tarot-app\*) do (
    if "%%~nxf" neq ".git" (
        if "%%~nxf" neq ".gitignore" (
            move "%%f" ".\" >nul 2>&1
            if errorlevel 1 (
                echo [错误] 移动失败: %%~nxf
                set /a errorCount+=1
            ) else (
                echo [OK] %%~nxf
                set /a movedCount+=1
            )
        )
    )
)

REM 移动子目录
for /d %%d in (tarot-app\*) do (
    if "%%~nxd" neq ".git" (
        if "%%~nxd" neq "node_modules" (
            if exist "%%~nxd\" (
                echo [合并] %%~nxd 已存在，合并内容...
                xcopy "%%d\*" "%%~nxd\" /s /e /i /y /q >nul 2>&1
                rmdir /s /q "%%d" >nul 2>&1
            ) else (
                move "%%d" ".\" >nul 2>&1
                if errorlevel 1 (
                    echo [错误] 移动失败: %%~nxd
                    set /a errorCount+=1
                ) else (
                    echo [OK] %%~nxd\
                    set /a movedCount+=1
                )
            )
        ) else (
            echo [跳过] node_modules
        )
    )
)

echo.
echo 移动统计: %movedCount% 成功, %errorCount% 失败
echo.

REM 删除空的 tarot-app 目录
if exist "tarot-app" (
    rmdir /s /q "tarot-app" >nul 2>&1
    if not exist "tarot-app" (
        echo √ 已清理 tarot-app 目录
    ) else (
        echo [警告] 无法删除 tarot-app 目录，请手动检查
    )
)

echo.
echo [步骤 4/6] 验证移动结果...
echo.

REM 验证关键文件
set "checkPass=1"

if not exist "package.json" (
    echo [错误] package.json 不存在！
    set "checkPass=0"
) else (
    echo √ package.json
)

if not exist "vite.config.ts" (
    echo [错误] vite.config.ts 不存在！
    set "checkPass=0"
) else (
    echo √ vite.config.ts
)

if not exist "src" (
    echo [错误] src 目录不存在！
    set "checkPass=0"
) else (
    echo √ src\
)

if "%checkPass%"=="0" (
    echo.
    echo [严重错误] 关键文件缺失！
    echo 请检查移动过程或从备份恢复。
    pause
    exit /b 1
)

echo.
echo √ 所有关键文件已就位
echo.

echo [步骤 5/6] 更新项目配置...
echo.

REM 检查 .gitignore
if not exist ".gitignore" (
    echo 创建 .gitignore...
    (
        echo node_modules/
        echo dist/
        echo .vercel/
        echo .env.local
        echo *.log
    ) > .gitignore
    echo √ 已创建 .gitignore
) else (
    echo √ .gitignore 已存在
)

echo.

echo [步骤 6/6] 提交更改...
echo.

REM 检查 Git 状态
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

    REM 检查是否有更改
    git status --porcelain >nul 2>&1
    if errorlevel 1 (
        echo [错误] 无法获取 Git 状态
    ) else (
        set "hasChanges=0"
        for /f "tokens=*" %%a in ('git status --porcelain 2^>nul') do (
            set "hasChanges=1"
        )

        if "!hasChanges!"=="0" (
            echo [提示] 没有需要提交的更改
        ) else (
            echo.
            echo 检测到以下更改：
            git status --short
echo.

            echo 是否提交这些更改？
            set /p doCommit="输入 y 提交: "

            if "!doCommit!"=="y" (
                git add -A
                git commit -m "重构: 移动项目文件到仓库根目录
echo.
                echo √ 提交完成

                REM 检查远程仓库
                git remote -v 2>nul | findstr "origin" >nul
                if not errorlevel 1 (
                    echo.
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
    )
)

echo.
echo ==========================================
echo    ✓ 项目结构修复完成！
echo ==========================================
echo.
echo 重要提示：
echo 1. 确保所有文件已正确提交到 GitHub
echo 2. 在 Vercel 重新部署项目
echo 3. Vercel 的项目根目录应该设置为 ./
echo.
pause
