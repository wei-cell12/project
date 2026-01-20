<template>
  <view class="container">
    <u-navbar title="新用户注册" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="register-content">
      <view class="register-form">
        <u-form :model="form" ref="uForm" :rules="rules">
          <u-form-item :border-bottom="false" prop="phone">
            <u-input 
              v-model="form.phone" 
              type="number" 
              placeholder="请输入手机号"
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
          
          <u-form-item :border-bottom="false" prop="password">
            <u-input 
              v-model="form.password" 
              type="password" 
              placeholder="请设置密码（6-20位）"
              :custom-style="inputStyle"
            />
          </u-form-item>
          
          <u-form-item :border-bottom="false" prop="confirmPassword">
            <u-input 
              v-model="form.confirmPassword" 
              type="password" 
              placeholder="请再次输入密码"
              :custom-style="inputStyle"
            />
          </u-form-item>
          
          <u-form-item :border-bottom="false" prop="name">
            <u-input 
              v-model="form.name" 
              placeholder="请输入您的姓名"
              :custom-style="inputStyle"
            />
          </u-form-item>
          
          <u-form-item :border-bottom="false" prop="age">
            <u-input 
              v-model="form.age" 
              type="number" 
              placeholder="请输入您的年龄"
              :custom-style="inputStyle"
            />
          </u-form-item>
          
          <u-form-item :border-bottom="false" prop="idCard">
            <u-input 
              v-model="form.idCard" 
              placeholder="请输入身份证号（选填）"
              :custom-style="inputStyle"
            />
          </u-form-item>
        </u-form>
        
        <view class="agreement-section">
          <view class="agreement-item" @click="toggleAgreement('user')">
            <u-icon 
              :name="form.agreements.user ? 'checkmark-circle-fill' : 'radio-button-off'" 
              :color="form.agreements.user ? '#4A90E2' : '#c0c4cc'"
              size="40"
            ></u-icon>
            <text class="agreement-text">我已阅读并同意</text>
            <text class="link" @click.stop="viewUserAgreement">《用户协议》</text>
          </view>
          
          <view class="agreement-item" @click="toggleAgreement('privacy')">
            <u-icon 
              :name="form.agreements.privacy ? 'checkmark-circle-fill' : 'radio-button-off'" 
              :color="form.agreements.privacy ? '#4A90E2' : '#c0c4cc'"
              size="40"
            ></u-icon>
            <text class="agreement-text">我已阅读并同意</text>
            <text class="link" @click.stop="viewPrivacy">《隐私政策》</text>
          </view>
        </view>
        
        <view class="register-btn">
          <u-button 
            type="primary" 
            @click="register" 
            :loading="loading"
            :disabled="!canRegister"
            :custom-style="buttonStyle"
          >
            注册
          </u-button>
        </view>
        
        <view class="login-option">
          <text>已有账号？</text>
          <text class="link" @click="goToLogin">立即登录</text>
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
      loading: false,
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
        confirmPassword: '',
        name: '',
        age: '',
        idCard: '',
        agreements: {
          user: false,
          privacy: false
        }
      },
      rules: {
        phone: [
          { required: true, message: '请输入手机号', trigger: 'blur' },
          { pattern: /^1[3-9]\d{9}$/, message: '手机号格式不正确', trigger: 'blur' }
        ],
        code: [
          { required: true, message: '请输入验证码', trigger: 'blur' },
          { len: 6, message: '验证码长度为6位', trigger: 'blur' }
        ],
        password: [
          { required: true, message: '请设置密码', trigger: 'blur' },
          { min: 6, max: 20, message: '密码长度为6-20位', trigger: 'blur' }
        ],
        confirmPassword: [
          { required: true, message: '请再次输入密码', trigger: 'blur' },
          { validator: this.validateConfirmPassword, trigger: 'blur' }
        ],
        name: [
          { required: true, message: '请输入姓名', trigger: 'blur' },
          { min: 2, max: 10, message: '姓名长度为2-10位', trigger: 'blur' }
        ],
        age: [
          { required: true, message: '请输入年龄', trigger: 'blur' },
          { validator: this.validateAge, trigger: 'blur' }
        ],
        idCard: [
          { validator: this.validateIdCard, trigger: 'blur' }
        ]
      }
    };
  },
  computed: {
    canRegister() {
      return this.form.phone && 
             this.form.code && 
             this.form.password && 
             this.form.confirmPassword && 
             this.form.name && 
             this.form.age &&
             this.form.agreements.user && 
             this.form.agreements.privacy;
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
    validateConfirmPassword(rule, value, callback) {
      if (value !== this.form.password) {
        callback(new Error('两次输入的密码不一致'));
      } else {
        callback();
      }
    },
    validateAge(rule, value, callback) {
      if (!value) {
        callback(new Error('请输入年龄'));
      } else if (isNaN(value) || value < 50 || value > 120) {
        callback(new Error('年龄必须在50-120岁之间'));
      } else {
        callback();
      }
    },
    validateIdCard(rule, value, callback) {
      if (!value) {
        callback();
      } else {
        // 简单的身份证号验证
        const reg = /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/;
        if (!reg.test(value)) {
          callback(new Error('身份证号格式不正确'));
        } else {
          callback();
        }
      }
    },
    toggleAgreement(type) {
      this.form.agreements[type] = !this.form.agreements[type];
    },
    register() {
      this.$refs.uForm.validate(valid => {
        if (valid) {
          this.loading = true;
          
          // 模拟注册请求
          setTimeout(() => {
            this.loading = false;
            
            // 保存注册信息
            uni.setStorageSync('isLogin', true);
            uni.setStorageSync('userInfo', {
              phone: this.form.phone,
              name: this.form.name,
              age: this.form.age,
              idCard: this.form.idCard,
              avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80'
            });
            
            uni.showToast({
              title: '注册成功',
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
    goToLogin() {
      uni.navigateBack();
    },
    viewUserAgreement() {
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

.register-content {
  padding: 40rpx 60rpx;
}

.register-form {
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

.agreement-section {
  margin: 40rpx 0;
}

.agreement-item {
  display: flex;
  align-items: center;
  margin-bottom: 20rpx;
}

.agreement-text {
  font-size: 28rpx;
  color: #666;
  margin-left: 16rpx;
}

.link {
  font-size: 28rpx;
  color: #4A90E2;
  margin-left: 8rpx;
}

.register-btn {
  margin: 40rpx 0;
}

.login-option {
  text-align: center;
  font-size: 28rpx;
  color: #666;
}

.login-option .link {
  margin-left: 8rpx;
}
</style>