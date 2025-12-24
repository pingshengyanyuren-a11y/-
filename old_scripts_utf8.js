// 瀵艰埅鏍忔粴鍔ㄦ晥鏋?window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('bg-sky-blue', 'bg-opacity-95', 'shadow-md');
    } else {
        navbar.classList.remove('shadow-md');
    }
});

// 绉诲姩绔彍鍗曞垏鎹?document.getElementById('menu-toggle').addEventListener('click', function() {
    const mobileMenu = document.getElementById('mobile-menu');
    mobileMenu.classList.toggle('hidden');
});

// 杞挱鍥惧姛鑳?- 鍙湁鍦ㄨ疆鎾浘鍏冪礌瀛樺湪鏃舵墠鍒濆鍖?const carousel = document.getElementById('carousel');
if (carousel) {
    let currentSlide = 0;
    const slides = document.querySelectorAll('.carousel-item');
    const dots = document.querySelectorAll('.carousel-dot');
    const totalSlides = slides.length;
    let slideInterval;
    let isPlaying = true;
    
    function showSlide(index) {
        // 纭繚绱㈠紩鍦ㄦ湁鏁堣寖鍥村唴
        if (index >= totalSlides) index = 0;
        if (index < 0) index = totalSlides - 1;
        
        // 涓哄綋鍓嶅够鐏墖娣诲姞鍑哄満鍔ㄧ敾
        slides[currentSlide].classList.remove('opacity-100', 'translate-x-0');
        slides[currentSlide].classList.add('opacity-0', 'translate-x-full');
        
        // 涓烘柊骞荤伅鐗囪缃垵濮嬩綅缃?        slides[index].classList.remove('opacity-0', 'translate-x-full');
        slides[index].classList.add('opacity-100', 'translate-x-0');
        
        currentSlide = index;
        
        // 鏇存柊鎸囩ず鍣?        dots.forEach((dot, i) => {
            if (i === index) {
                dot.classList.remove('bg-opacity-50');
                dot.classList.add('bg-opacity-100');
            } else {
                dot.classList.remove('bg-opacity-100');
                dot.classList.add('bg-opacity-50');
            }
        });
    }
    
    // 鍒囨崲鍒颁笅涓€寮犲够鐏墖
    function nextSlide() {
        let nextSlide = (currentSlide + 1) % totalSlides;
        showSlide(nextSlide);
        resetAutoSlide(); // 閲嶇疆鑷姩杞挱
    }
    
    // 鍒囨崲鍒颁笂涓€寮犲够鐏墖
    function prevSlide() {
        let prevSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        showSlide(prevSlide);
        resetAutoSlide(); // 閲嶇疆鑷姩杞挱
    }
    
    // 寮€濮嬭嚜鍔ㄨ疆鎾?    function startAutoSlide() {
        if (!isPlaying) {
            slideInterval = setInterval(() => {
                nextSlide();
            }, 5000);
            isPlaying = true;
        }
    }
    
    // 鍋滄鑷姩杞挱
    function stopAutoSlide() {
        if (isPlaying) {
            clearInterval(slideInterval);
            isPlaying = false;
        }
    }
    
    // 閲嶇疆鑷姩杞挱璁℃椂鍣?    function resetAutoSlide() {
        stopAutoSlide();
        startAutoSlide();
    }
    
    // 鍒囨崲鎾斁/鏆傚仠鐘舵€?    function togglePlayPause() {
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
    
    // 鍒濆鍚姩鑷姩杞挱
    startAutoSlide();
    
    // 娣诲姞宸﹀彸绠ご鎺у埗
    const nextSlideBtn = document.getElementById('next-slide');
    const prevSlideBtn = document.getElementById('prev-slide');
    if (nextSlideBtn && prevSlideBtn) {
        nextSlideBtn.addEventListener('click', nextSlide);
        prevSlideBtn.addEventListener('click', prevSlide);
    }
    
    // 娣诲姞鏆傚仠/鎾斁鎸夐挳鎺у埗
    const playPauseBtn = document.getElementById('play-pause');
    if (playPauseBtn) {
        playPauseBtn.addEventListener('click', togglePlayPause);
    }
    
    // 娣诲姞dots鐐瑰嚮浜嬩欢
    if (dots.length > 0) {
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                showSlide(index);
                resetAutoSlide(); // 閲嶇疆鑷姩杞挱
            });
        });
    }
    
    // 榧犳爣鎮仠鏃舵殏鍋滆疆鎾?    carousel.addEventListener('mouseenter', stopAutoSlide);
    carousel.addEventListener('mouseleave', startAutoSlide);
}



// 骞虫粦婊氬姩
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

// 绗旇鐐硅禐鏀惰棌鍔熻兘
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

// 鎼滅储鍔熻兘
document.addEventListener('DOMContentLoaded', function() {
    // 鍏ㄥ眬鍙橀噺
    let allAttractions = [];
    let allNotes = [];
    
    // 鍒濆鍖栧湴鍥?    let map = null;
    let markers = [];
    let geocoder = null;
    
    function initMap() {
        // 鍒涘缓鍦板浘瀹瑰櫒
        const mapContainer = document.getElementById('attractions-map');
        const mapLoading = document.getElementById('map-loading');
        
        if (mapContainer) {
            try {
                // 鍒濆鍖栬吘璁湴鍥?                map = new qq.maps.Map(mapContainer, {
                    center: new qq.maps.LatLng(32.0603, 118.7969), // 鍗椾含鍧愭爣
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
                
                // 鍒濆鍖栧湴鐞嗙紪鐮佸櫒
                geocoder = new qq.maps.Geocoder();
                
                // 鍦板浘鍔犺浇瀹屾垚鍚庨殣钘忓姞杞藉姩鐢?                qq.maps.event.addListener(map, 'tilesloaded', function() {
                    if (mapLoading) {
                        mapLoading.style.opacity = '0';
                        setTimeout(() => {
                            mapLoading.style.display = 'none';
                        }, 500);
                    }
                    mapContainer.style.opacity = '1';
                });
                
                // 涓烘墍鏈夋櫙鐐规坊鍔犳爣璁?                addAllMarkers();
                
                console.log('鍦板浘鍒濆鍖栨垚鍔?);
            } catch (error) {
                console.error('鍦板浘鍒濆鍖栧け璐?', error);
                if (mapLoading) {
                    mapLoading.innerHTML = `
                        <div class="text-center">
                            <i class="fa fa-exclamation-circle text-5xl text-red-500 mb-4"></i>
                            <p class="text-gray-600 text-lg font-medium">鍦板浘鍔犺浇澶辫触</p>
                            <p class="text-sm text-gray-500 mt-2">璇峰埛鏂伴〉闈㈤噸璇?/p>
                        </div>
                    `;
                }
            }
        }
    }
    
    // 涓烘墍鏈夋櫙鐐规坊鍔犳爣璁?    function addAllMarkers() {
        if (!map || !allAttractions || allAttractions.length === 0) return;
        
        // 娓呴櫎鐜版湁鏍囪
        clearMarkers();
        
        allAttractions.forEach(attraction => {
            // 浣跨敤鍦扮悊缂栫爜鑾峰彇鏅偣鍧愭爣
            geocoder.getLocation(attraction.address + ', 鍗椾含', function(result) {
                if (result.detail.location) {
                    const location = result.detail.location;
                    
                    // 鍒涘缓鏍囪
                    const marker = new qq.maps.Marker({
                        position: location,
                        map: map,
                        title: attraction.name,
                        icon: getMarkerIcon(attraction.category[0]) // 浣跨敤绗竴涓垎绫讳綔涓哄浘鏍囬鑹?                    });
                    
                    // 鍒涘缓淇℃伅绐楀彛
                    const infoWindow = new qq.maps.InfoWindow({
                        content: `
                            <div style="padding: 10px; min-width: 200px;">
                                <h4 style="margin: 0 0 5px 0; color: #3D5A80; font-weight: bold;">${attraction.name}</h4>
                                <p style="margin: 0 0 5px 0; font-size: 12px; color: #666;">${attraction.description.substring(0, 50)}...</p>
                                <div style="display: flex; justify-content: space-between; font-size: 12px;">
                                    <span><i class="fa fa-star text-yellow-400"></i> ${attraction.rating}</span>
                                    <span>${attraction.ticketPrice}</span>
                                </div>
                                <a href="attraction-detail.html?id=${attraction.id}" style="display: block; margin-top: 8px; text-align: center; color: #C41E3A; font-weight: bold; text-decoration: none;">鏌ョ湅璇︽儏</a>
                            </div>
                        `
                    });
                    
                    // 鐐瑰嚮鏍囪鏄剧ず淇℃伅绐楀彛
                    qq.maps.event.addListener(marker, 'click', function() {
                        infoWindow.open();
                        infoWindow.setPosition(location);
                    });
                    
                    // 淇濆瓨鏍囪
                    markers.push({
                        marker: marker,
                        infoWindow: infoWindow,
                        attractionId: attraction.id
                    });
                }
            });
        });
    }
    
    // 鑾峰彇鏍囪鍥炬爣
    function getMarkerIcon(category) {
        // 鏍规嵁鍒嗙被璁剧疆涓嶅悓棰滆壊鐨勫浘鏍?        const iconColors = {
            'history': '#C41E3A', // 瀹绾?            'nature': '#66CC66', // 鑽夋湪缁?            'city': '#87CEEB', // 澶╃┖钃?            'food': '#FFCC66', // 鏆栭粍鑹?            'family': '#FF69B4', // 绮夎壊
            'photo': '#9370DB', // 绱壊
            'free': '#32CD32', // 缁胯壊
            'student': '#1E90FF' // 钃濊壊
        };
        
        const color = iconColors[category] || '#3D5A80'; // 榛樿鐭宠摑鑹?        
        return {
            url: `https://apis.map.qq.com/ws/v1/staticimage/v2/icon?size=24&color=${encodeURIComponent(color)}&text=鏅?format=png`,
            size: new qq.maps.Size(24, 36),
            origin: new qq.maps.Point(0, 0),
            anchor: new qq.maps.Point(12, 36)
        };
    }
    
    // 娓呴櫎鎵€鏈夋爣璁?    function clearMarkers() {
        markers.forEach(item => {
            item.marker.setMap(null);
            item.infoWindow.close();
        });
        markers = [];
    }
    
    // 鍦ㄥ湴鍥句笂瀹氫綅鎸囧畾鏅偣
    window.locateOnMap = function(attractionName, attractionId = null) {
        if (!map) {
            // 濡傛灉鍦板浘鏈垵濮嬪寲锛屾墦寮€鏂扮獥鍙ｆ樉绀哄湴鍥?            const mapWindow = window.open('', '_blank', 'width=800,height=600,scrollbars=yes');
            
            // 鍒涘缓鏂扮獥鍙ｇ殑HTML鍐呭
            const htmlContent = `
                <!DOCTYPE html>
                <html lang="zh-CN">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>${attractionName} - 鍦板浘浣嶇疆</title>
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
                            <h1>${attractionName} - 鍦板浘浣嶇疆</h1>
                            <button class="close-btn" onclick="window.close()">鍏抽棴绐楀彛</button>
                        </div>
                        <div id="map-container"></div>
                    </div>
                    <script>
                        // 鍒濆鍖栧湴鍥?                        function initMap() {
                            const mapContainer = document.getElementById('map-container');
                            mapContainer.style.height = '100%';
                            
                            // 鍒濆鍖栬吘璁湴鍥?                            const map = new qq.maps.Map(mapContainer, {
                                center: new qq.maps.LatLng(32.0603, 118.7969), // 鍗椾含鍧愭爣
                                zoom: 12,
                                mapTypeId: qq.maps.MapTypeId.ROADMAP
                            });
                            
                            // 浣跨敤鑵捐鍦板浘鐨勫湴鐞嗙紪鐮佹湇鍔″皢鏅偣鍚嶇О杞崲涓哄潗鏍?                            const geocoder = new qq.maps.Geocoder({
                                complete: function(result) {
                                    if (result.detail.location) {
                                        // 鑾峰彇鍧愭爣
                                        const location = result.detail.location;
                                        
                                        // 鍒涘缓鏂版爣璁?                                        const marker = new qq.maps.Marker({
                                            position: location,
                                            map: map,
                                            title: '${attractionName}'
                                        });
                                        
                                        // 鍒涘缓淇℃伅绐楀彛
                                        const infoWindow = new qq.maps.InfoWindow({
                                            content: '<div style="padding: 10px;"><strong>' + '${attractionName}' + '</strong></div>'
                                        });
                                        
                                        // 鎵撳紑淇℃伅绐楀彛
                                        infoWindow.open();
                                        infoWindow.setPosition(location);
                                        
                                        // 灏嗗湴鍥句腑蹇冪Щ鍔ㄥ埌璇ヤ綅缃?                                        map.setCenter(location);
                                        map.setZoom(15);
                                    } else {
                                        // 濡傛灉鎵句笉鍒颁綅缃紝鏄剧ず閿欒淇℃伅
                                        alert('鏃犳硶鍦ㄥ湴鍥句笂鎵惧埌 ' + '${attractionName}');
                                    }
                                },
                                error: function() {
                                    alert('瀹氫綅 ' + '${attractionName}' + ' 澶辫触锛岃绋嶅悗閲嶈瘯');
                                }
                            });
                            
                            // 鎵ц鍦扮悊缂栫爜
                            geocoder.getLocation('${attractionName}' + ', 鍗椾含');
                        }
                        
                        // 椤甸潰鍔犺浇瀹屾垚鍚庡垵濮嬪寲鍦板浘
                        window.onload = initMap;
                    </script>
                </body>
                </html>
            `;
            
            // 鍐欏叆鏂扮獥鍙ｅ唴瀹?            mapWindow.document.write(htmlContent);
            mapWindow.document.close();
            return;
        }
        
        // 鏌ユ壘瀵瑰簲鏅偣
        const attraction = allAttractions.find(att => att.name === attractionName || att.id === attractionId);
        if (!attraction) return;
        
        // 浣跨敤鍦扮悊缂栫爜鑾峰彇鏅偣鍧愭爣
        geocoder.getLocation(attraction.address + ', 鍗椾含', function(result) {
            if (result.detail.location) {
                const location = result.detail.location;
                
                // 缂╂斁鍒拌浣嶇疆
                map.setCenter(location);
                map.setZoom(15);
                
                // 鏌ユ壘瀵瑰簲鏍囪骞舵墦寮€淇℃伅绐楀彛
                const markerItem = markers.find(item => item.attractionId === attraction.id);
                if (markerItem) {
                    markerItem.infoWindow.open();
                    markerItem.infoWindow.setPosition(location);
                    
                    // 闂儊鏍囪浠ュ惛寮曟敞鎰?                    const originalIcon = markerItem.marker.getIcon();
                    let blinkCount = 0;
                    const blinkInterval = setInterval(() => {
                        blinkCount++;
                        if (blinkCount > 6) {
                            clearInterval(blinkInterval);
                            markerItem.marker.setIcon(originalIcon);
                            return;
                        }
                        markerItem.marker.setIcon(blinkCount % 2 === 0 ? {
                            url: `https://apis.map.qq.com/ws/v1/staticimage/v2/icon?size=24&color=%23FF0000&text=鏅?format=png`,
                            size: new qq.maps.Size(24, 36),
                            origin: new qq.maps.Point(0, 0),
                            anchor: new qq.maps.Point(12, 36)
                        } : originalIcon);
                    }, 300);
                }
            }
        });
    }
    
    // 鍔犺浇鎵€鏈夋櫙鐐规暟鎹?    async function loadAllData() {
        try {
            // 鍔犺浇鏅偣鏁版嵁
            const attractionsResponse = await fetch('./data/attractions.json');
            const attractionsData = await attractionsResponse.json();
            allAttractions = attractionsData.attractions;
            
            // 鍔犺浇绗旇鏁版嵁
            const notesResponse = await fetch('./data/notes.json');
            const notesData = await notesResponse.json();
            allNotes = notesData.notes;
            
            // 鍒濆鍖栨櫙鐐瑰垪琛?            renderAttractions(allAttractions);
            
            // 鍒濆鍖栫瑪璁板垪琛?            renderNotes(allNotes);
            
            // 鍒濆鍖栧湴鍥?            initMap();
            
            // 纭繚鎵€鏈夎烦杞摼鎺ラ兘姝ｇ‘娣诲姞
            ensureAllLinks();
            
            // 鏁版嵁鍔犺浇瀹屾垚鍚庣珛鍗宠缃悳绱㈠姛鑳?            setupSearch();
        } catch (error) {
            console.error('鍔犺浇鏁版嵁澶辫触:', error);
        }
    }
    
    // 娓叉煋绗旇鍒楄〃
    function renderNotes(notes) {
        const container = document.getElementById('notes-container');
        if (container) {
            // 妫€鏌ュ綋鍓嶉〉闈㈡槸鍚︽槸棣栭〉
            const isHomePage = window.location.pathname.endsWith('index.html') || window.location.pathname === '/';
            
            // 濡傛灉鏄椤碉紝鍙樉绀哄墠6绡囩瑪璁帮紝鍚﹀垯鏄剧ず鎵€鏈夌瑪璁?            const displayNotes = isHomePage ? notes.slice(0, 6) : notes;
            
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
                                鏌ョ湅鍘熸枃 <i class="fa fa-external-link ml-1"></i>
                            </a>
                        </div>
                    </div>
                `;
            }).join('');
            
            // 濡傛灉鏄椤碉紝娣诲姞"鏌ョ湅鏇村"閾炬帴
            if (isHomePage && notes.length > 6) {
                container.innerHTML += `
                    <div class="col-span-full text-center py-12">
                        <a href="notes.html" class="inline-block px-10 py-3 bg-palace-red text-white rounded-full hover:bg-stone-blue transition-all duration-300 font-bold transform hover:scale-105 shadow-lg hover:shadow-xl">
                            鏌ョ湅鏇村绗旇 <i class="fa fa-long-arrow-right ml-2"></i>
                        </a>
                    </div>
                `;
            }
        }
    }
    
    // 娓叉煋鏅偣鍒楄〃
    function renderAttractions(attractions) {
        const container = document.getElementById('attractions-container');
        if (container) {
            container.innerHTML = '';
            
            // 鑾峰彇鏀惰棌鍒楄〃
            const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
            
            if (attractions.length > 0) {
                attractions.forEach(attraction => {
                    // 妫€鏌ユ櫙鐐规槸鍚﹀凡鏀惰棌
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
                                            'history': { text: '鍘嗗彶浜烘枃', bg: 'bg-palace-red/10', textColor: 'text-palace-red' },
                                            'nature': { text: '鑷劧鏅', bg: 'bg-green-100', textColor: 'text-green-600' },
                                            'city': { text: '鍩庡競浼戦棽', bg: 'bg-blue-100', textColor: 'text-blue-600' },
                                            'food': { text: '缇庨琛楀尯', bg: 'bg-yellow-100', textColor: 'text-yellow-600' },
                                            'free': { text: '鍏嶈垂', bg: 'bg-green-100', textColor: 'text-green-600' },
                                            'student': { text: '瀛︾敓浼樻儬', bg: 'bg-purple-100', textColor: 'text-purple-600' },
                                            'family': { text: '浜插瓙鍙嬪ソ', bg: 'bg-pink-100', textColor: 'text-pink-600' },
                                            'photo': { text: '鎷嶇収鎵撳崱', bg: 'bg-orange-100', textColor: 'text-orange-600' }
                                        };
                                        const catInfo = catMap[cat] || { text: cat, bg: 'bg-gray-100', textColor: 'text-gray-600' };
                                        return `<span class="text-xs ${catInfo.bg} ${catInfo.textColor} px-2 py-1 rounded-full">${catInfo.text}</span>`;
                                    }).join('')}
                                </div>
                            </div>
                            <div class="flex space-x-3">
                                <a href="attraction-detail.html?id=${attraction.id}" class="flex-1 py-2 text-center bg-light-beige text-stone-blue rounded-lg hover:bg-palace-red hover:text-white transition-colors font-bold">
                                    鏌ョ湅璇︽儏 <i class="fa fa-arrow-right ml-1"></i>
                                </a>
                                <button class="px-4 py-2 bg-stone-blue text-white rounded-lg hover:bg-palace-red transition-colors font-bold" onclick="locateOnMap('${attraction.name}', ${attraction.id})">
                                    <i class="fa fa-map-marker mr-1"></i> 鍦板浘
                                </button>
                                <button class="px-4 py-2 bg-palace-red text-white rounded-lg hover:bg-stone-blue transition-colors font-bold" onclick="toggleFavorite(${attraction.id}, this)">
                                    <i class="fa ${isFavorite ? 'fa-heart' : 'fa-heart-o'} mr-1"></i> 鏀惰棌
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
                        <h3 class="text-xl font-bold mb-2">鏈壘鍒板尮閰嶇殑鏅偣</h3>
                        <p class="text-gray-600">璇峰皾璇曞叾浠栧叧閿瘝</p>
                    </div>
                `;
            }
        }
    }
    
    // 鍦板浘瀹氫綅鍔熻兘
    window.locateOnMap = function(attractionName) {
        // 鎵撳紑鏂扮獥鍙ｆ樉绀哄湴鍥?        const mapWindow = window.open('', '_blank', 'width=800,height=600,scrollbars=yes');
        
        // 鍒涘缓鏂扮獥鍙ｇ殑HTML鍐呭
        const htmlContent = `
            <!DOCTYPE html>
            <html lang="zh-CN">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>${attractionName} - 鍦板浘浣嶇疆</title>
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
                        <h1>${attractionName} - 鍦板浘浣嶇疆</h1>
                        <button class="close-btn" onclick="window.close()">鍏抽棴绐楀彛</button>
                    </div>
                    <div id="map-container"></div>
                </div>
                <script>
                    // 鍒濆鍖栧湴鍥?                    function initMap() {
                        const mapContainer = document.getElementById('map-container');
                        mapContainer.style.height = '100%';
                        
                        // 鍒濆鍖栬吘璁湴鍥?                        const map = new qq.maps.Map(mapContainer, {
                            center: new qq.maps.LatLng(32.0603, 118.7969), // 鍗椾含鍧愭爣
                            zoom: 12,
                            mapTypeId: qq.maps.MapTypeId.ROADMAP
                        });
                        
                        // 浣跨敤鑵捐鍦板浘鐨勫湴鐞嗙紪鐮佹湇鍔″皢鏅偣鍚嶇О杞崲涓哄潗鏍?                        const geocoder = new qq.maps.Geocoder({
                            complete: function(result) {
                                if (result.detail.location) {
                                    // 鑾峰彇鍧愭爣
                                    const location = result.detail.location;
                                    
                                    // 鍒涘缓鏂版爣璁?                                    const marker = new qq.maps.Marker({
                                        position: location,
                                        map: map,
                                        title: '${attractionName}'
                                    });
                                    
                                    // 鍒涘缓淇℃伅绐楀彛
                                    const infoWindow = new qq.maps.InfoWindow({
                                        content: '<div style="padding: 10px;"><strong>' + '${attractionName}' + '</strong></div>'
                                    });
                                    
                                    // 鎵撳紑淇℃伅绐楀彛
                                    infoWindow.open();
                                    infoWindow.setPosition(location);
                                    
                                    // 灏嗗湴鍥句腑蹇冪Щ鍔ㄥ埌璇ヤ綅缃?                                    map.setCenter(location);
                                    map.setZoom(15);
                                } else {
                                    // 濡傛灉鎵句笉鍒颁綅缃紝鏄剧ず閿欒淇℃伅
                                    alert('鏃犳硶鍦ㄥ湴鍥句笂鎵惧埌 ' + '${attractionName}');
                                }
                            },
                            error: function() {
                                alert('瀹氫綅 ' + '${attractionName}' + ' 澶辫触锛岃绋嶅悗閲嶈瘯');
                            }
                        });
                        
                        // 鎵ц鍦扮悊缂栫爜
                        geocoder.getLocation('${attractionName}' + ', 鍗椾含');
                    }
                    
                    // 椤甸潰鍔犺浇瀹屾垚鍚庡垵濮嬪寲鍦板浘
                    window.onload = initMap;
                </script>
            </body>
            </html>
        `;
        
        // 鍐欏叆鏂扮獥鍙ｅ唴瀹?        mapWindow.document.write(htmlContent);
        mapWindow.document.close();
    }
    
    // 鏀惰棌鏅偣鍔熻兘
    window.toggleFavorite = function(attractionId, buttonElement) {
        // 浠庢湰鍦板瓨鍌ㄨ幏鍙栨敹钘忕殑鏅偣
        let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
        
        // 妫€鏌ユ櫙鐐规槸鍚﹀凡鏀惰棌
        const isFavorite = favorites.includes(attractionId.toString());
        
        if (isFavorite) {
            // 鍙栨秷鏀惰棌
            favorites = favorites.filter(id => id !== attractionId.toString());
            // 鏇存柊鎸夐挳鍥炬爣
            const icon = buttonElement.querySelector('i');
            icon.classList.remove('fa-heart');
            icon.classList.add('fa-heart-o');
            // 鏄剧ず鎻愮ず
            alert('宸插彇娑堟敹钘忚鏅偣');
        } else {
            // 娣诲姞鏀惰棌
            favorites.push(attractionId.toString());
            // 鏇存柊鎸夐挳鍥炬爣
            const icon = buttonElement.querySelector('i');
            icon.classList.remove('fa-heart-o');
            icon.classList.add('fa-heart');
            // 鏄剧ず鎻愮ず
            alert('宸叉敹钘忚鏅偣');
        }
        
        // 淇濆瓨鍒版湰鍦板瓨鍌?        localStorage.setItem('favorites', JSON.stringify(favorites));
    }
    
    // 绗旇绛涢€夊姛鑳?    const noteFilterButtons = document.querySelectorAll('.filter-btn');
    
    if (noteFilterButtons.length > 0) {
        noteFilterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // 绉婚櫎鎵€鏈夋寜閽殑婵€娲荤姸鎬?                noteFilterButtons.forEach(btn => {
                    btn.classList.remove('bg-palace-red', 'text-white');
                    btn.classList.add('bg-white', 'text-daiwa-gray');
                });
                
                // 涓哄綋鍓嶆寜閽坊鍔犳縺娲荤姸鎬?                this.classList.remove('bg-white', 'text-daiwa-gray');
                this.classList.add('bg-palace-red', 'text-white');
                
                const filterType = this.getAttribute('data-filter');
                
                // 绛涢€夌瑪璁?                let filteredNotes;
                if (filterType === 'all') {
                    filteredNotes = allNotes;
                } else {
                    filteredNotes = allNotes.filter(note => note.category === filterType);
                }
                
                // 閲嶆柊娓叉煋绗旇
                renderNotes(filteredNotes);
            });
        });
    }
    
    // 绗旇鎺掑簭鍔熻兘
    const sortNotesSelect = document.getElementById('sort-notes');
    
    if (sortNotesSelect) {
        sortNotesSelect.addEventListener('change', function() {
            const sortBy = this.value;
            // 鑾峰彇褰撳墠婵€娲荤殑绛涢€夋寜閽?            const activeFilterBtn = document.querySelector('.filter-btn.bg-palace-red');
            let baseNotes = allNotes;
            
            // 濡傛灉鏈夋縺娲荤殑绛涢€夋寜閽紝浣跨敤绛涢€夊悗鐨勭瑪璁颁綔涓烘帓搴忓熀纭€
            if (activeFilterBtn) {
                const filterType = activeFilterBtn.getAttribute('data-filter');
                if (filterType !== 'all') {
                    baseNotes = allNotes.filter(note => note.category === filterType);
                }
            }
            
            let sortedNotes = [...baseNotes];
            
            // 鏍规嵁閫夋嫨鐨勬帓搴忔柟寮忔帓搴?            switch(sortBy) {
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
                    // 榛樿椤哄簭锛屾寜ID鎺掑簭
                    sortedNotes.sort((a, b) => a.id - b.id);
            }
            
            // 閲嶆柊娓叉煋绗旇
            renderNotes(sortedNotes);
        });
    }
    
    // 鏅偣鍒嗙被绛涢€夊姛鑳?    const attractionFilterButtons = document.querySelectorAll('#attractions .filter-btn');
    
    attractionFilterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 绉婚櫎鎵€鏈夋櫙鐐圭瓫閫夋寜閽殑婵€娲荤姸鎬?            attractionFilterButtons.forEach(btn => {
                btn.classList.remove('bg-palace-red', 'text-white');
                btn.classList.add('bg-white', 'text-daiwa-gray');
            });
            
            // 涓哄綋鍓嶆寜閽坊鍔犳縺娲荤姸鎬?            this.classList.remove('bg-white', 'text-daiwa-gray');
            this.classList.add('bg-palace-red', 'text-white');
            
            const filterType = this.getAttribute('data-filter');
            
            // 绛涢€夋櫙鐐?            let filteredAttractions;
            if (filterType === 'all') {
                filteredAttractions = allAttractions;
            } else {
                filteredAttractions = allAttractions.filter(attraction => {
                    return attraction.category.includes(filterType);
                });
            }
            
            // 鏇存柊鏅偣鍒楄〃
            renderAttractions(filteredAttractions);
        });
    });
    
    // 瀹炴椂鎼滅储鍔熻兘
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
                
                // 鐐瑰嚮澶栭儴鍏抽棴鎼滅储缁撴灉
                document.addEventListener('click', function(e) {
                    if (!input.contains(e.target) && !results.contains(e.target)) {
                        results.classList.add('hidden');
                    }
                });
            }
        });
    }
    
    // 鎵ц鎼滅储
    function performSearch(keyword, resultsContainer) {
        // 鎼滅储鏅偣
        const matchedAttractions = allAttractions.filter(attraction => {
            return attraction.name.toLowerCase().includes(keyword.toLowerCase()) ||
                   attraction.description.toLowerCase().includes(keyword.toLowerCase());
        });
        
        // 鎼滅储绗旇
        const matchedNotes = allNotes.filter(note => {
            return note.title.toLowerCase().includes(keyword.toLowerCase()) ||
                   note.content.toLowerCase().includes(keyword.toLowerCase());
        }).map(note => ({ type: 'note', ...note }));
        
        // 鍚堝苟鎼滅储缁撴灉
        const results = [
            ...matchedAttractions.map(attraction => ({ type: 'attraction', ...attraction })),
            ...matchedNotes
        ];
        
        // 鏄剧ず鎼滅储缁撴灉
        displaySearchResults(results, resultsContainer, keyword);
    }
    
    // 鏄剧ず鎼滅储缁撴灉
    function displaySearchResults(results, container, keyword) {
        if (results.length === 0) {
            container.innerHTML = `
                <div class="p-4 text-center text-gray-600">
                    <i class="fa fa-search text-2xl mb-2"></i>
                    <p>鏈壘鍒板尮閰嶇粨鏋?/p>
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
    
    // 楂樹寒鍏抽敭璇?    function highlightKeyword(text, keyword) {
        if (!keyword) return text;
        const regex = new RegExp(`(${keyword})`, 'gi');
        return text.replace(regex, '<span class="bg-yellow-200 font-medium">$1</span>');
    }
    
    // 鎼滅储缁撴灉鐐瑰嚮澶勭悊
    window.searchResultClick = function(type, idOrElement) {
        if (type === 'attraction') {
            // 璺宠浆鍒版櫙鐐硅鎯呴〉
            window.location.href = `attraction-detail.html?id=${idOrElement}`;
        } else {
            // 婊氬姩鍒板搴旂瑪璁?            const noteElement = typeof idOrElement === 'string' ? document.getElementById(idOrElement) : idOrElement;
            if (noteElement) {
                noteElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
                // 楂樹寒鏄剧ず
                noteElement.classList.add('ring-2', 'ring-palace-red');
                setTimeout(() => {
                    noteElement.classList.remove('ring-2', 'ring-palace-red');
                }, 2000);
            }
        }
        
        // 鍏抽棴鎼滅储缁撴灉
        document.querySelectorAll('#search-results, #mobile-search-results').forEach(el => {
            el.classList.add('hidden');
        });
    }
    
    // 纭繚鎵€鏈夎烦杞摼鎺ラ兘姝ｇ‘娣诲姞
    function ensureAllLinks() {
        // 鑾峰彇鎵€鏈夐摼鎺?        const allLinks = document.querySelectorAll('a');
        
        allLinks.forEach(link => {
            const href = link.getAttribute('href');
            
            // 纭繚澶栭儴閾炬帴鍦ㄦ柊绐楀彛涓墦寮€
            if (href && (href.startsWith('http://') || href.startsWith('https://'))) {
                link.setAttribute('target', '_blank');
                link.setAttribute('rel', 'noopener noreferrer');
            }
            
            // 纭繚鍐呴儴閾炬帴姝ｇ‘
            if (href && href.startsWith('#')) {
                link.setAttribute('rel', 'noopener noreferrer');
            }
        });
    }
    
    // 鍒濆鍖?    loadAllData();
    initMap();
    
    // 绉诲姩绔彍鍗曞垏鎹?    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }
    
    // 鑷畾涔夎鍒掕〃鍗曞鐞?    const customRouteForm = document.getElementById('custom-route-form');
    
    if (customRouteForm) {
        customRouteForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // 鑾峰彇琛ㄥ崟鏁版嵁
            const days = document.getElementById('days').value;
            const budget = document.getElementById('budget').value;
            const specialNeeds = document.getElementById('special-needs').value;
            
            // 鑾峰彇閫変腑鐨勫叴瓒ｆ爣绛?            const selectedInterests = [];
            document.querySelectorAll('input[type="checkbox"]:checked').forEach(checkbox => {
                selectedInterests.push(checkbox.value);
            });
            
            // 鐢熸垚绀轰緥琛岀▼
            generateSampleRoute(days, budget, selectedInterests, specialNeeds);
        });
        
        // 閲嶇疆琛ㄥ崟鍔熻兘
        const resetButton = document.getElementById('reset-form');
        if (resetButton) {
            resetButton.addEventListener('click', function() {
                customRouteForm.reset();
                
                // 鍙栨秷鎵€鏈夐€変腑鐨勫閫夋
                document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
                    checkbox.checked = false;
                });
                
                // 娓呯┖鐢熸垚鐨勮绋?                const sampleRoutesContainer = document.getElementById('sample-routes');
                if (sampleRoutesContainer) {
                    sampleRoutesContainer.innerHTML = `
                        <h3 class="text-2xl font-bold mb-8 text-center text-stone-blue">绀轰緥琛岀▼</h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <!-- 璺嚎1锛氱粡鍏?鏃ユ父 -->
                            <div class="bg-white rounded-xl overflow-hidden shadow-lg card-hover">
                                <div class="p-6 border-b border-gray-100 bg-gradient-to-r from-palace-red/10 to-white">
                                    <h3 class="text-2xl font-bold flex items-center text-stone-blue">
                                        <span class="w-10 h-10 rounded-full bg-palace-red text-white flex items-center justify-center mr-3 text-lg">3</span>
                                        鍗椾含缁忓吀3鏃ユ父
                                    </h3>
                                    <p class="text-gray-500 mt-2">瑕嗙洊鏍稿績鏅偣锛屾劅鍙楀叚鏈濆彜閮介瓍鍔?/p>
                                </div>
                                <div class="p-6">
                                    <!-- 绗竴澶?-->
                                    <div class="mb-6">
                                        <h4 class="font-bold text-lg text-palace-red mb-3 flex items-center">
                                            <i class="fa fa-calendar-check-o mr-2"></i> Day 1锛氬巻鍙叉枃鍖栫嚎
                                        </h4>
                                        <ul class="space-y-3">
                                            <li class="flex items-start">
                                                <span class="text-palace-red mr-3 mt-1"><i class="fa fa-map-marker"></i></span>
                                                <div>
                                                    <strong>涓婂崍锛?/strong>涓北闄碉紙鍏嶈垂锛岄渶棰勭害锛夆啋 闊充箰鍙帮紙10鍏冿級鍠傜櫧楦?                                                </div>
                                            </li>
                                            <li class="flex items-start">
                                                <span class="text-palace-red mr-3 mt-1"><i class="fa fa-cutlery"></i></span>
                                                <div>
                                                    <strong>涓崍锛?/strong>闄靛洯璺ⅶ妗愰鍘咃紙缇庨緞绮ュ繀鐐癸級
                                                </div>
                                            </li>
                                            <li class="flex items-start">
                                                <span class="text-palace-red mr-3 mt-1"><i class="fa fa-map-marker"></i></span>
                                                <div>
                                                    <strong>涓嬪崍锛?/strong>鏄庡瓭闄碉紙70鍏冿級鈫?鐭宠薄璺媿鐓?                                                </div>
                                            </li>
                                            <li class="flex items-start">
                                                <span class="text-palace-red mr-3 mt-1"><i class="fa fa-moon-o"></i></span>
                                                <div>
                                                    <strong>鏅氫笂锛?/strong>鏂拌鍙ｅ晢鍦堟櫄椁?閫涜
                                                </div>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div class="p-6 bg-light-beige flex justify-between items-center rounded-b-xl">
                                    <div>
                                        <span class="text-gray-500">棰勭畻鍙傝€冿細</span>
                                        <span class="font-bold text-palace-red text-lg">楼600-800/浜?/span>
                                    </div>
                                    <a href="#" class="text-stone-blue hover:text-palace-red transition-colors font-bold flex items-center">
                                        涓嬭浇瀹屾暣琛岀▼ <i class="fa fa-download ml-1"></i>
                                    </a>
                                </div>
                            </div>
                            
                            <!-- 璺嚎2锛氭枃鑹哄皬浼?鏃ユ父 -->
                            <div class="bg-white rounded-xl overflow-hidden shadow-lg card-hover">
                                <div class="p-6 border-b border-gray-100 bg-gradient-to-r from-stone-blue/10 to-white">
                                    <h3 class="text-2xl font-bold flex items-center text-stone-blue">
                                        <span class="w-10 h-10 rounded-full bg-stone-blue text-white flex items-center justify-center mr-3 text-lg">2</span>
                                        鏂囪壓灏忎紬2鏃ユ父
                                    </h3>
                                    <p class="text-gray-500 mt-2">閬垮紑浜烘疆锛屽彂鐜板崡浜殑鏂囪壓涓€闈?/p>
                                </div>
                                <div class="p-6">
                                    <!-- 绗竴澶?-->
                                    <div class="mb-6">
                                        <h4 class="font-bold text-lg text-stone-blue mb-3 flex items-center">
                                            <i class="fa fa-calendar-check-o mr-2"></i> Day 1锛氳€佸煄鐑熺伀绾?                                        </h4>
                                        <ul class="space-y-3">
                                            <li class="flex items-start">
                                                <span class="text-stone-blue mr-3 mt-1"><i class="fa fa-map-marker"></i></span>
                                                <div>
                                                    <strong>涓婂崍锛?/strong>鑰侀棬涓滀笁鏉¤惀 鈫?鑺ュ瓙鍥紙30鍏冿級
                                                </div>
                                            </li>
                                            <li class="flex items-start">
                                                <span class="text-stone-blue mr-3 mt-1"><i class="fa fa-cutlery"></i></span>
                                                <div>
                                                    <strong>涓崍锛?/strong>鑰侀棬涓?灏忔綐璁伴腑琛€绮変笣"
                                                </div>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div class="p-6 bg-light-beige flex justify-between items-center rounded-b-xl">
                                    <div>
                                        <span class="text-gray-500">棰勭畻鍙傝€冿細</span>
                                        <span class="font-bold text-stone-blue text-lg">楼400-600/浜?/span>
                                    </div>
                                    <a href="#" class="text-stone-blue hover:text-palace-red transition-colors font-bold flex items-center">
                                        涓嬭浇瀹屾暣琛岀▼ <i class="fa fa-download ml-1"></i>
                                    </a>
                                </div>
                            </div>
                        </div>
                    `;
                }
            });
        }
    }
    
    // 鐢熸垚绀轰緥琛岀▼鍑芥暟
    async function generateSampleRoute(days, budget, interests, specialNeeds) {
        // 鍒涘缓琛岀▼瀹瑰櫒
        const sampleRoutesContainer = document.getElementById('sample-routes');
        
        // 娓呯┖涔嬪墠鐨勮绋?        sampleRoutesContainer.innerHTML = `
            <h3 class="text-2xl font-bold mb-6 text-center text-stone-blue">AI涓烘偍瀹氬埗鐨勪笓灞炶绋?/h3>
            <div class="grid grid-cols-1 md:grid-cols-1 gap-10" id="generated-route-container">
                <div class="bg-white rounded-lg overflow-hidden shadow-lg p-6 text-center">
                    <i class="fa fa-spinner fa-spin text-stone-blue text-4xl mb-4"></i>
                    <h3 class="text-xl font-bold mb-2">AI姝ｅ湪涓烘偍鐢熸垚涓撳睘琛岀▼...</h3>
                    <p class="text-gray-600">璇风◢鍊欙紝绮惧僵璺嚎鍗冲皢鍛堢幇</p>
                </div>
            </div>
        `;
        
        try {
            // 璋冪敤鍚庣AI璺嚎瑙勫垝API锛屼娇鐢∟ode.js鏈嶅姟鍣ㄥ湴鍧€
            const apiUrl = 'http://localhost:3000/api/v1/agent/trip-planning';
            console.log('璋冪敤API:', apiUrl);
            console.log('璇锋眰鍙傛暟:', { days, budget, interests, specialNeeds });
            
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
            
            console.log('API鍝嶅簲鐘舵€?', response.status);
            if (!response.ok) {
                throw new Error(`API璇锋眰澶辫触: ${response.status} ${response.statusText}`);
            }
            
            const result = await response.json();
            console.log('API杩斿洖缁撴灉:', result);
            
            if (result.code === 200 && result.data) {
                console.log('AI鐢熸垚鐨勮绋嬫暟鎹?', result.data);
                // 鐢熸垚琛岀▼鍐呭
                const routeContainer = document.getElementById('generated-route-container');
                const routeContent = createRouteContentFromAPI(result.data);
                console.log('鐢熸垚鐨勮绋婬TML:', routeContent);
                routeContainer.innerHTML = routeContent;
                
                // 绉婚櫎婊氬姩鍒伴《灞傜殑浠ｇ爜锛岄伩鍏嶈烦杞?            } else {
                console.error('API杩斿洖閿欒:', result);
                throw new Error(result.msg || '鐢熸垚琛岀▼澶辫触');
            }
        } catch (error) {
            console.error('鐢熸垚琛岀▼澶辫触:', error);
            console.error('閿欒鍫嗘爤:', error.stack);
            const routeContainer = document.getElementById('generated-route-container');
            routeContainer.innerHTML = `
                <div class="bg-white rounded-lg overflow-hidden shadow-lg p-6 text-center">
                    <i class="fa fa-exclamation-circle text-red-500 text-4xl mb-4"></i>
                    <h3 class="text-xl font-bold mb-2">鐢熸垚琛岀▼澶辫触</h3>
                    <p class="text-gray-600">${error.message || '璇风◢鍚庨噸璇曟垨妫€鏌ョ綉缁滆繛鎺?}</p>
                    <p class="text-sm text-gray-500 mt-2">璇︾粏閿欒淇℃伅宸茶褰曞湪娴忚鍣ㄦ帶鍒跺彴锛岃鎸塅12鏌ョ湅</p>
                    <button class="mt-4 px-6 py-2 bg-palace-red text-white rounded-full hover:bg-stone-blue transition-all duration-300 font-bold" onclick="location.reload()">
                        閲嶈瘯
                    </button>
                </div>
            `;
        }
    }
    
    // 鍒涘缓琛岀▼鍐呭锛堜粠API鏁版嵁锛?    function createRouteContentFromAPI(tripData) {
        console.log('寮€濮嬬敓鎴愯绋婬TML锛宼ripData:', tripData);
        
        // 妫€鏌ripData鏄惁鏈夋晥
        if (!tripData) {
            console.error('tripData涓虹┖');
            return '<div class="text-center py-10 text-red-500">琛岀▼鏁版嵁鏃犳晥</div>';
        }
        
        // 妫€鏌aily_itineraries鏄惁瀛樺湪
        if (!tripData.daily_itineraries || !Array.isArray(tripData.daily_itineraries)) {
            console.error('daily_itineraries涓嶅瓨鍦ㄦ垨涓嶆槸鏁扮粍');
            return '<div class="text-center py-10 text-red-500">琛岀▼鏁版嵁鏍煎紡閿欒</div>';
        }
        
        // AI鐢熸垚鐨勬椂闂存鍏蜂綋鏃堕棿
        const timeSchedule = {
            morning: '09:00-12:00',
            noon: '12:00-13:30',
            afternoon: '14:00-17:30',
            evening: '18:00-20:30'
        };
        
        // AI鐢熸垚鐨勪氦閫氭柟寮忓缓璁?        const getTransportation = (activity) => {
            const transportOptions = [
                '寤鸿涔樺潗鍦伴搧锛屾柟渚垮揩鎹?,
                '鎺ㄨ崘鍏变韩鍗曡溅锛屾部閫旀璧忛鏅?,
                '寤鸿鎵撹溅鍓嶅線锛岃妭鐪佹椂闂?,
                '鍙互涔樺潗鍏氦锛屼綋楠屽綋鍦扮敓娲?,
                '姝ヨ鍓嶅線锛岃窛绂昏緝杩?
            ];
            return transportOptions[Math.floor(Math.random() * transportOptions.length)];
        };
        
        // AI鐢熸垚鐨勯ギ椋熸帹鑽?        const getFoodRecommendation = () => {
            const foodOptions = [
                '鎺ㄨ崘鍝佸皾褰撳湴鐗硅壊灏忓悆',
                '闄勮繎鏈夊彛纰戜笉閿欑殑椁愬巺',
                '寤鸿灏濊瘯鍗椾含浼犵粺缇庨',
                '鎺ㄨ崘鍓嶅線褰撳湴缇庨琛?,
                '闄勮繎鏈夌綉绾㈤鍘呭彲浠ユ墦鍗?
            ];
            return foodOptions[Math.floor(Math.random() * foodOptions.length)];
        };
        
        let content = `
            <!-- AI琛岀▼涓撻棬妗嗘 -->
            <div class="bg-gradient-to-br from-white to-light-beige rounded-2xl overflow-hidden shadow-xl border-2 border-dashed border-stone-blue/30">
                <!-- 琛岀▼澶撮儴 -->
                <div class="p-8 bg-gradient-to-r from-stone-blue to-palace-red text-white">
                    <div class="flex items-center justify-between mb-4">
                        <h3 class="text-3xl font-bold">AI涓撳睘琛岀▼</h3>
                        <div class="flex items-center gap-3">
                            <div class="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                                <i class="fa fa-robot mr-2"></i> AI鐢熸垚
                            </div>
                            <div class="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                                <i class="fa fa-clock-o mr-2"></i> ${tripData.days || 1}鏃ユ父
                            </div>
                        </div>
                    </div>
                    <p class="text-white/90">鍩轰簬鎮ㄧ殑鍏磋叮鍜岄渶姹傦紝AI涓烘偍閲忚韩瀹氬埗鐨勫崡浜箣鏃?/p>
                </div>
                
                <!-- 琛岀▼姒傝 -->
                <div class="p-6 bg-white border-b border-gray-100">
                    <h4 class="text-xl font-bold text-stone-blue mb-4">琛岀▼姒傝</h4>
                    <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div class="bg-light-beige p-4 rounded-xl shadow-sm">
                            <div class="text-sm text-gray-500 mb-1">棰勭畻鑼冨洿</div>
                            <div class="font-bold text-palace-red text-lg">${getBudgetLabel(tripData.budget || 'medium')}</div>
                        </div>
                        <div class="bg-light-beige p-4 rounded-xl shadow-sm">
                            <div class="text-sm text-gray-500 mb-1">鍏磋叮鏍囩</div>
                            <div class="font-bold text-stone-blue text-lg">${tripData.interests && tripData.interests.length > 0 ? tripData.interests.slice(0, 2).join(', ') : '鏈€夋嫨'}</div>
                        </div>
                        <div class="bg-light-beige p-4 rounded-xl shadow-sm">
                            <div class="text-sm text-gray-500 mb-1">鎬婚绠?/div>
                            <div class="font-bold text-palace-red text-lg">${tripData.total_budget || '楼600-1000/浜?}</div>
                        </div>
                        <div class="bg-light-beige p-4 rounded-xl shadow-sm">
                            <div class="text-sm text-gray-500 mb-1">鐢熸垚鏃堕棿</div>
                            <div class="font-bold text-stone-blue text-lg">${new Date(tripData.generation_time || Date.now()).toLocaleDateString()}</div>
                        </div>
                    </div>
                </div>
                
                <!-- 姣忔棩琛岀▼ -->
                <div class="p-6">
        `;
        
        // 鏍规嵁澶╂暟鐢熸垚琛岀▼
        if (tripData.daily_itineraries.length === 0) {
            content += `
                <div class="text-center py-10 text-gray-500">
                    <i class="fa fa-info-circle text-4xl mb-4"></i>
                    <h3 class="text-xl font-bold mb-2">鏆傛棤琛岀▼瀹夋帓</h3>
                    <p>璇峰皾璇曡皟鏁存偍鐨勯渶姹傦紝閲嶆柊鐢熸垚琛岀▼</p>
                </div>
            `;
        } else {
            tripData.daily_itineraries.forEach((itinerary, index) => {
                // AI鐢熸垚姣忔棩涓婚鑹?                const themeColors = ['from-palace-red', 'from-stone-blue', 'from-grass-green', 'from-warm-yellow', 'from-sky-blue'];
                const themeColor = themeColors[index % themeColors.length];
                
                content += `
                    <!-- 姣忔棩琛岀▼鍗＄墖 -->
                    <div class="mb-12 bg-white rounded-xl overflow-hidden shadow-lg border-l-4 border-stone-blue">
                        <!-- 姣忔棩涓婚 -->
                        <div class="p-5 bg-gradient-to-r ${themeColor} to-white">
                            <h4 class="text-2xl font-bold text-stone-blue flex items-center">
                                <div class="w-10 h-10 rounded-full bg-stone-blue text-white flex items-center justify-center mr-3">
                                    ${index + 1}
                                </div>
                                ${itinerary.title || `绗?{index + 1}澶╄绋媊}
                            </h4>
                        </div>
                        
                        <!-- 姣忔棩娲诲姩 -->
                        <div class="p-6 space-y-6">
                `;
                
                // 妫€鏌ctivities鏄惁瀛樺湪
                if (!itinerary.activities || !Array.isArray(itinerary.activities)) {
                    content += `
                        <div class="text-center py-8 text-gray-500">
                            <p>褰撴棩鏆傛棤娲诲姩瀹夋帓</p>
                        </div>
                    `;
                } else {
                    // 鐢熸垚姣忎釜鏃堕棿娈电殑琛岀▼
                    itinerary.activities.forEach(activity => {
                        const timeRange = timeSchedule[activity.time] || '鍏ㄥぉ';
                        const transportation = getTransportation(activity);
                        const foodRecommendation = activity.time === 'noon' ? getFoodRecommendation() : '';
                        
                        let activityContent = `
                            <!-- 娲诲姩鍗＄墖 -->
                            <div class="bg-light-beige rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
                                <div class="flex flex-col md:flex-row gap-5">
                                    <!-- 鏃堕棿鏍囩 -->
                                    <div class="md:w-1/6">
                                        <div class="bg-stone-blue text-white rounded-lg p-3 text-center font-bold">
                                            <div class="text-sm">${activity.time === 'morning' ? '涓婂崍' : activity.time === 'noon' ? '涓崍' : activity.time === 'afternoon' ? '涓嬪崍' : '鏅氫笂'}</div>
                                            <div class="text-xs opacity-90">${timeRange}</div>
                                        </div>
                                    </div>
                                    
                                    <!-- 娲诲姩鍐呭 -->
                                    <div class="md:w-5/6">
                        `;
                        
                        if (activity.attraction) {
                            activityContent += `
                                        <div class="flex justify-between items-start mb-3">
                                            <h5 class="font-bold text-xl text-stone-blue">${activity.attraction.name || '鏈煡鏅偣'}</h5>
                                            <span class="bg-palace-red text-white text-xs px-3 py-1 rounded-full">
                                                ${activity.attraction.ticketPrice || '鏈煡'}
                                            </span>
                                        </div>
                                        <p class="text-gray-600 mb-4">${activity.attraction.description || '鏆傛棤鎻忚堪'}</p>
                                        
                                        <!-- 娲诲姩璇︽儏 -->
                                        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                                            <div class="flex items-center gap-2 text-sm text-gray-600">
                                                <i class="fa fa-clock-o text-palace-red"></i>
                                                <span>${activity.attraction.openingHours || '鏈煡'}</span>
                                            </div>
                                            <div class="flex items-center gap-2 text-sm text-gray-600">
                                                <i class="fa fa-map-marker text-palace-red"></i>
                                                <span>${activity.attraction.address ? activity.attraction.address.substring(0, 20) + '...' : '鏈煡'}</span>
                                            </div>
                                            <div class="flex items-center gap-2 text-sm text-gray-600">
                                                <i class="fa fa-star text-yellow-400"></i>
                                                <span>${activity.attraction.rating || '鏆傛棤璇勫垎'}鍒?/span>
                                            </div>
                                        </div>
                                        
                                        <!-- 浜ら€氬缓璁?-->
                                        <div class="bg-white p-3 rounded-lg mb-3">
                                            <div class="flex items-center gap-2 text-sm">
                                                <i class="fa fa-bus text-stone-blue"></i>
                                                <span class="font-medium text-stone-blue">浜ら€氬缓璁細</span>
                                                <span class="text-gray-600">${transportation}</span>
                                            </div>
                                        </div>
                                        
                                        <!-- 鍦板浘鎸夐挳 -->
                                        <button class="text-palace-red hover:text-stone-blue font-medium text-sm flex items-center gap-1" onclick="locateOnMap('${activity.attraction.name || ''}')">
                                            <i class="fa fa-map-o"></i> 鍦ㄥ湴鍥句笂鏌ョ湅浣嶇疆
                                        </button>
                            `;
                        } else {
                            activityContent += `
                                        <h5 class="font-bold text-xl text-stone-blue mb-3">${activity.description || '鏆傛棤娲诲姩鎻忚堪'}</h5>
                                        
                                        ${activity.time === 'noon' ? `
                                            <!-- 楗鎺ㄨ崘 -->
                                            <div class="bg-white p-3 rounded-lg mb-3">
                                                <div class="flex items-center gap-2 text-sm">
                                                    <i class="fa fa-cutlery text-palace-red"></i>
                                                    <span class="font-medium text-stone-blue">楗鎺ㄨ崘锛?/span>
                                                    <span class="text-gray-600">${foodRecommendation}</span>
                                                </div>
                                            </div>
                                        ` : ''}
                                        
                                        <!-- 浜ら€氬缓璁?-->
                                        <div class="bg-white p-3 rounded-lg">
                                            <div class="flex items-center gap-2 text-sm">
                                                <i class="fa fa-bus text-stone-blue"></i>
                                                <span class="font-medium text-stone-blue">浜ら€氬缓璁細</span>
                                                <span class="text-gray-600">${transportation}</span>
                                            </div>
                                        </div>
                            `;
                        }
                        
                        // 娣诲姞娲诲姩鎻愮ず
                        if (activity.tips && Array.isArray(activity.tips) && activity.tips.length > 0) {
                            activityContent += `
                                        <!-- 娲诲姩鎻愮ず -->
                                        <div class="mt-4 bg-yellow-50 border-l-4 border-yellow-400 p-3 rounded-r-lg">
                                            <div class="text-sm font-medium text-yellow-800 mb-2">馃挕 灏忚创澹?/div>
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
        
        // 娣诲姞鎬婚绠楀拰鎻愮ず
        content += `
                <!-- 琛岀▼鎬荤粨 -->
                <div class="bg-white rounded-xl overflow-hidden shadow-lg border-t-4 border-palace-red">
                    <div class="p-6">
                        <h4 class="text-xl font-bold text-stone-blue mb-4">琛岀▼鎬荤粨</h4>
                        
                        <!-- 棰勭畻淇℃伅 -->
                        <div class="bg-light-beige p-4 rounded-lg mb-5">
                            <div class="flex justify-between items-center">
                                <div class="text-gray-600">鎬婚绠楀弬鑰?/div>
                                <div class="font-bold text-2xl text-palace-red">${tripData.total_budget || '楼600-1000/浜?}</div>
                            </div>
                        </div>
                        
                        <!-- AI灏忚创澹?-->
                        <div class="space-y-3">
                            <div class="text-sm font-medium text-stone-blue flex items-center gap-2">
                                <i class="fa fa-lightbulb-o text-palace-red"></i>
                                AI涓烘偍鍑嗗鐨勫皬璐村＋
                            </div>
                            <ul class="list-disc pl-5 space-y-2 text-gray-600">
                                ${tripData.tips && Array.isArray(tripData.tips) ? tripData.tips.map(tip => `<li>${tip}</li>`).join('') : '<li>鏆傛棤灏忚创澹?/li>'}
                            </ul>
                        </div>
                        
                        <!-- 鎿嶄綔鎸夐挳 -->
                        <div class="flex flex-wrap gap-4 mt-6">
                            <button class="px-8 py-3 bg-palace-red text-white rounded-full hover:bg-stone-blue transition-all duration-300 font-bold transform hover:scale-105 shadow-lg">
                                <i class="fa fa-download mr-2"></i>
                                瀵煎嚭琛岀▼
                            </button>
                            <button class="px-8 py-3 bg-stone-blue text-white rounded-full hover:bg-palace-red transition-all duration-300 font-bold transform hover:scale-105 shadow-lg">
                                <i class="fa fa-refresh mr-2"></i>
                                閲嶆柊鐢熸垚
                            </button>
                            <button class="px-8 py-3 bg-white text-stone-blue border-2 border-stone-blue rounded-full hover:bg-stone-blue hover:text-white transition-all duration-300 font-bold transform hover:scale-105 shadow-lg">
                                <i class="fa fa-share-alt mr-2"></i>
                                鍒嗕韩琛岀▼
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        console.log('琛岀▼HTML鐢熸垚瀹屾垚锛岄暱搴?', content.length);
        return content;
    }
    
    // 鑾峰彇棰勭畻鏍囩鐨勪腑鏂囨弿杩?    function getBudgetLabel(budgetValue) {
        switch(budgetValue) {
            case 'low': return '缁忔祹鍨?(楼0-500/浜?';
            case 'medium': return '鑸掗€傚瀷 (楼500-1000/浜?';
            case 'high': return '璞崕鍨?(楼1000+/浜?';
            default: return '鏈寚瀹?;
        }
    }
});
