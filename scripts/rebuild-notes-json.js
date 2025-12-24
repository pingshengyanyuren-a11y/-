const fs = require('fs');

// 读取原始数据
const rawData = fs.readFileSync('./data/notes.json', 'utf8');

// 由于原始JSON格式有问题，我们需要手动修复
// 这里我们将使用一个更简单的方法：重新构建JSON对象

// 首先，让我们尝试一个简单的方法：使用eval来解析（仅用于开发环境）
// 注意：这种方法仅在信任文件内容时使用

let notes;
try {
    // 使用eval来解析，它可以处理一些JSON.parse无法处理的情况
    notes = eval('(' + rawData + ')');
    console.log('使用eval解析成功！');
} catch (error) {
    console.error('eval解析失败：', error.message);
    process.exit(1);
}

// 现在我们有了一个有效的JavaScript对象，我们可以使用JSON.stringify来重新生成有效的JSON
const validJSON = JSON.stringify(notes, null, 2);

// 写入修复后的文件
fs.writeFileSync('./data/notes.json', validJSON, 'utf8');

console.log('JSON文件已成功修复！');

// 验证修复后的文件
function validateJSON(filePath) {
    try {
        const data = fs.readFileSync(filePath, 'utf8');
        JSON.parse(data);
        console.log(`${filePath} is valid JSON`);
        return true;
    } catch (error) {
        console.error(`${filePath} is invalid JSON:`, error.message);
        return false;
    }
}

// 验证修复后的文件
validateJSON('./data/notes.json');