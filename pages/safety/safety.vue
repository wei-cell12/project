<template>
  <view class="container">
    <!-- 紧急呼叫区域 -->
    <view class="emergency-section">
      <view class="emergency-btn" @click="callEmergency">
        <view class="pulse-ring"></view>
        <view class="emergency-icon">
          <u-icon name="phone" color="#fff" size="48"></u-icon>
        </view>
        <view class="emergency-text">紧急呼叫</view>
      </view>
    </view>

    <!-- 安全状态概览 -->
    <view class="safety-status">
      <view class="status-header">
        <view class="status-title">安全状态</view>
        <view class="status-time">最后更新: {{ lastUpdateTime }}</view>
      </view>
      <view class="status-cards">
        <view class="status-card" v-for="(item, index) in safetyStatus" :key="index" @click="navigateTo(item.path)">
          <view class="card-icon" :style="{ backgroundColor: item.bgColor }">
            <u-icon :name="item.icon" :color="item.color" size="32"></u-icon>
          </view>
          <view class="card-info">
            <view class="card-title">{{ item.title }}</view>
            <view class="card-status" :class="item.status">{{ item.statusText }}</view>
          </view>
          <view class="card-arrow">
            <u-icon name="arrow-right" color="#999" size="16"></u-icon>
          </view>
        </view>
      </view>
    </view>

    <!-- 安全提醒 -->
    <view class="safety-alerts">
      <view class="section-header">
        <view class="section-title">安全提醒</view>
        <view class="section-more" @click="navigateTo('/pages/safety/monitor')">
          <text>查看全部</text>
          <u-icon name="arrow-right" color="#999" size="16"></u-icon>
        </view>
      </view>
      <view class="alert-list">
        <view class="alert-item" v-for="(item, index) in safetyAlerts" :key="index" @click="handleAlert(item)">
          <view class="alert-icon" :class="item.level">
            <u-icon :name="item.icon" color="#fff" size="20"></u-icon>
          </view>
          <view class="alert-content">
            <view class="alert-title">{{ item.title }}</view>
            <view class="alert-desc">{{ item.desc }}</view>
            <view class="alert-time">{{ item.time }}</view>
          </view>
          <view class="alert-status" :class="item.status">
            {{ item.statusText }}
          </view>
        </view>
      </view>
    </view>

    <!-- 紧急联系人 -->
    <view class="emergency-contacts">
      <view class="section-header">
        <view class="section-title">紧急联系人</view>
        <view class="section-more" @click="navigateTo('/pages/user/user')">
          <text>管理</text>
          <u-icon name="arrow-right" color="#999" size="16"></u-icon>
        </view>
      </view>
      <view class="contact-list">
        <view class="contact-item" v-for="(item, index) in emergencyContacts" :key="index" @click="callContact(item.phone)">
          <image class="contact-avatar" :src="item.avatar" mode="aspectFill"></image>
          <view class="contact-info">
            <view class="contact-name">{{ item.name }}</view>
            <view class="contact-relation">{{ item.relation }}</view>
          </view>
          <view class="contact-phone">
            <u-icon name="phone" color="#FF6B6B" size="20"></u-icon>
          </view>
        </view>
      </view>
    </view>

    <!-- 安全服务 -->
    <view class="safety-services">
      <view class="section-header">
        <view class="section-title">安全服务</view>
      </view>
      <view class="service-grid">
        <view class="service-item" v-for="(item, index) in safetyServices" :key="index" @click="navigateTo(item.path)">
          <view class="service-icon" :style="{ backgroundColor: item.bgColor }">
            <u-icon :name="item.icon" :color="item.color" size="36"></u-icon>
          </view>
          <view class="service-name">{{ item.name }}</view>
        </view>
      </view>
    </view>

    <!-- 安全知识 -->
    <view class="safety-knowledge">
      <view class="section-header">
        <view class="section-title">安全知识</view>
        <view class="section-more">
          <text>更多</text>
          <u-icon name="arrow-right" color="#999" size="16"></u-icon>
        </view>
      </view>
      <view class="knowledge-list">
        <view class="knowledge-item" v-for="(item, index) in safetyKnowledge" :key="index" @click="viewKnowledge(item)">
          <image class="knowledge-image" :src="item.image" mode="aspectFill"></image>
          <view class="knowledge-content">
            <view class="knowledge-title">{{ item.title }}</view>
            <view class="knowledge-desc">{{ item.desc }}</view>
            <view class="knowledge-info">
              <view class="knowledge-category">{{ item.category }}</view>
              <view class="knowledge-views">
                <u-icon name="eye" color="#999" size="14"></u-icon>
                <text>{{ item.views }}</text>
              </view>
            </view>
          </view>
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
  </view>
</template>

<script>
var vk = uni.vk;
export default {
  data() {
    return {
      lastUpdateTime: '10:30',
      isRecording: false,
      
      // 安全状态
      safetyStatus: [
        { 
          title: '紧急救援', 
          icon: 'phone', 
          color: '#FF5252', 
          bgColor: '#FFEBEE',
          status: 'normal', 
          statusText: '正常',
          path: '/pages/safety/emergency'
        },
        { 
          title: '居家监测', 
          icon: 'home', 
          color: '#4CAF50', 
          bgColor: '#E8F5E9',
          status: 'normal', 
          statusText: '正常',
          path: '/pages/safety/monitor'
        },
        { 
          title: '防诈骗', 
          icon: 'lock', 
          color: '#2196F3', 
          bgColor: '#E3F2FD',
          status: 'warning', 
          statusText: '注意',
          path: '/pages/safety/anti-fraud'
        },
        { 
          title: '定位服务', 
          icon: 'map', 
          color: '#FF9800', 
          bgColor: '#FFF3E0',
          status: 'normal', 
          statusText: '开启',
          path: '/pages/safety/monitor'
        }
      ],
      
      // 安全提醒
      safetyAlerts: [
        { 
          title: '燃气阀门未关闭', 
          desc: '检测到厨房燃气阀门可能未完全关闭，请检查确认',
          time: '10分钟前',
          icon: 'alert',
          level: 'high',
          status: 'pending',
          statusText: '待处理'
        },
        { 
          title: '异常活动检测', 
          desc: '检测到门口有异常逗留人员，请注意安全',
          time: '30分钟前',
          icon: 'warning',
          level: 'medium',
          status: 'handled',
          statusText: '已处理'
        },
        { 
          title: '用药提醒', 
          desc: '距离下次用药还有30分钟，请提前准备',
          time: '1小时前',
          icon: 'clock',
          level: 'low',
          status: 'pending',
          statusText: '待确认'
        }
      ],
      
      // 紧急联系人
      emergencyContacts: [
        { 
          name: '张小明', 
          relation: '儿子', 
          phone: '13800138001',
          avatar: '/static/ava1.webp'
        },
        { 
          name: '李小红', 
          relation: '女儿', 
          phone: '13800138002',
          avatar: '/static/avatar2.jpg'
        },
        { 
          name: '王医生', 
          relation: '家庭医生', 
          phone: '13800138003',
          avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
        }
      ],
      
      // 安全服务
      safetyServices: [
        { name: '紧急救援', icon: 'phone', color: '#FF5252', bgColor: '#FFEBEE', path: '/pages/safety/emergency' },
        { name: '安全监测', icon: 'checkmark-circle', color: '#4CAF50', bgColor: '#E8F5E9', path: '/pages/safety/monitor' },
        { name: '防诈骗', icon: 'warning', color: '#2196F3', bgColor: '#E3F2FD', path: '/pages/safety/anti-fraud' },
        { name: '一键定位', icon: 'map', color: '#FF9800', bgColor: '#FFF3E0', path: '/pages/safety/monitor' },
        { name: '安全课程', icon: 'bookmark', color: '#9C27B0', bgColor: '#F3E5F5', path: '/pages/activity/activity' },
        { name: '紧急呼叫', icon: 'phone-fill', color: '#607D8B', bgColor: '#ECEFF1', path: '/pages/safety/emergency' }
      ],
      
      // 安全知识
      safetyKnowledge: [
        { 
          title: '老年人防诈骗指南', 
          desc: '了解常见诈骗手段，提高防范意识，保护财产安全',
          category: '防诈骗',
          views: 1258,
          image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          url: 'https://www.cncaprc.gov.cn/xwllxw/10030413.jhtml' // 国家卫健委老年人防诈骗指南
        },
        { 
          title: '居家安全注意事项', 
          desc: '掌握居家安全知识，预防意外发生，安享晚年生活',
          category: '居家安全',
          views: 986,
          image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          url: 'https://www.safehoo.com/Live/Live/Home/' // 人社部居家安全指南
        },
        { 
          title: '紧急情况自救方法', 
          desc: '学习紧急情况下的自救方法，提高应对突发事件的能力',
          category: '应急知识',
          views: 756,
          image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          url: 'https://www.mem.gov.cn/kp/yjzn/' // 应急管理部急救指南
        }
      ]
    };
  },
  onLoad() {
    this.initData();
  },
  methods: {
    // 初始化数据
    initData() {
      this.updateTime();
    },
    
    // 更新时间
    updateTime() {
      const now = new Date();
      const hours = now.getHours().toString().padStart(2, '0');
      const minutes = now.getMinutes().toString().padStart(2, '0');
      this.lastUpdateTime = `${hours}:${minutes}`;
    },
    
    // 紧急呼叫
    callEmergency() {
      uni.showModal({
        title: '紧急呼叫',
        content: '是否立即拨打紧急联系人电话？',
        confirmText: '立即拨打',
        success: (res) => {
          if (res.confirm) {
            // 按优先级拨打第一个紧急联系人
            this.callContact(this.emergencyContacts[0].phone);
          }
        }
      });
    },
    
    // 拨打联系人电话
    callContact(phone) {
      uni.makePhoneCall({
        phoneNumber: phone,
        success: () => {
          this.$u.toast('已拨打电话');
        },
        fail: () => {
          this.$u.toast('拨打失败，请重试');
        }
      });
    },
    
    // 处理安全提醒
    handleAlert(item) {
      if (item.status === 'handled') {
        this.$u.toast('该提醒已处理');
        return;
      }
      
      uni.showModal({
        title: item.title,
        content: item.desc,
        confirmText: '已处理',
        success: (res) => {
          if (res.confirm) {
            item.status = 'handled';
            item.statusText = '已处理';
            this.$u.toast('已标记为处理');
          }
        }
      });
    },
    
    // 查看安全知识
    viewKnowledge(item) {
      if (item.url) {
        uni.navigateTo({
          url: `/pages/web-view/web-view?url=${encodeURIComponent(item.url)}&title=${encodeURIComponent(item.title)}`
        });
      } else {
        uni.showModal({
          title: item.title,
          content: item.desc,
          showCancel: false,
          confirmText: '我知道了'
        });
      }
    },
    
    // 页面跳转
    navigateTo(url) {
      // 定义所有tabBar页面
      const tabBarPages = [
        '/pages/index/index',
        '/pages/safety/safety',
        '/pages/service/service',
        '/pages/care/care',
        '/pages/user/user'
      ];
      
      // 检查是否为tabBar页面
      if (tabBarPages.includes(url)) {
        uni.switchTab({
          url: url
        });
      } else {
        uni.navigateTo({
          url: url
        });
      }
    },
    
    // 切换语音助手
    toggleVoiceAssistant() {
      this.isRecording = !this.isRecording;
      
      if (this.isRecording) {
        this.$u.toast('开始语音识别...');
        // 模拟语音识别
        setTimeout(() => {
          this.isRecording = false;
          this.$u.toast('识别完成：我要紧急呼叫');
          this.callEmergency();
        }, 3000);
      } else {
        this.$u.toast('停止语音识别');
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

// 紧急呼叫区域
.emergency-section {
  display: flex;
  justify-content: center;
  margin-bottom: 30rpx;
  
  .emergency-btn {
    position: relative;
    width: 200rpx;
    height: 200rpx;
    background-color: #FF5252;
    border-radius: 50%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    color: white;
    box-shadow: 0 8rpx 20rpx rgba(255, 82, 82, 0.3);
    
    .pulse-ring {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      border: 4rpx solid #FF5252;
      border-radius: 50%;
      animation: pulse 2s infinite;
    }
    
    .emergency-icon {
      margin-bottom: 10rpx;
    }
    
    .emergency-text {
      font-size: 32rpx;
      font-weight: bold;
    }
  }
}

// 安全状态概览
.safety-status {
  background-color: white;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  
  .status-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20rpx;
    
    .status-title {
      font-size: 32rpx;
      font-weight: bold;
      color: #333;
    }
    
    .status-time {
      font-size: 24rpx;
      color: #999;
    }
  }
  
  .status-cards {
    .status-card {
      display: flex;
      align-items: center;
      padding: 24rpx 0;
      border-bottom: 1rpx solid #f0f0f0;
      
      &:last-child {
        border-bottom: none;
      }
      
      .card-icon {
        width: 80rpx;
        height: 80rpx;
        border-radius: 16rpx;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-right: 20rpx;
      }
      
      .card-info {
        flex: 1;
        
        .card-title {
          font-size: 30rpx;
          color: #333;
          margin-bottom: 8rpx;
        }
        
        .card-status {
          font-size: 26rpx;
          
          &.normal {
            color: #4CAF50;
          }
          
          &.warning {
            color: #FF9800;
          }
          
          &.danger {
            color: #F44336;
          }
        }
      }
      
      .card-arrow {
        padding: 10rpx;
      }
    }
  }
}

// 通用区域标题样式
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
  
  .section-title {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
  }
  
  .section-more {
    display: flex;
    align-items: center;
    font-size: 26rpx;
    color: #999;
    
    text {
      margin-right: 6rpx;
    }
  }
}

// 安全提醒
.safety-alerts {
  background-color: white;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  
  .alert-list {
    .alert-item {
      display: flex;
      align-items: center;
      padding: 20rpx 0;
      border-bottom: 1rpx solid #f0f0f0;
      
      &:last-child {
        border-bottom: none;
      }
      
      .alert-icon {
        width: 60rpx;
        height: 60rpx;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-right: 20rpx;
        
        &.high {
          background-color: #FF5252;
        }
        
        &.medium {
          background-color: #FF9800;
        }
        
        &.low {
          background-color: #2196F3;
        }
      }
      
      .alert-content {
        flex: 1;
        
        .alert-title {
          font-size: 28rpx;
          color: #333;
          margin-bottom: 6rpx;
        }
        
        .alert-desc {
          font-size: 24rpx;
          color: #666;
          margin-bottom: 6rpx;
          line-height: 1.4;
        }
        
        .alert-time {
          font-size: 22rpx;
          color: #999;
        }
      }
      
      .alert-status {
        padding: 6rpx 16rpx;
        border-radius: 20rpx;
        font-size: 24rpx;
        
        &.pending {
          background-color: #FFF3E0;
          color: #FF9800;
        }
        
        &.handled {
          background-color: #E8F5E9;
          color: #4CAF50;
        }
      }
    }
  }
}

// 紧急联系人
.emergency-contacts {
  background-color: white;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  
  .contact-list {
    .contact-item {
      display: flex;
      align-items: center;
      padding: 20rpx 0;
      border-bottom: 1rpx solid #f0f0f0;
      
      &:last-child {
        border-bottom: none;
      }
      
      .contact-avatar {
        width: 80rpx;
        height: 80rpx;
        border-radius: 50%;
        margin-right: 20rpx;
      }
      
      .contact-info {
        flex: 1;
        
        .contact-name {
          font-size: 28rpx;
          color: #333;
          margin-bottom: 6rpx;
        }
        
        .contact-relation {
          font-size: 24rpx;
          color: #999;
        }
      }
      
      .contact-phone {
        width: 60rpx;
        height: 60rpx;
        background-color: #FFF5F5;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    }
  }
}

// 安全服务
.safety-services {
  background-color: white;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  
  .service-grid {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    
    .service-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      width: 30%;
      margin-bottom: 30rpx;
      
      .service-icon {
        width: 100rpx;
        height: 100rpx;
        border-radius: 20rpx;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 16rpx;
      }
      
      .service-name {
        font-size: 26rpx;
        color: #333;
        text-align: center;
      }
    }
  }
}

// 安全知识
.safety-knowledge {
  background-color: white;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  
  .knowledge-list {
    .knowledge-item {
      display: flex;
      margin-bottom: 20rpx;
      
      &:last-child {
        margin-bottom: 0;
      }
      
      .knowledge-image {
        width: 200rpx;
        height: 140rpx;
        border-radius: 12rpx;
        margin-right: 20rpx;
        flex-shrink: 0;
      }
      
      .knowledge-content {
        flex: 1;
        
        .knowledge-title {
          font-size: 28rpx;
          font-weight: bold;
          color: #333;
          margin-bottom: 8rpx;
          line-height: 1.4;
        }
        
        .knowledge-desc {
          font-size: 24rpx;
          color: #666;
          margin-bottom: 12rpx;
          line-height: 1.4;
          overflow: hidden;
          text-overflow: ellipsis;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
        }
        
        .knowledge-info {
          display: flex;
          justify-content: space-between;
          align-items: center;
          
          .knowledge-category {
            padding: 4rpx 12rpx;
            background-color: #E3F2FD;
            color: #2196F3;
            border-radius: 8rpx;
            font-size: 22rpx;
          }
          
          .knowledge-views {
            display: flex;
            align-items: center;
            font-size: 22rpx;
            color: #999;
            
            text {
              margin-left: 4rpx;
            }
          }
        }
      }
    }
  }
}

// 语音助手按钮
.voice-assistant {
  position: fixed;
  right: 30rpx;
  bottom: 200rpx;
  z-index: 999;
  
  .voice-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 120rpx;
    height: 120rpx;
    background-color: white;
    border-radius: 50%;
    box-shadow: 0 4rpx 20rpx rgba(255, 107, 107, 0.3);
    
    &.recording {
      background-color: #FF6B6B;
      animation: pulse 1.5s infinite;
    }
    
    text {
      font-size: 22rpx;
      color: #FF6B6B;
      margin-top: 8rpx;
      
      .recording & {
        color: white;
      }
    }
  }
}

// 动画效果
@keyframes pulse {
  0% {
    transform: scale(1);
    opacity: 0.8;
  }
  70% {
    transform: scale(1.3);
    opacity: 0;
  }
  100% {
    transform: scale(1);
    opacity: 0;
  }
}
</style>