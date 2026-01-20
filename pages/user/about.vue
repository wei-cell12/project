<template>
  <view class="container">
    <u-navbar title="关于我们" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="about-content">
      <view class="logo-section">
        <image class="logo" src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80" mode="aspectFill"></image>
        <view class="app-name">银发守护者</view>
        <view class="app-desc">为老人服务，让生活更美好</view>
        <view class="version">版本号：v1.0.0</view>
      </view>
      
      <view class="intro-section">
        <view class="section-title">应用介绍</view>
        <view class="intro-content">
          <text>银发守护者是一款专为老年人设计的综合性服务平台，致力于为老年人提供便捷、安全、贴心的生活服务。我们关注老年人的实际需求，通过科技手段提升老年人的生活质量，让老年人享受更加美好的晚年生活。</text>
        </view>
      </view>
      
      <view class="features-section">
        <view class="section-title">核心功能</view>
        <view class="features-list">
          <view class="feature-item">
            <view class="feature-icon">
              <u-icon name="heart" color="#FF6B6B" size="36"></u-icon>
            </view>
            <view class="feature-info">
              <text class="feature-title">健康管理</text>
              <text class="feature-desc">用药提醒、健康监测、健康档案等</text>
            </view>
          </view>
          
          <view class="feature-item">
            <view class="feature-icon">
              <u-icon name="home" color="#4CAF50" size="36"></u-icon>
            </view>
            <view class="feature-info">
              <text class="feature-title">生活服务</text>
              <text class="feature-desc">家政清洁、营养配餐、助浴服务等</text>
            </view>
          </view>
          
          <view class="feature-item">
            <view class="feature-icon">
              <u-icon name="shield" color="#FF9800" size="36"></u-icon>
            </view>
            <view class="feature-info">
              <text class="feature-title">安全保障</text>
              <text class="feature-desc">紧急救援、安全监测、防诈骗等</text>
            </view>
          </view>
          
          <view class="feature-item">
            <view class="feature-icon">
              <u-icon name="heart-fill" color="#9C27B0" size="36"></u-icon>
            </view>
            <view class="feature-info">
              <text class="feature-title">情感陪伴</text>
              <text class="feature-desc">陪伴服务、老年大学、文体活动等</text>
            </view>
          </view>
        </view>
      </view>
      
      <view class="team-section">
        <view class="section-title">团队介绍</view>
        <view class="team-content">
          <text>三个臭皮匠团队由一群热爱老年人事业的年轻人组成，我们秉持"以人为本，服务至上"的理念，不断创新服务模式，提升服务质量，为老年人提供更好的生活体验。</text>
        </view>
      </view>
      
      <view class="contact-section">
        <view class="section-title">联系我们</view>
        <view class="contact-list">
          <view class="contact-item">
            <u-icon name="phone" color="#007AFF" size="32"></u-icon>
            <text class="contact-text">客服热线：400-888-8888</text>
          </view>
          <view class="contact-item">
            <u-icon name="email" color="#007AFF" size="32"></u-icon>
            <text class="contact-text">邮箱：service@yinfashouhuzhe.com</text>
          </view>
          <view class="contact-item">
            <u-icon name="map" color="#007AFF" size="32"></u-icon>
            <text class="contact-text">地址：北京市朝阳区某某大厦</text>
          </view>
          <view class="contact-item">
            <u-icon name="weixin" color="#007AFF" size="32"></u-icon>
            <text class="contact-text">微信公众号：银发守护者为老人服务</text>
          </view>
        </view>
      </view>
      
      <view class="bottom-section">
        <view class="copyright">© 2024 银发守护者为老人服务 版权所有</view>
        <view class="links">
          <text class="link-item" @click="viewPrivacy">隐私政策</text>
          <text class="link-divider">|</text>
          <text class="link-item" @click="viewAgreement">用户协议</text>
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
    viewPrivacy() {
      uni.navigateTo({
        url: '/pages/user/privacy'
      });
    },
    viewAgreement() {
      uni.navigateTo({
        url: '/pages/user/agreement'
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

.about-content {
  padding: 20rpx;
}

.logo-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: #fff;
  border-radius: 20rpx;
  padding: 40rpx 20rpx;
  margin-bottom: 20rpx;
}

.logo {
  width: 160rpx;
  height: 160rpx;
  border-radius: 30rpx;
  margin-bottom: 20rpx;
}

.app-name {
  font-size: 40rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 10rpx;
}

.app-desc {
  font-size: 28rpx;
  color: #666;
  margin-bottom: 10rpx;
}

.version {
  font-size: 26rpx;
  color: #999;
}

.intro-section,
.features-section,
.team-section,
.contact-section {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.section-title {
  font-size: 34rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 20rpx;
  display: flex;
  align-items: center;
  
  &::before {
    content: '';
    width: 8rpx;
    height: 32rpx;
    background-color: #007AFF;
    margin-right: 16rpx;
    border-radius: 4rpx;
  }
}

.intro-content,
.team-content {
  font-size: 28rpx;
  color: #666;
  line-height: 1.6;
}

.features-list {
  .feature-item {
    display: flex;
    align-items: center;
    padding: 20rpx 0;
    border-bottom: 1px solid #f0f0f0;
    
    &:last-child {
      border-bottom: none;
    }
  }
}

.feature-icon {
  margin-right: 20rpx;
}

.feature-info {
  flex: 1;
}

.feature-title {
  font-size: 30rpx;
  color: #333;
  display: block;
  margin-bottom: 8rpx;
}

.feature-desc {
  font-size: 26rpx;
  color: #999;
}

.contact-list {
  .contact-item {
    display: flex;
    align-items: center;
    margin-bottom: 16rpx;
    
    &:last-child {
      margin-bottom: 0;
    }
  }
}

.contact-text {
  margin-left: 16rpx;
  font-size: 28rpx;
  color: #333;
}

.bottom-section {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  text-align: center;
}

.copyright {
  font-size: 26rpx;
  color: #999;
  margin-bottom: 16rpx;
}

.links {
  display: flex;
  justify-content: center;
  align-items: center;
}

.link-item {
  font-size: 26rpx;
  color: #007AFF;
}

.link-divider {
  margin: 0 16rpx;
  color: #999;
}
</style>