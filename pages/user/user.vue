<template>
  <view class="container">
    <!-- 用户信息区 -->
    <view class="user-section">
      <view class="user-info">
        <image class="avatar" src="/static/avatar.webp" mode="aspectFill"></image>
        <view class="info">
          <view class="name">张爷爷</view>
          <view class="id">ID: 12345678</view>
          <view class="member">普通会员</view>
        </view>
        <view class="edit-btn" @click="editProfile">
          <u-icon name="edit-pen" color="#666" size="28"></u-icon>
        </view>
      </view>
    </view>

    <!-- 我的服务 -->
    <view class="service-section">
      <view class="section-header">
        <view class="section-title">我的服务</view>
        <view class="section-more" @click="viewAllServices">
          <text>全部</text>
          <u-icon name="arrow-right" color="#999" size="16"></u-icon>
        </view>
      </view>
      <view class="service-grid">
        <view class="service-item" v-for="(item, index) in myServices" :key="index" @click="navigateToService(item)">
          <view class="service-icon" :style="{ backgroundColor: item.bgColor }">
            <u-icon :name="item.icon" :color="item.color" size="32"></u-icon>
          </view>
          <view class="service-name">{{ item.name }}</view>
          <view class="service-count" v-if="item.count > 0">{{ item.count }}</view>
        </view>
      </view>
    </view>

    <!-- 健康档案 -->
    <view class="health-section">
      <view class="section-header">
        <view class="section-title">健康档案</view>
        <view class="section-more" @click="viewHealthRecords">
          <text>查看</text>
          <u-icon name="arrow-right" color="#999" size="16"></u-icon>
        </view>
      </view>
      <view class="health-card">
        <view class="health-item">
          <view class="health-label">血压</view>
          <view class="health-value">{{ healthData.bloodPressure }}</view>
        </view>
        <view class="health-item">
          <view class="health-label">血糖</view>
          <view class="health-value">{{ healthData.bloodSugar }}</view>
        </view>
        <view class="health-item">
          <view class="health-label">心率</view>
          <view class="health-value">{{ healthData.heartRate }}</view>
        </view>
        <view class="health-item">
          <view class="health-label">体重</view>
          <view class="health-value">{{ healthData.weight }}</view>
        </view>
      </view>
    </view>

    <!-- 紧急联系人 -->
    <view class="emergency-section">
      <view class="section-header">
        <view class="section-title">紧急联系人</view>
        <view class="section-more" @click="manageContacts">
          <text>管理</text>
          <u-icon name="arrow-right" color="#999" size="16"></u-icon>
        </view>
      </view>
      <view class="contact-list">
        <view class="contact-item" v-for="(item, index) in emergencyContacts" :key="index" @click="callContact(item)">
          <view class="contact-avatar">
            <image :src="item.avatar" mode="aspectFill"></image>
          </view>
          <view class="contact-info">
            <view class="contact-name">{{ item.name }}</view>
            <view class="contact-relation">{{ item.relation }}</view>
          </view>
          <view class="contact-phone">
            <u-icon name="phone" color="#FF6B6B" size="28"></u-icon>
          </view>
        </view>
      </view>
    </view>

    <!-- 功能列表 -->
    <view class="function-section">
      <view class="function-group" v-for="(group, groupIndex) in functionGroups" :key="groupIndex">
        <view class="group-title">{{ group.title }}</view>
        <view class="function-list">
          <view class="function-item" v-for="(item, index) in group.items" :key="index" @click="navigateToFunction(item)">
            <view class="function-icon" :style="{ backgroundColor: item.bgColor }">
              <u-icon :name="item.icon" :color="item.color" size="28"></u-icon>
            </view>
            <view class="function-name">{{ item.name }}</view>
            <u-icon name="arrow-right" color="#999" size="24"></u-icon>
          </view>
        </view>
      </view>
    </view>

    <!-- 权益保障 -->
    <view class="function-section">
      <view class="group-title">权益保障</view>
      <view class="function-list">
        <view class="function-item" v-for="(item, index) in rightsProtection" :key="index" @click="navigateToFunction(item)">
          <view class="function-icon" :style="{ backgroundColor: item.bgColor }">
            <u-icon :name="item.icon" :color="item.color" size="28"></u-icon>
          </view>
          <view class="function-name">{{ item.name }}</view>
          <u-icon name="arrow-right" color="#999" size="24"></u-icon>
        </view>
      </view>
    </view>

    <!-- 设置 -->
    <view class="settings-section">
      <view class="setting-item" v-for="(item, index) in settings" :key="index" @click="handleSetting(item)">
        <view class="setting-icon" :style="{ backgroundColor: item.bgColor }">
          <u-icon :name="item.icon" :color="item.color" size="28"></u-icon>
        </view>
        <view class="setting-name">{{ item.name }}</view>
        <u-switch v-if="item.type === 'switch'" v-model="item.value"></u-switch>
        <u-icon v-else name="arrow-right" color="#999" size="24"></u-icon>
      </view>
    </view>

    <!-- 退出登录 -->
    <view class="logout-btn" @click="confirmLogout">
      <u-icon name="arrow-left" color="#FF6B6B" size="28"></u-icon>
      <text>退出登录</text>
    </view>
  </view>
</template>

<script>
var vk = uni.vk;

export default {
  data() {
    return {
      myServices: [
        {
          id: 1,
          name: '家政服务',
          icon: 'home',
          color: '#fff',
          bgColor: '#007AFF',
          count: 2,
          path: '/pages/service/housekeeping'
        },
        {
          id: 2,
          name: '助餐服务',
          icon: 'heart',
          color: '#fff',
          bgColor: '#34C759',
          count: 5,
          path: '/pages/service/meal'
        },
        {
          id: 3,
          name: '健康监测',
          icon: 'heart-fill',
          color: '#fff',
          bgColor: '#FF9500',
          count: 0,
          path: '/pages/health/health'
        },
        {
          id: 4,
          name: '活动报名',
          icon: 'star',
          color: '#fff',
          bgColor: '#FF6B6B',
          count: 1,
          path: '/pages/activity/activity'
        }
      ],
      // 权益保障功能组
      rightsProtection: [
        {
          id: 1,
          name: '法律咨询',
          icon: 'account',
          color: '#fff',
          bgColor: '#007AFF',
          path: '/pages/legal/legal-consultation'
        },
        {
          id: 2,
          name: '政策解读',
          icon: 'file-text',
          color: '#fff',
          bgColor: '#34C759',
          path: '/pages/legal/policy-interpretation'
        }
      ],
      healthData: {
        bloodPressure: '120/80',
        bloodSugar: '5.6',
        heartRate: '72',
        weight: '65kg'
      },
      emergencyContacts: [
        {
          id: 1,
          name: '张小明',
          relation: '儿子',
          phone: '13812345678',
          avatar: '/static/ava1.webp'
        },
        {
          id: 2,
          name: '张小红',
          relation: '女儿',
          phone: '13987654321',
          avatar: '/static/avatar2.jpg'
        }
      ],
      functionGroups: [
        {
          title: '我的服务',
          items: [
            {
              id: 1,
              name: '服务订单',
              icon: 'list',
              color: '#fff',
              bgColor: '#007AFF',
              path: '/pages/user/orders'
            },
            {
              id: 2,
              name: '用药提醒',
              icon: 'clock',
              color: '#fff',
              bgColor: '#34C759',
              path: '/pages/health/medication'
            },
            {
              id: 3,
              name: '健康记录',
              icon: 'file-text',
              color: '#fff',
              bgColor: '#FF9500',
              path: '/pages/health/health'
            },
            {
              id: 4,
              name: '活动记录',
              icon: 'star',
              color: '#fff',
              bgColor: '#FF6B6B',
              path: '/pages/activity/activity'
            }
          ]
        },
        {
          title: '帮助与支持',
          items: [
            {
              id: 5,
              name: '使用指南',
              icon: 'question-circle',
              color: '#fff',
              bgColor: '#007AFF',
              path: '/pages/user/guide'
            },
            {
              id: 6,
              name: '意见反馈',
              icon: 'chat',
              color: '#fff',
              bgColor: '#34C759',
              path: '/pages/user/feedback'
            },
            {
              id: 7,
              name: '客服中心',
              icon: 'kefu-ermai',
              color: '#fff',
              bgColor: '#FF9500',
              path: '/pages/user/service'
            },
            {
              id: 8,
              name: '关于我们',
              icon: 'info-circle',
              color: '#fff',
              bgColor: '#FF6B6B',
              path: '/pages/user/about'
            }
          ]
        }
      ],
      settings: [
        {
          id: 1,
          name: '消息通知',
          icon: 'bell',
          color: '#fff',
          bgColor: '#007AFF',
          type: 'switch',
          value: true
        },
        {
          id: 2,
          name: '语音播报',
          icon: 'volume',
          color: '#fff',
          bgColor: '#34C759',
          type: 'switch',
          value: true
        },
        {
          id: 3,
          name: '字体大小',
          icon: 'setting',
          color: '#fff',
          bgColor: '#FF9500',
          type: 'page',
          path: '/pages/user/font-size'
        },
        {
          id: 4,
          name: '亲属通知',
          icon: 'bell',
          color: '#fff',
          bgColor: '#007AFF',
          type: 'page',
          path: '/pages/user/notification-settings'
        },
        {
          id: 5,
          name: '隐私设置',
          icon: 'lock',
          color: '#fff',
          bgColor: '#FF6B6B',
          type: 'page',
          path: '/pages/user/privacy'
        }
      ]
    };
  },
  onLoad() {
    this.loadUserData();
  },
  methods: {
    loadUserData() {
      // 加载用户数据
      console.log('加载用户数据');
    },
    editProfile() {
      uni.navigateTo({
        url: '/pages/user/profile'
      });
    },
    navigateToService(service) {
      uni.navigateTo({
        url: service.path
      });
    },
    viewAllServices() {
      uni.navigateTo({
        url: '/pages/user/services'
      });
    },
    viewHealthRecords() {
      uni.navigateTo({
        url: '/pages/health/health'
      });
    },
    callContact(contact) {
      uni.makePhoneCall({
        phoneNumber: contact.phone
      });
    },
    manageContacts() {
      uni.navigateTo({
        url: '/pages/user/contacts'
      });
    },
    navigateToFunction(func) {
      uni.navigateTo({
        url: func.path
      });
    },
    handleSetting(setting) {
      if (setting.type === 'page') {
        uni.navigateTo({
          url: setting.path
        });
      }
    },
    confirmLogout() {
      uni.showModal({
        title: '提示',
        content: '确定要退出登录吗？',
        confirmText: '确定',
        cancelText: '取消',
        success: (res) => {
          if (res.confirm) {
            this.logout();
          }
        }
      });
    },
    logout() {
      // 清除用户信息
      uni.removeStorageSync('userInfo');
      
      // 跳转到登录页
      uni.reLaunch({
        url: '/pages/login/login'
      });
      
      uni.showToast({
        title: '已退出登录',
        icon: 'success'
      });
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

.user-section {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  
  .user-info {
    display: flex;
    align-items: center;
    
    .avatar {
      width: 120rpx;
      height: 120rpx;
      border-radius: 50%;
      margin-right: 20rpx;
    }
    
    .info {
      flex: 1;
      
      .name {
        font-size: 36rpx;
        color: #333;
        font-weight: bold;
        margin-bottom: 8rpx;
      }
      
      .id {
        font-size: 28rpx;
        color: #666;
        margin-bottom: 8rpx;
      }
      
      .member {
        font-size: 26rpx;
        color: #999;
      }
    }
    
    .edit-btn {
      padding: 10rpx;
    }
  }
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
  
  .section-title {
    font-size: 36rpx;
    font-weight: bold;
    color: #333;
  }
  
  .section-more {
    display: flex;
    align-items: center;
    color: #999;
    font-size: 28rpx;
  }
}

.service-section {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  
  .service-grid {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    
    .service-item {
      width: 23%;
      display: flex;
      flex-direction: column;
      align-items: center;
      position: relative;
      
      .service-icon {
        width: 80rpx;
        height: 80rpx;
        border-radius: 50%;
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
      
      .service-count {
        position: absolute;
        top: -6rpx;
        right: 10rpx;
        min-width: 32rpx;
        height: 32rpx;
        line-height: 32rpx;
        text-align: center;
        background-color: #FF6B6B;
        color: #fff;
        font-size: 22rpx;
        border-radius: 16rpx;
      }
    }
  }
}

.health-section {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  
  .health-card {
    display: flex;
    justify-content: space-between;
    
    .health-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      
      .health-label {
        font-size: 26rpx;
        color: #666;
        margin-bottom: 8rpx;
      }
      
      .health-value {
        font-size: 32rpx;
        color: #333;
        font-weight: bold;
      }
    }
  }
}

.emergency-section {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  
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
          color: #333;
          margin-bottom: 6rpx;
        }
        
        .contact-relation {
          font-size: 26rpx;
          color: #999;
        }
      }
      
      .contact-phone {
        padding: 10rpx;
      }
    }
  }
}

.function-section {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  
  .function-group {
    margin-bottom: 30rpx;
    
    &:last-child {
      margin-bottom: 0;
    }
    
    .group-title {
      font-size: 32rpx;
      color: #333;
      font-weight: bold;
      margin-bottom: 20rpx;
    }
    
    .function-list {
      .function-item {
        display: flex;
        align-items: center;
        padding: 20rpx 0;
        border-bottom: 1rpx solid #f0f0f0;
        
        &:last-child {
          border-bottom: none;
        }
        
        .function-icon {
          width: 60rpx;
          height: 60rpx;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 20rpx;
        }
        
        .function-name {
          flex: 1;
          font-size: 30rpx;
          color: #333;
        }
      }
    }
  }
}

.settings-section {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  
  .setting-item {
    display: flex;
    align-items: center;
    padding: 20rpx 0;
    border-bottom: 1rpx solid #f0f0f0;
    
    &:last-child {
      border-bottom: none;
    }
    
    .setting-icon {
      width: 60rpx;
      height: 60rpx;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 20rpx;
    }
    
    .setting-name {
      flex: 1;
      font-size: 30rpx;
      color: #333;
    }
  }
}

.logout-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 80rpx;
  background-color: #fff;
  border-radius: 20rpx;
  margin-bottom: 40rpx;
  color: #FF6B6B;
  font-size: 32rpx;
  
  text {
    margin-left: 10rpx;
  }
}
</style>