<template>
  <view class="container">
    <u-navbar title="服务订单" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="orders-content">
      <view class="order-tabs">
        <u-tabs :list="tabs" :current="currentTab" @change="changeTab" :is-scroll="false" active-color="#007AFF"></u-tabs>
      </view>
      
      <view class="order-list">
        <view v-if="currentTab === 0" class="tab-content">
          <view v-for="(order, index) in pendingOrders" :key="index" class="order-card">
            <view class="order-header">
              <view class="order-title">{{ order.title }}</view>
              <view class="order-status pending">待处理</view>
            </view>
            <view class="order-info">
              <view class="info-item">
                <u-icon name="clock" size="28" color="#666"></u-icon>
                <text class="info-text">下单时间: {{ order.orderTime }}</text>
              </view>
              <view class="info-item">
                <u-icon name="calendar" size="28" color="#666"></u-icon>
                <text class="info-text">服务时间: {{ order.serviceTime }}</text>
              </view>
              <view class="info-item">
                <u-icon name="rmb" size="28" color="#666"></u-icon>
                <text class="info-text">订单金额: ¥{{ order.price }}</text>
              </view>
            </view>
            <view class="order-footer">
              <u-button size="mini" type="warning" @click="cancelOrder(order)">取消订单</u-button>
              <u-button size="mini" type="primary" @click="viewDetail(order)">查看详情</u-button>
            </view>
          </view>
        </view>
        
        <view v-if="currentTab === 1" class="tab-content">
          <view v-for="(order, index) in processingOrders" :key="index" class="order-card">
            <view class="order-header">
              <view class="order-title">{{ order.title }}</view>
              <view class="order-status processing">进行中</view>
            </view>
            <view class="order-info">
              <view class="info-item">
                <u-icon name="clock" size="28" color="#666"></u-icon>
                <text class="info-text">下单时间: {{ order.orderTime }}</text>
              </view>
              <view class="info-item">
                <u-icon name="calendar" size="28" color="#666"></u-icon>
                <text class="info-text">服务时间: {{ order.serviceTime }}</text>
              </view>
              <view class="info-item">
                <u-icon name="account" size="28" color="#666"></u-icon>
                <text class="info-text">服务人员: {{ order.provider }}</text>
              </view>
            </view>
            <view class="order-footer">
              <u-button size="mini" type="primary" @click="contactProvider(order)">联系服务人员</u-button>
              <u-button size="mini" type="success" @click="confirmService(order)">确认服务</u-button>
            </view>
          </view>
        </view>
        
        <view v-if="currentTab === 2" class="tab-content">
          <view v-for="(order, index) in completedOrders" :key="index" class="order-card">
            <view class="order-header">
              <view class="order-title">{{ order.title }}</view>
              <view class="order-status completed">已完成</view>
            </view>
            <view class="order-info">
              <view class="info-item">
                <u-icon name="clock" size="28" color="#666"></u-icon>
                <text class="info-text">下单时间: {{ order.orderTime }}</text>
              </view>
              <view class="info-item">
                <u-icon name="calendar" size="28" color="#666"></u-icon>
                <text class="info-text">完成时间: {{ order.completeTime }}</text>
              </view>
              <view class="info-item">
                <u-icon name="rmb" size="28" color="#666"></u-icon>
                <text class="info-text">订单金额: ¥{{ order.price }}</text>
              </view>
            </view>
            <view class="order-footer">
              <u-button size="mini" type="primary" @click="viewDetail(order)">查看详情</u-button>
              <u-button size="mini" type="warning" @click="evaluateOrder(order)">评价订单</u-button>
              <u-button size="mini" type="success" @click="reorder(order)">再次下单</u-button>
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
        { name: '待处理' },
        { name: '进行中' },
        { name: '已完成' }
      ],
      currentTab: 0,
      pendingOrders: [
        {
          id: 1,
          title: '家政清洁服务',
          orderTime: '2024-01-15 10:30',
          serviceTime: '2024-01-16 14:00',
          price: '80.00',
          status: 'pending'
        },
        {
          id: 2,
          title: '营养配餐配送',
          orderTime: '2024-01-14 15:20',
          serviceTime: '2024-01-17 12:00',
          price: '25.00',
          status: 'pending'
        }
      ],
      processingOrders: [
        {
          id: 3,
          title: '理发服务',
          orderTime: '2024-01-13 09:15',
          serviceTime: '2024-01-15 10:00',
          provider: '李师傅',
          status: 'processing'
        }
      ],
      completedOrders: [
        {
          id: 4,
          title: '健康体检',
          orderTime: '2024-01-08 08:30',
          serviceTime: '2024-01-08 09:00',
          completeTime: '2024-01-08 11:30',
          price: '0.00',
          status: 'completed'
        },
        {
          id: 5,
          title: '助浴服务',
          orderTime: '2024-01-05 14:20',
          serviceTime: '2024-01-06 15:00',
          completeTime: '2024-01-06 16:30',
          price: '60.00',
          status: 'completed'
        }
      ]
    };
  },
  methods: {
    changeTab(index) {
      this.currentTab = index;
    },
    viewDetail(order) {
      uni.navigateTo({
        url: `/pages/service/service?id=${order.id}`
      });
    },
    cancelOrder(order) {
      uni.showModal({
        title: '确认取消',
        content: '确定要取消这个订单吗？',
        success: (res) => {
          if (res.confirm) {
            // 从待处理订单中移除
            const index = this.pendingOrders.findIndex(item => item.id === order.id);
            if (index !== -1) {
              this.pendingOrders.splice(index, 1);
            }
            
            uni.showToast({
              title: '订单已取消',
              icon: 'success'
            });
          }
        }
      });
    },
    contactProvider(order) {
      uni.makePhoneCall({
        phoneNumber: '4008888888' // 实际应用中应该是服务人员的电话
      });
    },
    confirmService(order) {
      uni.showModal({
        title: '确认服务',
        content: '确认服务已完成？',
        success: (res) => {
          if (res.confirm) {
            // 从进行中订单中移除
            const index = this.processingOrders.findIndex(item => item.id === order.id);
            if (index !== -1) {
              const item = this.processingOrders[index];
              item.status = 'completed';
              item.completeTime = new Date().toLocaleString();
              this.processingOrders.splice(index, 1);
              this.completedOrders.unshift(item);
            }
            
            uni.showToast({
              title: '服务已确认',
              icon: 'success'
            });
          }
        }
      });
    },
    evaluateOrder(order) {
      uni.navigateTo({
        url: `/pages/user/feedback?id=${order.id}`
      });
    },
    reorder(order) {
      uni.navigateTo({
        url: `/pages/service/service?id=${order.serviceType}`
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

.orders-content {
  padding: 20rpx;
}

.order-tabs {
  background-color: #fff;
  border-radius: 20rpx;
  margin-bottom: 20rpx;
}

.tab-content {
  min-height: 400rpx;
}

.order-card {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
}

.order-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.order-status {
  font-size: 28rpx;
  padding: 8rpx 16rpx;
  border-radius: 20rpx;
  
  &.pending {
    color: #FF9500;
    background-color: rgba(255, 149, 0, 0.1);
  }
  
  &.processing {
    color: #007AFF;
    background-color: rgba(0, 122, 255, 0.1);
  }
  
  &.completed {
    color: #34C759;
    background-color: rgba(52, 199, 89, 0.1);
  }
}

.order-info {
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

.order-footer {
  display: flex;
  justify-content: flex-end;
  
  .u-button {
    margin-left: 20rpx;
  }
}
</style>