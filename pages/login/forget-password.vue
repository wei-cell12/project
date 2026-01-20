<template>
  <view class="container">
    <u-navbar title="忘记密码" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="forget-content">
      <view class="step-indicator">
        <view class="step-item" :class="{ active: currentStep >= 1, completed: currentStep > 1 }">
          <view class="step-number">1</view>
          <text class="step-text">验证手机</text>
        </view>
        <view class="step-line" :class="{ active: currentStep > 1 }"></view>
        <view class="step-item" :class="{ active: currentStep >= 2, completed: currentStep > 2 }">
          <view class="step-number">2</view>
          <text class="step-text">设置新密码</text>
        </view>
        <view class="step-line" :class="{ active: currentStep > 2 }"></view>
        <view class="step-item" :class="{ active: currentStep >= 3 }">
          <view class="step-number">3</view>
          <text class="step-text">完成</text>
        </view>
      </view>
      
      <!-- 步骤1：验证手机号 -->
      <view v-if="currentStep === 1" class="step-content">
        <u-form :model="form" ref="uForm" :rules="rules">
          <u-form-item :border-bottom="false" prop="phone">
            <u-input 
              v-model="form.phone" 
              type="number" 
              placeholder="请输入注册手机号"
              :custom-style="inputStyle"
            />
          </u-form-item>
          
          <u-form-item :border-bottom="false" prop="code">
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
        
        <view class="step-btn">
          <u-button 
            type="primary" 
            @click="nextStep" 
            :disabled="!canNextStep"
            :custom-style="buttonStyle"
          >
            下一步
          </u-button>
        </view>
      </view>
      
      <!-- 步骤2：设置新密码 -->
      <view v-if="currentStep === 2" class="step-content">
        <u-form :model="form" ref="uForm2" :rules="passwordRules">
          <u-form-item :border-bottom="false" prop="password">
            <u-input 
              v-model="form.password" 
              type="password" 
              placeholder="请设置新密码（6-20位）"
              :custom-style="inputStyle"
            />
          </u-form-item>
          
          <u-form-item :border-bottom="false" prop="confirmPassword">
            <u-input 
              v-model="form.confirmPassword" 
              type="password" 
              placeholder="请再次输入新密码"
              :custom-style="inputStyle"
            />
          </u-form-item>
        </u-form>
        
        <view class="password-tips">
          <view class="tips-title">密码要求：</view>
          <view class="tips-item">• 长度为6-20位</view>
          <view class="tips-item">• 建议包含字母和数字</view>
          <view class="tips-item">• 避免使用生日、手机号等易猜信息</view>
        </view>
        
        <view class="step-btn">
          <u-button 
            type="primary" 
            @click="resetPassword" 
            :disabled="!canReset"
            :custom-style="buttonStyle"
          >
            重置密码
          </u-button>
        </view>
      </view>
      
      <!-- 步骤3：完成 -->
      <view v-if="currentStep === 3" class="step-content">
        <view class="success-icon">
          <u-icon name="checkmark-circle-fill" color="#4CD964" size="120"></u-icon>
        </view>
        <view class="success-title">密码重置成功</view>
        <view class="success-desc">您的密码已成功重置，请使用新密码登录</view>
        
        <view class="step-btn">
          <u-button 
            type="primary" 
            @click="goToLogin" 
            :custom-style="buttonStyle"
          >
            返回登录
          </u-button>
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
      currentStep: 1,
      codeDisabled: false,
      codeTime: 60,
      codeText: '获取验证码',
      navbarStyle: {
        background: 'linear-gradient(to right, #4A90E2, #7B68EE)'
      },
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
        code: '',
        password: '',
        confirmPassword: ''
      },
      rules: {
        phone: [
          { required: true, message: '请输入手机号', trigger: 'blur' },
          { pattern: /^1[3-9]\d{9}$/, message: '手机号格式不正确', trigger: 'blur' }
        ],
        code: [
          { required: true, message: '请输入验证码', trigger: 'blur' },
          { len: 6, message: '验证码长度为6位', trigger: 'blur' }
        ]
      },
      passwordRules: {
        password: [
          { required: true, message: '请设置新密码', trigger: 'blur' },
          { min: 6, max: 20, message: '密码长度为6-20位', trigger: 'blur' }
        ],
        confirmPassword: [
          { required: true, message: '请再次输入新密码', trigger: 'blur' },
          { validator: this.validateConfirmPassword, trigger: 'blur' }
        ]
      }
    };
  },
  computed: {
    canNextStep() {
      return this.form.phone && this.form.code;
    },
    canReset() {
      return this.form.password && this.form.confirmPassword;
    }
  },
  methods: {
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
    nextStep() {
      this.$refs.uForm.validate(valid => {
        if (valid) {
          // 模拟验证手机号和验证码
          uni.showLoading({
            title: '验证中'
          });
          
          setTimeout(() => {
            uni.hideLoading();
            this.currentStep = 2;
          }, 1500);
        }
      });
    },
    validateConfirmPassword(rule, value, callback) {
      if (value !== this.form.password) {
        callback(new Error('两次输入的密码不一致'));
      } else {
        callback();
      }
    },
    resetPassword() {
      this.$refs.uForm2.validate(valid => {
        if (valid) {
          uni.showLoading({
            title: '重置中'
          });
          
          // 模拟重置密码请求
          setTimeout(() => {
            uni.hideLoading();
            this.currentStep = 3;
          }, 1500);
        }
      });
    },
    goToLogin() {
      uni.navigateBack({
        delta: 2 // 返回到登录页面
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

.forget-content {
  padding: 40rpx 60rpx;
}

.step-indicator {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 80rpx;
  padding: 0 20rpx;
}

.step-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 120rpx;
}

.step-number {
  width: 60rpx;
  height: 60rpx;
  border-radius: 50%;
  background-color: #e0e0e0;
  color: #999;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28rpx;
  margin-bottom: 16rpx;
}

.step-item.active .step-number {
  background-color: #4A90E2;
  color: #fff;
}

.step-item.completed .step-number {
  background-color: #4CD964;
  color: #fff;
}

.step-text {
  font-size: 24rpx;
  color: #999;
}

.step-item.active .step-text {
  color: #4A90E2;
  font-weight: bold;
}

.step-line {
  flex: 1;
  height: 4rpx;
  background-color: #e0e0e0;
  margin: 0 20rpx;
  margin-bottom: 40rpx;
}

.step-line.active {
  background-color: #4A90E2;
}

.step-content {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 60rpx 40rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.code-input-wrapper {
  display: flex;
  align-items: center;
  gap: 20rpx;
}

.code-input-wrapper .u-input {
  flex: 1;
}

.password-tips {
  margin: 40rpx 0;
  padding: 30rpx;
  background-color: #f8f8f8;
  border-radius: 16rpx;
}

.tips-title {
  font-size: 30rpx;
  color: #333;
  margin-bottom: 20rpx;
  font-weight: bold;
}

.tips-item {
  font-size: 26rpx;
  color: #666;
  margin-bottom: 10rpx;
  line-height: 1.5;
}

.step-btn {
  margin-top: 60rpx;
}

.success-icon {
  display: flex;
  justify-content: center;
  margin: 60rpx 0;
}

.success-title {
  font-size: 36rpx;
  color: #333;
  text-align: center;
  margin-bottom: 20rpx;
  font-weight: bold;
}

.success-desc {
  font-size: 28rpx;
  color: #666;
  text-align: center;
  margin-bottom: 60rpx;
  line-height: 1.5;
}
</style>