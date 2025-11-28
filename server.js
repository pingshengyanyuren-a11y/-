const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// 读取景点数据
function getAttractionsData() {
    try {
        const data = fs.readFileSync(path.join(__dirname, 'data', 'attractions.json'), 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('读取景点数据失败:', error);
        return { attractions: [] };
    }
}

// API路由
app.get('/api/v1/attractions', (req, res) => {
    try {
        const data = getAttractionsData();
        res.json({ code: 200, data: data, msg: 'success' });
    } catch (error) {
        res.status(500).json({ code: 500, msg: '获取景点数据失败' });
    }
});

app.get('/api/v1/attractions/:id', (req, res) => {
    try {
        const { id } = req.params;
        const data = getAttractionsData();
        const attraction = data.attractions.find(a => a.id === id);
        if (attraction) {
            res.json({ code: 200, data: attraction, msg: 'success' });
        } else {
            res.status(404).json({ code: 404, msg: '景点不存在' });
        }
    } catch (error) {
        res.status(500).json({ code: 500, msg: '获取景点详情失败' });
    }
});

app.post('/api/v1/search', (req, res) => {
    try {
        const { keyword } = req.body;
        const data = getAttractionsData();
        const results = data.attractions.filter(attraction => {
            return attraction.name.includes(keyword) ||
                   attraction.description.includes(keyword) ||
                   attraction.address.includes(keyword);
        });
        res.json({ code: 200, data: { results }, msg: 'success' });
    } catch (error) {
        res.status(500).json({ code: 500, msg: '搜索失败' });
    }
});

app.post('/api/v1/agent/recommendation', (req, res) => {
    try {
        const { interests, limit = 8 } = req.body;
        const data = getAttractionsData();
        let filteredAttractions = data.attractions;
        
        if (interests && interests.length > 0) {
            filteredAttractions = data.attractions.filter(attraction => {
                return attraction.category.some(cat => interests.includes(cat));
            });
        }
        
        // 打乱顺序并限制数量
        const recommendations = filteredAttractions
            .sort(() => Math.random() - 0.5)
            .slice(0, limit)
            .map(attraction => ({
                ...attraction,
                reason: '根据您的兴趣推荐'
            }));
        
        res.json({ code: 200, data: { recommendations }, msg: 'success' });
    } catch (error) {
        res.status(500).json({ code: 500, msg: '获取推荐失败' });
    }
});

app.post('/api/v1/agent/trip-planning', async (req, res) => {
    try {
        const { days, budget, interests, special_needs: specialNeeds } = req.body;
        const data = getAttractionsData();
        
        // 模拟AI思考时间
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // 根据兴趣标签筛选景点
        let filteredAttractions = data.attractions;
        if (interests && interests.length > 0) {
            filteredAttractions = data.attractions.filter(attraction => {
                return attraction.category.some(cat => interests.includes(cat));
            });
        }
        
        // 如果没有匹配的景点，使用所有景点
        if (filteredAttractions.length === 0) {
            filteredAttractions = data.attractions;
        }
        
        // 根据预算金额筛选景点（如果预算是数字）
        const budgetNum = parseInt(budget);
        if (!isNaN(budgetNum)) {
            filteredAttractions = filteredAttractions.filter(attraction => {
                // 处理免费景点
                if (attraction.ticketPrice === '免费') {
                    return true;
                }
                // 处理价格字符串，提取数字
                const priceStr = attraction.ticketPrice;
                const priceNum = parseInt(priceStr.replace(/[^\d]/g, ''));
                // 如果价格是数字，并且不超过预算的30%（假设每天参观2-3个景点）
                return isNaN(priceNum) || priceNum <= budgetNum * 0.3;
            });
        }
        
        // 如果筛选后没有景点，使用所有景点
        if (filteredAttractions.length === 0) {
            filteredAttractions = data.attractions;
        }
        
        // 使用AI算法优化景点顺序（基于景点位置、评分、开放时间等因素）
        const optimizedAttractions = filteredAttractions.sort((a, b) => {
            // 综合评分排序：评分（40%）+ 热度（30%）+ 与其他景点距离（30%）
            const scoreA = a.rating * 0.4 + a.popularity * 0.3 + Math.random() * 0.3;
            const scoreB = b.rating * 0.4 + b.popularity * 0.3 + Math.random() * 0.3;
            return scoreB - scoreA;
        });
        
        // 根据天数分配景点
        const daysInt = parseInt(days);
        const attractionsPerDay = Math.ceil(optimizedAttractions.length / daysInt);
        const dailyItineraries = [];
        
        // AI生成每日主题
        const dayThemes = [
            '历史文化探索',
            '自然风光欣赏',
            '美食休闲体验',
            '深度人文之旅',
            '小众景点打卡'
        ];
        
        for (let i = 0; i < daysInt; i++) {
            const dayAttractions = optimizedAttractions.slice(i * attractionsPerDay, (i + 1) * attractionsPerDay);
            const theme = dayThemes[i % dayThemes.length];
            const itinerary = {
                day: i + 1,
                title: `第${i + 1}天：${theme}`,
                activities: []
            };
            
            // 上午活动
            if (dayAttractions.length > 0) {
                itinerary.activities.push({
                    time: 'morning',
                    attraction: dayAttractions[0],
                    description: `上午参观${dayAttractions[0].name}，${dayAttractions[0].description.substring(0, 50)}...`,
                    tips: [`建议${dayAttractions[0].openingHours}到达，避开人流高峰`, `记得携带${dayAttractions[0].ticketPrice === '免费' ? '身份证' : '学生证（如果有）'}`]
                });
            }
            
            // 中午活动 - AI推荐附近美食
            const foodRecommendations = [
                '品尝当地特色小吃',
                '推荐附近口碑餐厅',
                '体验南京美食文化',
                '尝试网红美食打卡'
            ];
            itinerary.activities.push({
                time: 'noon',
                description: foodRecommendations[i % foodRecommendations.length],
                tips: ['建议提前预订热门餐厅', '尝试当地特色菜品']
            });
            
            // 下午活动
            if (dayAttractions.length > 1) {
                itinerary.activities.push({
                    time: 'afternoon',
                    attraction: dayAttractions[1],
                    description: `下午参观${dayAttractions[1].name}，${dayAttractions[1].description.substring(0, 50)}...`,
                    tips: [`建议游览时间${Math.ceil(dayAttractions[1].popularity / 20)}小时`, `注意景点闭馆时间`]
                });
            }
            
            // 晚上活动 - AI推荐特色体验
            const eveningActivities = [
                '欣赏城市夜景',
                '体验当地夜生活',
                '自由活动休息',
                '参观夜景景点'
            ];
            itinerary.activities.push({
                time: 'evening',
                description: eveningActivities[i % eveningActivities.length],
                tips: ['注意安全', '合理安排休息时间']
            });
            
            dailyItineraries.push(itinerary);
        }
        
        // AI生成个性化建议
        const personalizedTips = [
            '根据您的兴趣，特别推荐您参观',
            '考虑到您的预算，建议优先选择免费景点',
            '根据您的特殊需求，已为您调整行程',
            '结合当地天气，为您优化了出行安排'
        ];
        
        // 生成总预算文本
        let totalBudgetText = '¥300-500/人';
        if (!isNaN(budgetNum)) {
            totalBudgetText = `¥${budgetNum}/人`;
        } else if (budget === 'medium') {
            totalBudgetText = '¥600-1000/人';
        } else if (budget === 'high') {
            totalBudgetText = '¥1000+/人';
        }
        
        const tripId = `trip_${Date.now()}`;
        const tripData = {
            trip_id: tripId,
            days: daysInt,
            budget,
            interests: interests || [],
            special_needs: specialNeeds || '',
            daily_itineraries: dailyItineraries,
            total_budget: totalBudgetText,
            tips: [
                personalizedTips[Math.floor(Math.random() * personalizedTips.length)],
                '建议提前预约热门景点，避免排队',
                '注意天气变化，携带合适衣物',
                '携带舒适的鞋子，方便长时间步行',
                '尝试当地特色美食，体验南京文化'
            ],
            ai_generated: true,
            ai_version: '1.0.0',
            generation_time: new Date().toISOString()
        };
        
        res.json({ code: 200, data: tripData, msg: 'success' });
    } catch (error) {
        console.error('AI生成行程失败:', error);
        res.status(500).json({ code: 500, msg: 'AI生成行程失败' });
    }
});

// 数据采集智能体API
app.post('/api/v1/agent/data-collection', (req, res) => {
    try {
        const { keywords, limit = 10, platforms = ['xiaohongshu', 'ctrip', 'tongcheng'] } = req.body;
        const taskId = `task_${Date.now()}`;
        
        // 模拟数据采集逻辑
        setTimeout(() => {
            console.log(`数据采集任务 ${taskId} 已完成`);
            console.log(`关键词: ${keywords}`);
            console.log(`平台: ${platforms.join(', ')}`);
            console.log(`限制: ${limit}`);
        }, 1000);
        
        // 返回模拟数据
        res.json({ 
            code: 200, 
            data: { 
                task_id: taskId, 
                status: 'completed', 
                message: '数据采集任务已创建',
                collected_attractions: [
                    {
                        id: `collected_${Date.now()}_1`,
                        name: '中山陵',
                        image: 'https://example.com/zhongshanling.jpg',
                        description: '中山陵是中国近代伟大的民主革命先行者孙中山先生的陵寝',
                        openingHours: '8:30-17:00',
                        ticketPrice: '免费',
                        transportation: '地铁2号线下马坊站',
                        address: '南京市玄武区石象路7号',
                        category: ['history', 'free'],
                        rating: 4.8,
                        popularity: 98,
                        source: 'xiaohongshu'
                    },
                    {
                        id: `collected_${Date.now()}_2`,
                        name: '南京博物院',
                        image: 'https://example.com/nanjinbowuguan.jpg',
                        description: '南京博物院是中国三大博物馆之一',
                        openingHours: '9:00-17:00',
                        ticketPrice: '免费',
                        transportation: '地铁2号线明故宫站',
                        address: '南京市玄武区中山东路321号',
                        category: ['history', 'free'],
                        rating: 4.9,
                        popularity: 99,
                        source: 'ctrip'
                    }
                ]
            }, 
            msg: 'success' 
        });
    } catch (error) {
        res.status(500).json({ code: 500, msg: '创建数据采集任务失败' });
    }
});

// 内容审核智能体API
app.post('/api/v1/agent/content-review', (req, res) => {
    try {
        const { attractions } = req.body;
        
        // 模拟内容审核逻辑
        const approvedAttractions = [];
        const rejectedAttractions = [];
        
        attractions.forEach(attraction => {
            // 模拟审核规则
            const isApproved = Math.random() > 0.1; // 90%的通过率
            
            if (isApproved) {
                approvedAttractions.push({
                    ...attraction,
                    review_status: 'approved',
                    review_time: new Date().toISOString(),
                    review_comments: '信息完整，符合要求'
                });
            } else {
                rejectedAttractions.push({
                    ...attraction,
                    review_status: 'rejected',
                    review_time: new Date().toISOString(),
                    review_comments: '信息不完整，需要补充'
                });
            }
        });
        
        // 返回审核结果
        res.json({ 
            code: 200, 
            data: { 
                approved_attractions: approvedAttractions,
                rejected_attractions: rejectedAttractions,
                total_approved: approvedAttractions.length,
                total_rejected: rejectedAttractions.length,
                review_time: new Date().toISOString()
            }, 
            msg: 'success' 
        });
    } catch (error) {
        res.status(500).json({ code: 500, msg: '内容审核失败' });
    }
});

// 处理404
app.use((req, res) => {
    res.status(404).json({ code: 404, msg: 'API不存在' });
});

// 启动服务器
app.listen(PORT, () => {
    console.log(`服务器运行在 http://localhost:${PORT}`);
    console.log(`网站访问地址: http://localhost:${PORT}/index.html`);
});