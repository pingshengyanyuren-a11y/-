## 恢复完整的scripts.js文件

### 问题分析
scripts.js文件被意外截断，只有122行，导致南京特色景点、地图功能和AI行程规划功能无法正常工作。

### 解决方案
重新编写完整的scripts.js文件，包括以下功能：

1. **基础功能**
   - 导航栏滚动效果
   - 移动端菜单切换
   - 轮播图功能
   - 平滑滚动
   - 笔记点赞收藏功能

2. **数据管理**
   - 全局变量定义（allAttractions, allNotes, allFoods）
   - 数据加载功能（loadAllData）
   - 数据渲染功能（renderAttractions, renderNotes, renderFoods）

3. **地图功能**
   - 地图初始化（initMap）
   - 景点标记管理（addAllMarkers, clearMarkers）
   - 美食标记管理（searchNearbyFood, clearFoodMarkers）
   - 地图定位功能（locateOnMap）

4. **交互功能**
   - 景点分类筛选
   - 笔记筛选和排序
   - 美食分类筛选
   - 实时搜索功能
   - 收藏功能
   - AI行程规划功能

### 实施步骤
1. 删除当前不完整的scripts.js文件
2. 重新编写完整的scripts.js文件，包括所有必要的功能
3. 测试网站功能，确保所有功能正常工作

### 预期结果
1. 南京特色景点能正常显示
2. 地图功能能正常工作
3. AI行程规划功能能正常使用
4. 所有交互功能正常响应

### 后续优化
1. 优化代码结构，提高可维护性
2. 添加错误处理，提高网站稳定性
3. 优化性能，提高加载速度
4. 增强用户体验，添加更多交互效果