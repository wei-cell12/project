const fs = require('fs');
const path = require('path');
const { createCanvas } = require('canvas');

// 简化的SVG路径转换为Canvas路径
function svgPathToCanvas(ctx, pathData) {
    // 这里只是一个简化的示例，实际应用中可能需要更复杂的SVG解析
    // 由于SVG路径解析比较复杂，我们使用一个更简单的方法
    
    // 创建一个临时的图像元素
    const img = new Image();
    
    return new Promise((resolve, reject) => {
        // 将SVG转换为数据URL
        const svgString = `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24">${pathData}</svg>`;
        const svgBase64 = Buffer.from(svgString).toString('base64');
        const dataUrl = `data:image/svg+xml;base64,${svgBase64}`;
        
        img.onload = () => {
            ctx.clearRect(0, 0, 48, 48);
            ctx.drawImage(img, 0, 0, 48, 48);
            resolve();
        };
        
        img.onerror = (err) => {
            reject(err);
        };
        
        img.src = dataUrl;
    });
}

// SVG图标数据
const svgIcons = {
    'home': '<path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" fill="#666666"/>',
    'manual': '<path d="M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1zm0 13.5c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.5V8c1.35-.85 3.8-1.5 5.5-1.5 1.2 0 2.4.15 3.5.5v11.5z" fill="#666666"/>',
    'plan': '<path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z" fill="#666666"/>',
    'audio': '<path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" fill="#666666"/>',
    'qa': '<path d="M11 18h2v-2h-2v2zm1-16C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 2-3 1.75-3 5h2c0-2.25 3-2.5 3-5 0-2.21-1.79-4-4-4z" fill="#666666"/>',
    'share': '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill="#666666"/>',
    'share-active': '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill="#409EFF"/>'
};

// 创建PNG图标
async function createPNGIcons() {
    const outputDir = path.join(__dirname);
    
    for (const iconName in svgIcons) {
        try {
            const canvas = createCanvas(48, 48);
            const ctx = canvas.getContext('2d');
            
            // 设置白色背景
            ctx.fillStyle = 'white';
            ctx.fillRect(0, 0, 48, 48);
            
            // 将SVG转换为Canvas
            await svgPathToCanvas(ctx, svgIcons[iconName]);
            
            // 保存为PNG
            const buffer = canvas.toBuffer('image/png');
            fs.writeFileSync(path.join(outputDir, `${iconName}.png`), buffer);
            
            console.log(`Created ${iconName}.png`);
        } catch (error) {
            console.error(`Error creating ${iconName}.png:`, error);
        }
    }
}

// 由于Canvas在Node.js环境中可能不支持直接加载SVG，我们使用一个更简单的方法
function createSimplePNGIcons() {
    const outputDir = path.join(__dirname);
    
    for (const iconName in svgIcons) {
        try {
            // 创建一个简单的48x48像素的PNG图像
            const canvas = createCanvas(48, 48);
            const ctx = canvas.getContext('2d');
            
            // 设置白色背景
            ctx.fillStyle = 'white';
            ctx.fillRect(0, 0, 48, 48);
            
            // 由于SVG解析复杂，我们创建一个简单的占位符图像
            ctx.fillStyle = '#666666';
            ctx.font = '24px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            
            // 使用图标名称的首字母作为占位符
            const initial = iconName.charAt(0).toUpperCase();
            ctx.fillText(initial, 24, 24);
            
            // 保存为PNG
            const buffer = canvas.toBuffer('image/png');
            fs.writeFileSync(path.join(outputDir, `${iconName}.png`), buffer);
            
            console.log(`Created ${iconName}.png (placeholder)`);
        } catch (error) {
            console.error(`Error creating ${iconName}.png:`, error);
        }
    }
}

// 执行创建
console.log('Creating PNG icons...');
createSimplePNGIcons();
console.log('Done!');