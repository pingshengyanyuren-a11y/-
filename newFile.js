div >
    `;
            }
        }
    }
    
    // 移除重复的locateOnMap函数定义，保留第一个完整实现
    // 第一个locateOnMap函数已经在前面定义，包含了完整的地图定位功能
    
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
    
    // 笔记点赞功能
    window.toggleNoteLike = function(buttonElement) {
        const icon = buttonElement.querySelector('i');
        const count = buttonElement.querySelector('span');
        
        icon.classList.toggle('fa-heart-o');
        icon.classList.toggle('fa-heart');
        icon.classList.toggle('text-palace-red');
        
        count.textContent = icon.classList.contains('fa-heart') 
            ? (parseInt(count.textContent.replace(/,/g, '')) + 1).toLocaleString() 
            : (parseInt(count.textContent.replace(/,/g, '')) - 1).toLocaleString();
    }
    
    // 笔记收藏功能
    window.toggleNoteBookmark = function(buttonElement) {
        const icon = buttonElement.querySelector('i');
        const count = buttonElement.querySelector('span');
        
        icon.classList.toggle('fa-bookmark-o');
        icon.classList.toggle('fa-bookmark');
        icon.classList.toggle('text-stone-blue');
        
        count.textContent = icon.classList.contains('fa-bookmark') 
            ? (parseInt(count.textContent.replace(/,/g, '')) + 1).toLocaleString() 
            : (parseInt(count.textContent.replace(/,/g, '')) - 1).toLocaleString();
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
    
    // 美食分类筛选功能
    const foodFilterButtons = document.querySelectorAll('#foods .filter-btn');
    
    foodFilterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 移除所有美食筛选按钮的激活状态
            foodFilterButtons.forEach(btn => {
                btn.classList.remove('bg-palace-red', 'text-white');
                btn.classList.add('bg-white', 'text-daiwa-gray');
            });
            
            // 为当前按钮添加激活状态
            this.classList.remove('bg-white', 'text-daiwa-gray');
            this.classList.add('bg-palace-red', 'text-white');
            
            const filterType = this.getAttribute('data-filter');
            
            // 筛选美食
            let filteredFoods;
            if (filterType === 'all') {
                filteredFoods = allFoods;
            } else {
                filteredFoods = allFoods.filter(food => {
                    return food.category.includes(filterType);
                });
            }
            
            // 更新美食列表
            renderFoods(filteredFoods);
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
    < div;
