// 检查JSON文件的脚本
const fs = require('fs');

function checkJSONFile(filePath) {
    try {
        const data = fs.readFileSync(filePath, 'utf8');
        const json = JSON.parse(data);
        console.log(`${filePath} 是有效的JSON文件`);
        return true;
    } catch (error) {
        console.error(`${filePath} 不是有效的JSON文件:`, error.message);
        return false;
    }
}

// 检查所有JSON文件
const files = [
    './data/attractions.json',
    './data/notes.json',
    './data/foods.json'
];

files.forEach(file => checkJSONFile(file));
