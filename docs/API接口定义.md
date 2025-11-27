# 南京城市游攻略平台 - 智能体API接口定义

## 一、API概述

### 1.1 基本信息

- **API版本**：v1
- **API前缀**：`/api/v1`
- **请求方法**：GET、POST
- **响应格式**：JSON
- **字符编码**：UTF-8

### 1.2 响应格式

#### 1.2.1 成功响应

```json
{
  "code": 200,
  "data": {...},
  "msg": "success"
}
```

#### 1.2.2 失败响应

```json
{
  "code": 4xx/5xx,
  "msg": "错误信息"
}
```

## 二、智能体API接口

### 2.1 数据采集智能体API

#### 2.1.1 采集景点数据

- **API端点**：`/api/v1/agent/data-collection`
- **请求方法**：POST
- **请求参数**：
  | 参数名 | 类型 | 必须 | 描述 |
  |--------|------|------|------|
  | keywords | string | 否 | 搜索关键词 |
  | limit | number | 否 | 采集数量限制 |
  | platforms | array | 否 | 采集平台列表，如["xiaohongshu", "ctrip", "tongcheng"] |

- **响应数据**：
  ```json
  {
    "code": 200,
    "data": {
      "task_id": "string",
      "status": "pending",
      "message": "数据采集任务已创建"
    },
    "msg": "success"
  }
  ```

#### 2.1.2 查询采集任务状态

- **API端点**：`/api/v1/agent/data-collection/{task_id}`
- **请求方法**：GET
- **响应数据**：
  ```json
  {
    "code": 200,
    "data": {
      "task_id": "string",
      "status": "completed",
      "message": "数据采集任务已完成",
      "result": {
        "attractions": [
          {
            "id": "string",
            "name": "string",
            "image": "string",
            "description": "string",
            "openingHours": "string",
            "ticketPrice": "string",
            "transportation": "string",
            "address": "string",
            "category": ["string"]
          }
        ]
      }
    },
    "msg": "success"
  }
  ```

### 2.2 内容审核智能体API

#### 2.2.1 审核景点数据

- **API端点**：`/api/v1/agent/content-review`
- **请求方法**：POST
- **请求参数**：
  | 参数名 | 类型 | 必须 | 描述 |
  |--------|------|------|------|
  | attractions | array | 是 | 待审核的景点数据 |

- **响应数据**：
  ```json
  {
    "code": 200,
    "data": {
      "approved_attractions": [
        {
          "id": "string",
          "name": "string",
          "image": "string",
          "description": "string",
          "openingHours": "string",
          "ticketPrice": "string",
          "transportation": "string",
          "address": "string",
          "category": ["string"],
          "status": "approved"
        }
      ],
      "rejected_attractions": [
        {
          "id": "string",
          "name": "string",
          "reason": "string"
        }
      ]
    },
    "msg": "success"
  }
  ```

### 2.3 智能推荐智能体API

#### 2.3.1 获取景点推荐

- **API端点**：`/api/v1/agent/recommendation`
- **请求方法**：POST
- **请求参数**：
  | 参数名 | 类型 | 必须 | 描述 |
  |--------|------|------|------|
  | user_id | string | 否 | 用户ID |
  | interests | array | 是 | 用户兴趣标签，如["history", "nature", "food"] |
  | location | object | 否 | 用户地理位置，如{"lat": 32.0603, "lng": 118.7969} |
  | limit | number | 否 | 推荐数量限制 |

- **响应数据**：
  ```json
  {
    "code": 200,
    "data": {
      "recommendations": [
        {
          "id": "string",
          "name": "string",
          "image": "string",
          "description": "string",
          "rating": 4.8,
          "distance": 1.2, // 单位：公里，仅当提供location时返回
          "category": ["string"],
          "reason": "推荐理由"
        }
      ]
    },
    "msg": "success"
  }
  ```

### 2.4 行程规划智能体API

#### 2.4.1 生成行程

- **API端点**：`/api/v1/agent/trip-planning`
- **请求方法**：POST
- **请求参数**：
  | 参数名 | 类型 | 必须 | 描述 |
  |--------|------|------|------|
  | days | number | 是 | 出行天数 |
  | budget | string | 是 | 预算范围，如"low"、"medium"、"high" |
  | interests | array | 是 | 用户兴趣标签，如["history", "nature", "food"] |
  | special_needs | string | 否 | 特殊需求，如"不爬山" |
  | start_location | object | 否 | 出发地点，如{"lat": 32.0603, "lng": 118.7969} |

- **响应数据**：
  ```json
  {
    "code": 200,
    "data": {
      "trip_id": "string",
      "days": 3,
      "budget": "medium",
      "interests": ["history", "nature", "food"],
      "special_needs": "不爬山",
      "daily_itineraries": [
        {
          "day": 1,
          "title": "历史文化之旅",
          "activities": [
            {
              "time": "morning",
              "attraction": {
                "id": "string",
                "name": "string",
                "image": "string",
                "description": "string",
                "openingHours": "string",
                "ticketPrice": "string",
                "transportation": "string",
                "address": "string"
              },
              "description": "上午活动描述"
            },
            {
              "time": "noon",
              "description": "中午活动描述"
            },
            {
              "time": "afternoon",
              "attraction": {
                "id": "string",
                "name": "string",
                "image": "string",
                "description": "string",
                "openingHours": "string",
                "ticketPrice": "string",
                "transportation": "string",
                "address": "string"
              },
              "description": "下午活动描述"
            },
            {
              "time": "evening",
              "description": "晚上活动描述"
            }
          ]
        }
      ],
      "total_budget": "¥600-800/人",
      "tips": ["建议提前预约景点", "注意天气变化"]
    },
    "msg": "success"
  }
  ```

#### 2.4.2 导出行程

- **API端点**：`/api/v1/agent/trip-planning/{trip_id}/export`
- **请求方法**：GET
- **请求参数**：
  | 参数名 | 类型 | 必须 | 描述 |
  |--------|------|------|------|
  | format | string | 否 | 导出格式，如"pdf"、"json"，默认"pdf" |

- **响应数据**：
  - PDF格式：返回二进制文件
  - JSON格式：返回JSON数据

## 三、前端集成示例

### 3.1 调用智能推荐API

```javascript
async function getRecommendations(interests, location) {
  try {
    const response = await fetch('/api/v1/agent/recommendation', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        interests: interests,
        location: location
      })
    });
    const data = await response.json();
    if (data.code === 200) {
      return data.data.recommendations;
    } else {
      throw new Error(data.msg);
    }
  } catch (error) {
    console.error('获取推荐结果失败:', error);
    return [];
  }
}
```

### 3.2 调用行程规划API

```javascript
async function planTrip(days, budget, interests, specialNeeds) {
  try {
    const response = await fetch('/api/v1/agent/trip-planning', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        days: days,
        budget: budget,
        interests: interests,
        special_needs: specialNeeds
      })
    });
    const data = await response.json();
    if (data.code === 200) {
      return data.data;
    } else {
      throw new Error(data.msg);
    }
  } catch (error) {
    console.error('生成行程失败:', error);
    return null;
  }
}
```

## 四、错误码说明

| 错误码 | 描述 |
|--------|------|
| 200 | 成功 |
| 400 | 请求参数错误 |
| 401 | 未授权 |
| 403 | 禁止访问 |
| 404 | 资源不存在 |
| 500 | 服务器内部错误 |
| 501 | 功能未实现 |
| 502 | 网关错误 |
| 503 | 服务不可用 |
| 504 | 网关超时 |

## 五、智能体集成步骤

1. **准备工作**：
   - 确保智能体已在Trae IDE中创建并配置完成
   - 确保智能体API服务已启动

2. **前端集成**：
   - 在前端代码中添加API调用函数
   - 处理API响应，展示结果给用户
   - 添加错误处理和加载状态

3. **测试验证**：
   - 测试API调用是否正常
   - 测试智能体功能是否正常
   - 测试响应数据是否符合预期

4. **部署上线**：
   - 部署前端应用
   - 部署智能体API服务
   - 配置域名和SSL证书

## 六、注意事项

1. **API调用频率**：
   - 避免频繁调用API，建议添加缓存机制
   - 遵守API调用频率限制

2. **数据安全**：
   - 保护用户隐私，不泄露用户个人信息
   - 使用HTTPS协议传输数据
   - 对敏感数据进行加密处理

3. **错误处理**：
   - 合理处理API调用错误
   - 向用户显示友好的错误信息
   - 记录错误日志，便于调试和优化

4. **性能优化**：
   - 优化API响应时间
   - 减少不必要的数据传输
   - 使用CDN加速静态资源

5. **版本管理**：
   - 遵循语义化版本控制
   - 向后兼容旧版本API
   - 及时更新API文档

## 七、总结

本API接口定义文件详细说明了南京城市游攻略平台智能体的API接口，包括数据采集、内容审核、智能推荐和行程规划四个智能体的API端点、请求参数和响应格式。通过这些API接口，前端应用可以与智能体进行交互，实现自动采集景点数据、审核景点信息、生成个性化推荐和行程规划等功能。

在集成智能体API时，建议遵循本文件中的规范和最佳实践，确保API调用的安全性、可靠性和性能。