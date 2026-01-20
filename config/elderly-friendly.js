// 适老化设计配置
export default {
  // 字体大小配置
  fontSize: {
    // 超大字体 - 用于重要标题和关键信息
    extraLarge: '40rpx',
    // 大字体 - 用于普通标题和重要按钮
    large: '36rpx',
    // 中等字体 - 用于正文内容
    medium: '32rpx',
    // 小字体 - 用于辅助信息
    small: '28rpx',
    // 最小字体 - 用于备注信息
    mini: '24rpx'
  },
  
  // 按钮尺寸配置
  button: {
    // 超大按钮 - 用于紧急呼叫等关键操作
    extraLarge: {
      height: '120rpx',
      fontSize: '40rpx',
      borderRadius: '60rpx'
    },
    // 大按钮 - 用于主要功能
    large: {
      height: '100rpx',
      fontSize: '36rpx',
      borderRadius: '50rpx'
    },
    // 中等按钮 - 用于次要功能
    medium: {
      height: '80rpx',
      fontSize: '32rpx',
      borderRadius: '40rpx'
    },
    // 小按钮 - 用于辅助功能
    small: {
      height: '60rpx',
      fontSize: '28rpx',
      borderRadius: '30rpx'
    }
  },
  
  // 间距配置
  spacing: {
    // 超大间距
    extraLarge: '60rpx',
    // 大间距
    large: '40rpx',
    // 中等间距
    medium: '30rpx',
    // 小间距
    small: '20rpx',
    // 最小间距
    mini: '10rpx'
  },
  
  // 圆角配置
  borderRadius: {
    // 大圆角
    large: '20rpx',
    // 中等圆角
    medium: '16rpx',
    // 小圆角
    small: '12rpx',
    // 超小圆角
    mini: '8rpx'
  },
  
  // 颜色配置 - 高对比度
  colors: {
    // 主色调 - 温暖的红色
    primary: '#FF6B6B',
    // 成功色 - 鲜明的绿色
    success: '#4CAF50',
    // 警告色 - 醒目的橙色
    warning: '#FF9800',
    // 错误色 - 鲜艳的红色
    error: '#F44336',
    // 信息色 - 清晰的蓝色
    info: '#2196F3',
    // 文字颜色
    text: {
      // 主要文字 - 深色
      primary: '#333333',
      // 次要文字 - 中等深度
      secondary: '#666666',
      // 辅助文字 - 浅色
      auxiliary: '#999999',
      // 占位文字 - 更浅
      placeholder: '#CCCCCC'
    },
    // 背景颜色
    background: {
      // 页面背景 - 浅色
      page: '#F5F5F5',
      // 卡片背景 - 白色
      card: '#FFFFFF',
      // 按钮背景 - 主色调
      button: '#FF6B6B',
      // 按钮禁用背景 - 灰色
      disabled: '#EEEEEE'
    }
  },
  
  // 阴影配置 - 更明显
  shadow: {
    // 卡片阴影
    card: '0 4rpx 20rpx rgba(0, 0, 0, 0.1)',
    // 按钮阴影
    button: '0 4rpx 12rpx rgba(0, 0, 0, 0.15)',
    // 弹窗阴影
    modal: '0 10rpx 40rpx rgba(0, 0, 0, 0.2)'
  },
  
  // 语音交互配置
  voice: {
    // 语音播报速度
    rate: 0.8,
    // 语音音调
    pitch: 1.0,
    // 语音音量
    volume: 1.0,
    // 语音语言
    lang: 'zh-CN'
  },
  
  // 动画配置 - 更缓慢
  animation: {
    // 动画持续时间
    duration: {
      // 快速动画
      fast: 300,
      // 中等动画
      medium: 500,
      // 慢速动画
      slow: 800
    },
    // 动画缓动函数
    easing: 'ease-out'
  }
};