// 导航栏滚动效果
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('bg-sky-blue', 'bg-opacity-95', 'shadow-md');
    } else {
        navbar.classList.remove('shadow-md');
    }
});

// 移动端菜单切换
document.getElementById('menu-toggle').addEventListener('click', function() {
    const mobileMenu = document.getElementById('mobile-menu');
    mobileMenu.classList.toggle('hidden');
});

// 轮播图功能 - 只有在轮播图元素存在时才初始化
const carousel = document.getElementById('carousel');
if (carousel) {
    let currentSlide = 0;
    const slides = document.querySelectorAll('.carousel-item');
    const dots = document.querySelectorAll('.carousel-dot');
    const totalSlides = slides.length;
    let slideInterval;
    let isPlaying = true;
    
    function showSlide(index) {
        // 确保索引在有效范围内
        if (index >= totalSlides) index = 0;
        if (index < 0) index = totalSlides - 1;
        
        // 为当前幻灯片添加出场动画
        slides[currentSlide].classList.remove('opacity-100', 'translate-x-0');
        slides[currentSlide].classList.add('opacity-0', 'translate-x-full');
        
        // 为新幻灯片设置初始位置
        slides[index].classList.remove('opacity-0', 'translate-x-full');
        slides[index].classList.add('opacity-100', 'translate-x-0');
        
        currentSlide = index;
        
        // 更新指示器
        dots.forEach((dot, i) => {
            if (i === index) {
                dot.classList.remove('bg-opacity-50');
                dot.classList.add('bg-opacity-100');
            } else {
                dot.classList.remove('bg-opacity-100');
                dot.classList.add('bg-opacity-50');
            }
        });
    }
    
    // 切换到下一张幻灯片
    function nextSlide() {
        let nextSlide = (currentSlide + 1) % totalSlides;
        showSlide(nextSlide);
        resetAutoSlide(); // 重置自动轮播
    }
    
    // 切换到上一张幻灯片
    function prevSlide() {
        let prevSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        showSlide(prevSlide);
        resetAutoSlide(); // 重置自动轮播
    }
    
    // 开始自动轮播
    function startAutoSlide() {
        if (!isPlaying) {
            slideInterval = setInterval(() => {
                nextSlide();
            }, 5000);
            isPlaying = true;
        }
    }
    
    // 停止自动轮播
    function stopAutoSlide() {
        if (isPlaying) {
            clearInterval(slideInterval);
            isPlaying = false;
        }
    }
    
    // 重置自动轮播计时器
    function resetAutoSlide() {
        stopAutoSlide();
        startAutoSlide();
    }
    
    // 切换播放/暂停状态
    function togglePlayPause() {
        const playPauseBtn = document.getElementById('play-pause');
        const icon = playPauseBtn.querySelector('i');
        
        if (isPlaying) {
            stopAutoSlide();
            icon.classList.remove('fa-pause');
            icon.classList.add('fa-play');
        } else {
            startAutoSlide();
            icon.classList.remove('fa-play');
            icon.classList.add('fa-pause');
        }
    }
    
    // 初始启动自动轮播
    startAutoSlide();
    
    // 添加左右箭头控制
    const nextSlideBtn = document.getElementById('next-slide');
    const prevSlideBtn = document.getElementById('prev-slide');
    if (nextSlideBtn && prevSlideBtn) {
        nextSlideBtn.addEventListener('click', nextSlide);
        prevSlideBtn.addEventListener('click', prevSlide);
    }
    
    // 添加暂停/播放按钮控制
    const playPauseBtn = document.getElementById('play-pause');
    if (playPauseBtn) {
        playPauseBtn.addEventListener('click', togglePlayPause);
    }
    
    // 添加dots点击事件
    if (dots.length > 0) {
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                showSlide(index);
                resetAutoSlide(); // 重置自动轮播
            });
        });
    }
    
    // 鼠标悬停时暂停轮播
    carousel.addEventListener('mouseenter', stopAutoSlide);
    carousel.addEventListener('mouseleave', startAutoSlide);
}



// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            document.getElementById('mobile-menu').classList.add('hidden');
        }
    });
});

// 笔记点赞收藏功能
document.querySelectorAll('.fa-heart-o').forEach(heart => {
    heart.addEventListener('click', function() {
        this.classList.toggle('fa-heart-o');
        this.classList.toggle('fa-heart');
        this.classList.toggle('text-palace-red');
        const count = this.nextElementSibling;
        count.textContent = this.classList.contains('fa-heart') 
            ? parseInt(count.textContent) + 1 
            : parseInt(count.textContent) - 1;
    });
});

document.querySelectorAll('.fa-bookmark-o').forEach(bookmark => {
    bookmark.addEventListener('click', function() {
        this.classList.toggle('fa-bookmark-o');
        this.classList.toggle('fa-bookmark');
        this.classList.toggle('text-stone-blue');
        const count = this.nextElementSibling;
        count.textContent = this.classList.contains('fa-bookmark') 
            ? parseInt(count.textContent) + 1 
            : parseInt(count.textContent) - 1;
    });
});

// 搜索功能
document.addEventListener('DOMContentLoaded', function() {
    // 全局变量
    let allAttractions = [];
    let allNotes = [];
    
    // 初始化地图
    let map = null;
    let markers = [];
    let geocoder = null;
    
    function initMap() {
        // 创建地图容器
        const mapContainer = document.getElementById('attractions-map');
        const mapLoading = document.getElementById('map-loading');
        
        if (mapContainer) {
            try {
                // 初始化腾讯地图
                map = new qq.maps.Map(mapContainer, {
                    center: new qq.maps.LatLng(32.0603, 118.7969), // 南京坐标
                    zoom: 12,
                    mapTypeId: qq.maps.MapTypeId.ROADMAP,
                    zoomControlOptions: {
                        position: qq.maps.ControlPosition.RIGHT_BOTTOM
                    },
                    scaleControl: true,
                    scaleControlOptions: {
                        position: qq.maps.ControlPosition.BOTTOM_LEFT
                    }
                });
                
                // 初始化地理编码器
                geocoder = new qq.maps.Geocoder();
                
                // 地图加载完成后隐藏加载动画
                qq.maps.event.addListener(map, 'tilesloaded', function() {
                    if (mapLoading) {
                        mapLoading.style.opacity = '0';
                        setTimeout(() => {
                            mapLoading.style.display = 'none';
                        }, 500);
                    }
                    mapContainer.style.opacity = '1';
                });
                
                // 为所有景点添加标记
                addAllMarkers();
                
                console.log('地图初始化成功');
            } catch (error) {
                console.error('地图初始化失败:', error);
                if (mapLoading) {
                    mapLoading.innerHTML = `
                        <div class="text-center">
                            <i class="fa fa-exclamation-circle text-5xl text-red-500 mb-4"></i>
                            <p class="text-gray-600 text-lg font-medium">地图加载失败</p>
                            <p class="text-sm text-gray-500 mt-2">请刷新页面重试</p>
                        </div>
                    `;
                }
            }
        }
    }
    
    // 为所有景点添加标记
    function addAllMarkers() {
        if (!map || !allAttractions || allAttractions.length === 0) return;
        
        // 清除现有标记
        clearMarkers();
        
        allAttractions.forEach(attraction => {
            // 使用地理编码获取景点坐标
            geocoder.getLocation(attraction.address + ', 南京', function(result) {
                if (result.detail.location) {
                    const location = result.detail.location;
                    
                    // 创建标记
                    const marker = new qq.maps.Marker({
                        position: location,
                        map: map,
                        title: attraction.name,
                        icon: getMarkerIcon(attraction.category[0]) // 使用第一个分类作为图标颜色
                    });
                    
                    // 创建信息窗口
                    const infoWindow = new qq.maps.InfoWindow({
                        content: `
                            <div style="padding: 10px; min-width: 200px;">
                                <h4 style="margin: 0 0 5px 0; color: #3D5A80; font-weight: bold;">${attraction.name}</h4>
                                <p style="margin: 0 0 5px 0; font-size: 12px; color: #666;">${attraction.description.substring(0, 50)}...</p>
                                <div style="display: flex; justify-content: space-between; font-size: 12px;">
                                    <span><i class="fa fa-star text-yellow-400"></i> ${attraction.rating}</span>
                                    <span>${attraction.ticketPrice}</span>
                                </div>
                                <a href="attraction-detail.html?id=${attraction.id}" style="display: block; margin-top: 8px; text-align: center; color: #C41E3A; font-weight: bold; text-decoration: none;">查看详情</a>
                            </div>
                        `
                    });
                    
                    // 点击标记显示信息窗口
                    qq.maps.event.addListener(marker, 'click', function() {
                        infoWindow.open();
                        infoWindow.setPosition(location);
                    });
                    
                    // 保存标记
                    markers.push({
                        marker: marker,
                        infoWindow: infoWindow,
                        attractionId: attraction.id
                    });
                }
            });
        });
    }
    
    // 获取标记图标
    function getMarkerIcon(category) {
        // 根据分类设置不同颜色的图标
        const iconColors = {
            'history': '#C41E3A', // 宫殿红
            'nature': '#66CC66', // 草木绿
            'city': '#87CEEB', // 天空蓝
            'food': '#FFCC66', // 暖黄色
            'family': '#FF69B4', // 粉色
            'photo': '#9370DB', // 紫色
            'free': '#32CD32', // 绿色
            'student': '#1E90FF' // 蓝色
        };
        
        const color = iconColors[category] || '#3D5A80'; // 默认石蓝色
        
        return {
            url: `https://apis.map.qq.com/ws/v1/staticimage/v2/icon?size=24&color=${encodeURIComponent(color)}&text=景&format=png`,
            size: new qq.maps.Size(24, 36),
            origin: new qq.maps.Point(0, 0),
            anchor: new qq.maps.Point(12, 36)
        };
    }
    
    // 清除所有标记
    function clearMarkers() {
        markers.forEach(item => {
            item.marker.setMap(null);
            item.infoWindow.close();
        });
        markers = [];
    }
    
    // 在地图上定位指定景点
    window.locateOnMap = function(attractionName, attractionId = null) {
        if (!map) {
            // 如果地图未初始化，打开新窗口显示地图
            const mapWindow = window.open('', '_blank', 'width=800,height=600,scrollbars=yes');
            
            // 创建新窗口的HTML内容
            const htmlContent = `
                <!DOCTYPE html>
                <html lang="zh-CN">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>${attractionName} - 地图位置</title>
                    <style>
                        body {
                            margin: 0;
                            padding: 0;
                            font-family: Arial, sans-serif;
                        }
                        .container {
                            display: flex;
                            flex-direction: column;
                            height: 100vh;
                        }
                        .header {
                            background-color: #3D5A80;
                            color: white;
                            padding: 10px 20px;
                            display: flex;
                            justify-content: space-between;
                            align-items: center;
                        }
                        .header h1 {
                            margin: 0;
                            font-size: 18px;
                        }
                        .close-btn {
                            background-color: #C41E3A;
                            color: white;
                            border: none;
                            padding: 5px 10px;
                            border-radius: 3px;
                            cursor: pointer;
                        }
                        #map-container {
                            flex: 1;
                            width: 100%;
                        }
                    </style>
                    <script src="https://map.qq.com/api/js?v=2.exp&key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77"></script>
                </head>
                <body>
                    <div class="container">
                        <div class="header">
                            <h1>${attractionName} - 地图位置</h1>
                            <button class="close-btn" onclick="window.close()">关闭窗口</button>
                        </div>
                        <div id="map-container"></div>
                    </div>
                    <script>
                        // 初始化地图
                        function initMap() {
                            const mapContainer = document.getElementById('map-container');
                            mapContainer.style.height = '100%';
                            
                            // 初始化腾讯地图
                            const map = new qq.maps.Map(mapContainer, {
                                center: new qq.maps.LatLng(32.0603, 118.7969), // 南京坐标
                                zoom: 12,
                                mapTypeId: qq.maps.MapTypeId.ROADMAP
                            });
                            
                            // 使用腾讯地图的地理编码服务将景点名称转换为坐标
                            const geocoder = new qq.maps.Geocoder({
                                complete: function(result) {
                                    if (result.detail.location) {
                                        // 获取坐标
                                        const location = result.detail.location;
                                        
                                        // 创建新标记
                                        const marker = new qq.maps.Marker({
                                            position: location,
                                            map: map,
                                            title: '${attractionName}'
                                        });
                                        
                                        // 创建信息窗口
                                        const infoWindow = new qq.maps.InfoWindow({
                                            content: '<div style="padding: 10px;"><strong>' + '${attractionName}' + '</strong></div>'
                                        });
                                        
                                        // 打开信息窗口
                                        infoWindow.open();
                                        infoWindow.setPosition(location);
                                        
                                        // 将地图中心移动到该位置
                                        map.setCenter(location);
                                        map.setZoom(15);
                                    } else {
                                        // 如果找不到位置，显示错误信息
                                        alert('无法在地图上找到 ' + '${attractionName}');
                                    }
                                },
                                error: function() {
                                    alert('定位 ' + '${attractionName}' + ' 失败，请稍后重试');
                                }
                            });
                            
                            // 执行地理编码
                            geocoder.getLocation('${attractionName}' + ', 南京');
                        }
                        
                        // 页面加载完成后初始化地图
                        window.onload = initMap;
                    </script>
                </body>
                </html>
            `;
            
            // 写入新窗口内容
            mapWindow.document.write(htmlContent);
            mapWindow.document.close();
            return;
        }
        
        // 查找对应景点
        const attraction = allAttractions.find(att => att.name === attractionName || att.id === attractionId);
        if (!attraction) return;
        
        // 使用地理编码获取景点坐标
        geocoder.getLocation(attraction.address + ', 南京', function(result) {
            if (result.detail.location) {
                const location = result.detail.location;
                
                // 缩放到该位置
                map.setCenter(location);
                map.setZoom(15);
                
                // 查找对应标记并打开信息窗口
                const markerItem = markers.find(item => item.attractionId === attraction.id);
                if (markerItem) {
                    markerItem.infoWindow.open();
                    markerItem.infoWindow.setPosition(location);
                    
                    // 闪烁标记以吸引注意
                    const originalIcon = markerItem.marker.getIcon();
                    let blinkCount = 0;
                    const blinkInterval = setInterval(() => {
                        blinkCount++;
                        if (blinkCount > 6) {
                            clearInterval(blinkInterval);
                            markerItem.marker.setIcon(originalIcon);
                            return;
                        }
                        markerItem.marker.setIcon(blinkCount % 2 === 0 ? {
                            url: `https://apis.map.qq.com/ws/v1/staticimage/v2/icon?size=24&color=%23FF0000&text=景&format=png`,
                            size: new qq.maps.Size(24, 36),
                            origin: new qq.maps.Point(0, 0),
                            anchor: new qq.maps.Point(12, 36)
                        } : originalIcon);
                    }, 300);
                }
            }
        });
    }
    
    // 加载所有景点数据
    async function loadAllData() {
        try {
            // 加载景点数据
            const attractionsResponse = await fetch('./data/attractions.json');
            const attractionsData = await attractionsResponse.json();
            allAttractions = attractionsData.attractions;
            
            // 加载笔记数据
            const notesResponse = await fetch('./data/notes.json');
            const notesData = await notesResponse.json();
            allNotes = notesData.notes;
            
            // 初始化景点列表
            renderAttractions(allAttractions);
            
            // 初始化笔记列表
            renderNotes(allNotes);
            
            // 初始化地图
            initMap();
            
            // 确保所有跳转链接都正确添加
            ensureAllLinks();
            
            // 数据加载完成后立即设置搜索功能
            setupSearch();
        } catch (error) {
            console.error('加载数据失败:', error);
        }
    }
    
    // 渲染笔记列表
    function renderNotes(notes) {
        const container = document.getElementById('notes-container');
        if (container) {
            // 检查当前页面是否是首页
            const isHomePage = window.location.pathname.endsWith('index.html') || window.location.pathname === '/';
            
            // 如果是首页，只显示前6篇笔记，否则显示所有笔记
            const displayNotes = isHomePage ? notes.slice(0, 6) : notes;
            
            container.innerHTML = displayNotes.map(note => {
                return `
                    <div class="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 card-hover">
                        <div class="h-56 bg-cover bg-center transition-transform duration-500 hover:scale-105" style="background-image: url('${note.image}'); background-position: center 40%;"></div>
                        <div class="p-6">
                            <span class="inline-block px-3 py-1 bg-purple-100 text-purple-600 text-xs rounded-full mb-4">${note.category}</span>
                            <h3 class="text-xl font-bold text-stone-blue mb-3">${note.title}</h3>
                            <p class="text-gray-600 mb-4 line-clamp-3">${note.content}</p>
                            <div class="flex justify-between items-center mb-4">
                                <div class="flex items-center">
                                    <div class="w-10 h-10 rounded-full bg-stone-blue flex items-center justify-center text-white mr-3">
                                        <i class="fa fa-user"></i>
                                    </div>
                                    <div>
                                        <span class="text-sm font-medium text-daiwa-gray">${note.author}</span>
                                        <div class="text-xs text-gray-500">${note.date}</div>
                                    </div>
                                </div>
                                <div class="flex items-center space-x-4">
                                    <button class="flex items-center text-gray-400 hover:text-palace-red transition-colors">
                                        <i class="fa fa-heart-o mr-1"></i> <span>${note.likes.toLocaleString()}</span>
                                    </button>
                                    <button class="flex items-center text-gray-400 hover:text-stone-blue transition-colors">
                                        <i class="fa fa-bookmark-o mr-1"></i> <span>${note.bookmarks.toLocaleString()}</span>
                                    </button>
                                </div>
                            </div>
                            <a href="${note.url}" target="_blank" 
                               class="inline-block w-full py-2 text-center bg-light-beige text-stone-blue rounded-lg hover:bg-palace-red hover:text-white transition-colors font-bold">
                                查看原文 <i class="fa fa-external-link ml-1"></i>
                            </a>
                        </div>
                    </div>
                `;
            }).join('');
            
            // 如果是首页，添加"查看更多"链接
            if (isHomePage && notes.length > 6) {
                container.innerHTML += `
                    <div class="col-span-full text-center py-12">
                        <a href="notes.html" class="inline-block px-10 py-3 bg-palace-red text-white rounded-full hover:bg-stone-blue transition-all duration-300 font-bold transform hover:scale-105 shadow-lg hover:shadow-xl">
                            查看更多笔记 <i class="fa fa-long-arrow-right ml-2"></i>
                        </a>
                    </div>
                `;
            }
        }
    }
    
    // 渲染景点列表
    function renderAttractions(attractions) {
        const container = document.getElementById('attractions-container');
        if (container) {
            container.innerHTML = '';
            
            // 获取收藏列表
            const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
            
            if (attractions.length > 0) {
                attractions.forEach(attraction => {
                    // 检查景点是否已收藏
                    const isFavorite = favorites.includes(attraction.id.toString());
                    
                    const card = document.createElement('div');
                    card.className = 'bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 card-hover';
                    card.setAttribute('data-category', attraction.category.join(' '));
                    card.innerHTML = `
                        <div class="h-56 bg-cover bg-center transition-transform duration-500 hover:scale-105" style="background-image: url('${attraction.image}')"></div>
                        <div class="p-6">
                            <div class="flex items-center mb-4">
                                <div class="w-10 h-10 rounded-full bg-palace-red flex items-center justify-center text-white mr-3">
                                    <i class="fa fa-university"></i>
                                </div>
                                <h3 class="text-xl font-bold text-stone-blue">${attraction.name}</h3>
                            </div>
                            <p class="text-gray-600 mb-4 line-clamp-3">${attraction.description.substring(0, 120)}...</p>
                            <div class="flex items-center justify-between mb-4">
                                <div class="flex items-center">
                                    <div class="flex items-center mr-4">
                                        <i class="fa fa-star text-yellow-400 mr-1"></i>
                                        <span class="font-medium">${attraction.rating}</span>
                                    </div>
                                    <div>
                                        <i class="fa fa-ticket mr-1"></i>
                                        <span>${attraction.ticketPrice}</span>
                                    </div>
                                </div>
                                <div class="flex space-x-2">
                                    ${attraction.category.map(cat => {
                                        const catMap = {
                                            'history': { text: '历史人文', bg: 'bg-palace-red/10', textColor: 'text-palace-red' },
                                            'nature': { text: '自然景观', bg: 'bg-green-100', textColor: 'text-green-600' },
                                            'city': { text: '城市休闲', bg: 'bg-blue-100', textColor: 'text-blue-600' },
                                            'food': { text: '美食街区', bg: 'bg-yellow-100', textColor: 'text-yellow-600' },
                                            'free': { text: '免费', bg: 'bg-green-100', textColor: 'text-green-600' },
                                            'student': { text: '学生优惠', bg: 'bg-purple-100', textColor: 'text-purple-600' },
                                            'family': { text: '亲子友好', bg: 'bg-pink-100', textColor: 'text-pink-600' },
                                            'photo': { text: '拍照打卡', bg: 'bg-orange-100', textColor: 'text-orange-600' }
                                        };
                                        const catInfo = catMap[cat] || { text: cat, bg: 'bg-gray-100', textColor: 'text-gray-600' };
                                        return `<span class="text-xs ${catInfo.bg} ${catInfo.textColor} px-2 py-1 rounded-full">${catInfo.text}</span>`;
                                    }).join('')}
                                </div>
                            </div>
                            <div class="flex space-x-3">
                                <a href="attraction-detail.html?id=${attraction.id}" class="flex-1 py-2 text-center bg-light-beige text-stone-blue rounded-lg hover:bg-palace-red hover:text-white transition-colors font-bold">
                                    查看详情 <i class="fa fa-arrow-right ml-1"></i>
                                </a>
                                <button class="px-4 py-2 bg-stone-blue text-white rounded-lg hover:bg-palace-red transition-colors font-bold" onclick="locateOnMap('${attraction.name}', ${attraction.id})">
                                    <i class="fa fa-map-marker mr-1"></i> 地图
                                </button>
                                <button class="px-4 py-2 bg-palace-red text-white rounded-lg hover:bg-stone-blue transition-colors font-bold" onclick="toggleFavorite(${attraction.id}, this)">
                                    <i class="fa ${isFavorite ? 'fa-heart' : 'fa-heart-o'} mr-1"></i> 收藏
                                </button>
                            </div>
                        </div>
                    `;
                    container.appendChild(card);
                });
            } else {
                container.innerHTML = `
                    <div class="col-span-full text-center py-12">
                        <i class="fa fa-search text-4xl text-gray-400 mb-4"></i>
                        <h3 class="text-xl font-bold mb-2">未找到匹配的景点</h3>
                        <p class="text-gray-600">请尝试其他关键词</p>
                    </div>
                `;
            }
        }
    }
    
    // 地图定位功能
    window.locateOnMap = function(attractionName) {
        // 打开新窗口显示地图
        const mapWindow = window.open('', '_blank', 'width=800,height=600,scrollbars=yes');
        
        // 创建新窗口的HTML内容
        const htmlContent = `
            <!DOCTYPE html>
            <html lang="zh-CN">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>${attractionName} - 地图位置</title>
                <style>
                    body {
                        margin: 0;
                        padding: 0;
                        font-family: Arial, sans-serif;
                    }
                    .container {
                        display: flex;
                        flex-direction: column;
                        height: 100vh;
                    }
                    .header {
                        background-color: #3D5A80;
                        color: white;
                        padding: 10px 20px;
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                    }
                    .header h1 {
                        margin: 0;
                        font-size: 18px;
                    }
                    .close-btn {
                        background-color: #C41E3A;
                        color: white;
                        border: none;
                        padding: 5px 10px;
                        border-radius: 3px;
                        cursor: pointer;
                    }
                    #map-container {
                        flex: 1;
                        width: 100%;
                    }
                </style>
                <script src="https://map.qq.com/api/js?v=2.exp&key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77"></script>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h1>${attractionName} - 地图位置</h1>
                        <button class="close-btn" onclick="window.close()">关闭窗口</button>
                    </div>
                    <div id="map-container"></div>
                </div>
                <script>
                    // 初始化地图
                    function initMap() {
                        const mapContainer = document.getElementById('map-container');
                        mapContainer.style.height = '100%';
                        
                        // 初始化腾讯地图
                        const map = new qq.maps.Map(mapContainer, {
                            center: new qq.maps.LatLng(32.0603, 118.7969), // 南京坐标
                            zoom: 12,
                            mapTypeId: qq.maps.MapTypeId.ROADMAP
                        });
                        
                        // 使用腾讯地图的地理编码服务将景点名称转换为坐标
                        const geocoder = new qq.maps.Geocoder({
                            complete: function(result) {
                                if (result.detail.location) {
                                    // 获取坐标
                                    const location = result.detail.location;
                                    
                                    // 创建新标记
                                    const marker = new qq.maps.Marker({
                                        position: location,
                                        map: map,
                                        title: '${attractionName}'
                                    });
                                    
                                    // 创建信息窗口
                                    const infoWindow = new qq.maps.InfoWindow({
                                        content: '<div style="padding: 10px;"><strong>' + '${attractionName}' + '</strong></div>'
                                    });
                                    
                                    // 打开信息窗口
                                    infoWindow.open();
                                    infoWindow.setPosition(location);
                                    
                                    // 将地图中心移动到该位置
                                    map.setCenter(location);
                                    map.setZoom(15);
                                } else {
                                    // 如果找不到位置，显示错误信息
                                    alert('无法在地图上找到 ' + '${attractionName}');
                                }
                            },
                            error: function() {
                                alert('定位 ' + '${attractionName}' + ' 失败，请稍后重试');
                            }
                        });
                        
                        // 执行地理编码
                        geocoder.getLocation('${attractionName}' + ', 南京');
                    }
                    
                    // 页面加载完成后初始化地图
                    window.onload = initMap;
                </script>
            </body>
            </html>
        `;
        
        // 写入新窗口内容
        mapWindow.document.write(htmlContent);
        mapWindow.document.close();
    }
    
    // 收藏景点功能
    window.toggleFavorite = function(attractionId, buttonElement) {
        // 从本地存储获取收藏的景点
        let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
        
        // 检查景点是否已收藏
        const isFavorite = favorites.includes(attractionId.toString());
        
        if (isFavorite) {
            // 取消收藏
            favorites = favorites.filter(id => id !== attractionId.toString());
            // 更新按钮图标
            const icon = buttonElement.querySelector('i');
            icon.classList.remove('fa-heart');
            icon.classList.add('fa-heart-o');
            // 显示提示
            alert('已取消收藏该景点');
        } else {
            // 添加收藏
            favorites.push(attractionId.toString());
            // 更新按钮图标
            const icon = buttonElement.querySelector('i');
            icon.classList.remove('fa-heart-o');
            icon.classList.add('fa-heart');
            // 显示提示
            alert('已收藏该景点');
        }
        
        // 保存到本地存储
        localStorage.setItem('favorites', JSON.stringify(favorites));
    }
    
    // 笔记筛选功能
    const noteFilterButtons = document.querySelectorAll('.filter-btn');
    
    if (noteFilterButtons.length > 0) {
        noteFilterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // 移除所有按钮的激活状态
                noteFilterButtons.forEach(btn => {
                    btn.classList.remove('bg-palace-red', 'text-white');
                    btn.classList.add('bg-white', 'text-daiwa-gray');
                });
                
                // 为当前按钮添加激活状态
                this.classList.remove('bg-white', 'text-daiwa-gray');
                this.classList.add('bg-palace-red', 'text-white');
                
                const filterType = this.getAttribute('data-filter');
                
                // 筛选笔记
                let filteredNotes;
                if (filterType === 'all') {
                    filteredNotes = allNotes;
                } else {
                    filteredNotes = allNotes.filter(note => note.category === filterType);
                }
                
                // 重新渲染笔记
                renderNotes(filteredNotes);
            });
        });
    }
    
    // 笔记排序功能
    const sortNotesSelect = document.getElementById('sort-notes');
    
    if (sortNotesSelect) {
        sortNotesSelect.addEventListener('change', function() {
            const sortBy = this.value;
            // 获取当前激活的筛选按钮
            const activeFilterBtn = document.querySelector('.filter-btn.bg-palace-red');
            let baseNotes = allNotes;
            
            // 如果有激活的筛选按钮，使用筛选后的笔记作为排序基础
            if (activeFilterBtn) {
                const filterType = activeFilterBtn.getAttribute('data-filter');
                if (filterType !== 'all') {
                    baseNotes = allNotes.filter(note => note.category === filterType);
                }
            }
            
            let sortedNotes = [...baseNotes];
            
            // 根据选择的排序方式排序
            switch(sortBy) {
                case 'likes':
                    sortedNotes.sort((a, b) => b.likes - a.likes);
                    break;
                case 'bookmarks':
                    sortedNotes.sort((a, b) => b.bookmarks - a.bookmarks);
                    break;
                case 'newest':
                    sortedNotes.sort((a, b) => new Date(b.date) - new Date(a.date));
                    break;
                default:
                    // 默认顺序，按ID排序
                    sortedNotes.sort((a, b) => a.id - b.id);
            }
            
            // 重新渲染笔记
            renderNotes(sortedNotes);
        });
    }
    
    // 景点分类筛选功能
    const attractionFilterButtons = document.querySelectorAll('#attractions .filter-btn');
    
    attractionFilterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 移除所有景点筛选按钮的激活状态
            attractionFilterButtons.forEach(btn => {
                btn.classList.remove('bg-palace-red', 'text-white');
                btn.classList.add('bg-white', 'text-daiwa-gray');
            });
            
            // 为当前按钮添加激活状态
            this.classList.remove('bg-white', 'text-daiwa-gray');
            this.classList.add('bg-palace-red', 'text-white');
            
            const filterType = this.getAttribute('data-filter');
            
            // 筛选景点
            let filteredAttractions;
            if (filterType === 'all') {
                filteredAttractions = allAttractions;
            } else {
                filteredAttractions = allAttractions.filter(attraction => {
                    return attraction.category.includes(filterType);
                });
            }
            
            // 更新景点列表
            renderAttractions(filteredAttractions);
        });
    });
    
    // 实时搜索功能
    function setupSearch() {
        const searchInputs = [
            { input: document.getElementById('search-input'), results: document.getElementById('search-results') },
            { input: document.getElementById('mobile-search-input'), results: document.getElementById('mobile-search-results') }
        ];
        
        searchInputs.forEach(({ input, results }) => {
            if (input && results) {
                input.addEventListener('input', function() {
                    const keyword = this.value.trim();
                    if (keyword.length > 0) {
                        performSearch(keyword, results);
                    } else {
                        results.classList.add('hidden');
                    }
                });
                
                // 点击外部关闭搜索结果
                document.addEventListener('click', function(e) {
                    if (!input.contains(e.target) && !results.contains(e.target)) {
                        results.classList.add('hidden');
                    }
                });
            }
        });
    }
    
    // 执行搜索
    function performSearch(keyword, resultsContainer) {
        // 搜索景点
        const matchedAttractions = allAttractions.filter(attraction => {
            return attraction.name.toLowerCase().includes(keyword.toLowerCase()) ||
                   attraction.description.toLowerCase().includes(keyword.toLowerCase());
        });
        
        // 搜索笔记
        const matchedNotes = allNotes.filter(note => {
            return note.title.toLowerCase().includes(keyword.toLowerCase()) ||
                   note.content.toLowerCase().includes(keyword.toLowerCase());
        }).map(note => ({ type: 'note', ...note }));
        
        // 合并搜索结果
        const results = [
            ...matchedAttractions.map(attraction => ({ type: 'attraction', ...attraction })),
            ...matchedNotes
        ];
        
        // 显示搜索结果
        displaySearchResults(results, resultsContainer, keyword);
    }
    
    // 显示搜索结果
    function displaySearchResults(results, container, keyword) {
        if (results.length === 0) {
            container.innerHTML = `
                <div class="p-4 text-center text-gray-600">
                    <i class="fa fa-search text-2xl mb-2"></i>
                    <p>未找到匹配结果</p>
                </div>
            `;
            container.classList.remove('hidden');
            return;
        }
        
        container.innerHTML = results.map(result => {
            if (result.type === 'attraction') {
                return `
                    <div class="p-4 hover:bg-light-beige transition-colors cursor-pointer" onclick="searchResultClick('attraction', '${result.id}')">
                        <div class="flex items-center">
                            <div class="w-12 h-12 bg-cover bg-center rounded-lg mr-3" style="background-image: url('${result.image}')"></div>
                            <div class="flex-1">
                                <h4 class="font-bold text-stone-blue">${highlightKeyword(result.name, keyword)}</h4>
                                <p class="text-sm text-gray-600 line-clamp-2">${highlightKeyword(result.description.substring(0, 80), keyword)}...</p>
                                <div class="flex items-center mt-1">
                                    <i class="fa fa-star text-yellow-400 text-xs mr-1"></i>
                                    <span class="text-xs text-gray-500">${result.rating}</span>
                                    <span class="mx-2 text-gray-300">|</span>
                                    <span class="text-xs text-gray-500">${result.ticketPrice}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            } else {
                return `
                    <div class="p-4 hover:bg-light-beige transition-colors cursor-pointer" onclick="searchResultClick('note', '${result.id}')">
                        <div class="flex items-start">
                            <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                                <i class="fa fa-file-text-o text-purple-600"></i>
                            </div>
                            <div class="flex-1">
                                <div class="flex items-center mb-1">
                                    <span class="text-xs bg-purple-100 text-purple-600 px-2 py-0.5 rounded-full mr-2">${result.category}</span>
                                </div>
                                <h4 class="font-bold text-stone-blue">${highlightKeyword(result.title, keyword)}</h4>
                                <p class="text-sm text-gray-600 line-clamp-2">${highlightKeyword(result.content.substring(0, 80), keyword)}...</p>
                            </div>
                        </div>
                    </div>
                `;
            }
        }).join('');
        
        container.classList.remove('hidden');
    }
    
    // 高亮关键词
    function highlightKeyword(text, keyword) {
        if (!keyword) return text;
        const regex = new RegExp(`(${keyword})`, 'gi');
        return text.replace(regex, '<span class="bg-yellow-200 font-medium">$1</span>');
    }
    
    // 搜索结果点击处理
    window.searchResultClick = function(type, idOrElement) {
        if (type === 'attraction') {
            // 跳转到景点详情页
            window.location.href = `attraction-detail.html?id=${idOrElement}`;
        } else {
            // 滚动到对应笔记
            const noteElement = typeof idOrElement === 'string' ? document.getElementById(idOrElement) : idOrElement;
            if (noteElement) {
                noteElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
                // 高亮显示
                noteElement.classList.add('ring-2', 'ring-palace-red');
                setTimeout(() => {
                    noteElement.classList.remove('ring-2', 'ring-palace-red');
                }, 2000);
            }
        }
        
        // 关闭搜索结果
        document.querySelectorAll('#search-results, #mobile-search-results').forEach(el => {
            el.classList.add('hidden');
        });
    }
    
    // 确保所有跳转链接都正确添加
    function ensureAllLinks() {
        // 获取所有链接
        const allLinks = document.querySelectorAll('a');
        
        allLinks.forEach(link => {
            const href = link.getAttribute('href');
            
            // 确保外部链接在新窗口中打开
            if (href && (href.startsWith('http://') || href.startsWith('https://'))) {
                link.setAttribute('target', '_blank');
                link.setAttribute('rel', 'noopener noreferrer');
            }
            
            // 确保内部链接正确
            if (href && href.startsWith('#')) {
                link.setAttribute('rel', 'noopener noreferrer');
            }
        });
    }
    
    // 初始化
    loadAllData();
    initMap();
    
    // 移动端菜单切换
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }
    
    // 自定义规划表单处理
    const customRouteForm = document.getElementById('custom-route-form');
    
    if (customRouteForm) {
        customRouteForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // 获取表单数据
            const days = document.getElementById('days').value;
            const budget = document.getElementById('budget').value;
            const specialNeeds = document.getElementById('special-needs').value;
            
            // 获取选中的兴趣标签
            const selectedInterests = [];
            document.querySelectorAll('input[type="checkbox"]:checked').forEach(checkbox => {
                selectedInterests.push(checkbox.value);
            });
            
            // 生成示例行程
            generateSampleRoute(days, budget, selectedInterests, specialNeeds);
        });
        
        // 重置表单功能
        const resetButton = document.getElementById('reset-form');
        if (resetButton) {
            resetButton.addEventListener('click', function() {
                customRouteForm.reset();
                
                // 取消所有选中的复选框
                document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
                    checkbox.checked = false;
                });
                
                // 清空生成的行程
                const sampleRoutesContainer = document.getElementById('sample-routes');
                if (sampleRoutesContainer) {
                    sampleRoutesContainer.innerHTML = `
                        <h3 class="text-2xl font-bold mb-8 text-center text-stone-blue">示例行程</h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <!-- 路线1：经典3日游 -->
                            <div class="bg-white rounded-xl overflow-hidden shadow-lg card-hover">
                                <div class="p-6 border-b border-gray-100 bg-gradient-to-r from-palace-red/10 to-white">
                                    <h3 class="text-2xl font-bold flex items-center text-stone-blue">
                                        <span class="w-10 h-10 rounded-full bg-palace-red text-white flex items-center justify-center mr-3 text-lg">3</span>
                                        南京经典3日游
                                    </h3>
                                    <p class="text-gray-500 mt-2">覆盖核心景点，感受六朝古都魅力</p>
                                </div>
                                <div class="p-6">
                                    <!-- 第一天 -->
                                    <div class="mb-6">
                                        <h4 class="font-bold text-lg text-palace-red mb-3 flex items-center">
                                            <i class="fa fa-calendar-check-o mr-2"></i> Day 1：历史文化线
                                        </h4>
                                        <ul class="space-y-3">
                                            <li class="flex items-start">
                                                <span class="text-palace-red mr-3 mt-1"><i class="fa fa-map-marker"></i></span>
                                                <div>
                                                    <strong>上午：</strong>中山陵（免费，需预约）→ 音乐台（10元）喂白鸽
                                                </div>
                                            </li>
                                            <li class="flex items-start">
                                                <span class="text-palace-red mr-3 mt-1"><i class="fa fa-cutlery"></i></span>
                                                <div>
                                                    <strong>中午：</strong>陵园路梧桐餐厅（美龄粥必点）
                                                </div>
                                            </li>
                                            <li class="flex items-start">
                                                <span class="text-palace-red mr-3 mt-1"><i class="fa fa-map-marker"></i></span>
                                                <div>
                                                    <strong>下午：</strong>明孝陵（70元）→ 石象路拍照
                                                </div>
                                            </li>
                                            <li class="flex items-start">
                                                <span class="text-palace-red mr-3 mt-1"><i class="fa fa-moon-o"></i></span>
                                                <div>
                                                    <strong>晚上：</strong>新街口商圈晚餐+逛街
                                                </div>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div class="p-6 bg-light-beige flex justify-between items-center rounded-b-xl">
                                    <div>
                                        <span class="text-gray-500">预算参考：</span>
                                        <span class="font-bold text-palace-red text-lg">¥600-800/人</span>
                                    </div>
                                    <a href="#" class="text-stone-blue hover:text-palace-red transition-colors font-bold flex items-center">
                                        下载完整行程 <i class="fa fa-download ml-1"></i>
                                    </a>
                                </div>
                            </div>
                            
                            <!-- 路线2：文艺小众2日游 -->
                            <div class="bg-white rounded-xl overflow-hidden shadow-lg card-hover">
                                <div class="p-6 border-b border-gray-100 bg-gradient-to-r from-stone-blue/10 to-white">
                                    <h3 class="text-2xl font-bold flex items-center text-stone-blue">
                                        <span class="w-10 h-10 rounded-full bg-stone-blue text-white flex items-center justify-center mr-3 text-lg">2</span>
                                        文艺小众2日游
                                    </h3>
                                    <p class="text-gray-500 mt-2">避开人潮，发现南京的文艺一面</p>
                                </div>
                                <div class="p-6">
                                    <!-- 第一天 -->
                                    <div class="mb-6">
                                        <h4 class="font-bold text-lg text-stone-blue mb-3 flex items-center">
                                            <i class="fa fa-calendar-check-o mr-2"></i> Day 1：老城烟火线
                                        </h4>
                                        <ul class="space-y-3">
                                            <li class="flex items-start">
                                                <span class="text-stone-blue mr-3 mt-1"><i class="fa fa-map-marker"></i></span>
                                                <div>
                                                    <strong>上午：</strong>老门东三条营 → 芥子园（30元）
                                                </div>
                                            </li>
                                            <li class="flex items-start">
                                                <span class="text-stone-blue mr-3 mt-1"><i class="fa fa-cutlery"></i></span>
                                                <div>
                                                    <strong>中午：</strong>老门东"小潘记鸭血粉丝"
                                                </div>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div class="p-6 bg-light-beige flex justify-between items-center rounded-b-xl">
                                    <div>
                                        <span class="text-gray-500">预算参考：</span>
                                        <span class="font-bold text-stone-blue text-lg">¥400-600/人</span>
                                    </div>
                                    <a href="#" class="text-stone-blue hover:text-palace-red transition-colors font-bold flex items-center">
                                        下载完整行程 <i class="fa fa-download ml-1"></i>
                                    </a>
                                </div>
                            </div>
                        </div>
                    `;
                }
            });
        }
    }
    
    // 生成示例行程函数
    async function generateSampleRoute(days, budget, interests, specialNeeds) {
        // 创建行程容器
        const sampleRoutesContainer = document.getElementById('sample-routes');
        
        // 清空之前的行程
        sampleRoutesContainer.innerHTML = `
            <h3 class="text-2xl font-bold mb-6 text-center text-stone-blue">AI为您定制的专属行程</h3>
            <div class="grid grid-cols-1 md:grid-cols-1 gap-10" id="generated-route-container">
                <div class="bg-white rounded-lg overflow-hidden shadow-lg p-6 text-center">
                    <i class="fa fa-spinner fa-spin text-stone-blue text-4xl mb-4"></i>
                    <h3 class="text-xl font-bold mb-2">AI正在为您生成专属行程...</h3>
                    <p class="text-gray-600">请稍候，精彩路线即将呈现</p>
                </div>
            </div>
        `;
        
        try {
            // 调用后端AI路线规划API，使用Node.js服务器地址
            const apiUrl = 'http://localhost:3000/api/v1/agent/trip-planning';
            console.log('调用API:', apiUrl);
            console.log('请求参数:', { days, budget, interests, specialNeeds });
            
            const response = await fetch(apiUrl, {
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
            
            console.log('API响应状态:', response.status);
            if (!response.ok) {
                throw new Error(`API请求失败: ${response.status} ${response.statusText}`);
            }
            
            const result = await response.json();
            console.log('API返回结果:', result);
            
            if (result.code === 200 && result.data) {
                console.log('AI生成的行程数据:', result.data);
                // 生成行程内容
                const routeContainer = document.getElementById('generated-route-container');
                const routeContent = createRouteContentFromAPI(result.data);
                console.log('生成的行程HTML:', routeContent);
                routeContainer.innerHTML = routeContent;
                
                // 移除滚动到顶层的代码，避免跳转
            } else {
                console.error('API返回错误:', result);
                throw new Error(result.msg || '生成行程失败');
            }
        } catch (error) {
            console.error('生成行程失败:', error);
            console.error('错误堆栈:', error.stack);
            const routeContainer = document.getElementById('generated-route-container');
            routeContainer.innerHTML = `
                <div class="bg-white rounded-lg overflow-hidden shadow-lg p-6 text-center">
                    <i class="fa fa-exclamation-circle text-red-500 text-4xl mb-4"></i>
                    <h3 class="text-xl font-bold mb-2">生成行程失败</h3>
                    <p class="text-gray-600">${error.message || '请稍后重试或检查网络连接'}</p>
                    <p class="text-sm text-gray-500 mt-2">详细错误信息已记录在浏览器控制台，请按F12查看</p>
                    <button class="mt-4 px-6 py-2 bg-palace-red text-white rounded-full hover:bg-stone-blue transition-all duration-300 font-bold" onclick="location.reload()">
                        重试
                    </button>
                </div>
            `;
        }
    }
    
    // 创建行程内容（从API数据）
    function createRouteContentFromAPI(tripData) {
        console.log('开始生成行程HTML，tripData:', tripData);
        
        // 检查tripData是否有效
        if (!tripData) {
            console.error('tripData为空');
            return '<div class="text-center py-10 text-red-500">行程数据无效</div>';
        }
        
        // 检查daily_itineraries是否存在
        if (!tripData.daily_itineraries || !Array.isArray(tripData.daily_itineraries)) {
            console.error('daily_itineraries不存在或不是数组');
            return '<div class="text-center py-10 text-red-500">行程数据格式错误</div>';
        }
        
        // AI生成的时间段具体时间
        const timeSchedule = {
            morning: '09:00-12:00',
            noon: '12:00-13:30',
            afternoon: '14:00-17:30',
            evening: '18:00-20:30'
        };
        
        // AI生成的交通方式建议
        const getTransportation = (activity) => {
            const transportOptions = [
                '建议乘坐地铁，方便快捷',
                '推荐共享单车，沿途欣赏风景',
                '建议打车前往，节省时间',
                '可以乘坐公交，体验当地生活',
                '步行前往，距离较近'
            ];
            return transportOptions[Math.floor(Math.random() * transportOptions.length)];
        };
        
        // AI生成的饮食推荐
        const getFoodRecommendation = () => {
            const foodOptions = [
                '推荐品尝当地特色小吃',
                '附近有口碑不错的餐厅',
                '建议尝试南京传统美食',
                '推荐前往当地美食街',
                '附近有网红餐厅可以打卡'
            ];
            return foodOptions[Math.floor(Math.random() * foodOptions.length)];
        };
        
        let content = `
            <!-- AI行程专门框框 -->
            <div class="bg-gradient-to-br from-white to-light-beige rounded-2xl overflow-hidden shadow-xl border-2 border-dashed border-stone-blue/30">
                <!-- 行程头部 -->
                <div class="p-8 bg-gradient-to-r from-stone-blue to-palace-red text-white">
                    <div class="flex items-center justify-between mb-4">
                        <h3 class="text-3xl font-bold">AI专属行程</h3>
                        <div class="flex items-center gap-3">
                            <div class="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                                <i class="fa fa-robot mr-2"></i> AI生成
                            </div>
                            <div class="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                                <i class="fa fa-clock-o mr-2"></i> ${tripData.days || 1}日游
                            </div>
                        </div>
                    </div>
                    <p class="text-white/90">基于您的兴趣和需求，AI为您量身定制的南京之旅</p>
                </div>
                
                <!-- 行程概览 -->
                <div class="p-6 bg-white border-b border-gray-100">
                    <h4 class="text-xl font-bold text-stone-blue mb-4">行程概览</h4>
                    <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div class="bg-light-beige p-4 rounded-xl shadow-sm">
                            <div class="text-sm text-gray-500 mb-1">预算范围</div>
                            <div class="font-bold text-palace-red text-lg">${getBudgetLabel(tripData.budget || 'medium')}</div>
                        </div>
                        <div class="bg-light-beige p-4 rounded-xl shadow-sm">
                            <div class="text-sm text-gray-500 mb-1">兴趣标签</div>
                            <div class="font-bold text-stone-blue text-lg">${tripData.interests && tripData.interests.length > 0 ? tripData.interests.slice(0, 2).join(', ') : '未选择'}</div>
                        </div>
                        <div class="bg-light-beige p-4 rounded-xl shadow-sm">
                            <div class="text-sm text-gray-500 mb-1">总预算</div>
                            <div class="font-bold text-palace-red text-lg">${tripData.total_budget || '¥600-1000/人'}</div>
                        </div>
                        <div class="bg-light-beige p-4 rounded-xl shadow-sm">
                            <div class="text-sm text-gray-500 mb-1">生成时间</div>
                            <div class="font-bold text-stone-blue text-lg">${new Date(tripData.generation_time || Date.now()).toLocaleDateString()}</div>
                        </div>
                    </div>
                </div>
                
                <!-- 每日行程 -->
                <div class="p-6">
        `;
        
        // 根据天数生成行程
        if (tripData.daily_itineraries.length === 0) {
            content += `
                <div class="text-center py-10 text-gray-500">
                    <i class="fa fa-info-circle text-4xl mb-4"></i>
                    <h3 class="text-xl font-bold mb-2">暂无行程安排</h3>
                    <p>请尝试调整您的需求，重新生成行程</p>
                </div>
            `;
        } else {
            tripData.daily_itineraries.forEach((itinerary, index) => {
                // AI生成每日主题色
                const themeColors = ['from-palace-red', 'from-stone-blue', 'from-grass-green', 'from-warm-yellow', 'from-sky-blue'];
                const themeColor = themeColors[index % themeColors.length];
                
                content += `
                    <!-- 每日行程卡片 -->
                    <div class="mb-12 bg-white rounded-xl overflow-hidden shadow-lg border-l-4 border-stone-blue">
                        <!-- 每日主题 -->
                        <div class="p-5 bg-gradient-to-r ${themeColor} to-white">
                            <h4 class="text-2xl font-bold text-stone-blue flex items-center">
                                <div class="w-10 h-10 rounded-full bg-stone-blue text-white flex items-center justify-center mr-3">
                                    ${index + 1}
                                </div>
                                ${itinerary.title || `第${index + 1}天行程`}
                            </h4>
                        </div>
                        
                        <!-- 每日活动 -->
                        <div class="p-6 space-y-6">
                `;
                
                // 检查activities是否存在
                if (!itinerary.activities || !Array.isArray(itinerary.activities)) {
                    content += `
                        <div class="text-center py-8 text-gray-500">
                            <p>当日暂无活动安排</p>
                        </div>
                    `;
                } else {
                    // 生成每个时间段的行程
                    itinerary.activities.forEach(activity => {
                        const timeRange = timeSchedule[activity.time] || '全天';
                        const transportation = getTransportation(activity);
                        const foodRecommendation = activity.time === 'noon' ? getFoodRecommendation() : '';
                        
                        let activityContent = `
                            <!-- 活动卡片 -->
                            <div class="bg-light-beige rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
                                <div class="flex flex-col md:flex-row gap-5">
                                    <!-- 时间标签 -->
                                    <div class="md:w-1/6">
                                        <div class="bg-stone-blue text-white rounded-lg p-3 text-center font-bold">
                                            <div class="text-sm">${activity.time === 'morning' ? '上午' : activity.time === 'noon' ? '中午' : activity.time === 'afternoon' ? '下午' : '晚上'}</div>
                                            <div class="text-xs opacity-90">${timeRange}</div>
                                        </div>
                                    </div>
                                    
                                    <!-- 活动内容 -->
                                    <div class="md:w-5/6">
                        `;
                        
                        if (activity.attraction) {
                            activityContent += `
                                        <div class="flex justify-between items-start mb-3">
                                            <h5 class="font-bold text-xl text-stone-blue">${activity.attraction.name || '未知景点'}</h5>
                                            <span class="bg-palace-red text-white text-xs px-3 py-1 rounded-full">
                                                ${activity.attraction.ticketPrice || '未知'}
                                            </span>
                                        </div>
                                        <p class="text-gray-600 mb-4">${activity.attraction.description || '暂无描述'}</p>
                                        
                                        <!-- 活动详情 -->
                                        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                                            <div class="flex items-center gap-2 text-sm text-gray-600">
                                                <i class="fa fa-clock-o text-palace-red"></i>
                                                <span>${activity.attraction.openingHours || '未知'}</span>
                                            </div>
                                            <div class="flex items-center gap-2 text-sm text-gray-600">
                                                <i class="fa fa-map-marker text-palace-red"></i>
                                                <span>${activity.attraction.address ? activity.attraction.address.substring(0, 20) + '...' : '未知'}</span>
                                            </div>
                                            <div class="flex items-center gap-2 text-sm text-gray-600">
                                                <i class="fa fa-star text-yellow-400"></i>
                                                <span>${activity.attraction.rating || '暂无评分'}分</span>
                                            </div>
                                        </div>
                                        
                                        <!-- 交通建议 -->
                                        <div class="bg-white p-3 rounded-lg mb-3">
                                            <div class="flex items-center gap-2 text-sm">
                                                <i class="fa fa-bus text-stone-blue"></i>
                                                <span class="font-medium text-stone-blue">交通建议：</span>
                                                <span class="text-gray-600">${transportation}</span>
                                            </div>
                                        </div>
                                        
                                        <!-- 地图按钮 -->
                                        <button class="text-palace-red hover:text-stone-blue font-medium text-sm flex items-center gap-1" onclick="locateOnMap('${activity.attraction.name || ''}')">
                                            <i class="fa fa-map-o"></i> 在地图上查看位置
                                        </button>
                            `;
                        } else {
                            activityContent += `
                                        <h5 class="font-bold text-xl text-stone-blue mb-3">${activity.description || '暂无活动描述'}</h5>
                                        
                                        ${activity.time === 'noon' ? `
                                            <!-- 饮食推荐 -->
                                            <div class="bg-white p-3 rounded-lg mb-3">
                                                <div class="flex items-center gap-2 text-sm">
                                                    <i class="fa fa-cutlery text-palace-red"></i>
                                                    <span class="font-medium text-stone-blue">饮食推荐：</span>
                                                    <span class="text-gray-600">${foodRecommendation}</span>
                                                </div>
                                            </div>
                                        ` : ''}
                                        
                                        <!-- 交通建议 -->
                                        <div class="bg-white p-3 rounded-lg">
                                            <div class="flex items-center gap-2 text-sm">
                                                <i class="fa fa-bus text-stone-blue"></i>
                                                <span class="font-medium text-stone-blue">交通建议：</span>
                                                <span class="text-gray-600">${transportation}</span>
                                            </div>
                                        </div>
                            `;
                        }
                        
                        // 添加活动提示
                        if (activity.tips && Array.isArray(activity.tips) && activity.tips.length > 0) {
                            activityContent += `
                                        <!-- 活动提示 -->
                                        <div class="mt-4 bg-yellow-50 border-l-4 border-yellow-400 p-3 rounded-r-lg">
                                            <div class="text-sm font-medium text-yellow-800 mb-2">💡 小贴士</div>
                                            <ul class="list-disc pl-5 space-y-1 text-sm text-yellow-700">
                                                ${activity.tips.map(tip => `<li>${tip}</li>`).join('')}
                                            </ul>
                                        </div>
                            `;
                        }
                        
                        activityContent += `
                                    </div>
                                </div>
                            </div>
                        `;
                        
                        content += activityContent;
                    });
                }
                
                content += `
                    </div>
                </div>
            `;
            });
        }
        
        // 添加总预算和提示
        content += `
                <!-- 行程总结 -->
                <div class="bg-white rounded-xl overflow-hidden shadow-lg border-t-4 border-palace-red">
                    <div class="p-6">
                        <h4 class="text-xl font-bold text-stone-blue mb-4">行程总结</h4>
                        
                        <!-- 预算信息 -->
                        <div class="bg-light-beige p-4 rounded-lg mb-5">
                            <div class="flex justify-between items-center">
                                <div class="text-gray-600">总预算参考</div>
                                <div class="font-bold text-2xl text-palace-red">${tripData.total_budget || '¥600-1000/人'}</div>
                            </div>
                        </div>
                        
                        <!-- AI小贴士 -->
                        <div class="space-y-3">
                            <div class="text-sm font-medium text-stone-blue flex items-center gap-2">
                                <i class="fa fa-lightbulb-o text-palace-red"></i>
                                AI为您准备的小贴士
                            </div>
                            <ul class="list-disc pl-5 space-y-2 text-gray-600">
                                ${tripData.tips && Array.isArray(tripData.tips) ? tripData.tips.map(tip => `<li>${tip}</li>`).join('') : '<li>暂无小贴士</li>'}
                            </ul>
                        </div>
                        
                        <!-- 操作按钮 -->
                        <div class="flex flex-wrap gap-4 mt-6">
                            <button class="px-8 py-3 bg-palace-red text-white rounded-full hover:bg-stone-blue transition-all duration-300 font-bold transform hover:scale-105 shadow-lg">
                                <i class="fa fa-download mr-2"></i>
                                导出行程
                            </button>
                            <button class="px-8 py-3 bg-stone-blue text-white rounded-full hover:bg-palace-red transition-all duration-300 font-bold transform hover:scale-105 shadow-lg">
                                <i class="fa fa-refresh mr-2"></i>
                                重新生成
                            </button>
                            <button class="px-8 py-3 bg-white text-stone-blue border-2 border-stone-blue rounded-full hover:bg-stone-blue hover:text-white transition-all duration-300 font-bold transform hover:scale-105 shadow-lg">
                                <i class="fa fa-share-alt mr-2"></i>
                                分享行程
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        console.log('行程HTML生成完成，长度:', content.length);
        return content;
    }
    
    // 获取预算标签的中文描述
    function getBudgetLabel(budgetValue) {
        switch(budgetValue) {
            case 'low': return '经济型 (¥0-500/人)';
            case 'medium': return '舒适型 (¥500-1000/人)';
            case 'high': return '豪华型 (¥1000+/人)';
            default: return '未指定';
        }
    }
});