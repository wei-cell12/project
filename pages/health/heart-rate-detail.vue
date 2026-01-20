<template>
  <view class="container">
    <u-navbar title="心率详情" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="heart-rate-detail" v-if="dataLoaded">
      <!-- 最新测量数据 -->
      <view class="latest-data">
        <view class="data-header">
          <text class="header-title">最新测量</text>
          <text class="data-time">{{ latestData.measureTime }}</text>
        </view>
        
        <view class="data-value">
          <view class="heart-icon">
            <u-icon name="heart-fill" color="#FF3B30" size="80"></u-icon>
          </view>
          <view class="value-container">
            <text class="value-number">{{ latestData.value }}</text>
            <text class="value-unit">次/分钟</text>
          </view>
        </view>
        
        <view class="data-status">
          <view class="status-indicator" :class="getStatusClass(latestData.status)">
            <u-icon :name="getStatusIcon(latestData.status)" :color="getStatusColor(latestData.status)" size="40"></u-icon>
            <text class="status-text">{{ getStatusText(latestData.status) }}</text>
          </view>
        </view>
      </view>
      
      <!-- 心率参考值 -->
      <view class="reference-values">
        <view class="reference-title">心率参考值</view>
        <view class="reference-content">
          <view class="reference-item">
            <view class="reference-condition">静息心率</view>
            <view class="reference-range">
              <text class="range-min">60</text>
              <text class="range-separator">-</text>
              <text class="range-max">100</text>
              <text class="range-unit">次/分钟</text>
            </view>
          </view>
          <view class="reference-item">
            <view class="reference-condition">运动心率</view>
            <view class="reference-range">
              <text class="range-min">100</text>
              <text class="range-separator">-</text>
              <text class="range-max">160</text>
              <text class="range-unit">次/分钟</text>
            </view>
          </view>
        </view>
      </view>
      
      <!-- 心率趋势图 -->
      <view class="trend-chart">
        <view class="chart-header">
          <text class="chart-title">心率趋势</text>
          <view class="chart-tabs">
            <text 
              v-for="(tab, index) in chartTabs" 
              :key="index" 
              class="chart-tab"
              :class="{ active: currentTab === index }"
              @click="switchTab(index)"
            >
              {{ tab }}
            </text>
          </view>
        </view>
        
        <view class="chart-container">
          <canvas canvas-id="heartRateChart" class="chart"></canvas>
        </view>
      </view>
      
      <!-- 历史记录 -->
      <view class="history-records">
        <view class="records-header">
          <text class="records-title">历史记录</text>
          <text class="view-all" @click="viewAllRecords">查看全部</text>
        </view>
        
        <view class="record-list">
          <view 
            v-for="(record, index) in historyRecords" 
            :key="index" 
            class="record-item"
            @click="viewRecordDetail(record)"
          >
            <view class="record-time">{{ record.measureTime }}</view>
            <view class="record-value">
              <text class="value">{{ record.value }}</text>
              <text class="unit">次/分</text>
            </view>
            <view class="record-condition">{{ getConditionText(record.condition) }}</view>
            <view class="record-status" :class="getStatusClass(record.status)">
              {{ getStatusText(record.status) }}
            </view>
          </view>
        </view>
      </view>
      
      <!-- 操作按钮 -->
      <view class="action-buttons">
        <u-button 
          type="default" 
          @click="addMeasurement"
          :custom-style="addButtonStyle"
        >
          添加测量
        </u-button>
        <u-button 
          type="primary" 
          @click="exportData"
          :custom-style="exportButtonStyle"
        >
          导出数据
        </u-button>
      </view>
    </view>
    
    <view class="loading" v-else>
      <u-loading mode="flower" size="40"></u-loading>
      <text class="loading-text">加载中...</text>
    </view>
  </view>
</template>

<script>
var vk = uni.vk;
export default {
  data() {
    return {
      dataLoaded: false,
      latestData: {
        value: '72',
        measureTime: '2023-12-10 08:30',
        condition: 'resting',
        status: 'normal'
      },
      chartTabs: ['一天', '一周', '一月', '三月'],
      currentTab: 0,
      historyRecords: [
        {
          id: '1',
          value: '72',
          measureTime: '2023-12-10 08:30',
          condition: 'resting',
          status: 'normal'
        },
        {
          id: '2',
          value: '85',
          measureTime: '2023-12-10 10:15',
          condition: 'activity',
          status: 'normal'
        },
        {
          id: '3',
          value: '95',
          measureTime: '2023-12-09 18:30',
          condition: 'exercise',
          status: 'normal'
        },
        {
          id: '4',
          value: '68',
          measureTime: '2023-12-09 22:00',
          condition: 'resting',
          status: 'normal'
        },
        {
          id: '5',
          value: '110',
          measureTime: '2023-12-08 07:45',
          condition: 'exercise',
          status: 'high'
        }
      ],
      navbarStyle: {
        background: 'linear-gradient(to right, #4A90E2, #5BA0F2)'
      },
      addButtonStyle: {
        fontSize: '32rpx',
        height: '88rpx'
      },
      exportButtonStyle: {
        fontSize: '32rpx',
        height: '88rpx',
        background: 'linear-gradient(to right, #4A90E2, #5BA0F2)'
      }
    };
  },
  onLoad() {
    this.loadData();
  },
  onReady() {
    // 绘制图表
    this.$nextTick(() => {
      this.drawChart();
    });
  },
  methods: {
    loadData() {
      // 模拟从服务器获取数据
      setTimeout(() => {
        this.dataLoaded = true;
      }, 1000);
    },
    getConditionText(condition) {
      switch (condition) {
        case 'resting':
          return '静息';
        case 'activity':
          return '活动';
        case 'exercise':
          return '运动';
        default:
          return '未知';
      }
    },
    getStatusClass(status) {
      switch (status) {
        case 'low':
          return 'status-low';
        case 'normal':
          return 'status-normal';
        case 'high':
          return 'status-high';
        case 'critical':
          return 'status-critical';
        default:
          return 'status-normal';
      }
    },
    getStatusIcon(status) {
      switch (status) {
        case 'low':
          return 'arrow-down';
        case 'normal':
          return 'checkmark-circle';
        case 'high':
          return 'arrow-up';
        case 'critical':
          return 'warning';
        default:
          return 'help-circle';
      }
    },
    getStatusColor(status) {
      switch (status) {
        case 'low':
          return '#5AC8FA';
        case 'normal':
          return '#34C759';
        case 'high':
          return '#FF9500';
        case 'critical':
          return '#FF3B30';
        default:
          return '#8E8E93';
      }
    },
    getStatusText(status) {
      switch (status) {
        case 'low':
          return '偏低';
        case 'normal':
          return '正常';
        case 'high':
          return '偏高';
        case 'critical':
          return '危险';
        default:
          return '未知';
      }
    },
    switchTab(index) {
      this.currentTab = index;
      // 重新绘制图表
      this.drawChart();
    },
    drawChart() {
      // 模拟绘制图表
      const ctx = uni.createCanvasContext('heartRateChart', this);
      
      // 设置画布大小
      const canvasWidth = uni.getSystemInfoSync().windowWidth - 40;
      const canvasHeight = 300;
      
      // 清空画布
      ctx.clearRect(0, 0, canvasWidth, canvasHeight);
      
      // 绘制坐标轴
      ctx.beginPath();
      ctx.moveTo(40, 20);
      ctx.lineTo(40, canvasHeight - 40);
      ctx.lineTo(canvasWidth - 20, canvasHeight - 40);
      ctx.setStrokeStyle('#E5E5E5');
      ctx.stroke();
      
      // 绘制数据点和连线
      const dataPoints = [
        { x: 80, y: 140, value: 68 },
        { x: 150, y: 120, value: 72 },
        { x: 220, y: 100, value: 85 },
        { x: 290, y: 80, value: 95 },
        { x: 360, y: 130, value: 72 }
      ];
      
      // 绘制曲线
      ctx.beginPath();
      ctx.moveTo(dataPoints[0].x, dataPoints[0].y);
      for (let i = 1; i < dataPoints.length; i++) {
        ctx.lineTo(dataPoints[i].x, dataPoints[i].y);
      }
      ctx.setStrokeStyle('#FF3B30');
      ctx.stroke();
      
      // 绘制数据点
      dataPoints.forEach(point => {
        ctx.beginPath();
        ctx.arc(point.x, point.y, 5, 0, 2 * Math.PI);
        ctx.setFillStyle('#FF3B30');
        ctx.fill();
      });
      
      // 绘制正常范围区域
      ctx.setFillStyle('rgba(52, 199, 89, 0.1)');
      ctx.fillRect(40, 80, canvasWidth - 60, 80);
      
      ctx.draw();
    },
    viewAllRecords() {
      uni.navigateTo({
        url: '/pages/health/heart-rate-history'
      });
    },
    viewRecordDetail(record) {
      uni.navigateTo({
        url: `/pages/health/heart-rate-record-detail?id=${record.id}`
      });
    },
    addMeasurement() {
      uni.navigateTo({
        url: '/pages/health/add-heart-rate'
      });
    },
    exportData() {
      uni.showLoading({
        title: '导出中...'
      });
      
      // 模拟导出数据
      setTimeout(() => {
        uni.hideLoading();
        uni.showToast({
          title: '导出成功',
          icon: 'success'
        });
      }, 1500);
    }
  }
};
</script>

<style lang="scss" scoped>
.container {
  min-height: 100vh;
  background-color: #f5f7fa;
}

.heart-rate-detail {
  padding: 20rpx;
}

.latest-data {
  background-color: #ffffff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  
  .data-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30rpx;
    
    .header-title {
      font-size: 36rpx;
      font-weight: bold;
      color: #333333;
    }
    
    .data-time {
      font-size: 28rpx;
      color: #999999;
    }
  }
  
  .data-value {
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 30rpx;
    
    .heart-icon {
      margin-right: 30rpx;
      animation: heartbeat 1.5s ease-in-out infinite;
    }
    
    .value-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      
      .value-number {
        font-size: 80rpx;
        font-weight: bold;
        color: #FF3B30;
      }
      
      .value-unit {
        font-size: 28rpx;
        color: #666666;
        margin-top: 5rpx;
      }
    }
  }
  
  .data-status {
    display: flex;
    justify-content: center;
    
    .status-indicator {
      display: flex;
      align-items: center;
      padding: 10rpx 20rpx;
      border-radius: 30rpx;
      
      .status-text {
        margin-left: 10rpx;
        font-size: 28rpx;
      }
    }
    
    .status-normal {
      background-color: rgba(52, 199, 89, 0.1);
      .status-text {
        color: #34C759;
      }
    }
    
    .status-high {
      background-color: rgba(255, 149, 0, 0.1);
      .status-text {
        color: #FF9500;
      }
    }
    
    .status-low {
      background-color: rgba(90, 200, 250, 0.1);
      .status-text {
        color: #5AC8FA;
      }
    }
    
    .status-critical {
      background-color: rgba(255, 59, 48, 0.1);
      .status-text {
        color: #FF3B30;
      }
    }
  }
}

.reference-values {
  background-color: #ffffff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  
  .reference-title {
    font-size: 36rpx;
    font-weight: bold;
    color: #333333;
    margin-bottom: 30rpx;
    position: relative;
    padding-left: 20rpx;
    
    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: 8rpx;
      width: 8rpx;
      height: 36rpx;
      background-color: #4A90E2;
      border-radius: 4rpx;
    }
  }
  
  .reference-content {
    .reference-item {
      display: flex;
      align-items: center;
      padding: 15rpx 0;
      border-bottom: 1rpx solid #F0F0F0;
      
      &:last-child {
        border-bottom: none;
      }
      
      .reference-condition {
        flex: 2;
        font-size: 28rpx;
        color: #333333;
      }
      
      .reference-range {
        flex: 3;
        display: flex;
        align-items: baseline;
        justify-content: flex-end;
        
        .range-min, .range-max {
          font-size: 28rpx;
          font-weight: bold;
          color: #4A90E2;
        }
        
        .range-separator {
          margin: 0 10rpx;
          font-size: 28rpx;
          color: #666666;
        }
        
        .range-unit {
          font-size: 24rpx;
          color: #999999;
          margin-left: 10rpx;
        }
      }
    }
  }
}

.trend-chart {
  background-color: #ffffff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  
  .chart-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30rpx;
    
    .chart-title {
      font-size: 36rpx;
      font-weight: bold;
      color: #333333;
    }
    
    .chart-tabs {
      display: flex;
      
      .chart-tab {
        padding: 10rpx 20rpx;
        font-size: 28rpx;
        color: #666666;
        margin-left: 20rpx;
        
        &.active {
          color: #4A90E2;
          font-weight: bold;
          position: relative;
          
          &::after {
            content: '';
            position: absolute;
            bottom: -10rpx;
            left: 50%;
            transform: translateX(-50%);
            width: 40rpx;
            height: 4rpx;
            background-color: #4A90E2;
            border-radius: 2rpx;
          }
        }
      }
    }
  }
  
  .chart-container {
    .chart {
      width: 100%;
      height: 300rpx;
    }
  }
}

.history-records {
  background-color: #ffffff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  
  .records-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30rpx;
    
    .records-title {
      font-size: 36rpx;
      font-weight: bold;
      color: #333333;
    }
    
    .view-all {
      font-size: 28rpx;
      color: #4A90E2;
    }
  }
  
  .record-list {
    .record-item {
      display: flex;
      align-items: center;
      padding: 20rpx 0;
      border-bottom: 1rpx solid #F0F0F0;
      
      &:last-child {
        border-bottom: none;
      }
      
      .record-time {
        flex: 2;
        font-size: 24rpx;
        color: #666666;
      }
      
      .record-value {
        flex: 2;
        display: flex;
        align-items: baseline;
        justify-content: center;
        
        .value {
          font-size: 32rpx;
          font-weight: bold;
          color: #FF3B30;
        }
        
        .unit {
          font-size: 24rpx;
          color: #999999;
          margin-left: 5rpx;
        }
      }
      
      .record-condition {
        flex: 1.5;
        font-size: 24rpx;
        color: #666666;
        text-align: center;
      }
      
      .record-status {
        flex: 1.5;
        text-align: right;
        font-size: 24rpx;
        
        &.status-normal {
          color: #34C759;
        }
        
        &.status-high {
          color: #FF9500;
        }
        
        &.status-low {
          color: #5AC8FA;
        }
        
        &.status-critical {
          color: #FF3B30;
        }
      }
    }
  }
}

.action-buttons {
  display: flex;
  justify-content: space-between;
  margin-top: 40rpx;
  margin-bottom: 40rpx;
  
  .u-button {
    flex: 1;
    margin: 0 10rpx;
  }
}

.loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 400rpx;
  
  .loading-text {
    margin-top: 20rpx;
    font-size: 28rpx;
    color: #999999;
  }
}

@keyframes heartbeat {
  0% { transform: scale(1); }
  25% { transform: scale(1.1); }
  50% { transform: scale(1); }
  75% { transform: scale(1.1); }
  100% { transform: scale(1); }
}
</style>