<template>
  <view class="container">
    <u-navbar title="用药提醒" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="medication-content">
      <view class="today-summary">
        <view class="summary-title">今日用药</view>
        <view class="summary-info">
          <view class="info-item">
            <text class="info-label">待服用</text>
            <text class="info-value">{{ todayMedications.pending }}</text>
          </view>
          <view class="info-divider"></view>
          <view class="info-item">
            <text class="info-label">已服用</text>
            <text class="info-value">{{ todayMedications.taken }}</text>
          </view>
          <view class="info-divider"></view>
          <view class="info-item">
            <text class="info-label">总计</text>
            <text class="info-value">{{ todayMedications.total }}</text>
          </view>
        </view>
      </view>
      
      <view class="next-medication" v-if="nextMedication">
        <view class="next-title">下次用药</view>
        <view class="next-card">
          <view class="medication-info">
            <view class="medication-name">{{ nextMedication.name }}</view>
            <view class="medication-detail">{{ nextMedication.dosage }} · {{ nextMedication.time }}</view>
          </view>
          <view class="countdown">
            <text class="countdown-text">还有</text>
            <text class="countdown-time">{{ nextMedication.countdown }}</text>
          </view>
        </view>
      </view>
      
      <view class="medication-list">
        <view class="list-header">
          <text class="header-title">今日用药计划</text>
          <text class="header-action" @click="addMedication">添加药品</text>
        </view>
        
        <view class="medication-items">
          <view 
            v-for="(item, index) in medicationList" 
            :key="index" 
            class="medication-item"
            :class="{ completed: item.taken }"
          >
            <view class="item-time">
              <text class="time-text">{{ item.time }}</text>
              <text class="time-period">{{ item.period }}</text>
            </view>
            
            <view class="item-content">
              <view class="medication-basic">
                <view class="medication-name">{{ item.name }}</view>
                <view class="medication-dosage">{{ item.dosage }}</view>
              </view>
              
              <view class="medication-extra">
                <text class="extra-item">{{ item.frequency }}</text>
                <text class="extra-item">{{ item.purpose }}</text>
              </view>
            </view>
            
            <view class="item-action">
              <u-button 
                v-if="!item.taken" 
                size="mini" 
                type="primary" 
                @click="takeMedication(index)"
                :custom-style="actionButtonStyle"
              >
                服用
              </u-button>
              <view v-else class="taken-status">
                <u-icon name="checkmark-circle-fill" color="#4CD964" size="40"></u-icon>
                <text>已服用</text>
              </view>
            </view>
          </view>
        </view>
      </view>
      
      <view class="bottom-actions">
        <u-button 
          type="default" 
          @click="viewHistory" 
          :custom-style="secondaryButtonStyle"
        >
          用药记录
        </u-button>
        <u-button 
          type="primary" 
          @click="buyMedication" 
          :custom-style="primaryButtonStyle"
        >
          购买药品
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
      actionButtonStyle: {
        borderRadius: '30rpx',
        fontSize: '26rpx'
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
      todayMedications: {
        pending: 3,
        taken: 2,
        total: 5
      },
      nextMedication: {
        name: '阿司匹林肠溶片',
        dosage: '1片',
        time: '14:00 午餐后',
        countdown: '2小时30分钟'
      },
      medicationList: [
        {
          time: '08:00',
          period: '早餐后',
          name: '二甲双胍片',
          dosage: '1片',
          frequency: '每日2次',
          purpose: '降血糖',
          taken: true
        },
        {
          time: '08:00',
          period: '早餐后',
          name: '维生素B族',
          dosage: '2片',
          frequency: '每日1次',
          purpose: '营养补充',
          taken: true
        },
        {
          time: '14:00',
          period: '午餐后',
          name: '阿司匹林肠溶片',
          dosage: '1片',
          frequency: '每日1次',
          purpose: '预防血栓',
          taken: false
        },
        {
          time: '18:00',
          period: '晚餐前',
          name: '格列美脲片',
          dosage: '1片',
          frequency: '每日1次',
          purpose: '降血糖',
          taken: false
        },
        {
          time: '21:00',
          period: '睡前',
          name: '氨氯地平片',
          dosage: '1片',
          frequency: '每日1次',
          purpose: '降血压',
          taken: false
        }
      ]
    };
  },
  onLoad() {
    // 计算下次用药倒计时
    this.calculateCountdown();
    
    // 每分钟更新一次倒计时
    this.countdownTimer = setInterval(() => {
      this.calculateCountdown();
    }, 60000);
  },
  onUnload() {
    // 清除定时器
    if (this.countdownTimer) {
      clearInterval(this.countdownTimer);
    }
  },
  methods: {
    calculateCountdown() {
      const now = new Date();
      const nextMedicationItem = this.medicationList.find(item => !item.taken);
      
      if (nextMedicationItem) {
        const [hours, minutes] = nextMedicationItem.time.split(':').map(Number);
        const medicationTime = new Date();
        medicationTime.setHours(hours, minutes, 0, 0);
        
        // 如果时间已过，设置为明天
        if (medicationTime <= now) {
          medicationTime.setDate(medicationTime.getDate() + 1);
        }
        
        const diff = medicationTime - now;
        const diffHours = Math.floor(diff / (1000 * 60 * 60));
        const diffMinutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        
        this.nextMedication = {
          name: nextMedicationItem.name,
          dosage: nextMedicationItem.dosage,
          time: `${nextMedicationItem.time} ${nextMedicationItem.period}`,
          countdown: `${diffHours}小时${diffMinutes}分钟`
        };
      } else {
        this.nextMedication = null;
      }
      
      // 更新统计
      const taken = this.medicationList.filter(item => item.taken).length;
      const total = this.medicationList.length;
      
      this.todayMedications = {
        pending: total - taken,
        taken: taken,
        total: total
      };
    },
    takeMedication(index) {
      uni.showModal({
        title: '确认服用',
        content: `您已服用${this.medicationList[index].name}了吗？`,
        success: (res) => {
          if (res.confirm) {
            this.medicationList[index].taken = true;
            this.calculateCountdown();
            
            uni.showToast({
              title: '已记录',
              icon: 'success'
            });
          }
        }
      });
    },
    addMedication() {
      uni.navigateTo({
        url: '/pages/health/add-medication'
      });
    },
    viewHistory() {
      uni.navigateTo({
        url: '/pages/health/medication-history'
      });
    },
    buyMedication() {
      uni.navigateTo({
        url: '/pages/health/medication-store'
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

.medication-content {
  padding: 40rpx 60rpx;
}

.today-summary {
  background: linear-gradient(135deg, #4A90E2, #7B68EE);
  border-radius: 20rpx;
  padding: 40rpx;
  margin-bottom: 30rpx;
  color: #fff;
}

.summary-title {
  font-size: 32rpx;
  font-weight: bold;
  margin-bottom: 30rpx;
}

.summary-info {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.info-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
}

.info-label {
  font-size: 26rpx;
  opacity: 0.8;
  margin-bottom: 10rpx;
}

.info-value {
  font-size: 40rpx;
  font-weight: bold;
}

.info-divider {
  width: 2rpx;
  height: 60rpx;
  background-color: rgba(255, 255, 255, 0.3);
}

.next-medication {
  margin-bottom: 30rpx;
}

.next-title {
  font-size: 30rpx;
  color: #333;
  font-weight: bold;
  margin-bottom: 20rpx;
}

.next-card {
  background-color: #fff;
  border-radius: 16rpx;
  padding: 30rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.medication-info {
  flex: 1;
}

.medication-name {
  font-size: 32rpx;
  color: #333;
  font-weight: bold;
  margin-bottom: 10rpx;
}

.medication-detail {
  font-size: 26rpx;
  color: #666;
}

.countdown {
  text-align: center;
}

.countdown-text {
  display: block;
  font-size: 24rpx;
  color: #999;
  margin-bottom: 8rpx;
}

.countdown-time {
  display: block;
  font-size: 28rpx;
  color: #4A90E2;
  font-weight: bold;
}

.medication-list {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 40rpx;
  margin-bottom: 40rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.list-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 30rpx;
}

.header-title {
  font-size: 32rpx;
  color: #333;
  font-weight: bold;
}

.header-action {
  font-size: 28rpx;
  color: #4A90E2;
}

.medication-items {
  display: flex;
  flex-direction: column;
  gap: 30rpx;
}

.medication-item {
  display: flex;
  align-items: center;
  padding: 30rpx;
  border-radius: 16rpx;
  background-color: #f8f8f8;
  
  &.completed {
    opacity: 0.6;
    background-color: #f0f9f0;
  }
}

.item-time {
  width: 120rpx;
  text-align: center;
  margin-right: 30rpx;
}

.time-text {
  display: block;
  font-size: 28rpx;
  color: #333;
  font-weight: bold;
}

.time-period {
  display: block;
  font-size: 22rpx;
  color: #666;
  margin-top: 6rpx;
}

.item-content {
  flex: 1;
}

.medication-basic {
  margin-bottom: 10rpx;
}

.medication-name {
  font-size: 30rpx;
  color: #333;
  font-weight: bold;
  margin-bottom: 6rpx;
}

.medication-dosage {
  font-size: 26rpx;
  color: #666;
}

.medication-extra {
  display: flex;
  flex-wrap: wrap;
  gap: 20rpx;
}

.extra-item {
  font-size: 24rpx;
  color: #999;
  background-color: #f0f0f0;
  padding: 6rpx 16rpx;
  border-radius: 20rpx;
}

.item-action {
  width: 120rpx;
  display: flex;
  justify-content: center;
}

.taken-status {
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: 22rpx;
  color: #4CD964;
}

.bottom-actions {
  display: flex;
  gap: 30rpx;
}

.bottom-actions .u-button {
  flex: 1;
}
</style>