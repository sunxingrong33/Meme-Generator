# Meme Generator

一个功能完整的全栈表情包生成器应用，支持上传图片、添加文字、生成 meme 并保存到数据库。

## 技术栈

### 前端
- **React 18** - UI 框架
- **TypeScript** - 类型安全
- **Axios** - HTTP 客户端

### 后端
- **Express.js** - Web 框架
- **TypeScript** - 类型安全
- **MongoDB** - 数据库
- **Mongoose** - ODM
- **Multer** - 文件上传
- **Canvas** - 图片处理

## 功能特性

- ✅ 上传图片（支持 JPG, PNG, GIF）
- ✅ 添加顶部和底部文字
- ✅ 自动生成 meme（使用 Canvas API）
- ✅ 保存到 MongoDB 数据库
- ✅ 查看所有创建的 meme
- ✅ 删除 meme
- ✅ 响应式设计

## 项目结构

```
meme-generator/
├── client/                 # React 前端
│   ├── public/
│   ├── src/
│   │   ├── components/     # React 组件
│   │   ├── services/       # API 服务
│   │   ├── types/          # TypeScript 类型
│   │   ├── App.tsx
│   │   └── index.tsx
│   └── package.json
├── server/                 # Express 后端
│   ├── src/
│   │   ├── controllers/    # 控制器
│   │   ├── models/         # Mongoose 模型
│   │   ├── routes/         # 路由
│   │   ├── middleware/     # 中间件
│   │   └── server.ts       # 服务器入口
│   └── package.json
└── package.json            # 根目录配置
```

## 安装和运行

### 前置要求

- Node.js (v16 或更高)
- MongoDB (本地或云端)
- npm 或 yarn

### 安装步骤

1. **克隆仓库**
```bash
git clone <repository-url>
cd meme-generator
```

2. **安装所有依赖**
```bash
npm run install:all
```

或者手动安装：
```bash
# 安装根目录依赖
npm install

# 安装后端依赖
cd server
npm install

# 安装前端依赖
cd ../client
npm install
```

3. **配置环境变量**

在 `server` 目录下创建 `.env` 文件：
```bash
cd server
cp .env.example .env
```

编辑 `.env` 文件：
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/meme-generator
NODE_ENV=development
```

4. **启动 MongoDB**

如果使用本地 MongoDB：
```bash
mongod
```

或使用 Docker：
```bash
docker run -d -p 27017:27017 --name mongodb mongo
```

5. **运行应用**

**方式 1：同时启动前后端（推荐）**
```bash
# 在根目录运行
npm run dev
```

**方式 2：分别启动**

终端 1 - 启动后端：
```bash
cd server
npm run dev
```

终端 2 - 启动前端：
```bash
cd client
npm start
```

6. **访问应用**

- 前端：http://localhost:3000
- 后端 API：http://localhost:5000/api

## API 接口

### Meme 接口

| 方法 | 端点 | 描述 |
|------|------|------|
| POST | `/api/memes` | 创建新的 meme（上传图片 + 文字） |
| GET | `/api/memes` | 获取所有 meme |
| GET | `/api/memes/:id` | 获取单个 meme |
| DELETE | `/api/memes/:id` | 删除 meme |

### 请求示例

**创建 Meme：**
```bash
curl -X POST http://localhost:5000/api/memes \
  -F "image=@/path/to/image.jpg" \
  -F "topText=WHEN YOU" \
  -F "bottomText=FINALLY DEBUG THE CODE"
```

**获取所有 Memes：**
```bash
curl http://localhost:5000/api/memes
```

## 开发

### 构建生产版本

**后端：**
```bash
cd server
npm run build
npm start
```

**前端：**
```bash
cd client
npm run build
```

### 测试

```bash
# 后端测试
cd server
npm test

# 前端测试
cd client
npm test
```

## 生产部署

### 使用 Docker

```bash
# 构建镜像
docker-compose build

# 启动服务
docker-compose up -d
```

### 环境变量（生产）

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/meme-generator
NODE_ENV=production
```

## 故障排除

### MongoDB 连接失败
- 确保 MongoDB 服务正在运行
- 检查 `.env` 中的 `MONGODB_URI` 是否正确
- 如果使用 MongoDB Atlas，确保 IP 地址已添加到白名单

### 端口冲突
- 如果端口 3000 或 5000 已被占用，可以修改配置
- 前端：修改 `client/package.json` 中的 `PORT` 环境变量
- 后端：修改 `server/.env` 中的 `PORT`

### 图片上传失败
- 确保 `server/uploads` 目录存在且有写入权限
- 检查文件大小限制（默认 5MB）
- 确保文件格式为 JPG, PNG 或 GIF

## 贡献

欢迎提交 Issue 和 Pull Request！

## 许可证

ISC

## 作者

Built with ❤️ using React, Express, and MongoDB
