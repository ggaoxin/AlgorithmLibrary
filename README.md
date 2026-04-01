# 科技专题服务算法库 API 演示

一个完整的科技专题服务算法库 API 文档和测试平台，提供9个深度挖掘算法的完整文档和在线测试功能。

## 功能特点

- 📚 完整的算法文档展示
- 🔧 9个科技专题深度分析算法的API调用示例
- 💻 支持多种编程语言（Python、cURL、Node.js）
- 🧪 在线测试功能，可直接调用后端API
- 📝 详细的参数说明和响应示例
- 🏗️ 三层算法架构：基础支撑能力、图谱与关联能力、专题深度分析能力

## 算法架构

### 第一层：基础支撑能力
1. **基础指标分析模型** - 用于对专题对象进行基础指标统计、对比和量化分析

### 第二层：图谱与关联能力
2. **产业全要素图谱** - 把产业中的企业、技术、人才、机构、政策、服务等要素关联起来，形成结构化认知基础

### 第三层：专题深度分析能力
3. **产业链深度分析模型** - 用于分析产业链上下游结构、关键环节和协同关系
4. **技术链深度分析模型构建** - 用于分析技术演进、技术关联和关键技术方向
5. **企业深度分析模型构建** - 用于分析企业能力、布局和竞争特征
6. **科研机构深度分析模型构建** - 用于分析科研机构的研究能力和创新布局
7. **人才深度分析模型构建** - 用于分析人才结构、分布和关联特征
8. **政策深度分析模型构建** - 用于分析政策内容、政策导向及影响范围
9. **产业服务深度分析模型构建** - 用于分析产业服务资源、服务能力和支撑体系
10. **产业综合分析模型构建** - 用于对产业发展情况进行综合研判和整体评估

## 快速开始

### 前置要求

- Node.js (v14 或更高版本)
- npm 或 yarn

### 安装依赖

```bash
npm install
```

### 启动后端服务

```bash
npm start
```

服务将在 `http://localhost:3000` 启动。

### 访问前端页面

在浏览器中打开 `index.html` 文件，或使用以下命令：

```bash
start index.html
```

## 使用说明

### 查看工具文档

1. 点击左侧导航栏中的工具名称
2. 查看工具描述、功能特点和适用场景
3. 查看API调用示例（支持Python、cURL、Node.js三种语言）
4. 查看请求参数说明和响应示例

### 在线测试工具

1. 点击页面顶部的"在线测试"按钮
2. 在测试面板中填写请求参数
3. 点击"执行测试"按钮发送API请求
4. 在右侧查看响应结果

## 项目结构

```
原型/
├── index.html          # 主页面
├── styles.css          # 样式文件
├── app.js             # 前端逻辑
├── server.js          # 后端API服务
├── package.json       # 项目配置
└── README.md          # 项目说明
```

## API 端点

后端提供以下API端点：

### 第一层：基础支撑能力
- `POST /api/v1/basic-indicator-analysis` - 基础指标分析模型

### 第二层：图谱与关联能力
- `POST /api/v1/industrial-element-graph` - 产业全要素图谱

### 第三层：专题深度分析能力
- `POST /api/v1/industrial-chain-analysis` - 产业链深度分析模型
- `POST /api/v1/technology-chain-analysis` - 技术链深度分析模型
- `POST /api/v1/enterprise-depth-analysis` - 企业深度分析模型
- `POST /api/v1/institution-depth-analysis` - 科研机构深度分析模型
- `POST /api/v1/talent-depth-analysis` - 人才深度分析模型
- `POST /api/v1/policy-depth-analysis` - 政策深度分析模型
- `POST /api/v1/service-depth-analysis` - 产业服务深度分析模型
- `POST /api/v1/comprehensive-analysis` - 产业综合分析模型

## 响应格式

所有API端点返回统一的响应格式：

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "tool": "工具名称",
    "result": { ... },
    "meta": {
      "processing_time": 0.123,
      "timestamp": "2024-01-01T00:00:00.000Z"
    }
  }
}
```

## 注意事项

1. **后端服务**：使用在线测试功能前，必须先启动后端服务（`npm start`）
2. **API地址**：默认为 `http://localhost:3000`，如需修改请编辑 `app.js` 文件中的 API 地址
3. **参数格式**：JSON格式的参数需要符合标准JSON语法
4. **超时设置**：API请求默认超时时间为30秒

## 开发说明

### 修改API地址

编辑 `app.js` 文件，找到 `executeTest()` 函数中的 API 地址：

```javascript
const response = await fetch(`http://localhost:3000${currentTool.endpoint}`, {
```

### 添加新工具

1. 在 `app.js` 的 `toolsData` 数组中添加新工具的定义
2. 在 `server.js` 中添加对应的API端点处理函数
3. 添加 `generateToolSpecificResult()` 函数中的结果生成逻辑

### 自定义样式

编辑 `styles.css` 文件，使用CSS变量自定义主题颜色：

```css
:root {
    --primary-color: #6366f1;
    --primary-hover: #4f46e5;
    /* ... 其他颜色变量 */
}
```

## 许可证

MIT License
