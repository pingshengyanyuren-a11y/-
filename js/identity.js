(function(window) {
    const IDENTITY_KEY = 'nanjing_travel_user_id';

    function generateUUID() {
        // Simple UUID v4 generator compatible with older browsers
        if (typeof crypto !== 'undefined' && crypto.randomUUID) {
            return crypto.randomUUID();
        }
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
            var r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    }

    function getOrCreateUserIdentifier() {
        let userId = localStorage.getItem(IDENTITY_KEY);
        if (!userId) {
            userId = generateUUID();
            localStorage.setItem(IDENTITY_KEY, userId);
            console.log('Generated new anonymous user ID:', userId);
        }
        return userId;
    }

    function getAuthHeaders() {
        return {
            'x-anonymous-user-id': getOrCreateUserIdentifier(),
            'Content-Type': 'application/json'
        };
    }

    function clearUserIdentity() {
        if (confirm('确定要清除您的所有本地数据吗？这将丢失您的所有收藏记录。')) {
            localStorage.removeItem(IDENTITY_KEY);
            alert('数据已清除，将为您生成新的匿名身份。');
            window.location.reload();
        }
    }

    // Expose to global scope
    window.UserIdentity = {
        getOrCreateUserIdentifier,
        getAuthHeaders,
        clearUserIdentity
    };

    // Auto-init on load
    getOrCreateUserIdentifier();

})(window);
