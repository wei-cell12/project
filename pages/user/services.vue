<template>
  <view class="container">
    <u-navbar title="我的服务" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="services-content">
      <view class="service-tabs">
        <u-tabs :list="tabs" :current="currentTab" @change="changeTab" :is-scroll="false" active-color="#007AFF"></u-tabs>
      </view>
      
      <view class="service-list">
        <view v-if="currentTab === 0" class="tab-content">
          <view v-for="(item, index) in ongoingServices" :key="index" class="service-card">
            <view class="service-header">
              <view class="service-title">{{ item.title }}</view>
              <view class="service-status" :class="getStatusClass(item.status)">{{ item.status }}</view>
            </view>
            <view class="service-info">
              <view class="info-item">
                <u-icon name="clock" size="28" color="#666"></u-icon>
                <text class="info-text">{{ item.time }}</text>
              </view>
              <view class="info-item">
                <u-icon name="map-pin" size="28" color="#666"></u-icon>
                <text class="info-text">{{ item.address }}</text>
              </view>
            </view>
            <view class="service-footer">
              <u-button size="mini" type="primary" @click="viewDetail(item)">查看详情</u-button>
              <u-button size="mini" type="warning" @click="contactService(item)">联系服务人员</u-button>
            </view>
          </view>
        </view>
        
        <view v-if="currentTab === 1" class="tab-content">
          <view v-for="(item, index) in completedServices" :key="index" class="service-card">
            <view class="service-header">
              <view class="service-title">{{ item.title }}</view>
              <view class="service-status completed">已完成</view>
            </view>
            <view class="service-info">
              <view class="info-item">
                <u-icon name="clock" size="28" color="#666"></u-icon>
                <text class="info-text">{{ item.time }}</text>
              </view>
              <view class="info-item">
                <u-icon name="map-pin" size="28" color="#666"></u-icon>
                <text class="info-text">{{ item.address }}</text>
              </view>
            </view>
            <view class="service-footer">
              <u-button size="mini" type="primary" @click="viewDetail(item)">查看详情</u-button>
              <u-button size="mini" type="success" @click="evaluateService(item)">评价服务</u-button>
            </view>
          </view>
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
      tabs: [
        { name: '进行中' },
        { name: '已完成' }
      ],
      currentTab: 0,
      ongoingServices: [
        {
          id: 1,
          title: '家政清洁服务',
          status: '进行中',
          time: '2024-01-15 14:00',
          address: '北京市朝阳区某某街道某某小区3号楼',
          serviceProvider: '王阿姨'
        },
        {
          id: 2,
          title: '营养配餐配送',
          status: '待服务',
          time: '2024-01-16 12:00',
          address: '北京市朝阳区某某街道某某小区3号楼',
          serviceProvider: '营养配餐中心'
        }
      ],
      completedServices: [
        {
          id: 3,
          title: '理发服务',
          status: '已完成',
          time: '2024-01-10 10:00',
          address: '北京市朝阳区某某街道某某小区3号楼',
          serviceProvider: '李师傅'
        },
        {
          id: 4,
          title: '健康体检',
          status: '已完成',
          time: '2024-01-08 09:00',
          address: '北京市朝阳区某某医院',
          serviceProvider: '朝阳医院'
        }
      ]
    };
  },
  methods: {
    changeTab(index) {
      this.currentTab = index;
    },
    getStatusClass(status) {
      switch (status) {
        case '进行中':
          return 'ongoing';
        case '待服务':
          return 'pending';
        default:
          return '';
      }
    },
    viewDetail(item) {
      uni.navigateTo({
        url: `/pages/service/service?id=${item.id}`
      });
    },
    contactService(item) {
      uni.makePhoneCall({
        phoneNumber: '4008888888' // 实际应用中应该是服务人员的电话
      });
    },
    evaluateService(item) {
      uni.navigateTo({
        url: `/pages/user/feedback?id=${item.id}`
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

.services-content {
  padding: 20rpx;
}

.service-tabs {
  background-color: #fff;
  border-radius: 20rpx;
  margin-bottom: 20rpx;
}

.tab-content {
  min-height: 400rpx;
}

.service-card {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
}

.service-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
}

.service-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.service-status {
  font-size: 28rpx;
  padding: 8rpx 16rpx;
  border-radius: 20rpx;
  
  &.ongoing {
    color: #007AFF;
    background-color: rgba(0, 122, 255, 0.1);
  }
  
  &.pending {
    color: #FF9500;
    background-color: rgba(255, 149, 0, 0.1);
  }
  
  &.completed {
    color: #34C759;
    background-color: rgba(52, 199, 89, 0.1);
  }
}

.service-info {
  margin-bottom: 20rpx;
}

.info-item {
  display: flex;
  align-items: center;
  margin-bottom: 10rpx;
  
  .info-text {
    margin-left: 10rpx;
    font-size: 28rpx;
    color: #666;
  }
}

.service-footer {
  display: flex;
  justify-content: flex-end;
  
  .u-button {
    margin-left: 20rpx;
  }
}
</style>