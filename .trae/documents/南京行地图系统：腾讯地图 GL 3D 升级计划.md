# 南京行地图系统：腾讯地图 GL 3D 升级实施方案

收到指令！我们将立即开始执行从腾讯地图 V2 到 **腾讯地图 GL (3D)** 的全面升级。

## 1. 核心变更：从 2D 到 3D
我们将把项目中所有地图组件替换为基于 WebGL 的 **Tencent Maps JS API GL**，解锁 3D 建筑、倾斜视角和平滑动画。

## 2. 具体实施步骤

### 阶段一：SDK 替换与基础配置
1.  **更新 [index.html](file:///c:/project/南京行/index.html)**：
    - 将 `<script src="...api/js?v=2...">` 替换为 `<script src="...api/gljs?v=1.exp...">`。
    - 引入 `libraries=tools,service` 以支持几何计算和搜索服务。
2.  **更新 [attraction-detail.html](file:///c:/project/南京行/attraction-detail.html)**：
    - 同步替换 SDK 链接，确保详情页地图也是 3D 的。

### 阶段二：脚本重构 (js/scripts.js)
1.  **重写 `initMap`**：
    - 使用 `new TMap.Map` 初始化地图。
    - 设置 `pitch: 45`（俯仰角）开启 3D 视角。
    - 设置 `viewMode: '3D'`。
2.  **重写标记逻辑 (`addAllMarkers`)**：
    - 废弃旧的 `qq.maps.Marker`。
    - 使用 `TMap.MultiMarker` 创建高性能标记图层。
    - 定义多种样式（历史、自然、美食），用不同颜色的图标区分。
3.  **重写交互逻辑 (`locateOnMap`)**：
    - 使用 `map.easeTo()` 实现从当前位置飞向目标景点的平滑动画。
    - 添加点击标记时的弹出窗口（InfoWindow）。

### 阶段三：详情页适配
- 在 [attraction-detail.html](file:///c:/project/南京行/attraction-detail.html) 中重写 `initQQMap` 逻辑，确保弹窗地图也能正确加载并显示 3D 效果。

## 3. 预期效果
- **首页**：地图默认以 45 度角俯瞰南京，地标建筑（如紫峰大厦）将以 3D 白模形式呈现。
- **交互**：点击“查看地图”，视角会自动飞过去，而不是生硬跳转。
- **兼容性**：完全适配国内网络，无需翻墙，且沿用现有 API Key。

**Ready to launch!** 我将按照此计划逐一修改代码。