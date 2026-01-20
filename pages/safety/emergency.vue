<template>
  <view class="container">
    <!-- 页面标题 -->
    <view class="page-header">
      <view class="header-title">紧急救援</view>
      <view class="header-desc">一键呼救，守护您的安全</view>
    </view>
    
    <!-- SOS紧急呼救按钮 -->
    <view class="sos-section">
      <view class="sos-button" @click="triggerSOS">
        <view class="sos-inner">
          <text class="sos-text">SOS</text>
          <text class="sos-desc">紧急呼救</text>
        </view>
      </view>
      <text class="sos-tip">长按3秒或点击即可触发紧急呼救</text>
    </view>
    
    <!-- 紧急联系人 -->
    <view class="section-title">
      <u-icon name="phone" color="#FF6B6B" size="20"></u-icon>
      <text class="title-text">紧急联系人</text>
    </view>
    
    <view class="contact-list">
      <view 
        class="contact-card" 
        v-for="(contact, index) in emergencyContacts" 
        :key="index"
        @click="callContact(contact)"
      >
        <view class="contact-avatar">
          <image :src="contact.avatar" mode="aspectFill"></image>
        </view>
        <view class="contact-info">
          <view class="contact-name">{{ contact.name }}</view>
          <view class="contact-relation">{{ contact.relation }}</view>
          <view class="contact-phone">{{ contact.phone }}</view>
        </view>
        <view class="contact-action">
          <u-button type="primary" size="mini" @click.stop="callContact(contact)">
            <u-icon name="phone" color="#fff" size="16"></u-icon>
            呼叫
          </u-button>
        </view>
      </view>
    </view>
    
    <!-- 添加紧急联系人 -->
    <view class="add-contact-section">
      <u-button type="default" size="large" @click="addContact">
        <u-icon name="plus" color="#FF6B6B" size="20"></u-icon>
        添加紧急联系人
      </u-button>
    </view>
    
    <!-- 救援记录 -->
    <view class="section-title">
      <u-icon name="clock" color="#FF6B6B" size="20"></u-icon>
      <text class="title-text">救援记录</text>
    </view>
    
    <view class="record-list">
      <view 
        class="record-card" 
        v-for="(record, index) in rescueRecords" 
        :key="index"
      >
        <view class="record-time">{{ record.time }}</view>
        <view class="record-type">{{ record.type }}</view>
        <view class="record-status" :class="record.status">{{ record.statusText }}</view>
      </view>
    </view>
    
    <!-- 安全设备状态 -->
    <view class="section-title">
      <u-icon name="setting" color="#FF6B6B" size="20"></u-icon>
      <text class="title-text">安全设备状态</text>
    </view>
    
    <view class="device-list">
      <view 
        class="device-card" 
        v-for="(device, index) in safetyDevices" 
        :key="index"
      >
        <view class="device-icon">
          <u-icon :name="device.icon" :color="device.status === 'online' ? '#4CAF50' : '#999'" size="32"></u-icon>
        </view>
        <view class="device-info">
          <view class="device-name">{{ device.name }}</view>
          <view class="device-desc">{{ device.description }}</view>
        </view>
        <view class="device-status" :class="device.status">
          {{ device.statusText }}
        </view>
      </view>
    </view>
    
    <!-- 语音助手按钮 -->
    <view class="voice-assistant">
      <view 
        class="voice-btn" 
        :class="{ 'recording': isRecording }"
        @click="toggleVoiceAssistant"
      >
        <u-icon 
          :name="isRecording ? 'mic' : 'volume'" 
          :color="isRecording ? '#fff' : '#FF6B6B'" 
          size="24"
        ></u-icon>
        <text>{{ isRecording ? '正在录音...' : '语音求助' }}</text>
      </view>
    </view>
    
    <!-- 添加联系人弹窗 -->
    <u-popup v-model="showAddContact" mode="center" border-radius="20">
      <view class="add-contact-modal">
        <view class="modal-header">
          <text class="modal-title">添加紧急联系人</text>
          <u-icon name="close" color="#999" size="24" @click="closeAddContactModal"></u-icon>
        </view>
        
        <view class="modal-content">
          <!-- 联系人姓名 -->
          <view class="form-item">
            <view class="form-label">姓名</view>
            <u-input 
              v-model="contactForm.name" 
              placeholder="请输入联系人姓名"
            ></u-input>
          </view>
          
          <!-- 关系 -->
          <view class="form-item">
            <view class="form-label">关系</view>
            <u-picker 
              v-model="contactForm.relationIndex" 
              :range="relationOptions"
              @change="onRelationChange"
            >
              <view class="picker-content">
                {{ contactForm.relation || '请选择关系' }}
                <u-icon name="arrow-down" color="#999" size="16"></u-icon>
              </view>
            </u-picker>
          </view>
          
          <!-- 电话号码 -->
          <view class="form-item">
            <view class="form-label">电话号码</view>
            <u-input 
              v-model="contactForm.phone" 
              placeholder="请输入电话号码"
              type="number"
            ></u-input>
          </view>
        </view>
        
        <view class="modal-footer">
          <u-button type="primary" size="large" @click="submitContact">
            确认添加
          </u-button>
        </view>
      </view>
    </u-popup>
  </view>
</template>

<script>
var vk = uni.vk;
import voiceHelper from '@/utils/voice.js';

export default {
  data() {
    return {
      isRecording: false,
      showAddContact: false,
      emergencyContacts: [
        {
          id: 1,
          name: '张明',
          relation: '儿子',
          phone: '13800138001',
          avatar: '/static/ava1.webp'
        },
        {
          id: 2,
          name: '李华',
          relation: '女儿',
          phone: '13800138002',
          avatar: '/static/avatar2.jpg'
        },
        {
          id: 3,
          name: '王医生',
          relation: '家庭医生',
          phone: '13800138003',
          avatar: 'https://wx.qlogo.cn/mmopen/vi_32/Q0j4TwGTfTLib4icibiaiaiaiaiaibiaiaiaiaiaibiaiaiaiaiaiaiaiaiaia/132'
        }
      ],
      rescueRecords: [
        {
          id: 1,
          time: '2023-10-15 14:30',
          type: '跌倒检测',
          status: 'completed',
          statusText: '已完成'
        },
        {
          id: 2,
          time: '2023-09-28 09:15',
          type: '手动呼救',
          status: 'completed',
          statusText: '已完成'
        },
        {
          id: 3,
          time: '2023-09-10 18:45',
          type: '心率异常',
          status: 'completed',
          statusText: '已完成'
        }
      ],
      safetyDevices: [
        {
          id: 1,
          name: '智能手环',
          description: '跌倒检测、心率监测',
          icon: 'watch',
          status: 'online',
          statusText: '在线'
        },
        {
          id: 2,
          name: '紧急按钮',
          description: '一键呼救功能',
          icon: 'warning',
          status: 'online',
          statusText: '在线'
        },
        {
          id: 3,
          name: '烟雾报警器',
          description: '火灾烟雾检测',
          icon: 'fire',
          status: 'offline',
          statusText: '离线'
        }
      ],
      contactForm: {
        name: '',
        relation: '',
        relationIndex: 0,
        phone: ''
      },
      relationOptions: ['子女', '配偶', '亲属', '朋友', '邻居', '医生', '护工', '其他']
    };
  },
  onLoad() {
    // 语音播报页面标题
    voiceHelper.speak('紧急救援页面，您可以一键呼救或联系紧急联系人');
  },
  methods: {
    // 触发SOS紧急呼救
    triggerSOS() {
      uni.showModal({
        title: '紧急呼救',
        content: '确定要触发紧急呼救吗？系统将立即联系您的紧急联系人和急救中心。',
        confirmText: '确定呼救',
        success: (res) => {
          if (res.confirm) {
            this.executeSOS();
          }
        }
      });
    },
    
    // 执行SOS呼救
    executeSOS() {
      // 语音播报
      voiceHelper.speak('正在触发紧急呼救，请稍候');
      
      // 显示加载
      uni.showLoading({
        title: '正在呼救...'
      });
      
      // 模拟呼救过程
      setTimeout(() => {
        uni.hideLoading();
        
        // 添加救援记录
        const now = new Date();
        const timeStr = `${now.getFullYear()}-${(now.getMonth()+1).toString().padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')} ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
        
        this.rescueRecords.unshift({
          id: Date.now(),
          time: timeStr,
          type: '手动呼救',
          status: 'processing',
          statusText: '处理中'
        });
        
        // 显示成功提示
        uni.showToast({
          title: '呼救成功',
          icon: 'success',
          duration: 2000
        });
        
        // 语音播报
        voiceHelper.speak('紧急呼救已发送，救援人员正在赶来');
        
        // 模拟联系紧急联系人
        this.emergencyContacts.forEach(contact => {
          this.callContact(contact, false);
        });
      }, 2000);
    },
    
    // 呼叫联系人
    callContact(contact, showConfirm = true) {
      if (showConfirm) {
        uni.showModal({
          title: '拨打电话',
          content: `确定要拨打 ${contact.name}(${contact.phone}) 的电话吗？`,
          success: (res) => {
            if (res.confirm) {
              this.makePhoneCall(contact.phone);
            }
          }
        });
      } else {
        this.makePhoneCall(contact.phone);
      }
    },
    
    // 拨打电话
    makePhoneCall(phoneNumber) {
      uni.makePhoneCall({
        phoneNumber: phoneNumber,
        success: () => {
          voiceHelper.speak('正在拨打电话');
        },
        fail: () => {
          uni.showToast({
            title: '拨打电话失败',
            icon: 'none'
          });
        }
      });
    },
    
    // 添加联系人
    addContact() {
      this.showAddContact = true;
      voiceHelper.speak('请填写紧急联系人信息');
    },
    
    // 关闭添加联系人弹窗
    closeAddContactModal() {
      this.showAddContact = false;
      this.resetContactForm();
    },
    
    // 重置联系人表单
    resetContactForm() {
      this.contactForm = {
        name: '',
        relation: '',
        relationIndex: 0,
        phone: ''
      };
    },
    
    // 关系选择变化
    onRelationChange(e) {
      const index = e.detail.value;
      this.contactForm.relationIndex = index;
      this.contactForm.relation = this.relationOptions[index];
    },
    
    // 提交联系人
    submitContact() {
      // 表单验证
      if (!this.contactForm.name) {
        uni.showToast({
          title: '请输入姓名',
          icon: 'none'
        });
        return;
      }
      
      if (!this.contactForm.relation) {
        uni.showToast({
          title: '请选择关系',
          icon: 'none'
        });
        return;
      }
      
      if (!this.contactForm.phone) {
        uni.showToast({
          title: '请输入电话号码',
          icon: 'none'
        });
        return;
      }
      
      // 添加联系人
      this.emergencyContacts.push({
        id: Date.now(),
        name: this.contactForm.name,
        relation: this.contactForm.relation,
        phone: this.contactForm.phone,
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80'
      });
      
      // 关闭弹窗
      this.closeAddContactModal();
      
      // 显示成功提示
      uni.showToast({
        title: '添加成功',
        icon: 'success'
      });
      
      // 语音播报
      voiceHelper.speak(`已添加紧急联系人${this.contactForm.name}`);
    },
    
    // 切换语音助手
    toggleVoiceAssistant() {
      if (this.isRecording) {
        this.stopVoiceAssistant();
      } else {
        this.startVoiceAssistant();
      }
    },
    
    // 开始语音助手
    startVoiceAssistant() {
      this.isRecording = true;
      
      voiceHelper.startRecognition().then(text => {
        this.isRecording = false;
        this.processVoiceCommand(text);
      }).catch(error => {
        this.isRecording = false;
        uni.showToast({
          title: '语音识别失败，请重试',
          icon: 'none'
        });
      });
    },
    
    // 停止语音助手
    stopVoiceAssistant() {
      this.isRecording = false;
    },
    
    // 处理语音命令
    processVoiceCommand(text) {
      if (text.includes('救命') || text.includes('呼救') || text.includes('SOS')) {
        this.triggerSOS();
      } else if (text.includes('打电话') || text.includes('联系')) {
        // 如果有具体联系人名称，直接呼叫
        for (let contact of this.emergencyContacts) {
          if (text.includes(contact.name)) {
            this.callContact(contact);
            return;
          }
        }
        
        // 没有具体联系人，显示联系人列表
        voiceHelper.speak('请选择要联系的紧急联系人');
      } else if (text.includes('添加') || text.includes('新增')) {
        this.addContact();
      } else {
        voiceHelper.speak('抱歉，我没有理解您的需求，请重试');
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.container {
  padding: 20rpx;
  background-color: #f5f5f5;
  min-height: 100vh;
}

.page-header {
  background-color: #fff;
  padding: 30rpx;
  border-radius: 16rpx;
  margin-bottom: 20rpx;
  text-align: center;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  
  .header-title {
    font-size: 40rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 10rpx;
  }
  
  .header-desc {
    font-size: 28rpx;
    color: #666;
  }
}

.sos-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40rpx 0;
  margin-bottom: 30rpx;
  
  .sos-button {
    width: 200rpx;
    height: 200rpx;
    border-radius: 50%;
    background: linear-gradient(135deg, #FF6B6B, #FF4757);
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 20rpx;
    box-shadow: 0 8rpx 16rpx rgba(255, 107, 107, 0.3);
    animation: pulse 2s infinite;
    
    .sos-inner {
      display: flex;
      flex-direction: column;
      align-items: center;
      color: #fff;
      
      .sos-text {
        font-size: 60rpx;
        font-weight: bold;
        margin-bottom: 5rpx;
      }
      
      .sos-desc {
        font-size: 24rpx;
      }
    }
  }
  
  .sos-tip {
    font-size: 24rpx;
    color: #999;
  }
}

@keyframes pulse {
  0% {
    transform: scale(1);
    box-shadow: 0 8rpx 16rpx rgba(255, 107, 107, 0.3);
  }
  50% {
    transform: scale(1.05);
    box-shadow: 0 8rpx 20rpx rgba(255, 107, 107, 0.4);
  }
  100% {
    transform: scale(1);
    box-shadow: 0 8rpx 16rpx rgba(255, 107, 107, 0.3);
  }
}

.section-title {
  display: flex;
  align-items: center;
  margin-bottom: 20rpx;
  
  .title-text {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
    margin-left: 10rpx;
  }
}

.contact-list {
  margin-bottom: 30rpx;
  
  .contact-card {
    display: flex;
    align-items: center;
    background-color: #fff;
    border-radius: 16rpx;
    padding: 20rpx;
    margin-bottom: 15rpx;
    box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
    
    .contact-avatar {
      width: 80rpx;
      height: 80rpx;
      border-radius: 50%;
      overflow: hidden;
      margin-right: 20rpx;
      
      image {
        width: 100%;
        height: 100%;
      }
    }
    
    .contact-info {
      flex: 1;
      
      .contact-name {
        font-size: 32rpx;
        font-weight: bold;
        color: #333;
        margin-bottom: 5rpx;
      }
      
      .contact-relation {
        font-size: 24rpx;
        color: #666;
        margin-bottom: 5rpx;
      }
      
      .contact-phone {
        font-size: 28rpx;
        color: #FF6B6B;
      }
    }
    
    .contact-action {
      margin-left: 20rpx;
    }
  }
}

.add-contact-section {
  margin-bottom: 30rpx;
}

.record-list {
  margin-bottom: 30rpx;
  
  .record-card {
    display: flex;
    align-items: center;
    background-color: #fff;
    border-radius: 16rpx;
    padding: 20rpx;
    margin-bottom: 15rpx;
    box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
    
    .record-time {
      font-size: 24rpx;
      color: #999;
      width: 180rpx;
    }
    
    .record-type {
      flex: 1;
      font-size: 28rpx;
      color: #333;
    }
    
    .record-status {
      font-size: 24rpx;
      padding: 6rpx 16rpx;
      border-radius: 20rpx;
      
      &.completed {
        background-color: #E8F5E9;
        color: #4CAF50;
      }
      
      &.processing {
        background-color: #FFF3E0;
        color: #FF9800;
      }
    }
  }
}

.device-list {
  margin-bottom: 120rpx;
  
  .device-card {
    display: flex;
    align-items: center;
    background-color: #fff;
    border-radius: 16rpx;
    padding: 20rpx;
    margin-bottom: 15rpx;
    box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
    
    .device-icon {
      width: 60rpx;
      height: 60rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 20rpx;
    }
    
    .device-info {
      flex: 1;
      
      .device-name {
        font-size: 32rpx;
        font-weight: bold;
        color: #333;
        margin-bottom: 5rpx;
      }
      
      .device-desc {
        font-size: 24rpx;
        color: #666;
      }
    }
    
    .device-status {
      font-size: 24rpx;
      padding: 6rpx 16rpx;
      border-radius: 20rpx;
      
      &.online {
        background-color: #E8F5E9;
        color: #4CAF50;
      }
      
      &.offline {
        background-color: #FFEBEE;
        color: #F44336;
      }
    }
  }
}

.voice-assistant {
  position: fixed;
  bottom: 30rpx;
  right: 30rpx;
  z-index: 10;
  
  .voice-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 120rpx;
    height: 120rpx;
    border-radius: 60rpx;
    background-color: #fff;
    border: 4rpx solid #FF6B6B;
    box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.15);
    
    &.recording {
      background-color: #FF6B6B;
      animation: pulse 1.5s infinite;
    }
    
    .u-icon {
      margin-bottom: 6rpx;
    }
    
    text {
      font-size: 20rpx;
      color: #666;
      
      .recording & {
        color: #fff;
      }
    }
  }
}

.add-contact-modal {
  background-color: #fff;
  border-radius: 20rpx;
  width: 600rpx;
  max-height: 80vh;
  overflow-y: auto;
  
  .modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 30rpx;
    border-bottom: 1rpx solid #f0f0f0;
    
    .modal-title {
      font-size: 36rpx;
      font-weight: bold;
      color: #333;
    }
  }
  
  .modal-content {
    padding: 30rpx;
    
    .form-item {
      margin-bottom: 30rpx;
      
      .form-label {
        font-size: 32rpx;
        font-weight: bold;
        color: #333;
        margin-bottom: 16rpx;
      }
      
      .picker-content {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 20rpx;
        background-color: #f8f8f8;
        border-radius: 16rpx;
        font-size: 32rpx;
        color: #333;
      }
    }
  }
  
  .modal-footer {
    padding: 30rpx;
    border-top: 1rpx solid #f0f0f0;
  }
}
</style>