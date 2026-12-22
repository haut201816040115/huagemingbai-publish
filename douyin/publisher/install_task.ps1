# 注册 Windows 计划任务：每 5 分钟运行一次抖音发布脚本，只在你登录电脑时运行（浏览器要有界面）
# 用法：在 DouyinPublisher 文件夹里打开 PowerShell，运行  .\install_task.ps1
$Dir    = Split-Path -Parent $MyInvocation.MyCommand.Path
$Python = Join-Path $Dir ".venv\Scripts\pythonw.exe"
$Script = Join-Path $Dir "douyin_publish.py"
if (-not (Test-Path $Python)) { throw "没找到 $Python，请先建虚拟环境并安装依赖" }

$Action   = New-ScheduledTaskAction -Execute $Python -Argument "`"$Script`" --once" -WorkingDirectory $Dir
$Trigger  = New-ScheduledTaskTrigger -Once -At (Get-Date).AddMinutes(1) -RepetitionInterval (New-TimeSpan -Minutes 5)
$Settings = New-ScheduledTaskSettingsSet -MultipleInstances IgnoreNew -StartWhenAvailable -ExecutionTimeLimit (New-TimeSpan -Hours 2)
$Principal = New-ScheduledTaskPrincipal -UserId $env:USERNAME -LogonType Interactive
Register-ScheduledTask -TaskName "DouyinPublisher" -Action $Action -Trigger $Trigger -Settings $Settings -Principal $Principal -Force | Out-Null
Write-Host "已注册计划任务 DouyinPublisher（每 5 分钟一次）。卸载：Unregister-ScheduledTask -TaskName DouyinPublisher -Confirm:`$false"
