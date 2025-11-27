const fs = require('fs');

// 读取notes.json文件
const notesData = fs.readFileSync('./data/notes.json', 'utf8');

// 修复JSON格式，将实际换行符替换为转义的\n
// 方法1：使用正则表达式修复
// 注意：这种方法需要谨慎使用，确保不会破坏JSON结构
let fixedData = notesData;

// 修复content字段中的换行符
fixedData = fixedData.replace(/"content":\s*"([^"]*?)"/gs, (match, content) => {
    // 将content中的换行符替换为\n
    const fixedContent = content.replace(/\n/g, '\\n');
    return `"content": "${fixedContent}"`;
});

// 写入修复后的文件
fs.writeFileSync('./data/notes.json.fixed', fixedData, 'utf8');

console.log('修复完成！修复后的文件已保存为 notes.json.fixed');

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
const isValid = validateJSON('./data/notes.json.fixed');

if (isValid) {
    // 如果修复后的文件有效，替换原文件
    fs.copyFileSync('./data/notes.json.fixed', './data/notes.json');
    fs.unlinkSync('./data/notes.json.fixed');
    console.log('原文件已被修复并替换！');
} else {
    console.log('修复后的文件仍然无效，请检查修复脚本！');
}