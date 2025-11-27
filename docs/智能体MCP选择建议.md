# 智能体MCP选择建议

根据您提供的MCP列表和南京城市游攻略平台的需求，以下是每个智能体的MCP选择建议：

## 一、南京景点数据采集智能体

### 推荐MCP：
1. **xiaohongshu MCP**（小红书MCP）
2. **Puppeteer**

### 选择理由：
- **xiaohongshu MCP**：专为小红书平台设计，支持从小红书采集笔记、评论等数据，非常适合您采集南京景点的小红书攻略
- **Puppeteer**：支持网页自动化和数据采集，可以从携程、同程等其他平台采集景点信息

### 如何使用：
1. 启用 xiaohongshu MCP 和 Puppeteer
2. 使用 xiaohongshu MCP 的 `mcp_xiaohongshu_MCP_search_notes` 函数搜索南京景点笔记
3. 使用 xiaohongshu MCP 的 `mcp_xiaohongshu_MCP_get_note_content` 函数获取笔记内容
4. 使用 Puppeteer 从其他平台采集景点信息
5. 将采集到的数据整合为统一的JSON格式

## 二、南京景点内容审核智能体

### 推荐MCP：
**Sequential Thinking**（顺序思考MCP）

### 选择理由：
- 支持逻辑思考和内容分析
- 可以帮助您审核景点信息的真实性、准确性和完整性
- 适合处理结构化的内容审核任务

### 如何使用：
1. 启用 Sequential Thinking MCP
2. 使用 `mcp_Sequential_Thinking_sequentialthinking` 函数分析采集到的景点信息
3. 检查信息的完整性：名称、图片、简介、开放时间、门票价格、交通信息、地址
4. 评估信息的真实性和客观性
5. 过滤虚假信息和夸大其词的内容

## 三、南京景点智能推荐智能体

### 推荐MCP：
**Sequential Thinking**（顺序思考MCP）

### 选择理由：
- 支持复杂的逻辑推理和推荐算法
- 可以根据用户兴趣标签生成个性化推荐
- 适合处理基于多因素的推荐任务

### 如何使用：
1. 启用 Sequential Thinking MCP
2. 收集用户的兴趣标签和行为数据
3. 使用 `mcp_Sequential_Thinking_sequentialthinking` 函数分析用户偏好
4. 根据相关性、热度、好评度生成推荐结果
5. 返回个性化的景点推荐列表

## 四、南京行程规划智能体

### 推荐MCP：
1. **腾讯地图**
2. **Sequential Thinking**（顺序思考MCP）

### 选择理由：
- **腾讯地图**：提供地理位置、路线规划、交通信息等功能，非常适合行程规划
- **Sequential Thinking**：支持复杂的行程安排和时间管理

### 如何使用：
1. 启用 腾讯地图 和 Sequential Thinking MCP
2. 使用 腾讯地图 的 `mcp_3rd_party_mcp_server_qq_map_mcp_directionDriving` 等函数获取交通信息和路线
3. 使用 腾讯地图 的 `mcp_3rd_party_mcp_server_qq_map_mcp_placeSearchNearby` 函数获取附近景点
4. 使用 Sequential Thinking MCP 的 `mcp_Sequential_Thinking_sequentialthinking` 函数优化行程安排
5. 根据用户输入的天数、预算、兴趣标签生成详细行程

## 五、MCP启用方法

1. 在Trae IDE中，点击左侧导航栏的"工具"按钮
2. 找到您需要启用的MCP
3. 勾选MCP左侧的复选框
4. 点击"保存"按钮

## 六、智能体创建步骤

1. 点击左侧导航栏的"智能体"按钮
2. 点击"创建智能体"按钮
3. 选择"智能生成"模式
4. 选择合适的MCP
5. 配置智能体参数
6. 保存并测试智能体

## 七、总结

根据您的项目需求和可用的MCP，以上是每个智能体的最佳MCP选择。通过合理使用这些MCP，您可以创建功能强大的智能体，为南京城市游攻略平台提供智能支持。

如果您在使用过程中遇到任何问题，可以随时参考Trae IDE的官方文档或联系技术支持。