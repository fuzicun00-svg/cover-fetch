# Cover Fetch - Backend (FastAPI)

## 快速开始

### 1. 安装依赖

\\\ash
# 使用 uv（推荐）
uv sync

# 或使用 pip
pip install -r requirements.txt
\\\

### 2. 配置环境变量

\\\ash
cp .env.example .env
\\\

### 3. 启动服务

\\\ash
# 使用 uv
uv run uvicorn app.main:app --host 127.0.0.1 --port 8003 --reload

# 或直接运行
python -m uvicorn app.main:app --host 127.0.0.1 --port 8003 --reload
\\\

### 4. 访问文档

- Swagger UI: http://127.0.0.1:8003/docs
- ReDoc: http://127.0.0.1:8003/redoc

## 项目结构

\\\
server/
├── app/
│   ├── __init__.py
│   └── main.py          # FastAPI 应用入口
├── tests/               # 测试文件
├── pyproject.toml       # 依赖配置
└── README.md
\\\

## 接口列表

- \GET /ping\ - 健康检查
- \GET /health\ - 服务健康状态
- \POST /parse\ - 解析链接（待实现）
- \POST /download\ - 下载媒体（待实现）