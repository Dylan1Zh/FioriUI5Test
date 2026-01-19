# VSCode自动清理node_modules工具

## 使用方法

### 方法1: 手动启动
```cmd
start-auto-clean.bat
```

### 方法2: PowerShell直接运行
```powershell
.\vscode-auto-clean.ps1 -WorkspacePath "C:\your\project\path"
```

### 方法3: VSCode任务
1. 在VSCode中按 `Ctrl+Shift+P`
2. 输入 "Tasks: Run Task"
3. 选择 "启动自动清理"

## 工作原理
- 监控VSCode进程状态
- 当检测到VSCode关闭时自动清理node_modules
- 支持递归清理所有子目录

## 注意事项
- 需要PowerShell执行权限
- 清理操作不可逆
- 建议在开发完成后使用