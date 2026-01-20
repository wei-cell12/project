<template>
  <view class="container">
    <!-- 页面标题 -->
    <view class="page-header">
      <view class="header-title">居家安全监测</view>
      <view class="header-desc">智能设备监测，守护居家安全</view>
    </view>
    
    <!-- 安全状态概览 -->
    <view class="safety-overview">
      <view class="overview-title">安全状态</view>
      <view class="overview-status" :class="overallStatus.class">
        <u-icon :name="overallStatus.icon" :color="overallStatus.color" size="40"></u-icon>
        <text class="status-text">{{ overallStatus.text }}</text>
      </view>
      <view class="overview-desc">{{ overallStatus.desc }}</view>
    </view>
    
    <!-- 设备监测列表 -->
    <view class="section-title">
      <u-icon name="setting" color="#FF6B6B" size="20"></u-icon>
      <text class="title-text">监测设备</text>
    </view>
    
    <view class="device-list">
      <view 
        class="device-card" 
        v-for="(device, index) in monitoringDevices" 
        :key="index"
        @click="viewDeviceDetail(device)"
      >
        <view class="device-header">
          <view class="device-info">
            <view class="device-icon">
              <u-icon :name="device.icon" :color="device.status === 'normal' ? '#4CAF50' : '#FF9800'" size="32"></u-icon>
            </view>
            <view class="device-name">{{ device.name }}</view>
          </view>
          <view class="device-status" :class="device.status">
            {{ device.statusText }}
          </view>
        </view>
        <view class="device-data">
          <view 
            class="data-item" 
            v-for="(data, idx) in device.data" 
            :key="idx"
          >
            <text class="data-label">{{ data.label }}</text>
            <text class="data-value" :class="data.status">{{ data.value }}</text>
          </view>
        </view>
        <view class="device-time">更新时间: {{ device.updateTime }}</view>
      </view>
    </view>
    
    <!-- 安全警报 -->
    <view class="section-title">
      <u-icon name="alert" color="#FF6B6B" size="20"></u-icon>
      <text class="title-text">安全警报</text>
    </view>
    
    <view class="alert-list">
      <view 
        class="alert-card" 
        v-for="(alert, index) in safetyAlerts" 
        :key="index"
        :class="alert.level"
      >
        <view class="alert-header">
          <view class="alert-level">
            <u-icon :name="alert.levelIcon" :color="alert.levelColor" size="24"></u-icon>
            <text class="alert-level-text">{{ alert.levelText }}</text>
          </view>
          <view class="alert-time">{{ alert.time }}</view>
        </view>
        <view class="alert-content">{{ alert.content }}</view>
        <view class="alert-actions">
          <u-button 
            v-if="alert.status === 'pending'" 
            type="primary" 
            size="mini" 
            @click="handleAlert(alert)"
          >
            处理
          </u-button>
          <u-button 
            v-else 
            type="default" 
            size="mini" 
            @click="viewAlertDetail(alert)"
          >
            查看
          </u-button>
        </view>
      </view>
    </view>
    
    <!-- 安全隐患排查 -->
    <view class="section-title">
      <u-icon name="search" color="#FF6B6B" size="20"></u-icon>
      <text class="title-text">安全隐患排查</text>
    </view>
    
    <view class="check-list">
      <view 
        class="check-card" 
        v-for="(check, index) in safetyChecks" 
        :key="index"
        @click="performCheck(check)"
      >
        <view class="check-header">
          <view class="check-icon">
            <u-icon :name="check.icon" :color="check.status === 'completed' ? '#4CAF50' : '#999'" size="32"></u-icon>
          </view>
          <view class="check-info">
            <view class="check-title">{{ check.title }}</view>
            <view class="check-desc">{{ check.desc }}</view>
          </view>
          <view class="check-status" :class="check.status">
            {{ check.statusText }}
          </view>
        </view>
        <view class="check-time" v-if="check.lastCheckTime">
          上次检查: {{ check.lastCheckTime }}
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
        <text>{{ isRecording ? '正在录音...' : '语音查询' }}</text>
      </view>
    </view>
  </view>
</template>

<script>
var vk = uni.vk;
import voiceHelper from '@/utils/voice.js';

export default {
  data() {
    return {
      isRecording: false,
      overallStatus: {
        text: '安全',
        class: 'safe',
        icon: 'checkmark-circle-fill',
        color: '#4CAF50',
        desc: '所有监测设备运行正常'
      },
      monitoringDevices: [
        {
          id: 1,
          name: '烟雾报警器',
          icon: 'fire',
          status: 'normal',
          statusText: '正常',
          updateTime: '2023-10-20 14:30',
          data: [
            { label: '烟雾浓度', value: '0.02 mg/m³', status: 'normal' },
            { label: '温度', value: '24°C', status: 'normal' },
            { label: '湿度', value: '45%', status: 'normal' }
          ]
        },
        {
          id: 2,
          name: '燃气泄漏检测仪',
          icon: 'warning',
          status: 'normal',
          statusText: '正常',
          updateTime: '2023-10-20 14:25',
          data: [
            { label: '燃气浓度', value: '0 ppm', status: 'normal' },
            { label: '温度', value: '23°C', status: 'normal' },
            { label: '电池电量', value: '85%', status: 'normal' }
          ]
        },
        {
          id: 3,
          name: '门窗传感器',
          icon: 'lock',
          status: 'warning',
          statusText: '异常',
          updateTime: '2023-10-20 14:15',
          data: [
            { label: '前门', value: '已开启', status: 'warning' },
            { label: '后门', value: '已关闭', status: 'normal' },
            { label: '窗户', value: '已关闭', status: 'normal' }
          ]
        },
        {
          id: 4,
          name: '智能手环',
          icon: 'watch',
          status: 'normal',
          statusText: '正常',
          updateTime: '2023-10-20 14:35',
          data: [
            { label: '心率', value: '72 bpm', status: 'normal' },
            { label: '步数', value: '3,256步', status: 'normal' },
            { label: '活动状态', value: '轻度活动', status: 'normal' }
          ]
        }
      ],
      safetyAlerts: [
        {
          id: 1,
          level: 'high',
          levelText: '高危',
          levelIcon: 'warning',
          levelColor: '#F44336',
          time: '2023-10-20 13:45',
          content: '前门传感器检测到异常开启，持续超过10分钟',
          status: 'pending'
        },
        {
          id: 2,
          level: 'medium',
          levelText: '中危',
          levelIcon: 'warning',
          levelColor: '#FF9800',
          time: '2023-10-20 10:30',
          content: '智能手环检测到长时间未活动，可能需要关注',
          status: 'handled'
        },
        {
          id: 3,
          level: 'low',
          levelText: '低危',
          levelIcon: 'info-circle',
          levelColor: '#2196F3',
          time: '2023-10-19 16:20',
          content: '燃气泄漏检测仪电池电量低于20%',
          status: 'handled'
        }
      ],
      safetyChecks: [
        {
          id: 1,
          title: '电路安全检查',
          desc: '检查家中电路是否存在老化、过载等安全隐患',
          icon: 'flash',
          status: 'pending',
          statusText: '待检查',
          lastCheckTime: null
        },
        {
          id: 2,
          title: '地面防滑检查',
          desc: '检查卫生间、厨房等区域地面是否防滑',
          icon: 'map',
          status: 'completed',
          statusText: '已完成',
          lastCheckTime: '2023-10-15'
        },
        {
          id: 3,
          title: '消防设施检查',
          desc: '检查灭火器、烟雾报警器等消防设施是否正常',
          icon: 'fire',
          status: 'pending',
          statusText: '待检查',
          lastCheckTime: null
        },
        {
          id: 4,
          title: '家具稳固检查',
          desc: '检查家具是否稳固，避免倾倒风险',
          icon: 'home',
          status: 'completed',
          statusText: '已完成',
          lastCheckTime: '2023-10-10'
        }
      ]
    };
  },
  computed: {
    // 计算整体安全状态
    calculateOverallStatus() {
      // 检查是否有设备异常
      const hasWarningDevice = this.monitoringDevices.some(device => device.status !== 'normal');
      
      // 检查是否有未处理的高危警报
      const hasHighAlert = this.safetyAlerts.some(alert => alert.level === 'high' && alert.status === 'pending');
      
      if (hasHighAlert) {
        this.overallStatus = {
          text: '危险',
          class: 'danger',
          icon: 'close-circle-fill',
          color: '#F44336',
          desc: '检测到高危警报，请立即处理'
        };
      } else if (hasWarningDevice) {
        this.overallStatus = {
          text: '警告',
          class: 'warning',
          icon: 'warning',
          color: '#FF9800',
          desc: '部分设备状态异常，请检查'
        };
      } else {
        this.overallStatus = {
          text: '安全',
          class: 'safe',
          icon: 'checkmark-circle-fill',
          color: '#4CAF50',
          desc: '所有监测设备运行正常'
        };
      }
    }
  },
  onLoad() {
    // 语音播报页面标题
    voiceHelper.speak('居家安全监测页面，您可以查看家中安全设备状态');
    
    // 计算整体安全状态
    this.calculateOverallStatus();
  },
  methods: {
    // 查看设备详情
    viewDeviceDetail(device) {
      // 语音播报设备信息
      voiceHelper.speak(`${device.name}，状态${device.statusText}`);
      
      // 跳转到设备详情页
      uni.navigateTo({
        url: `/pages/safety/device-detail?id=${device.id}&name=${device.name}`
      });
    },
    
    // 处理警报
    handleAlert(alert) {
      uni.showModal({
        title: '处理安全警报',
        content: alert.content,
        confirmText: '已处理',
        success: (res) => {
          if (res.confirm) {
            // 更新警报状态
            alert.status = 'handled';
            
            // 重新计算整体安全状态
            this.calculateOverallStatus();
            
            // 显示成功提示
            uni.showToast({
              title: '已标记为已处理',
              icon: 'success'
            });
            
            // 语音播报
            voiceHelper.speak('安全警报已处理');
          }
        }
      });
    },
    
    // 查看警报详情
    viewAlertDetail(alert) {
      uni.showModal({
        title: `${alert.levelText}警报`,
        content: alert.content,
        showCancel: false
      });
    },
    
    // 执行安全检查
    performCheck(check) {
      if (check.status === 'completed') {
        uni.showModal({
          title: '检查详情',
          content: `上次检查时间: ${check.lastCheckTime}`,
          showCancel: false
        });
        return;
      }
      
      uni.showModal({
        title: '执行安全检查',
        content: `确定要执行"${check.title}"吗？`,
        success: (res) => {
          if (res.confirm) {
            // 更新检查状态
            check.status = 'completed';
            check.statusText = '已完成';
            
            // 获取当前时间
            const now = new Date();
            const timeStr = `${now.getFullYear()}-${(now.getMonth()+1).toString().padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')}`;
            check.lastCheckTime = timeStr;
            
            // 显示成功提示
            uni.showToast({
              title: '检查完成',
              icon: 'success'
            });
            
            // 语音播报
            voiceHelper.speak(`${check.title}已完成`);
          }
        }
      });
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
      if (text.includes('安全') || text.includes('状态')) {
        voiceHelper.speak(`当前安全状态${this.overallStatus.text}，${this.overallStatus.desc}`);
      } else if (text.includes('烟雾') || text.includes('燃气')) {
        const device = this.monitoringDevices.find(d => d.name.includes('烟雾') || d.name.includes('燃气'));
        if (device) {
          voiceHelper.speak(`${device.name}状态${device.statusText}`);
        }
      } else if (text.includes('门窗') || text.includes('门')) {
        const device = this.monitoringDevices.find(d => d.name.includes('门窗'));
        if (device) {
          voiceHelper.speak(`${device.name}状态${device.statusText}`);
        }
      } else if (text.includes('警报') || text.includes('警告')) {
        const pendingAlert = this.safetyAlerts.find(a => a.status === 'pending');
        if (pendingAlert) {
          voiceHelper.speak(`有${pendingAlert.levelText}警报：${pendingAlert.content}`);
        } else {
          voiceHelper.speak('当前没有未处理的安全警报');
        }
      } else if (text.includes('检查')) {
        const pendingCheck = this.safetyChecks.find(c => c.status === 'pending');
        if (pendingCheck) {
          voiceHelper.speak(`有待检查项目：${pendingCheck.title}`);
        } else {
          voiceHelper.speak('所有安全检查项目均已完成');
        }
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

.safety-overview {
  background-color: #fff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 30rpx;
  text-align: center;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  
  .overview-title {
    font-size: 28rpx;
    color: #666;
    margin-bottom: 20rpx;
  }
  
  .overview-status {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 20rpx;
    
    .status-text {
      font-size: 40rpx;
      font-weight: bold;
      margin-top: 10rpx;
    }
    
    &.safe .status-text {
      color: #4CAF50;
    }
    
    &.warning .status-text {
      color: #FF9800;
    }
    
    &.danger .status-text {
      color: #F44336;
    }
  }
  
  .overview-desc {
    font-size: 28rpx;
    color: #666;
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

.device-list {
  margin-bottom: 30rpx;
  
  .device-card {
    background-color: #fff;
    border-radius: 16rpx;
    padding: 20rpx;
    margin-bottom: 15rpx;
    box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
    
    .device-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 15rpx;
      
      .device-info {
        display: flex;
        align-items: center;
        
        .device-icon {
          margin-right: 15rpx;
        }
        
        .device-name {
          font-size: 32rpx;
          font-weight: bold;
          color: #333;
        }
      }
      
      .device-status {
        font-size: 24rpx;
        padding: 6rpx 16rpx;
        border-radius: 20rpx;
        
        &.normal {
          background-color: #E8F5E9;
          color: #4CAF50;
        }
        
        &.warning {
          background-color: #FFF3E0;
          color: #FF9800;
        }
      }
    }
    
    .device-data {
      display: flex;
      justify-content: space-between;
      margin-bottom: 15rpx;
      
      .data-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        
        .data-label {
          font-size: 24rpx;
          color: #999;
          margin-bottom: 5rpx;
        }
        
        .data-value {
          font-size: 28rpx;
          font-weight: bold;
          
          &.normal {
            color: #4CAF50;
          }
          
          &.warning {
            color: #FF9800;
          }
        }
      }
    }
    
    .device-time {
      font-size: 24rpx;
      color: #999;
      text-align: right;
    }
  }
}

.alert-list {
  margin-bottom: 30rpx;
  
  .alert-card {
    background-color: #fff;
    border-radius: 16rpx;
    padding: 20rpx;
    margin-bottom: 15rpx;
    box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
    
    .alert-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 15rpx;
      
      .alert-level {
        display: flex;
        align-items: center;
        
        .alert-level-text {
          font-size: 28rpx;
          font-weight: bold;
          margin-left: 8rpx;
        }
      }
      
      .alert-time {
        font-size: 24rpx;
        color: #999;
      }
    }
    
    .alert-content {
      font-size: 28rpx;
      color: #333;
      margin-bottom: 15rpx;
      line-height: 1.4;
    }
    
    .alert-actions {
      display: flex;
      justify-content: flex-end;
    }
  }
}

.check-list {
  margin-bottom: 120rpx;
  
  .check-card {
    background-color: #fff;
    border-radius: 16rpx;
    padding: 20rpx;
    margin-bottom: 15rpx;
    box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
    
    .check-header {
      display: flex;
      align-items: center;
      margin-bottom: 10rpx;
      
      .check-icon {
        margin-right: 15rpx;
      }
      
      .check-info {
        flex: 1;
        
        .check-title {
          font-size: 32rpx;
          font-weight: bold;
          color: #333;
          margin-bottom: 5rpx;
        }
        
        .check-desc {
          font-size: 24rpx;
          color: #666;
        }
      }
      
      .check-status {
        font-size: 24rpx;
        padding: 6rpx 16rpx;
        border-radius: 20rpx;
        
        &.pending {
          background-color: #F5F5F5;
          color: #999;
        }
        
        &.completed {
          background-color: #E8F5E9;
          color: #4CAF50;
        }
      }
    }
    
    .check-time {
      font-size: 24rpx;
      color: #999;
      text-align: right;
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

@keyframes pulse {
  0% {
    transform: scale(1);
    box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.15);
  }
  50% {
    transform: scale(1.05);
    box-shadow: 0 4rpx 16rpx rgba(255, 107, 107, 0.3);
  }
  100% {
    transform: scale(1);
    box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.15);
  }
}
</style>