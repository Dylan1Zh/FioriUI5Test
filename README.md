# FioriUI5Test
Fiori UI5 tutorial

## Node Modules 清理工具

### 使用方法

#### 批处理版本 (clean-modules.bat)
```cmd
# 清理当前目录
clean-modules.bat

# 清理指定目录
clean-modules.bat "C:\your\project\path"
```

#### PowerShell版本 (clean-modules.ps1)
```powershell
# 清理当前目录
.\clean-modules.ps1

# 清理指定目录
.\clean-modules.ps1 -Path "C:\your\project\path"
```

### 功能特点
- 支持命令行参数
- 递归扫描所有子目录
- 自动统计删除数量
- 错误处理和状态反馈
- 可在任何终端中运行

### 注意事项
- 删除操作不可逆，请谨慎使用
- 确保没有正在运行的Node.js进程
- 建议在删除前备份重要项目