# AIFlow 项目计划

## 1. 项目愿景

AIFlow 是一个以学习为主要目标的 AI 工作流产品，形态上会参考 Coze 这一类工具。

这个项目的目标不只是做出一个能用的软件，更重要的是在实现过程中理解真实工程里的核心思想：

- 现代 Vue 前端项目应该如何组织。
- TypeScript 如何帮助前端进行业务建模、接口约束和重构保护。
- 工作流编辑器如何建模节点、连线、输入和输出。
- Java 后端如何做领域建模、接口设计和模块划分。
- 模块化单体如何逐步演进为微服务。
- AI 模型调用、执行日志、失败重试和可观测性在系统中如何落地。

## 2. 学习原则

我们会用小步迭代的方式推进项目。

每一次有意义的修改，都尽量回答三个问题：

1. 我们正在解决什么问题？
2. 为什么这个设计比直接写一个临时方案更好？
3. 我们如何验证这个改动是正确的？

如果改动中涉及 TypeScript 类型设计，也需要额外讲清楚：

- 这里使用了哪些 TypeScript 语法。
- 这个类型在约束什么业务概念。
- 如果不用类型，可能会出现什么问题。
- 这个类型未来是否容易扩展。

项目会优先追求清晰的架构、可维护的代码和可理解的实现过程，而不是盲目堆功能。

## 3. 当前前端技术栈

- Vue 3
- TypeScript
- Vite
- Tailwind CSS
- Tiptap，用于富文本和 Prompt 编辑能力

当前前端状态：

- 已创建基础 Vite 项目。
- 已接入 Vue 单文件组件。
- 已通过 Tailwind 官方 Vite 插件接入 Tailwind CSS。
- 已验证 `npm run build` 可以正常构建。

## 4. 后端方向

后端计划使用 Java。

推荐起步技术栈：

- Java 21
- Spring Boot
- Maven
- PostgreSQL 或 MySQL
- MyBatis Plus 作为第一阶段 ORM 选择
- Redis

后续微服务技术栈：

- Spring Cloud Gateway
- Spring Cloud OpenFeign
- Spring Cloud LoadBalancer
- Spring Cloud CircuitBreaker + Resilience4j
- Nacos，用于服务发现和配置管理

## 5. 架构策略

项目不会一开始就直接做完整微服务。

推荐演进路径如下。

### 阶段一：前端基础骨架

先搭建前端应用壳：

- 应用整体布局
- 路由
- 基础页面
- 工作流工作区页面
- 通用 UI 组件

学习重点：

- Vue 项目结构
- TypeScript 基础类型、对象类型、数组类型和组件类型推导
- 组件边界划分
- Tailwind 布局方式
- 页面级组件和可复用组件的区别
- 基础前端架构思维

### 阶段二：工作流编辑器 MVP

实现一个最小可用的工作流编辑器：

- 画布区域
- 节点列表
- 基础节点组件
- 基础连线模型
- 选中节点
- 编辑节点属性
- Prompt 节点的基础富文本编辑能力
- 先将工作流数据保存在本地

学习重点：

- UI 状态建模
- TypeScript 联合类型、字面量类型、泛型和可扩展配置建模
- 节点和边的数据结构
- 组件通信
- 可视化编辑器的设计取舍
- Tiptap 和 ProseMirror 的基础文档模型

### 阶段三：后端模块化单体

创建 Spring Boot 后端，先采用模块化单体架构。

后端工程不在项目一开始就创建，而是在前端完成第一版工作流数据模型和静态编辑器 MVP 后启动。

启动后端工程的触发条件：

- 前端已经有第一版 `Workflow`、`WorkflowNode`、`WorkflowEdge` 数据结构。
- 工作流页面可以渲染静态节点和基础连线。
- 页面可以选中节点，并展示节点配置区域。
- Prompt 节点已经明确需要保存的富文本数据结构。

这样做的原因是：后端的第一版接口和表结构应该承接已经逐渐清晰的业务模型，而不是提前写出一组空泛的 CRUD。

初始模块：

- `workflow`：工作流定义、节点、连线
- `execution`：工作流运行实例、执行状态、执行日志
- `ai`：模型提供商抽象、Prompt 执行
- `project`：项目和工作空间管理
- `user`：用户和权限基础
- `common`：通用响应、异常、校验、工具类

学习重点：

- 领域建模
- REST API 设计
- 数据库表结构设计
- 分层架构
- DTO、实体、Service、Mapper/Repository 的职责划分

### 阶段四：工作流执行引擎

实现一个简单的执行引擎：

- 启动一次工作流运行
- 按依赖顺序执行节点
- 在节点之间传递输出数据
- 持久化执行状态
- 记录执行日志
- 处理失败节点

学习重点：

- 有向无环图执行
- 状态机思维
- 错误处理和重试设计
- 同步执行和异步执行的区别

### 阶段五：AI 能力集成

接入 AI 模型能力：

- 模型提供商接口
- OpenAI 兼容接口适配器
- Prompt 节点
- 对话或补全节点
- 请求和响应日志

学习重点：

- 适配器模式
- 模型提供商抽象
- TypeScript 接口、泛型和类型收窄在模型适配层中的使用
- 密钥管理
- 超时、重试和降级策略

### 阶段六：微服务演进

在模块化单体稳定后，再把部分模块拆成服务。

可能拆分出的服务：

- 网关服务
- 工作流服务
- 执行服务
- AI 服务
- 用户服务

学习重点：

- 服务边界
- API 网关
- 服务发现
- 服务间调用
- 熔断和限流
- 分布式可观测性

## 6. 初始产品模块

这个产品后续可以包含：

- 工作流编辑器
- 节点市场
- Prompt 或节点配置面板
- Tiptap 富文本 Prompt 编辑器
- 工作流执行控制台
- 运行历史
- 执行日志
- AI 模型提供商设置
- 项目和工作空间管理
- 工作流发布和部署
- 已发布工作流的 API 调用入口

## 7. 近期任务

建议接下来按下面的小任务推进：

1. 已完成：添加前端路由。
2. 已完成：创建应用整体布局。
3. 已完成：创建工作流工作区页面。
4. 已完成：将布局拆分为侧边栏、顶部栏、主内容区组件。
5. 定义第一版工作流 TypeScript 数据模型。
6. 在页面上渲染一个静态工作流节点。
7. 进行中：通过富文本实验室熟悉 Tiptap 基础用法。
8. 为 Prompt 节点接入基础 Tiptap 编辑器。
9. 在工作流编辑器 MVP 稳定后创建 Spring Boot 后端工程。

## 8. TypeScript 学习计划

TypeScript 会作为本项目的重要学习内容之一，不只停留在“给变量标类型”，而是用于真实业务建模。

学习方式：

- 每次新增类型时，讲清楚类型表达的业务含义。
- 每次使用泛型、联合类型、字面量类型、类型收窄时，结合当前代码解释。
- 每次出现类型错误时，优先把它当作学习机会，而不是机械修复。
- 前端模型会尽量为后端 Java DTO 和数据库设计提供参考。

近期会接触的 TypeScript 知识点：

- `type` 和 `interface` 的区别。
- 基础类型：`string`、`number`、`boolean`、数组。
- 对象类型和可选属性。
- 字面量类型，例如 `'start' | 'prompt' | 'condition'`。
- 联合类型和类型收窄。
- 泛型，例如 Tiptap 的 `Extension.create<Options>()`。
- 配置对象建模，例如关键词高亮规则。
- Vue 组件中的类型推导。
- API 响应和请求 DTO 类型设计。

## 9. 技术决策记录

### 决策：先采用模块化单体

后端先采用模块化单体，而不是一开始就做完整微服务。

原因：

- 这个项目最难的部分是工作流建模和执行，不是服务拆分。
- 模块化单体能保持开发简单，同时保留未来拆服务的边界。
- 单体更容易调试、测试，也更适合先学习核心业务概念。

### 决策：后续使用 Spring Cloud

当后端准备演进为微服务时，使用 Spring Cloud 体系。

初始微服务组件：

- Spring Cloud Gateway：用于 API 路由和网关层治理。
- Nacos：用于服务发现和配置管理。
- OpenFeign：用于服务间 HTTP 调用。
- Resilience4j：用于熔断、限流、重试等韧性能力。

### 决策：第一阶段优先使用 MyBatis Plus

第一版后端 ORM 优先选择 MyBatis Plus。

原因：

- 工作流系统经常需要清晰控制 SQL。
- MyBatis Plus 学习和调试成本较低。
- 它很适合常见 Java 业务系统。

### 决策：富文本使用 Tiptap

前端富文本能力选择 Tiptap。

主要使用场景：

- Prompt 节点编辑器。
- 节点说明编辑器。
- AI 输出展示。
- 工作流说明文档。
- 变量和节点输出引用，例如 `{{input.topic}}` 或 `{{node.extract.output}}`。

设计原则：

- 编辑时使用 Tiptap。
- 存储时优先保存 Tiptap JSON 文档结构，而不是只保存 HTML。
- 展示时可以从文档结构渲染为 HTML。
- 执行工作流时，将文档结构转换为纯文本或 Prompt 模板。

原因：

- HTML 更适合展示，不适合语义分析和变量校验。
- JSON 文档结构能保留段落、代码块、变量引用等语义。
- 后端后续可以解析变量、校验节点输出引用关系，并支持 Prompt 模板版本管理。

### 决策：前端 MVP 后再启动后端工程

后端工程将在前端完成第一版工作流编辑器 MVP 后启动。

具体来说，当我们有了第一版 `Workflow`、`WorkflowNode`、`WorkflowEdge`、节点配置和 Prompt 富文本数据结构后，再创建 Spring Boot 后端。

原因：

- 后端领域模型应该来自已经被前端原型验证过的业务概念。
- 过早创建后端容易变成空 Controller 和泛 CRUD。
- 先用前端原型探索业务语言，再用 Java 后端把这些概念固化成领域模型，更适合学习真实架构设计。

## 10. 进度日志

### 2026-07-06

- 继续完善 Tiptap 富文本实验室。
- 深入学习 Tiptap Decoration 机制，并确认 Decoration 只改变编辑器视图，不改变文档 JSON/HTML 数据。
- 为关键词高亮增加动态添加和删除能力。
- 将关键词数据模型拆分为配置层 `KeywordHighlightGroup` 和运行层 `KeywordHighlightRule`。
- 抽象 `KeywordMatcher` 接口，保留 `NaiveKeywordMatcher` 实现。
- 新增 `resolveKeywordMatches`，处理长词优先和重叠匹配冲突。
- 调研 DFA、Trie、failure pointer 和 Aho-Corasick 在关键词识别中的作用。
- 引入 MIT 许可证的 `modern-ahocorasick`。
- 新增 `AhoCorasickKeywordMatcher` adapter，并保持 resolver 负责冲突处理。
- 引入 Vitest，为 matcher 和 resolver 增加单元测试。
- 将测试文件移动到根目录 `tests`，让 `src` 保持运行时代码为主。

### 2026-07-05

- 创建 Vue + TypeScript + Vite 项目。
- 接入 Tailwind CSS。
- 添加初始 Vue 应用结构。
- 确认生产构建可以正常通过。
- 创建项目计划文档。
- 确认富文本技术栈选择 Tiptap。
- 确认后端工程在工作流编辑器 MVP 后启动。
- 添加 Vue Router。
- 创建应用布局、侧边栏、顶部栏。
- 创建总览页和工作流工作区页面。
- 确认前端应用骨架可以正常构建。
- 安装 Tiptap 相关依赖。
- 新增富文本实验室页面，先从最小 Tiptap 编辑器和 JSON/HTML 输出开始学习。
- 新增第一版 Tiptap Decoration 关键词高亮扩展，先写死高亮 `危险`。
- 将关键词高亮扩展改为通过 `.configure()` 配置关键词数组。
- 将关键词配置从字符串数组升级为规则数组，支持不同关键词使用不同高亮样式。
- 将关键词规则中的 CSS 类名配置改为业务语义 `level`，学习 TypeScript 字面量联合类型。
- 导出关键词规则类型，在页面中复用同一份规则数据驱动 Tiptap 扩展和规则列表 UI。
- 将关键词规则改为 Vue 响应式状态，并通过输入框动态添加规则。
- 为 Tiptap 关键词高亮扩展增加运行时 command，用于更新 ProseMirror plugin state。
- 为关键词规则列表增加删除能力，添加和删除都通过同一个 command 同步到 Tiptap 插件状态。
- 调整关键词 Decoration 视觉样式，避免背景和外扩边框遮挡相邻文字。
- 将关键词数据模型拆分为配置层 `KeywordHighlightGroup` 和运行层 `KeywordHighlightRule`，通过 flatten 函数转换。
- 抽象关键词匹配接口 `KeywordMatcher`，保留当前 `NaiveKeywordMatcher` 实现，为后续 DFA/Aho-Corasick 替换预留边界。
- 新增关键词匹配结果 resolver，在 naive matcher 基础上处理长词优先和重叠匹配冲突。
- 引入 Vitest，为 naive matcher 和 match resolver 增加单元测试。
- 引入 MIT 许可证的 `modern-ahocorasick`，新增 `AhoCorasickKeywordMatcher` adapter，并保持 resolver 处理重叠冲突。
- 将测试文件移动到根目录 `tests`，让 `src` 保持运行时代码为主。
- 将 TypeScript 学习正式纳入项目学习计划，后续涉及 TS 类型设计时同步讲解。
