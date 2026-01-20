<template>
  <view class="container">
    <u-navbar title="使用指南" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="guide-content">
      <view class="guide-section">
        <view class="section-title">
          <u-icon name="bookmark" color="#007AFF" size="36"></u-icon>
          <text>基础功能介绍</text>
        </view>
        <view class="guide-list">
          <view class="guide-item" @click="showGuideDetail('home')">
            <view class="item-left">
              <u-icon name="home" color="#007AFF" size="32"></u-icon>
              <text class="item-title">首页功能</text>
            </view>
            <u-icon name="arrow-right" color="#999" size="28"></u-icon>
          </view>
          <view class="guide-item" @click="showGuideDetail('health')">
            <view class="item-left">
              <u-icon name="heart" color="#FF6B6B" size="32"></u-icon>
              <text class="item-title">健康管理</text>
            </view>
            <u-icon name="arrow-right" color="#999" size="28"></u-icon>
          </view>
          <view class="guide-item" @click="showGuideDetail('service')">
            <view class="item-left">
              <u-icon name="grid" color="#4CAF50" size="32"></u-icon>
              <text class="item-title">生活服务</text>
            </view>
            <u-icon name="arrow-right" color="#999" size="28"></u-icon>
          </view>
          <view class="guide-item" @click="showGuideDetail('safety')">
            <view class="item-left">
              <u-icon name="shield" color="#FF9800" size="32"></u-icon>
              <text class="item-title">安全保障</text>
            </view>
            <u-icon name="arrow-right" color="#999" size="28"></u-icon>
          </view>
          <view class="guide-item" @click="showGuideDetail('companion')">
            <view class="item-left">
              <u-icon name="heart-fill" color="#9C27B0" size="32"></u-icon>
              <text class="item-title">情感陪伴</text>
            </view>
            <u-icon name="arrow-right" color="#999" size="28"></u-icon>
          </view>
        </view>
      </view>
      
      <view class="guide-section">
        <view class="section-title">
          <u-icon name="question-circle" color="#007AFF" size="36"></u-icon>
          <text>常见问题</text>
        </view>
        <view class="faq-list">
          <view class="faq-item" @click="showFaqDetail('order')">
            <text class="faq-title">如何下单服务？</text>
            <u-icon name="arrow-right" color="#999" size="28"></u-icon>
          </view>
          <view class="faq-item" @click="showFaqDetail('payment')">
            <text class="faq-title">如何支付费用？</text>
            <u-icon name="arrow-right" color="#999" size="28"></u-icon>
          </view>
          <view class="faq-item" @click="showFaqDetail('emergency')">
            <text class="faq-title">如何使用紧急呼救？</text>
            <u-icon name="arrow-right" color="#999" size="28"></u-icon>
          </view>
          <view class="faq-item" @click="showFaqDetail('contact')">
            <text class="faq-title">如何联系客服？</text>
            <u-icon name="arrow-right" color="#999" size="28"></u-icon>
          </view>
        </view>
      </view>
      
      <view class="guide-section">
        <view class="section-title">
          <u-icon name="phone" color="#007AFF" size="36"></u-icon>
          <text>联系我们</text>
        </view>
        <view class="contact-info">
          <view class="contact-item">
            <text class="contact-label">客服热线：</text>
            <text class="contact-value" @click="makePhoneCall('4008888888')">400-888-8888</text>
          </view>
          <view class="contact-item">
            <text class="contact-label">服务时间：</text>
            <text class="contact-value">7×24小时</text>
          </view>
          <view class="contact-item">
            <text class="contact-label">微信公众号：</text>
            <text class="contact-value">活着么为老人服务</text>
          </view>
        </view>
      </view>
      
      <view class="video-guide">
        <view class="section-title">
          <u-icon name="play-circle" color="#007AFF" size="36"></u-icon>
          <text>视频教程</text>
        </view>
        <view class="video-list">
          <view class="video-item" @click="playVideo('basic')">
            <image class="video-thumbnail" src="https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" mode="aspectFill"></image>
            <view class="video-info">
              <text class="video-title">基础操作教程</text>
              <text class="video-duration">5分钟</text>
            </view>
          </view>
          <view class="video-item" @click="playVideo('emergency')">
            <image class="video-thumbnail" src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" mode="aspectFill"></image>
            <view class="video-info">
              <text class="video-title">紧急呼救使用教程</text>
              <text class="video-duration">3分钟</text>
            </view>
          </view>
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
      }
    };
  },
  methods: {
    showGuideDetail(type) {
      uni.navigateTo({
        url: `/pages/user/guide-detail?type=${type}`
      });
    },
    showFaqDetail(type) {
      uni.navigateTo({
        url: `/pages/user/faq-detail?type=${type}`
      });
    },
    makePhoneCall(phoneNumber) {
      uni.makePhoneCall({
        phoneNumber: phoneNumber
      });
    },
    playVideo(type) {
      uni.navigateTo({
        url: `/pages/user/video-guide?type=${type}`
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.container {
  background-color: #f5f5f5;
  min-height: 100vh;
}

.guide-content {
  padding: 20rpx;
}

.guide-section {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.section-title {
  display: flex;
  align-items: center;
  margin-bottom: 30rpx;
  
  text {
    margin-left: 10rpx;
    font-size: 34rpx;
    font-weight: bold;
    color: #333;
  }
}

.guide-list {
  .guide-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 24rpx 0;
    border-bottom: 1px solid #f0f0f0;
    
    &:last-child {
      border-bottom: none;
    }
    
    .item-left {
      display: flex;
      align-items: center;
      
      .item-title {
        margin-left: 20rpx;
        font-size: 30rpx;
        color: #333;
      }
    }
  }
}

.faq-list {
  .faq-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 24rpx 0;
    border-bottom: 1px solid #f0f0f0;
    
    &:last-child {
      border-bottom: none;
    }
    
    .faq-title {
      font-size: 30rpx;
      color: #333;
    }
  }
}

.contact-info {
  .contact-item {
    display: flex;
    margin-bottom: 16rpx;
    
    .contact-label {
      font-size: 30rpx;
      color: #666;
      width: 180rpx;
    }
    
    .contact-value {
      font-size: 30rpx;
      color: #007AFF;
    }
  }
}

.video-guide {
  .video-list {
    display: flex;
    justify-content: space-between;
  }
  
  .video-item {
    width: 48%;
    border-radius: 16rpx;
    overflow: hidden;
    box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);
  }
  
  .video-thumbnail {
    width: 100%;
    height: 180rpx;
  }
  
  .video-info {
    padding: 16rpx;
    background-color: #fff;
    
    .video-title {
      font-size: 28rpx;
      color: #333;
      display: block;
      margin-bottom: 8rpx;
    }
    
    .video-duration {
      font-size: 24rpx;
      color: #999;
    }
  }
}
</style>