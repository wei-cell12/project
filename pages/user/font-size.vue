<template>
  <view class="container">
    <u-navbar title="字体大小" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="font-size-content">
      <view class="preview-section">
        <view class="preview-title">预览效果</view>
        <view class="preview-box" :style="{ fontSize: currentFontSize + 'rpx' }">
          <text>这是字体大小的预览效果，您可以根据自己的喜好选择合适的字体大小。</text>
        </view>
      </view>
      
      <view class="size-options">
        <view class="options-title">选择字体大小</view>
        <view class="options-list">
          <view 
            v-for="(item, index) in fontSizes" 
            :key="index" 
            class="option-item"
            :class="{ active: currentFontSize === item.size }"
            @click="selectFontSize(item.size)"
          >
            <view class="option-circle">
              <view v-if="currentFontSize === item.size" class="option-dot"></view>
            </view>
            <view class="option-info">
              <text class="option-name">{{ item.name }}</text>
              <text class="option-desc">{{ item.desc }}</text>
            </view>
          </view>
        </view>
      </view>
      
      <view class="custom-section">
        <view class="custom-title">自定义大小</view>
        <view class="custom-slider">
          <u-slider 
            v-model="customFontSize" 
            :min="24" 
            :max="48" 
            :step="2"
            active-color="#007AFF"
            @change="onSliderChange"
          ></u-slider>
          <view class="custom-value">{{ customFontSize }}rpx</view>
        </view>
      </view>
      
      <view class="save-btn">
        <u-button 
          type="primary" 
          @click="saveFontSize" 
          :custom-style="buttonStyle"
        >
          保存设置
        </u-button>
      </view>
      
      <view class="tips-section">
        <view class="tips-title">
          <u-icon name="info-circle" color="#007AFF" size="32"></u-icon>
          <text>温馨提示</text>
        </view>
        <view class="tips-content">
          <text>1. 字体大小设置将应用于整个应用的文本显示。</text>
          <text>2. 建议选择适合您阅读习惯的字体大小，避免过大或过小影响使用体验。</text>
          <text>3. 如果您在使用过程中遇到任何问题，可以随时联系客服。</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
var vk = uni.vk;

export default {
  data() {
    return {
      navbarStyle: {
        background: 'linear-gradient(to right, #4A90E2, #7B68EE)'
      },
      buttonStyle: {
        background: 'linear-gradient(to right, #4A90E2, #7B68EE)',
        borderRadius: '50rpx',
        height: '88rpx',
        fontSize: '32rpx'
      },
      currentFontSize: 32,
      customFontSize: 32,
      fontSizes: [
        {
          name: '小',
          size: 24,
          desc: '适合视力较好的用户'
        },
        {
          name: '标准',
          size: 28,
          desc: '系统默认字体大小'
        },
        {
          name: '中',
          size: 32,
          desc: '适合大多数用户'
        },
        {
          name: '大',
          size: 36,
          desc: '适合需要较大字体的用户'
        },
        {
          name: '特大',
          size: 40,
          desc: '适合视力较弱的用户'
        }
      ]
    };
  },
  onLoad() {
    // 加载用户设置的字体大小
    const savedFontSize = uni.getStorageSync('fontSize');
    if (savedFontSize) {
      this.currentFontSize = savedFontSize;
      this.customFontSize = savedFontSize;
    }
  },
  methods: {
    selectFontSize(size) {
      this.currentFontSize = size;
      this.customFontSize = size;
    },
    onSliderChange(value) {
      this.currentFontSize = value;
    },
    saveFontSize() {
      uni.setStorageSync('fontSize', this.currentFontSize);
      
      // 通知其他页面字体大小已更改
      uni.$emit('fontSizeChanged', this.currentFontSize);
      
      uni.showToast({
        title: '保存成功',
        icon: 'success'
      });
      
      // 返回上一页
      setTimeout(() => {
        uni.navigateBack();
      }, 1500);
    }
  }
};
</script>

<style lang="scss" scoped>
.container {
  background-color: #f5f5f5;
  min-height: 100vh;
}

.font-size-content {
  padding: 20rpx;
}

.preview-section {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.preview-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 20rpx;
}

.preview-box {
  background-color: #f8f8f8;
  border-radius: 16rpx;
  padding: 30rpx;
  line-height: 1.6;
  color: #333;
}

.size-options {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.options-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 30rpx;
}

.options-list {
  .option-item {
    display: flex;
    align-items: center;
    padding: 24rpx 0;
    border-bottom: 1px solid #f0f0f0;
    
    &:last-child {
      border-bottom: none;
    }
    
    &.active {
      .option-name {
        color: #007AFF;
      }
    }
  }
}

.option-circle {
  width: 40rpx;
  height: 40rpx;
  border-radius: 50%;
  border: 2px solid #ddd;
  margin-right: 20rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  
  .option-item.active & {
    border-color: #007AFF;
  }
}

.option-dot {
  width: 20rpx;
  height: 20rpx;
  border-radius: 50%;
  background-color: #007AFF;
}

.option-info {
  flex: 1;
}

.option-name {
  font-size: 30rpx;
  color: #333;
  display: block;
  margin-bottom: 8rpx;
}

.option-desc {
  font-size: 26rpx;
  color: #999;
}

.custom-section {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.custom-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 30rpx;
}

.custom-slider {
  margin-bottom: 20rpx;
}

.custom-value {
  text-align: center;
  font-size: 30rpx;
  color: #007AFF;
  font-weight: bold;
}

.save-btn {
  margin-bottom: 20rpx;
}

.tips-section {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
}

.tips-title {
  display: flex;
  align-items: center;
  margin-bottom: 20rpx;
  
  text {
    margin-left: 10rpx;
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
  }
}

.tips-content {
  text {
    display: block;
    font-size: 28rpx;
    color: #666;
    line-height: 1.6;
    margin-bottom: 10rpx;
    
    &:last-child {
      margin-bottom: 0;
    }
  }
}
</style>