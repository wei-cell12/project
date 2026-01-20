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

    <!-- 紧急联系人 -->
    <view class="contacts-section">
      <view class="section-header">
        <view class="section-title">紧急联系人</view>
        <view class="section-more" @click="manageContacts">
          <text>管理</text>
          <u-icon name="arrow-right" color="#999" size="16"></u-icon>
        </view>
      </view>
      <view class="contacts-list">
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

    <!-- 紧急情况记录 -->
    <view class="emergency-records">
      <view class="section-header">
        <view class="section-title">紧急情况记录</view>
        <view class="section-more" @click="viewAllRecords">
          <text>查看全部</text>
          <u-icon name="arrow-right" color="#999" size="16"></u-icon>
        </view>
      </view>
      <view class="records-list">
        <view class="record-item" v-for="(item, index) in emergencyRecords" :key="index">
          <view class="record-time">{{ item.time }}</view>
          <view class="record-content">
            <view class="record-type" :class="item.type">{{ item.typeText }}</view>
            <view class="record-desc">{{ item.description }}</view>
          </view>
        </view>
      </view>
    </view>

    <!-- 紧急医疗信息 -->
    <view class="medical-info">
      <view class="section-header">
        <view class="section-title">紧急医疗信息</view>
        <view class="section-more" @click="editMedicalInfo">
          <text>编辑</text>
          <u-icon name="arrow-right" color="#999" size="16"></u-icon>
        </view>
      </view>
      <view class="info-card">
        <view class="info-item">
          <view class="info-label">血型</view>
          <view class="info-value">{{ medicalInfo.bloodType }}</view>
        </view>
        <view class="info-item">
          <view class="info-label">过敏史</view>
          <view class="info-value">{{ medicalInfo.allergies }}</view>
        </view>
        <view class="info-item">
          <view class="info-label">慢性病</view>
          <view class="info-value">{{ medicalInfo.chronicDiseases }}</view>
        </view>
        <view class="info-item">
          <view class="info-label">常用药物</view>
          <view class="info-value">{{ medicalInfo.medications }}</view>
        </view>
      </view>
    </view>

    <!-- 紧急服务 -->
    <view class="emergency-services">
      <view class="section-header">
        <view class="section-title">紧急服务</view>
      </view>
      <view class="services-grid">
        <view class="service-item" v-for="(item, index) in emergencyServices" :key="index" @click="callService(item)">
          <view class="service-icon" :style="{ backgroundColor: item.bgColor }">
            <u-icon :name="item.icon" :color="item.color" size="32"></u-icon>
          </view>
          <view class="service-name">{{ item.name }}</view>
          <view class="service-number">{{ item.number }}</view>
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
      emergencyContacts: [
        {
          id: 1,
          name: '张小明',
          relation: '儿子',
          phone: '13812345678',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
        },
        {
          id: 2,
          name: '张小红',
          relation: '女儿',
          phone: '13987654321',
          avatar: 'https://images.unsplash.com/photo-1494790108755-2616b332c1ca?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
        },
        {
          id: 3,
          name: '李医生',
          relation: '家庭医生',
          phone: '13666666666',
          avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
        }
      ],
      emergencyRecords: [
        {
          id: 1,
          time: '2023-10-15 14:30',
          type: 'fall',
          typeText: '跌倒',
          description: '在家中客厅不慎跌倒，已联系家人并检查无大碍'
        },
        {
          id: 2,
          time: '2023-09-22 09:15',
          type: 'medical',
          typeText: '医疗',
          description: '突发胸闷，已联系家庭医生并服用药物'
        },
        {
          id: 3,
          time: '2023-08-10 18:45',
          type: 'other',
          typeText: '其他',
          description: '忘记锁门，请求邻居帮忙查看'
        }
      ],
      medicalInfo: {
        bloodType: 'A型',
        allergies: '青霉素过敏',
        chronicDiseases: '高血压、糖尿病',
        medications: '降压药、二甲双胍'
      },
      emergencyServices: [
        {
          id: 1,
          name: '急救中心',
          number: '120',
          icon: 'ambulance',
          color: '#fff',
          bgColor: '#FF6B6B'
        },
        {
          id: 2,
          name: '火警',
          number: '119',
          icon: 'fire',
          color: '#fff',
          bgColor: '#FF9500'
        },
        {
          id: 3,
          name: '报警',
          number: '110',
          icon: 'police',
          color: '#fff',
          bgColor: '#007AFF'
        },
        {
          id: 4,
          name: '社区服务',
          number: '400-888-8888',
          icon: 'service',
          color: '#fff',
          bgColor: '#34C759'
        }
      ]
    };
  },
  onLoad() {
    this.loadEmergencyData();
  },
  methods: {
    loadEmergencyData() {
      // 加载紧急数据
      console.log('加载紧急数据');
    },
    callEmergency() {
      uni.showModal({
        title: '紧急呼叫',
        content: '是否立即拨打急救电话120并通知紧急联系人？',
        confirmText: '确认',
        cancelText: '取消',
        success: (res) => {
          if (res.confirm) {
            // 拨打急救电话
            uni.makePhoneCall({
              phoneNumber: '120'
            });
            
            // 通知紧急联系人
            this.notifyEmergencyContacts();
            
            // 记录紧急情况
            this.recordEmergency('medical', '触发紧急呼叫');
          }
        }
      });
    },
    callContact(contact) {
      uni.makePhoneCall({
        phoneNumber: contact.phone
      });
    },
    notifyEmergencyContacts() {
      // 通知紧急联系人
      console.log('通知紧急联系人');
      uni.showToast({
        title: '已通知紧急联系人',
        icon: 'success'
      });
    },
    recordEmergency(type, description) {
      // 记录紧急情况
      const record = {
        id: this.emergencyRecords.length + 1,
        time: this.getCurrentTime(),
        type: type,
        typeText: this.getTypeText(type),
        description: description
      };
      
      this.emergencyRecords.unshift(record);
      
      // 保存到本地存储
      uni.setStorageSync('emergencyRecords', this.emergencyRecords);
    },
    getCurrentTime() {
      const now = new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const day = String(now.getDate()).padStart(2, '0');
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      
      return `${year}-${month}-${day} ${hours}:${minutes}`;
    },
    getTypeText(type) {
      const typeMap = {
        'fall': '跌倒',
        'medical': '医疗',
        'other': '其他'
      };
      
      return typeMap[type] || '其他';
    },
    manageContacts() {
      uni.navigateTo({
        url: '/pages/emergency/contacts'
      });
    },
    viewAllRecords() {
      uni.navigateTo({
        url: '/pages/emergency/records'
      });
    },
    editMedicalInfo() {
      uni.navigateTo({
        url: '/pages/emergency/medical-info'
      });
    },
    callService(service) {
      uni.makePhoneCall({
        phoneNumber: service.number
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

.emergency-section {
  display: flex;
  justify-content: center;
  margin-bottom: 40rpx;
  
  .emergency-btn {
    position: relative;
    width: 240rpx;
    height: 240rpx;
    border-radius: 50%;
    background: linear-gradient(135deg, #FF6B6B, #FF5252);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    box-shadow: 0 8rpx 20rpx rgba(255, 107, 107, 0.3);
    
    .pulse-ring {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      border-radius: 50%;
      border: 8rpx solid rgba(255, 107, 107, 0.3);
      animation: pulse 2s infinite;
    }
    
    .emergency-icon {
      margin-bottom: 10rpx;
    }
    
    .emergency-text {
      color: #fff;
      font-size: 32rpx;
      font-weight: bold;
    }
  }
}

@keyframes pulse {
  0% {
    transform: scale(1);
    opacity: 1;
  }
  70% {
    transform: scale(1.2);
    opacity: 0;
  }
  100% {
    transform: scale(1.2);
    opacity: 0;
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

.contacts-section {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  
  .contacts-list {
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

.emergency-records {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  
  .records-list {
    .record-item {
      padding: 20rpx 0;
      border-bottom: 1rpx solid #f0f0f0;
      
      &:last-child {
        border-bottom: none;
      }
      
      .record-time {
        font-size: 26rpx;
        color: #999;
        margin-bottom: 10rpx;
      }
      
      .record-content {
        display: flex;
        align-items: center;
        
        .record-type {
          padding: 6rpx 12rpx;
          border-radius: 8rpx;
          font-size: 24rpx;
          color: #fff;
          margin-right: 16rpx;
          
          &.fall {
            background-color: #FF9500;
          }
          
          &.medical {
            background-color: #FF6B6B;
          }
          
          &.other {
            background-color: #007AFF;
          }
        }
        
        .record-desc {
          flex: 1;
          font-size: 30rpx;
          color: #333;
        }
      }
    }
  }
}

.medical-info {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  
  .info-card {
    .info-item {
      display: flex;
      padding: 16rpx 0;
      border-bottom: 1rpx solid #f0f0f0;
      
      &:last-child {
        border-bottom: none;
      }
      
      .info-label {
        width: 160rpx;
        font-size: 30rpx;
        color: #666;
      }
      
      .info-value {
        flex: 1;
        font-size: 30rpx;
        color: #333;
      }
    }
  }
}

.emergency-services {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  
  .services-grid {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    
    .service-item {
      width: 48%;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 30rpx 20rpx;
      margin-bottom: 20rpx;
      border-radius: 16rpx;
      background-color: #f9f9f9;
      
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
        font-size: 30rpx;
        color: #333;
        margin-bottom: 8rpx;
      }
      
      .service-number {
        font-size: 26rpx;
        color: #666;
      }
    }
  }
}
</style>