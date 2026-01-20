<template>
  <view class="container">
    <u-navbar title="问诊服务" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="consultation-content">
      <view class="quick-actions">
        <view class="action-title">快速问诊</view>
        <view class="action-cards">
          <view class="action-card" @click="startConsultation('text')">
            <view class="card-icon">
              <u-icon name="chat" color="#4A90E2" size="60"></u-icon>
            </view>
            <view class="card-title">图文问诊</view>
            <view class="card-desc">通过文字和图片咨询医生</view>
          </view>
          
          <view class="action-card" @click="startConsultation('voice')">
            <view class="card-icon">
              <u-icon name="volume" color="#4CD964" size="60"></u-icon>
            </view>
            <view class="card-title">语音问诊</view>
            <view class="card-desc">通过语音与医生交流</view>
          </view>
          
          <view class="action-card" @click="startConsultation('video')">
            <view class="card-icon">
              <u-icon name="camera" color="#FF9500" size="60"></u-icon>
            </view>
            <view class="card-title">视频问诊</view>
            <view class="card-desc">面对面与医生沟通</view>
          </view>
          
          <view class="action-card" @click="startConsultation('specialist')">
            <view class="card-icon">
              <u-icon name="star" color="#FF3B30" size="60"></u-icon>
            </view>
            <view class="card-title">专家问诊</view>
            <view class="card-desc">三甲医院专家一对一</view>
          </view>
        </view>
      </view>
      
      <view class="department-section">
        <view class="section-header">
          <text class="section-title">按科室选择</text>
          <text class="section-action" @click="viewAllDepartments">查看全部</text>
        </view>
        
        <view class="department-grid">
          <view 
            v-for="(dept, index) in departments" 
            :key="index" 
            class="department-item"
            @click="selectDepartment(dept)"
          >
            <view class="dept-icon">
              <u-icon :name="dept.icon" :color="dept.color" size="48"></u-icon>
            </view>
            <text class="dept-name">{{ dept.name }}</text>
          </view>
        </view>
      </view>
      
      <view class="doctor-section">
        <view class="section-header">
          <text class="section-title">推荐医生</text>
          <text class="section-action" @click="viewAllDoctors">查看全部</text>
        </view>
        
        <view class="doctor-list">
          <view 
            v-for="(doctor, index) in doctorList" 
            :key="index" 
            class="doctor-item"
            @click="viewDoctor(doctor)"
          >
            <image class="doctor-avatar" :src="doctor.avatar" mode="aspectFill"></image>
            <view class="doctor-info">
              <view class="doctor-name">{{ doctor.name }}</view>
              <view class="doctor-title">{{ doctor.title }}</view>
              <view class="doctor-hospital">{{ doctor.hospital }}</view>
              <view class="doctor-tags">
                <text 
                  v-for="(tag, tagIndex) in doctor.tags" 
                  :key="tagIndex" 
                  class="doctor-tag"
                >
                  {{ tag }}
                </text>
              </view>
              <view class="doctor-stats">
                <text class="stat-item">问诊量 {{ doctor.consultations }}</text>
                <text class="stat-item">好评率 {{ doctor.rating }}%</text>
              </view>
            </view>
            <view class="doctor-price">
              <text class="price-value">¥{{ doctor.price }}</text>
              <text class="price-unit">/次</text>
            </view>
          </view>
        </view>
      </view>
      
      <view class="history-section">
        <view class="section-header">
          <text class="section-title">问诊记录</text>
          <text class="section-action" @click="viewAllHistory">查看全部</text>
        </view>
        
        <view class="history-list">
          <view 
            v-for="(record, index) in consultationHistory" 
            :key="index" 
            class="history-item"
            @click="viewRecord(record)"
          >
            <view class="history-icon">
              <u-icon :name="record.typeIcon" :color="record.typeColor" size="40"></u-icon>
            </view>
            <view class="history-info">
              <view class="history-doctor">{{ record.doctor }}</view>
              <view class="history-desc">{{ record.desc }}</view>
              <view class="history-date">{{ record.date }}</view>
            </view>
            <view class="history-status">
              <text :class="record.statusClass">{{ record.statusText }}</text>
            </view>
          </view>
        </view>
        
        <view class="no-more" v-if="consultationHistory.length === 0">
          <text>暂无问诊记录</text>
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
      navbarStyle: {
        background: 'linear-gradient(to right, #4A90E2, #7B68EE)'
      },
      departments: [
        {
          name: '内科',
          icon: 'heart',
          color: '#FF3B30'
        },
        {
          name: '外科',
          icon: 'cut',
          color: '#4A90E2'
        },
        {
          name: '骨科',
          icon: 'account',
          color: '#4CD964'
        },
        {
          name: '妇科',
          icon: 'woman',
          color: '#FF9500'
        },
        {
          name: '儿科',
          icon: 'baby',
          color: '#5856D6'
        },
        {
          name: '眼科',
          icon: 'eye',
          color: '#007AFF'
        },
        {
          name: '耳鼻喉科',
          icon: 'volume',
          color: '#34C759'
        },
        {
          name: '皮肤科',
          icon: 'man',
          color: '#FF3B30'
        }
      ],
      doctorList: [
        {
          name: '王医生',
          title: '主任医师',
          hospital: '北京协和医院',
          department: '内科',
          avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
          tags: ['糖尿病', '高血压', '心血管'],
          consultations: 1258,
          rating: 98,
          price: 50
        },
        {
          name: '李医生',
          title: '副主任医师',
          hospital: '北京朝阳医院',
          department: '骨科',
          avatar: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
          tags: ['关节炎', '骨质疏松', '腰腿痛'],
          consultations: 892,
          rating: 96,
          price: 40
        },
        {
          name: '张医生',
          title: '主治医师',
          hospital: '北京友谊医院',
          department: '眼科',
          avatar: 'https://images.unsplash.com/photo-1559839734-49b21256e1b9?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
          tags: ['白内障', '青光眼', '眼底病'],
          consultations: 657,
          rating: 95,
          price: 30
        }
      ],
      consultationHistory: [
        {
          doctor: '王医生',
          type: 'text',
          typeIcon: 'chat',
          typeColor: '#4A90E2',
          desc: '咨询高血压用药问题',
          date: '2024-01-05 14:30',
          status: 'completed',
          statusText: '已完成',
          statusClass: 'status-completed'
        },
        {
          doctor: '李医生',
          type: 'voice',
          typeIcon: 'volume',
          typeColor: '#4CD964',
          desc: '膝关节疼痛咨询',
          date: '2023-12-28 10:15',
          status: 'completed',
          statusText: '已完成',
          statusClass: 'status-completed'
        },
        {
          doctor: '张医生',
          type: 'video',
          typeIcon: 'camera',
          typeColor: '#FF9500',
          desc: '视力模糊问题咨询',
          date: '2023-12-20 16:45',
          status: 'ongoing',
          statusText: '进行中',
          statusClass: 'status-ongoing'
        }
      ]
    };
  },
  methods: {
    startConsultation(type) {
      const typeNames = {
        text: '图文问诊',
        voice: '语音问诊',
        video: '视频问诊',
        specialist: '专家问诊'
      };
      
      uni.navigateTo({
        url: `/pages/health/consultation?type=${type}`
      });
    },
    selectDepartment(dept) {
      uni.navigateTo({
        url: `/pages/health/department-doctors?name=${dept.name}`
      });
    },
    viewAllDepartments() {
      uni.navigateTo({
        url: '/pages/health/departments'
      });
    },
    viewDoctor(doctor) {
      uni.navigateTo({
        url: `/pages/health/doctor-detail?id=${doctor.id}`
      });
    },
    viewAllDoctors() {
      uni.navigateTo({
        url: '/pages/health/doctors'
      });
    },
    viewRecord(record) {
      uni.navigateTo({
        url: `/pages/health/consultation-detail?id=${record.id}`
      });
    },
    viewAllHistory() {
      uni.navigateTo({
        url: '/pages/health/consultation-history'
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

.consultation-content {
  padding: 40rpx 60rpx;
}

.quick-actions {
  margin-bottom: 40rpx;
}

.action-title {
  font-size: 32rpx;
  color: #333;
  font-weight: bold;
  margin-bottom: 30rpx;
}

.action-cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20rpx;
}

.action-card {
  background-color: #fff;
  border-radius: 16rpx;
  padding: 40rpx 20rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.card-icon {
  margin-bottom: 20rpx;
}

.card-title {
  font-size: 30rpx;
  color: #333;
  font-weight: bold;
  margin-bottom: 10rpx;
}

.card-desc {
  font-size: 24rpx;
  color: #666;
  text-align: center;
}

.department-section {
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

.department-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 30rpx;
}

.department-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.dept-icon {
  width: 100rpx;
  height: 100rpx;
  border-radius: 50rpx;
  background-color: #f8f8f8;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16rpx;
}

.dept-name {
  font-size: 26rpx;
  color: #333;
  text-align: center;
}

.doctor-section {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 40rpx;
  margin-bottom: 40rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.doctor-list {
  display: flex;
  flex-direction: column;
  gap: 30rpx;
}

.doctor-item {
  display: flex;
  align-items: flex-start;
}

.doctor-avatar {
  width: 100rpx;
  height: 100rpx;
  border-radius: 50rpx;
  margin-right: 30rpx;
}

.doctor-info {
  flex: 1;
}

.doctor-name {
  font-size: 32rpx;
  color: #333;
  font-weight: bold;
  margin-bottom: 8rpx;
}

.doctor-title {
  font-size: 26rpx;
  color: #666;
  margin-bottom: 6rpx;
}

.doctor-hospital {
  font-size: 24rpx;
  color: #999;
  margin-bottom: 16rpx;
}

.doctor-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 12rpx;
  margin-bottom: 16rpx;
}

.doctor-tag {
  font-size: 22rpx;
  color: #4A90E2;
  background-color: #f0f8ff;
  padding: 6rpx 16rpx;
  border-radius: 20rpx;
}

.doctor-stats {
  display: flex;
  gap: 30rpx;
}

.stat-item {
  font-size: 24rpx;
  color: #666;
}

.doctor-price {
  display: flex;
  align-items: baseline;
}

.price-value {
  font-size: 36rpx;
  color: #FF3B30;
  font-weight: bold;
}

.price-unit {
  font-size: 24rpx;
  color: #999;
}

.history-section {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 40rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.history-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.history-item {
  display: flex;
  align-items: center;
  padding: 30rpx;
  border-radius: 16rpx;
  background-color: #f8f8f8;
}

.history-icon {
  margin-right: 30rpx;
}

.history-info {
  flex: 1;
}

.history-doctor {
  font-size: 30rpx;
  color: #333;
  font-weight: bold;
  margin-bottom: 8rpx;
}

.history-desc {
  font-size: 26rpx;
  color: #666;
  margin-bottom: 6rpx;
}

.history-date {
  font-size: 24rpx;
  color: #999;
}

.history-status {
  font-size: 26rpx;
}

.status-completed {
  color: #4CD964;
}

.status-ongoing {
  color: #FF9500;
}

.no-more {
  text-align: center;
  padding: 40rpx 0;
  color: #999;
  font-size: 28rpx;
}
</style>