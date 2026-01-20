#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import os
import base64
from PIL import Image, ImageDraw, ImageFont
import xml.etree.ElementTree as ET

# 简单的SVG到PNG转换器
def svg_to_png(svg_file, png_file, size=(48, 48)):
    """将SVG文件转换为PNG文件"""
    try:
        # 读取SVG文件
        with open(svg_file, 'r', encoding='utf-8') as f:
            svg_content = f.read()
        
        # 解析SVG
        root = ET.fromstring(svg_content)
        
        # 创建PNG图像
        img = Image.new('RGBA', size, (255, 255, 255, 0))
        draw = ImageDraw.Draw(img)
        
        # 由于SVG解析复杂，我们创建一个简单的占位符图像
        # 在实际应用中，您可能需要使用更专业的SVG库，如svglib或cairosvg
        
        # 从文件名获取图标名称
        icon_name = os.path.basename(svg_file).replace('.svg', '')
        
        # 绘制一个简单的圆形和文字作为占位符
        draw.ellipse([8, 8, 40, 40], fill=(102, 102, 102, 255))
        
        # 尝试加载字体
        try:
            font = ImageFont.truetype("/System/Library/Fonts/Arial.ttf", 20)
        except:
            font = ImageFont.load_default()
        
        # 使用图标名称的首字母
        initial = icon_name[0].upper()
        draw.text((24, 24), initial, fill=(255, 255, 255, 255), font=font, anchor="mm")
        
        # 保存PNG
        img.save(png_file)
        print(f"Created {png_file} (placeholder)")
        return True
    except Exception as e:
        print(f"Error converting {svg_file} to {png_file}: {e}")
        return False

def main():
    """主函数"""
    # 当前目录
    current_dir = os.path.dirname(os.path.abspath(__file__))
    
    # SVG文件列表
    svg_files = [
        'home.svg',
        'manual.svg',
        'plan.svg',
        'audio.svg',
        'qa.svg',
        'share.svg',
        'share-active.svg'
    ]
    
    # 转换每个SVG文件
    for svg_file in svg_files:
        svg_path = os.path.join(current_dir, svg_file)
        png_path = os.path.join(current_dir, svg_file.replace('.svg', '.png'))
        
        if os.path.exists(svg_path):
            svg_to_png(svg_path, png_path)
        else:
            print(f"SVG file not found: {svg_path}")

if __name__ == "__main__":
    main()