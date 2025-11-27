const fs = require('fs');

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

// 验证attractions.json
const attractionsValid = validateJSON('./data/attractions.json');

// 验证notes.json
const notesValid = validateJSON('./data/notes.json');

if (attractionsValid && notesValid) {
    console.log('All JSON files are valid!');
    process.exit(0);
} else {
    console.log('Some JSON files are invalid!');
    process.exit(1);
}