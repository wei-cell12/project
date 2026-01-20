<template>
  <view class="container">
    <u-navbar title="健康监测" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="health-content">
      <view class="health-overview">
        <view class="overview-title">健康概览</view>
        <view class="overview-cards">
          <view 
            v-for="(item, index) in healthOverview" 
            :key="index" 
            class="overview-card"
            :class="item.status"
          >
            <view class="card-icon">
              <u-icon :name="item.icon" :color="item.color" size="48"></u-icon>
            </view>
            <view class="card-info">
              <view class="card-title">{{ item.title }}</view>
              <view class="card-value">{{ item.value }}</view>
              <view class="card-status">{{ item.statusText }}</view>
            </view>
          </view>
        </view>
      </view>
      
      <view class="chart-section">
        <view class="section-header">
          <text class="section-title">健康趋势</text>
          <view class="chart-tabs">
            <text 
              v-for="(tab, index) in chartTabs" 
              :key="index"
              class="tab-item"
              :class="{ active: activeTab === index }"
              @click="switchTab(index)"
            >
              {{ tab }}
            </text>
          </view>
        </view>
        
        <view class="chart-container">
          <view class="chart-placeholder">
            <image class="chart-image" src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" mode="aspectFill"></image>
            <text class="chart-desc">{{ activeChartDesc }}</text>
          </view>
        </view>
      </view>
      
      <view class="device-section">
        <view class="section-header">
          <text class="section-title">智能设备</text>
          <text class="section-action" @click="addDevice">添加设备</text>
        </view>
        
        <view class="device-list">
          <view 
            v-for="(device, index) in deviceList" 
            :key="index" 
            class="device-item"
            :class="{ connected: device.connected }"
          >
            <view class="device-icon">
              <u-icon :name="device.icon" :color="device.connected ? '#4CD964' : '#c0c4cc'" size="48"></u-icon>
            </view>
            <view class="device-info">
              <view class="device-name">{{ device.name }}</view>
              <view class="device-desc">{{ device.desc }}</view>
              <view class="device-status">
                <text :class="{ 'status-connected': device.connected, 'status-disconnected': !device.connected }">
                  {{ device.connected ? '已连接' : '未连接' }}
                </text>
                <text class="last-sync">上次同步: {{ device.lastSync }}</text>
              </view>
            </view>
            <view class="device-action">
              <u-button 
                size="mini" 
                :type="device.connected ? 'default' : 'primary'"
                @click="toggleDevice(index)"
                :custom-style="deviceButtonStyle"
              >
                {{ device.connected ? '断开' : '连接' }}
              </u-button>
            </view>
          </view>
        </view>
      </view>
      
      <view class="alert-section">
        <view class="section-header">
          <text class="section-title">健康提醒</text>
          <text class="section-action" @click="setAlert">设置提醒</text>
        </view>
        
        <view class="alert-list">
          <view 
            v-for="(alert, index) in alertList" 
            :key="index" 
            class="alert-item"
            :class="alert.type"
          >
            <view class="alert-icon">
              <u-icon :name="alert.icon" :color="alert.color" size="40"></u-icon>
            </view>
            <view class="alert-info">
              <view class="alert-title">{{ alert.title }}</view>
              <view class="alert-desc">{{ alert.desc }}</view>
              <view class="alert-time">{{ alert.time }}</view>
            </view>
            <view class="alert-action">
              <u-button 
                size="mini" 
                type="default"
                @click="handleAlert(index)"
                :custom-style="alertButtonStyle"
              >
                查看
              </u-button>
            </view>
          </view>
        </view>
      </view>
      
      <view class="bottom-actions">
        <u-button 
          type="default" 
          @click="viewReport" 
          :custom-style="secondaryButtonStyle"
        >
          健康报告
        </u-button>
        <u-button 
          type="primary" 
          @click="consultDoctor" 
          :custom-style="primaryButtonStyle"
        >
          在线问诊
        </u-button>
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
      deviceButtonStyle: {
        borderRadius: '30rpx',
        fontSize: '24rpx'
      },
      alertButtonStyle: {
        borderRadius: '30rpx',
        fontSize: '24rpx'
      },
      secondaryButtonStyle: {
        borderRadius: '50rpx',
        height: '90rpx',
        fontSize: '32rpx'
      },
      primaryButtonStyle: {
        background: 'linear-gradient(to right, #4A90E2, #7B68EE)',
        borderRadius: '50rpx',
        height: '90rpx',
        fontSize: '32rpx'
      },
      activeTab: 0,
      chartTabs: ['血压', '血糖', '心率', '体重'],
      activeChartDesc: '血压趋势图 - 最近7天血压变化情况',
      healthOverview: [
        {
          title: '血压',
          value: '125/80',
          statusText: '正常',
          status: 'normal',
          icon: 'heart',
          color: '#4CD964'
        },
        {
          title: '血糖',
          value: '5.8',
          statusText: '正常',
          status: 'normal',
          icon: 'heart-fill',
          color: '#4CD964'
        },
        {
          title: '心率',
          value: '72',
          statusText: '正常',
          status: 'normal',
          icon: 'heart',
          color: '#4CD964'
        },
        {
          title: '体重',
          value: '65kg',
          statusText: '偏高',
          status: 'warning',
          icon: 'account',
          color: '#FF9500'
        }
      ],
      deviceList: [
        {
          name: '智能血压计',
          desc: '欧姆龙HEM-7136',
          connected: true,
          lastSync: '10分钟前',
          icon: 'heart'
        },
        {
          name: '智能血糖仪',
          desc: '罗氏Accu-Chek',
          connected: true,
          lastSync: '2小时前',
          icon: 'heart-fill'
        },
        {
          name: '智能手环',
          desc: '小米手环7',
          connected: false,
          lastSync: '3天前',
          icon: 'watch'
        },
        {
          name: '智能体重秤',
          desc: '华为智能体脂秤',
          connected: false,
          lastSync: '1周前',
          icon: 'calendar'
        }
      ],
      alertList: [
        {
          title: '血压测量提醒',
          desc: '该测量血压了，请使用智能血压计测量',
          time: '今天 08:00',
          type: 'info',
          icon: 'clock',
          color: '#007AFF'
        },
        {
          title: '血糖偏高',
          desc: '您最近3次血糖测量值偏高，请注意饮食',
          time: '昨天 18:30',
          type: 'warning',
          icon: 'warning',
          color: '#FF9500'
        },
        {
          title: '用药提醒',
          desc: '请按时服用降压药',
          time: '今天 12:00',
          type: 'info',
          icon: 'clock',
          color: '#007AFF'
        }
      ]
    };
  },
  methods: {
    switchTab(index) {
      this.activeTab = index;
      
      // 更新图表描述
      const descriptions = [
        '血压趋势图 - 最近7天血压变化情况',
        '血糖趋势图 - 最近7天血糖变化情况',
        '心率趋势图 - 最近7天心率变化情况',
        '体重趋势图 - 最近30天体重变化情况'
      ];
      
      this.activeChartDesc = descriptions[index];
    },
    addDevice() {
      uni.navigateTo({
        url: '/pages/health/add-device'
      });
    },
    toggleDevice(index) {
      const device = this.deviceList[index];
      
      if (device.connected) {
        uni.showModal({
          title: '断开连接',
          content: `确定要断开与${device.name}的连接吗？`,
          success: (res) => {
            if (res.confirm) {
              device.connected = false;
              uni.showToast({
                title: '已断开连接',
                icon: 'success'
              });
            }
          }
        });
      } else {
        uni.showLoading({
          title: '连接中'
        });
        
        setTimeout(() => {
          uni.hideLoading();
          device.connected = true;
          device.lastSync = '刚刚';
          
          uni.showToast({
            title: '连接成功',
            icon: 'success'
          });
        }, 2000);
      }
    },
    setAlert() {
      uni.navigateTo({
        url: '/pages/health/set-alert'
      });
    },
    handleAlert(index) {
      const alert = this.alertList[index];
      
      uni.showModal({
        title: alert.title,
        content: alert.desc,
        showCancel: false,
        confirmText: '我知道了'
      });
    },
    viewReport() {
      uni.navigateTo({
        url: '/pages/health/health-report'
      });
    },
    consultDoctor() {
      uni.navigateTo({
        url: '/pages/health/online-consultation'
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

.health-content {
  padding: 40rpx 60rpx;
}

.health-overview {
  margin-bottom: 40rpx;
}

.overview-title {
  font-size: 32rpx;
  color: #333;
  font-weight: bold;
  margin-bottom: 30rpx;
}

.overview-cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20rpx;
}

.overview-card {
  background-color: #fff;
  border-radius: 16rpx;
  padding: 30rpx;
  display: flex;
  align-items: center;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
  
  &.warning {
    border-left: 8rpx solid #FF9500;
  }
  
  &.normal {
    border-left: 8rpx solid #4CD964;
  }
}

.card-icon {
  margin-right: 20rpx;
}

.card-info {
  flex: 1;
}

.card-title {
  font-size: 26rpx;
  color: #999;
  margin-bottom: 8rpx;
}

.card-value {
  font-size: 36rpx;
  color: #333;
  font-weight: bold;
  margin-bottom: 8rpx;
}

.card-status {
  font-size: 24rpx;
  color: #666;
}

.chart-section {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 40rpx;
  margin-bottom: 40rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 30rpx;
}

.section-title {
  font-size: 32rpx;
  color: #333;
  font-weight: bold;
}

.section-action {
  font-size: 28rpx;
  color: #4A90E2;
}

.chart-tabs {
  display: flex;
  background-color: #f5f5f5;
  border-radius: 30rpx;
  padding: 8rpx;
}

.tab-item {
  flex: 1;
  text-align: center;
  font-size: 26rpx;
  color: #666;
  padding: 12rpx 0;
  border-radius: 22rpx;
  
  &.active {
    background-color: #4A90E2;
    color: #fff;
  }
}

.chart-container {
  height: 400rpx;
}

.chart-placeholder {
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.chart-image {
  width: 200rpx;
  height: 200rpx;
  border-radius: 100rpx;
  margin-bottom: 30rpx;
}

.chart-desc {
  font-size: 28rpx;
  color: #666;
  text-align: center;
}

.device-section {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 40rpx;
  margin-bottom: 40rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.device-list {
  display: flex;
  flex-direction: column;
  gap: 30rpx;
}

.device-item {
  display: flex;
  align-items: center;
  padding: 30rpx;
  border-radius: 16rpx;
  background-color: #f8f8f8;
  
  &.connected {
    background-color: #f0f9f0;
  }
}

.device-icon {
  margin-right: 30rpx;
}

.device-info {
  flex: 1;
}

.device-name {
  font-size: 30rpx;
  color: #333;
  font-weight: bold;
  margin-bottom: 8rpx;
}

.device-desc {
  font-size: 26rpx;
  color: #666;
  margin-bottom: 8rpx;
}

.device-status {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.status-connected {
  font-size: 24rpx;
  color: #4CD964;
}

.status-disconnected {
  font-size: 24rpx;
  color: #FF3B30;
}

.last-sync {
  font-size: 24rpx;
  color: #999;
}

.alert-section {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 40rpx;
  margin-bottom: 40rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.alert-list {
  display: flex;
  flex-direction: column;
  gap: 30rpx;
}

.alert-item {
  display: flex;
  align-items: center;
  padding: 30rpx;
  border-radius: 16rpx;
  background-color: #f8f8f8;
  
  &.warning {
    background-color: #fff8f0;
    border-left: 8rpx solid #FF9500;
  }
  
  &.info {
    background-color: #f0f8ff;
    border-left: 8rpx solid #007AFF;
  }
}

.alert-icon {
  margin-right: 30rpx;
}

.alert-info {
  flex: 1;
}

.alert-title {
  font-size: 30rpx;
  color: #333;
  font-weight: bold;
  margin-bottom: 8rpx;
}

.alert-desc {
  font-size: 26rpx;
  color: #666;
  margin-bottom: 8rpx;
}

.alert-time {
  font-size: 24rpx;
  color: #999;
}

.bottom-actions {
  display: flex;
  gap: 30rpx;
}

.bottom-actions .u-button {
  flex: 1;
}
</style>