<template>
  <view class="notification-settings">
    <view class="header">
      <u-navbar title="通知设置" :border="false" :background="navbarStyle"></u-navbar>
    </view>

    <view class="content">
      <view class="settings-card">
        <view class="card-title">
          <u-icon name="bell" size="24" color="#4A90E2"></u-icon>
          <text class="title-text">亲属通知设置</text>
        </view>
        <view class="card-desc">当您超过24小时未打卡时，系统将自动通知您的亲属</view>
      </view>

      <view class="settings-section">
        <view class="section-title">通知方式</view>
        
        <!-- 邮件通知 -->
        <view class="setting-item">
          <view class="setting-header">
            <view class="setting-info">
              <u-icon name="email" size="22" color="#4A90E2"></u-icon>
              <text class="setting-name">邮件通知</text>
            </view>
            <u-switch v-model="settings.email.enabled" @change="onEmailToggle"></u-switch>
          </view>
          <view class="setting-content" v-if="settings.email.enabled">
            <u-form :model="settings.email" ref="emailForm" :rules="emailRules" label-width="80">
              <u-form-item label="收件人" prop="recipient" required>
                <u-input v-model="settings.email.recipient" placeholder="请输入亲属邮箱" />
              </u-form-item>
              <u-form-item label="关系" prop="relation">
                <u-input v-model="settings.email.relation" placeholder="如：儿子、女儿" />
              </u-form-item>
            </u-form>
          </view>
        </view>

        <!-- 短信通知 -->
        <view class="setting-item">
          <view class="setting-header">
            <view class="setting-info">
              <u-icon name="chat" size="22" color="#4A90E2"></u-icon>
              <text class="setting-name">短信通知</text>
            </view>
            <u-switch v-model="settings.sms.enabled" @change="onSmsToggle"></u-switch>
          </view>
          <view class="setting-content" v-if="settings.sms.enabled">
            <u-form :model="settings.sms" ref="smsForm" :rules="smsRules" label-width="80">
              <u-form-item label="手机号" prop="phone" required>
                <u-input v-model="settings.sms.phone" placeholder="请输入亲属手机号" type="number" />
              </u-form-item>
              <u-form-item label="关系" prop="relation">
                <u-input v-model="settings.sms.relation" placeholder="如：儿子、女儿" />
              </u-form-item>
            </u-form>
          </view>
        </view>

        <!-- 微信公众号通知 -->
        <view class="setting-item">
          <view class="setting-header">
            <view class="setting-info">
              <u-icon name="weixin-fill" size="22" color="#4A90E2"></u-icon>
              <text class="setting-name">公众号通知</text>
            </view>
            <u-switch v-model="settings.wechat.enabled" @change="onWechatToggle"></u-switch>
          </view>
          <view class="setting-content" v-if="settings.wechat.enabled">
            <u-form :model="settings.wechat" ref="wechatForm" :rules="wechatRules" label-width="80">
              <u-form-item label="微信号" prop="wechatId" required>
                <u-input v-model="settings.wechat.wechatId" placeholder="请输入亲属微信号" />
              </u-form-item>
              <u-form-item label="关系" prop="relation">
                <u-input v-model="settings.wechat.relation" placeholder="如：儿子、女儿" />
              </u-form-item>
            </u-form>
          </view>
        </view>
      </view>

      <view class="settings-section">
        <view class="section-title">通知时间设置</view>
        <view class="setting-item">
          <view class="setting-header">
            <view class="setting-info">
              <u-icon name="clock" size="22" color="#4A90E2"></u-icon>
              <text class="setting-name">提醒时间</text>
            </view>
          </view>
          <view class="setting-content">
            <u-form :model="settings.timing" ref="timingForm" label-width="80">
              <u-form-item label="未打卡时长">
                <u-input v-model="settings.timing.hours" type="number" placeholder="24" />
                <text class="unit">小时</text>
              </u-form-item>
              <u-form-item label="提醒频率">
                <u-radio-group v-model="settings.timing.frequency" direction="row">
                  <u-radio 
                    v-for="(item, index) in frequencyOptions" 
                    :key="index" 
                    :name="item.value"
                  >
                    {{ item.label }}
                  </u-radio>
                </u-radio-group>
              </u-form-item>
            </u-form>
          </view>
        </view>
      </view>

      <view class="preview-section">
        <view class="section-title">通知预览</view>
        <view class="preview-card">
          <view class="preview-title">通知内容示例</view>
          <view class="preview-content">
            <text class="preview-text">
              【紧急通知】您的亲人{{ userName }}已超过{{ settings.timing.hours || 24 }}小时未打卡，最后打卡时间：{{ lastCheckInTime || '未知' }}。请及时确认其安全状况。
            </text>
          </view>
        </view>
      </view>
    </view>

    <view class="footer">
      <u-button 
        type="primary" 
        size="large" 
        :loading="saving"
        @click="saveSettings"
        class="save-btn"
      >
        保存设置
      </u-button>
    </view>
  </view>
</template>

<script>
var vk = uni.vk;

export default {
  data() {
    return {
      navbarStyle: {
        background: 'linear-gradient(135deg, #4A90E2, #5BA0F2)'
      },
      userName: '张大爷',
      lastCheckInTime: '',
      saving: false,
      
      // 设置数据
      settings: {
        email: {
          enabled: false,
          recipient: '',
          relation: ''
        },
        sms: {
          enabled: false,
          phone: '',
          relation: ''
        },
        wechat: {
          enabled: false,
          wechatId: '',
          relation: ''
        },
        timing: {
          hours: 24,
          frequency: 'once'
        }
      },
      
      // 表单验证规则
      emailRules: {
        recipient: [
          { required: true, message: '请输入邮箱地址', trigger: 'blur' },
          { pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: '请输入正确的邮箱格式', trigger: 'blur' }
        ]
      },
      smsRules: {
        phone: [
          { required: true, message: '请输入手机号', trigger: 'blur' },
          { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号格式', trigger: 'blur' }
        ]
      },
      wechatRules: {
        wechatId: [
          { required: true, message: '请输入微信号', trigger: 'blur' },
          { min: 6, message: '微信号长度不能少于6位', trigger: 'blur' }
        ]
      },
      
      // 提醒频率选项
      frequencyOptions: [
        { label: '仅一次', value: 'once' },
        { label: '每6小时', value: '6h' },
        { label: '每12小时', value: '12h' },
        { label: '每天', value: 'daily' }
      ]
    };
  },
  
  onLoad() {
    this.loadSettings();
    this.loadUserInfo();
  },
  
  methods: {
    // 加载设置
    loadSettings() {
      try {
        const savedSettings = uni.getStorageSync('notificationSettings');
        if (savedSettings) {
          this.settings = { ...this.settings, ...savedSettings };
        }
      } catch (e) {
        console.error('加载通知设置失败', e);
      }
    },
    
    // 加载用户信息
    loadUserInfo() {
      try {
        // 获取用户信息
        const userInfo = uni.getStorageSync('userInfo') || {};
        this.userName = userInfo.name || '张大爷';
        
        // 获取打卡信息
        const checkInData = uni.getStorageSync('checkInData') || {};
        this.lastCheckInTime = checkInData.lastCheckInTime || '';
      } catch (e) {
        console.error('加载用户信息失败', e);
      }
    },
    
    // 邮件开关切换
    onEmailToggle(value) {
      if (!value) {
        this.settings.email.recipient = '';
        this.settings.email.relation = '';
      }
    },
    
    // 短信开关切换
    onSmsToggle(value) {
      if (!value) {
        this.settings.sms.phone = '';
        this.settings.sms.relation = '';
      }
    },
    
    // 微信开关切换
    onWechatToggle(value) {
      if (!value) {
        this.settings.wechat.wechatId = '';
        this.settings.wechat.relation = '';
      }
    },
    
    // 保存设置
    saveSettings() {
      // 验证表单
      const validatePromises = [];
      
      if (this.settings.email.enabled) {
        validatePromises.push(this.$refs.emailForm.validate());
      }
      
      if (this.settings.sms.enabled) {
        validatePromises.push(this.$refs.smsForm.validate());
      }
      
      if (this.settings.wechat.enabled) {
        validatePromises.push(this.$refs.wechatForm.validate());
      }
      
      Promise.all(validatePromises)
        .then(() => {
          // 检查是否至少启用了一种通知方式
          const hasEnabledNotification = 
            this.settings.email.enabled || 
            this.settings.sms.enabled || 
            this.settings.wechat.enabled;
          
          if (!hasEnabledNotification) {
            this.$u.toast('请至少启用一种通知方式');
            return;
          }
          
          this.saving = true;
          
          try {
            // 保存设置到本地存储
            uni.setStorageSync('notificationSettings', this.settings);
            
            // 保存设置到服务器（模拟）
            setTimeout(() => {
              this.saving = false;
              this.$u.toast('设置保存成功');
              
              // 返回上一页
              setTimeout(() => {
                uni.navigateBack();
              }, 1500);
            }, 1000);
          } catch (e) {
            this.saving = false;
            console.error('保存设置失败', e);
            this.$u.toast('保存失败，请重试');
          }
        })
        .catch(() => {
          this.$u.toast('请检查输入信息');
        });
    }
  }
};
</script>

<style lang="scss" scoped>
.notification-settings {
  min-height: 100vh;
  background-color: #f5f7fa;
  padding-bottom: 120rpx;
}

.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 999;
}

.content {
  padding: 180rpx 30rpx 0;
}

.settings-card {
  background-color: #fff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
  
  .card-title {
    display: flex;
    align-items: center;
    margin-bottom: 16rpx;
    
    .title-text {
      font-size: 36rpx;
      font-weight: bold;
      color: #333;
      margin-left: 16rpx;
    }
  }
  
  .card-desc {
    font-size: 28rpx;
    color: #666;
    line-height: 1.5;
  }
}

.settings-section {
  background-color: #fff;
  border-radius: 16rpx;
  margin-bottom: 30rpx;
  overflow: hidden;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
  
  .section-title {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
    padding: 30rpx 30rpx 20rpx;
    background-color: #f8f9fc;
  }
  
  .setting-item {
    padding: 30rpx;
    border-bottom: 1rpx solid #f0f0f0;
    
    &:last-child {
      border-bottom: none;
    }
    
    .setting-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20rpx;
      
      .setting-info {
        display: flex;
        align-items: center;
        
        .setting-name {
          font-size: 32rpx;
          color: #333;
          margin-left: 16rpx;
        }
      }
    }
    
    .setting-content {
      margin-top: 20rpx;
      
      .unit {
        margin-left: 10rpx;
        color: #666;
        font-size: 28rpx;
      }
    }
  }
}

.preview-section {
  background-color: #fff;
  border-radius: 16rpx;
  margin-bottom: 30rpx;
  overflow: hidden;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
  
  .section-title {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
    padding: 30rpx 30rpx 20rpx;
    background-color: #f8f9fc;
  }
  
  .preview-card {
    padding: 30rpx;
    
    .preview-title {
      font-size: 30rpx;
      color: #333;
      margin-bottom: 20rpx;
    }
    
    .preview-content {
      background-color: #f8f9fc;
      border-radius: 12rpx;
      padding: 24rpx;
      
      .preview-text {
        font-size: 28rpx;
        color: #666;
        line-height: 1.6;
      }
    }
  }
}

.footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 30rpx;
  background-color: #fff;
  box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.05);
  
  .save-btn {
    border-radius: 50rpx;
    height: 88rpx;
    font-size: 32rpx;
    font-weight: bold;
  }
}
</style>