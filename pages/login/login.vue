<template>
  <view class="container">
    <view class="login-content">
      <view class="logo-section">
        <image class="logo" src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80" mode="aspectFill"></image>
        <view class="app-name">银发守护者</view>
        <view class="app-desc">为老人服务，让生活更美好</view>
      </view>
      
      <view class="login-form">
        <u-form :model="form" ref="uForm" :rules="rules">
          <u-form-item :border-bottom="false" prop="phone">
            <u-input 
              v-model="form.phone" 
              type="number" 
              placeholder="请输入手机号"
              :custom-style="inputStyle"
            />
          </u-form-item>
          
          <u-form-item :border-bottom="false" prop="password" v-if="loginType === 'password'">
            <u-input 
              v-model="form.password" 
              type="password" 
              placeholder="请输入密码"
              :custom-style="inputStyle"
            />
          </u-form-item>
          
          <u-form-item :border-bottom="false" prop="code" v-if="loginType === 'code'">
            <view class="code-input-wrapper">
              <u-input 
                v-model="form.code" 
                type="number" 
                placeholder="请输入验证码"
                :custom-style="inputStyle"
              />
              <u-button 
                size="mini" 
                @click="getCode" 
                :disabled="codeDisabled"
                :custom-style="codeButtonStyle"
              >
                {{ codeText }}
              </u-button>
            </view>
          </u-form-item>
        </u-form>
        
        <view class="login-type-switch">
          <text 
            class="switch-item" 
            :class="{ active: loginType === 'password' }"
            @click="switchLoginType('password')"
          >
            密码登录
          </text>
          <text class="switch-divider">|</text>
          <text 
            class="switch-item" 
            :class="{ active: loginType === 'code' }"
            @click="switchLoginType('code')"
          >
            验证码登录
          </text>
        </view>
        
        <view class="login-btn">
          <u-button 
            type="primary" 
            @click="login" 
            :loading="loading"
            :disabled="!canLogin"
            :custom-style="buttonStyle"
          >
            登录
          </u-button>
        </view>
        
        <view class="extra-options">
          <text class="option-item" @click="forgetPassword">忘记密码</text>
          <text class="option-divider">|</text>
          <text class="option-item" @click="register">新用户注册</text>
        </view>
      </view>
      
      <view class="other-login">
        <view class="divider">
          <text class="divider-text">其他登录方式</text>
        </view>
        <view class="other-options">
          <view class="other-option" @click="wechatLogin">
            <u-icon name="weixin" color="#09BB07" size="48"></u-icon>
            <text>微信登录</text>
          </view>
          <view class="other-option" @click="quickLogin">
            <u-icon name="account" color="#007AFF" size="48"></u-icon>
            <text>快速登录</text>
          </view>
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
      loginType: 'password', // password 或 code
      loading: false,
      codeDisabled: false,
      codeTime: 60,
      codeText: '获取验证码',
      inputStyle: {
        height: '100rpx',
        backgroundColor: '#f8f8f8',
        borderRadius: '50rpx',
        padding: '0 40rpx',
        fontSize: '32rpx'
      },
      buttonStyle: {
        background: 'linear-gradient(to right, #4A90E2, #7B68EE)',
        borderRadius: '50rpx',
        height: '100rpx',
        fontSize: '34rpx'
      },
      codeButtonStyle: {
        height: '70rpx',
        borderRadius: '35rpx',
        fontSize: '26rpx'
      },
      form: {
        phone: '',
        password: '',
        code: ''
      },
      rules: {
        phone: [
          { required: true, message: '请输入手机号', trigger: 'blur' },
          { pattern: /^1[3-9]\d{9}$/, message: '手机号格式不正确', trigger: 'blur' }
        ],
        password: [
          { required: true, message: '请输入密码', trigger: 'blur' },
          { min: 6, message: '密码长度不能少于6位', trigger: 'blur' }
        ],
        code: [
          { required: true, message: '请输入验证码', trigger: 'blur' },
          { len: 6, message: '验证码长度为6位', trigger: 'blur' }
        ]
      }
    };
  },
  computed: {
    canLogin() {
      if (this.loginType === 'password') {
        return this.form.phone && this.form.password;
      } else {
        return this.form.phone && this.form.code;
      }
    }
  },
  methods: {
    switchLoginType(type) {
      this.loginType = type;
      // 重置表单验证
      this.$refs.uForm.resetFields();
    },
    getCode() {
      if (!this.form.phone) {
        uni.showToast({
          title: '请输入手机号',
          icon: 'none'
        });
        return;
      }
      
      if (!/^1[3-9]\d{9}$/.test(this.form.phone)) {
        uni.showToast({
          title: '手机号格式不正确',
          icon: 'none'
        });
        return;
      }
      
      // 模拟发送验证码
      this.codeDisabled = true;
      this.codeTime = 60;
      
      const timer = setInterval(() => {
        this.codeTime--;
        this.codeText = `${this.codeTime}秒后重试`;
        
        if (this.codeTime <= 0) {
          clearInterval(timer);
          this.codeDisabled = false;
          this.codeText = '获取验证码';
        }
      }, 1000);
      
      uni.showToast({
        title: '验证码已发送',
        icon: 'success'
      });
    },
    login() {
      this.$refs.uForm.validate(valid => {
        if (valid) {
          this.loading = true;
          
          // 模拟登录请求
          setTimeout(() => {
            this.loading = false;
            
            // 保存登录状态
            uni.setStorageSync('isLogin', true);
            uni.setStorageSync('userInfo', {
              phone: this.form.phone,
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
          }, 1500);
        }
      });
    },
    forgetPassword() {
      uni.navigateTo({
        url: '/pages/login/forget-password'
      });
    },
    register() {
      uni.navigateTo({
        url: '/pages/login/register'
      });
    },
    wechatLogin() {
      uni.showToast({
        title: '微信登录功能开发中',
        icon: 'none'
      });
    },
    quickLogin() {
      uni.navigateTo({
        url: '/pages/login/quick-login'
      });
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
  min-height: 100vh;
  background: linear-gradient(to bottom, #4A90E2, #7B68EE);
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.login-content {
  padding: 60rpx 40rpx;
}

.logo-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 80rpx;
}

.logo {
  width: 160rpx;
  height: 160rpx;
  border-radius: 30rpx;
  margin-bottom: 30rpx;
}

.app-name {
  font-size: 48rpx;
  font-weight: bold;
  color: #fff;
  margin-bottom: 10rpx;
}

.app-desc {
  font-size: 28rpx;
  color: rgba(255, 255, 255, 0.8);
}

.login-form {
  background-color: #fff;
  border-radius: 30rpx;
  padding: 40rpx 30rpx;
  margin-bottom: 40rpx;
}

.code-input-wrapper {
  display: flex;
  align-items: center;
}

.login-type-switch {
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 30rpx 0;
}

.switch-item {
  font-size: 28rpx;
  color: #999;
  
  &.active {
    color: #007AFF;
  }
}

.switch-divider {
  margin: 0 20rpx;
  color: #ddd;
}

.login-btn {
  margin-bottom: 30rpx;
}

.extra-options {
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 26rpx;
  color: #999;
}

.option-item {
  color: #007AFF;
}

.option-divider {
  margin: 0 20rpx;
  color: #ddd;
}

.other-login {
  background-color: #fff;
  border-radius: 30rpx;
  padding: 40rpx 30rpx;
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
    height: 1px;
    background-color: #eee;
  }
  
  &::before {
    margin-right: 20rpx;
  }
  
  &::after {
    margin-left: 20rpx;
  }
}

.divider-text {
  font-size: 26rpx;
  color: #999;
}

.other-options {
  display: flex;
  justify-content: space-around;
}

.other-option {
  display: flex;
  flex-direction: column;
  align-items: center;
  
  text {
    font-size: 26rpx;
    color: #666;
    margin-top: 16rpx;
  }
}

.agreement {
  text-align: center;
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.8);
}

.link {
  color: #fff;
  text-decoration: underline;
}
</style>