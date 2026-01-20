<template>
  <view class="container">
    <!-- 搜索栏 -->
    <view class="search-section">
      <u-search
        v-model="searchKeyword"
        placeholder="搜索便民服务"
        bg-color="#f5f5f5"
        :show-action="false"
        @search="handleSearch"
      ></u-search>
    </view>

    <!-- 快捷入口 -->
    <view class="quick-entry">
      <view class="section-header">
        <view class="section-title">快捷入口</view>
      </view>
      <view class="entry-grid">
        <view class="entry-item" v-for="(item, index) in quickEntries" :key="index" @click="navigateTo(item.path)">
          <view class="entry-icon" :style="{ backgroundColor: item.bgColor }">
            <u-icon :name="item.icon" :color="item.color" size="36"></u-icon>
          </view>
          <view class="entry-name">{{ item.name }}</view>
        </view>
      </view>
    </view>

    <!-- 生活缴费 -->
    <view class="payment-section">
      <view class="section-header">
        <view class="section-title">生活缴费</view>
        <view class="section-more" @click="viewAllPayments">
          <text>全部</text>
          <u-icon name="arrow-right" color="#999" size="16"></u-icon>
        </view>
      </view>
      <view class="payment-grid">
        <view class="payment-item" v-for="(item, index) in paymentServices" :key="index" @click="navigateToPayment(item)">
          <view class="payment-icon" :style="{ backgroundColor: item.bgColor }">
            <u-icon :name="item.icon" :color="item.color" size="32"></u-icon>
          </view>
          <view class="payment-name">{{ item.name }}</view>
        </view>
      </view>
    </view>

    <!-- 交通出行 -->
    <view class="transport-section">
      <view class="section-header">
        <view class="section-title">交通出行</view>
        <view class="section-more" @click="viewAllTransport">
          <text>全部</text>
          <u-icon name="arrow-right" color="#999" size="16"></u-icon>
        </view>
      </view>
      <view class="transport-list">
        <view class="transport-item" v-for="(item, index) in transportServices" :key="index" @click="navigateToTransport(item)">
          <view class="transport-icon" :style="{ backgroundColor: item.bgColor }">
            <u-icon :name="item.icon" :color="item.color" size="32"></u-icon>
          </view>
          <view class="transport-info">
            <view class="transport-name">{{ item.name }}</view>
            <view class="transport-desc">{{ item.desc }}</view>
          </view>
          <view class="transport-arrow">
            <u-icon name="arrow-right" color="#999" size="24"></u-icon>
          </view>
        </view>
      </view>
    </view>

    <!-- 政务服务 -->
    <view class="government-section">
      <view class="section-header">
        <view class="section-title">政务服务</view>
        <view class="section-more" @click="viewAllGovernment">
          <text>全部</text>
          <u-icon name="arrow-right" color="#999" size="16"></u-icon>
        </view>
      </view>
      <view class="government-list">
        <view class="government-item" v-for="(item, index) in governmentServices" :key="index" @click="navigateToGovernment(item)">
          <view class="government-icon" :style="{ backgroundColor: item.bgColor }">
            <u-icon :name="item.icon" :color="item.color" size="32"></u-icon>
          </view>
          <view class="government-info">
            <view class="government-name">{{ item.name }}</view>
            <view class="government-desc">{{ item.desc }}</view>
          </view>
          <view class="government-arrow">
            <u-icon name="arrow-right" color="#999" size="24"></u-icon>
          </view>
        </view>
      </view>
    </view>

    <!-- 常用工具 -->
    <view class="tools-section">
      <view class="section-header">
        <view class="section-title">常用工具</view>
      </view>
      <view class="tools-grid">
        <view class="tool-item" v-for="(item, index) in commonTools" :key="index" @click="navigateToTool(item)">
          <view class="tool-icon" :style="{ backgroundColor: item.bgColor }">
            <u-icon :name="item.icon" :color="item.color" size="32"></u-icon>
          </view>
          <view class="tool-name">{{ item.name }}</view>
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
      searchKeyword: '',
      quickEntries: [
        {
          id: 1,
          name: '水电缴费',
          icon: 'utilities',
          color: '#fff',
          bgColor: '#007AFF',
          path: '/pages/convenience/payment'
        },
        {
          id: 2,
          name: '话费充值',
          icon: 'phone',
          color: '#fff',
          bgColor: '#34C759',
          path: '/pages/convenience/recharge'
        },
        {
          id: 3,
          name: '公交查询',
          icon: 'bus',
          color: '#fff',
          bgColor: '#FF9500',
          path: '/pages/convenience/bus'
        },
        {
          id: 4,
          name: '预约挂号',
          icon: 'hospital',
          color: '#fff',
          bgColor: '#FF6B6B',
          path: '/pages/convenience/appointment'
        }
      ],
      paymentServices: [
        {
          id: 1,
          name: '水费',
          icon: 'water',
          color: '#fff',
          bgColor: '#007AFF',
          path: '/pages/convenience/water-payment'
        },
        {
          id: 2,
          name: '电费',
          icon: 'electric',
          color: '#fff',
          bgColor: '#FF9500',
          path: '/pages/convenience/electric-payment'
        },
        {
          id: 3,
          name: '燃气费',
          icon: 'gas',
          color: '#fff',
          bgColor: '#34C759',
          path: '/pages/convenience/gas-payment'
        },
        {
          id: 4,
          name: '物业费',
          icon: 'property',
          color: '#fff',
          bgColor: '#AF52DE',
          path: '/pages/convenience/property-payment'
        },
        {
          id: 5,
          name: '宽带费',
          icon: 'internet',
          color: '#fff',
          bgColor: '#FF3B30',
          path: '/pages/convenience/broadband-payment'
        },
        {
          id: 6,
          name: '有线电视',
          icon: 'tv',
          color: '#fff',
          bgColor: '#5AC8FA',
          path: '/pages/convenience/tv-payment'
        },
        {
          id: 7,
          name: '暖气费',
          icon: 'heating',
          color: '#fff',
          bgColor: '#FF6B6B',
          path: '/pages/convenience/heating-payment'
        },
        {
          id: 8,
          name: '停车费',
          icon: 'parking',
          color: '#fff',
          bgColor: '#FFCC00',
          path: '/pages/convenience/parking-payment'
        }
      ],
      transportServices: [
        {
          id: 1,
          name: '公交查询',
          desc: '实时公交信息查询',
          icon: 'bus',
          color: '#fff',
          bgColor: '#FF9500',
          path: '/pages/convenience/bus'
        },
        {
          id: 2,
          name: '地铁线路',
          desc: '地铁线路图及换乘方案',
          icon: 'subway',
          color: '#fff',
          bgColor: '#007AFF',
          path: '/pages/convenience/subway'
        },
        {
          id: 3,
          name: '打车服务',
          desc: '一键呼叫网约车',
          icon: 'taxi',
          color: '#fff',
          bgColor: '#34C759',
          path: '/pages/convenience/taxi'
        },
        {
          id: 4,
          name: '老年卡',
          desc: '老年公交卡办理充值',
          icon: 'card',
          color: '#fff',
          bgColor: '#FF6B6B',
          path: '/pages/convenience/elderly-card'
        }
      ],
      governmentServices: [
        {
          id: 1,
          name: '社保查询',
          desc: '社保账户信息查询',
          icon: 'social-security',
          color: '#fff',
          bgColor: '#007AFF',
          path: '/pages/convenience/social-security'
        },
        {
          id: 2,
          name: '医保查询',
          desc: '医保账户及消费记录',
          icon: 'medical-insurance',
          color: '#fff',
          bgColor: '#34C759',
          path: '/pages/convenience/medical-insurance'
        },
        {
          id: 3,
          name: '公积金查询',
          desc: '公积金账户及缴存记录',
          icon: 'fund',
          color: '#fff',
          bgColor: '#FF9500',
          path: '/pages/convenience/housing-fund'
        },
        {
          id: 4,
          name: '证件办理',
          desc: '身份证、护照等证件办理',
          icon: 'id-card',
          color: '#fff',
          bgColor: '#FF6B6B',
          path: '/pages/convenience/document'
        },
        {
          id: 5,
          name: '高龄津贴',
          desc: '高龄津贴申请及查询',
          icon: 'allowance',
          color: '#fff',
          bgColor: '#AF52DE',
          path: '/pages/convenience/allowance'
        },
        {
          id: 6,
          name: '养老服务',
          desc: '养老服务机构查询',
          icon: 'elderly-service',
          color: '#fff',
          bgColor: '#5AC8FA',
          path: '/pages/convenience/elderly-service'
        }
      ],
      commonTools: [
        {
          id: 1,
          name: '天气预报',
          icon: 'weather',
          color: '#fff',
          bgColor: '#007AFF',
          path: '/pages/convenience/weather'
        },
        {
          id: 2,
          name: '快递查询',
          icon: 'express',
          color: '#fff',
          bgColor: '#34C759',
          path: '/pages/convenience/express'
        },
        {
          id: 3,
          name: '手机充值',
          icon: 'recharge',
          color: '#fff',
          bgColor: '#FF9500',
          path: '/pages/convenience/recharge'
        },
        {
          id: 4,
          name: '号码归属地',
          icon: 'phone-location',
          color: '#fff',
          bgColor: '#FF6B6B',
          path: '/pages/convenience/phone-location'
        }
      ]
    };
  },
  onLoad() {
    this.loadConvenienceData();
  },
  methods: {
    loadConvenienceData() {
      // 加载便民服务数据
      console.log('加载便民服务数据');
    },
    handleSearch() {
      // 处理搜索
      console.log('搜索关键词:', this.searchKeyword);
    },
    navigateTo(path) {
      uni.navigateTo({
        url: path
      });
    },
    navigateToPayment(payment) {
      uni.navigateTo({
        url: payment.path
      });
    },
    viewAllPayments() {
      uni.navigateTo({
        url: '/pages/convenience/payments'
      });
    },
    navigateToTransport(transport) {
      uni.navigateTo({
        url: transport.path
      });
    },
    viewAllTransport() {
      uni.navigateTo({
        url: '/pages/convenience/transports'
      });
    },
    navigateToGovernment(government) {
      uni.navigateTo({
        url: government.path
      });
    },
    viewAllGovernment() {
      uni.navigateTo({
        url: '/pages/convenience/government'
      });
    },
    navigateToTool(tool) {
      uni.navigateTo({
        url: tool.path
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

.search-section {
  margin-bottom: 20rpx;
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

.quick-entry {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  
  .entry-grid {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    
    .entry-item {
      width: 24%;
      display: flex;
      flex-direction: column;
      align-items: center;
      margin-bottom: 20rpx;
      
      .entry-icon {
        width: 80rpx;
        height: 80rpx;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 16rpx;
      }
      
      .entry-name {
        font-size: 26rpx;
        color: #333;
        text-align: center;
      }
    }
  }
}

.payment-section {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  
  .payment-grid {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    
    .payment-item {
      width: 24%;
      display: flex;
      flex-direction: column;
      align-items: center;
      margin-bottom: 20rpx;
      
      .payment-icon {
        width: 70rpx;
        height: 70rpx;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 12rpx;
      }
      
      .payment-name {
        font-size: 24rpx;
        color: #333;
        text-align: center;
      }
    }
  }
}

.transport-section {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  
  .transport-list {
    .transport-item {
      display: flex;
      align-items: center;
      padding: 20rpx 0;
      border-bottom: 1rpx solid #f0f0f0;
      
      &:last-child {
        border-bottom: none;
      }
      
      .transport-icon {
        width: 70rpx;
        height: 70rpx;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-right: 20rpx;
      }
      
      .transport-info {
        flex: 1;
        
        .transport-name {
          font-size: 32rpx;
          color: #333;
          margin-bottom: 8rpx;
        }
        
        .transport-desc {
          font-size: 26rpx;
          color: #999;
        }
      }
      
      .transport-arrow {
        padding: 10rpx;
      }
    }
  }
}

.government-section {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  
  .government-list {
    .government-item {
      display: flex;
      align-items: center;
      padding: 20rpx 0;
      border-bottom: 1rpx solid #f0f0f0;
      
      &:last-child {
        border-bottom: none;
      }
      
      .government-icon {
        width: 70rpx;
        height: 70rpx;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-right: 20rpx;
      }
      
      .government-info {
        flex: 1;
        
        .government-name {
          font-size: 32rpx;
          color: #333;
          margin-bottom: 8rpx;
        }
        
        .government-desc {
          font-size: 26rpx;
          color: #999;
        }
      }
      
      .government-arrow {
        padding: 10rpx;
      }
    }
  }
}

.tools-section {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  
  .tools-grid {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    
    .tool-item {
      width: 24%;
      display: flex;
      flex-direction: column;
      align-items: center;
      margin-bottom: 20rpx;
      
      .tool-icon {
        width: 70rpx;
        height: 70rpx;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 12rpx;
      }
      
      .tool-name {
        font-size: 24rpx;
        color: #333;
        text-align: center;
      }
    }
  }
}
</style>