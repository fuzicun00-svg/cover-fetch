# Cover Fetch

从抖音链接快速提取视频、文案、封面和图片，保存到相册。

## 快速开始

### 前置要求

- 微信开发者工具（Nightly 版本推荐）
- Python 3.9+
- Node.js 14+（可选，微信小程序开发）

### 1. 启动后端服务

\\\ash
cd server
uv sync
uv run uvicorn app.main:app --host 127.0.0.1 --port 8003 --reload
\\\

验证服务启动：访问 http://127.0.0.1:8003/docs

### 2. 在微信开发者工具中打开小程序

1. 打开微信开发者工具
2. 选择"导入项目"
3. 选择项目根目录 \D:\微信小程序\cover-fetch\
4. 点击"编译"

### 3. 测试链接

在小程序中粘贴抖音分享链接：

\\\
复制打开抖音，看看【静悄悄的作品】我的计划是自由和狂野# 风景图 # 旅行 # 风景... https://v.douyin.com/DVwJpi7pYRc/ :1pm e@B.TL GVL:/ 03/04
\\\

---

## 项目结构

\\\
cover-fetch/
├── miniprogram/              # 微信小程序代码
│   ├── pages/
│   │   └── index/           # 首页
│   ├── services/            # 网络请求服务
│   ├── utils/               # 工具函数
│   ├── app.js               # 应用入口
│   ├── app.json             # 应用配置
│   └── app.wxss             # 应用样式
├── server/                   # FastAPI 后端
│   ├── app/
│   │   └── main.py          # 应用入口
│   ├── tests/               # 测试
│   └── pyproject.toml       # 依赖配置
├── VISION.md                # 产品愿景
├── AGENTS.md                # 开发规范
└── project.config.json      # 微信配置
\\\

---

## 开发工作流

使用 GNADD 工作流开发：

\\\ash
# 查看项目状态
/prime-gnadd

# 创建新需求
/new-issue-gnadd

# 开始做功能
/start-issue-gnadd 1

# 提交检查点
/commit-gnadd

# 完成功能
/resolve-issue-gnadd
\\\

---

## 当前进度

**Issue #1: 项目框架搭建** ⏳ 进行中
- [x] 微信小程序目录结构
- [x] FastAPI 后端基础
- [ ] 本地测试验证

**Issue #2: 抖音链接解析**（待开始）
**Issue #3: 媒体提取与保存**（待开始）

---

## 技术栈

- **前端**：微信原生小程序（WXML + WXSS + JavaScript）
- **后端**：Python FastAPI
- **部署**：Windows 本地开发 + 微信开发者工具

---

## 许可证

MIT