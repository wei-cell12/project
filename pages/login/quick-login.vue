<template>
  <view class="container">
    <u-navbar title="快速登录" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="quick-login-content">
      <view class="intro-section">
        <image class="intro-image" src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" mode="aspectFill"></image>
        <view class="intro-title">快速登录，便捷服务</view>
        <view class="intro-desc">无需记忆密码，多种方式快速登录，享受贴心服务</view>
      </view>
      
      <view class="login-options">
        <view class="option-title">选择登录方式</view>
        
        <view class="option-item" @click="wechatLogin">
          <view class="option-icon">
            <u-icon name="weixin" color="#09BB07" size="60"></u-icon>
          </view>
          <view class="option-info">
            <view class="option-name">微信登录</view>
            <view class="option-desc">使用微信账号快速登录</view>
          </view>
          <view class="option-arrow">
            <u-icon name="arrow-right" color="#c0c4cc" size="32"></u-icon>
          </view>
        </view>
        
        <view class="option-item" @click="faceLogin">
          <view class="option-icon">
            <u-icon name="camera" color="#007AFF" size="60"></u-icon>
          </view>
          <view class="option-info">
            <view class="option-name">人脸识别登录</view>
            <view class="option-desc">刷脸登录，安全便捷</view>
          </view>
          <view class="option-arrow">
            <u-icon name="arrow-right" color="#c0c4cc" size="32"></u-icon>
          </view>
        </view>
        
        <view class="option-item" @click="fingerprintLogin">
          <view class="option-icon">
            <u-icon name="finger-print" color="#FF9500" size="60"></u-icon>
          </view>
          <view class="option-info">
            <view class="option-name">指纹登录</view>
            <view class="option-desc">使用指纹快速验证身份</view>
          </view>
          <view class="option-arrow">
            <u-icon name="arrow-right" color="#c0c4cc" size="32"></u-icon>
          </view>
        </view>
        
        <view class="option-item" @click="voiceLogin">
          <view class="option-icon">
            <u-icon name="volume" color="#FF3B30" size="60"></u-icon>
          </view>
          <view class="option-info">
            <view class="option-name">声纹登录</view>
            <view class="option-desc">说出您的专属登录口令</view>
          </view>
          <view class="option-arrow">
            <u-icon name="arrow-right" color="#c0c4cc" size="32"></u-icon>
          </view>
        </view>
        
        <view class="option-item" @click="oneClickLogin">
          <view class="option-icon">
            <u-icon name="checkbox-mark" color="#4CD964" size="60"></u-icon>
          </view>
          <view class="option-info">
            <view class="option-name">一键登录</view>
            <view class="option-desc">使用本机号码一键登录</view>
          </view>
          <view class="option-arrow">
            <u-icon name="arrow-right" color="#c0c4cc" size="32"></u-icon>
          </view>
        </view>
      </view>
      
      <view class="other-options">
        <view class="divider">
          <text class="divider-text">其他登录方式</text>
        </view>
        <view class="other-btns">
          <u-button 
            type="default" 
            @click="phoneLogin" 
            :custom-style="otherButtonStyle"
          >
            手机号登录
          </u-button>
        </view>
      </view>
      
      <view class="agreement">
        <text>登录即表示同意</text>
        <text class="link" @click="viewAgreement">《用户协议》</text>
        <text>和</text>
        <text class="link" @click="viewPrivacy">《隐私政策》</text>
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
      otherButtonStyle: {
        borderRadius: '50rpx',
        height: '90rpx',
        fontSize: '32rpx',
        borderWidth: '2rpx',
        borderColor: '#4A90E2',
        color: '#4A90E2'
      }
    };
  },
  methods: {
    wechatLogin() {
      uni.showToast({
        title: '微信登录功能开发中',
        icon: 'none'
      });
    },
    faceLogin() {
      uni.showModal({
        title: '人脸识别登录',
        content: '请正对摄像头，保持光线充足，系统将自动识别您的面部特征',
        confirmText: '开始识别',
        success: (res) => {
          if (res.confirm) {
            uni.showLoading({
              title: '识别中'
            });
            
            setTimeout(() => {
              uni.hideLoading();
              this.loginSuccess();
            }, 2000);
          }
        }
      });
    },
    fingerprintLogin() {
      uni.showModal({
        title: '指纹登录',
        content: '请将手指放在指纹识别区域',
        confirmText: '开始验证',
        success: (res) => {
          if (res.confirm) {
            uni.showLoading({
              title: '验证中'
            });
            
            setTimeout(() => {
              uni.hideLoading();
              this.loginSuccess();
            }, 1500);
          }
        }
      });
    },
    voiceLogin() {
      uni.showModal({
        title: '声纹登录',
        content: '请对着手机说出您的专属登录口令："我是活着的老人"',
        confirmText: '开始录音',
        success: (res) => {
          if (res.confirm) {
            uni.showLoading({
              title: '识别中'
            });
            
            setTimeout(() => {
              uni.hideLoading();
              this.loginSuccess();
            }, 2000);
          }
        }
      });
    },
    oneClickLogin() {
      uni.showLoading({
        title: '登录中'
      });
      
      setTimeout(() => {
        uni.hideLoading();
        this.loginSuccess();
      }, 1500);
    },
    phoneLogin() {
      uni.navigateTo({
        url: '/pages/login/login'
      });
    },
    loginSuccess() {
      // 保存登录状态
      uni.setStorageSync('isLogin', true);
      uni.setStorageSync('userInfo', {
        phone: '138****8888',
        name: '张三',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80'
      });
      
      uni.showToast({
        title: '登录成功',
        icon: 'success'
      });
      
      // 跳转到首页
      setTimeout(() => {
        uni.switchTab({
          url: '/pages/index/index'
        });
      }, 1500);
    },
    viewAgreement() {
      uni.navigateTo({
        url: '/pages/user/agreement'
      });
    },
    viewPrivacy() {
      uni.navigateTo({
        url: '/pages/user/privacy'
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

.quick-login-content {
  padding: 40rpx 60rpx;
}

.intro-section {
  text-align: center;
  margin-bottom: 60rpx;
}

.intro-image {
  width: 200rpx;
  height: 200rpx;
  border-radius: 100rpx;
  margin-bottom: 30rpx;
}

.intro-title {
  font-size: 40rpx;
  color: #333;
  font-weight: bold;
  margin-bottom: 16rpx;
}

.intro-desc {
  font-size: 28rpx;
  color: #666;
  line-height: 1.5;
}

.login-options {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 40rpx;
  margin-bottom: 40rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.option-title {
  font-size: 32rpx;
  color: #333;
  font-weight: bold;
  margin-bottom: 30rpx;
}

.option-item {
  display: flex;
  align-items: center;
  padding: 30rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
  
  &:last-child {
    border-bottom: none;
  }
}

.option-icon {
  width: 100rpx;
  height: 100rpx;
  border-radius: 50rpx;
  background-color: #f8f8f8;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 30rpx;
}

.option-info {
  flex: 1;
}

.option-name {
  font-size: 32rpx;
  color: #333;
  margin-bottom: 8rpx;
  font-weight: bold;
}

.option-desc {
  font-size: 26rpx;
  color: #999;
}

.option-arrow {
  width: 32rpx;
  height: 32rpx;
}

.other-options {
  margin-bottom: 40rpx;
}

.divider {
  display: flex;
  align-items: center;
  margin-bottom: 30rpx;
  
  &::before,
  &::after {
    content: '';
    flex: 1;
    height: 1rpx;
    background-color: #e0e0e0;
  }
}

.divider-text {
  font-size: 26rpx;
  color: #999;
  padding: 0 30rpx;
}

.other-btns {
  display: flex;
  justify-content: center;
}

.agreement {
  text-align: center;
  font-size: 24rpx;
  color: #999;
  line-height: 1.5;
}

.link {
  color: #4A90E2;
  margin: 0 4rpx;
}
</style>