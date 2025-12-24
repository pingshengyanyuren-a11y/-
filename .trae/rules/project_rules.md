# Project Context
我正在开发“南京城市游攻略平台”。请严格基于我上传的《系统设计说明书SDD.docx》进行开发。

# Architecture & Tech Stack (Reference: SDD Section 5.1)
- **Frontend:** HTML5 (Semantic), Tailwind CSS (Mobile-First), Native JavaScript (ES6+).
- **Backend:** Node.js + Express.
- **Database:** JSON file storage (No SQL database).
- **Style:** 简洁、南京文化特色（参考 SDD 6.1）。

# Critical Data Models (Reference: SDD Section 4.1)
你在编写代码时，必须严格遵守以下 JSON 数据结构，不要捏造字段：
1. **Attractions:** { id, name, description, image, opening_hours, ticket_price, transportation, address, category, tags, rating }
2. **Notes:** { id, title, content, author, category, likes, collections, create_time }

# Coding Standards & Fixes
1. **Accessibility (A11y):** - 渲染景点图片时，必须使用数据模型中的 `name` 字段作为 `alt` 属性值。
   - 所有按钮必须有 aria-label。
2. **Compatibility:** - Tailwind 类名必须处理好移动端适配（使用 sm:, md: 前缀）。
3. **API Integration:**
   - 前端 fetch 请求必须指向 SDD Section 3.2.1 定义的接口（如 `/api/v1/attractions`）。
