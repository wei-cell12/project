<template>
  <view class="container">
    <u-navbar title="血糖详情" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="blood-sugar-detail" v-if="dataLoaded">
      <!-- 最新测量数据 -->
      <view class="latest-data">
        <view class="data-header">
          <text class="header-title">最新测量</text>
          <text class="data-time">{{ latestData.measureTime }}</text>
        </view>
        
        <view class="data-value">
          <text class="value-number">{{ latestData.value }}</text>
          <text class="value-unit">mmol/L</text>
        </view>
        
        <view class="data-info">
          <view class="measure-type">
            <text class="type-label">测量类型：</text>
            <text class="type-value">{{ getMeasureTypeText(latestData.measureType) }}</text>
          </view>
          <view class="measure-status">
            <text class="status-label">状态：</text>
            <view class="status-indicator" :class="getStatusClass(latestData.status)">
              <u-icon :name="getStatusIcon(latestData.status)" :color="getStatusColor(latestData.status)" size="40"></u-icon>
              <text class="status-text">{{ getStatusText(latestData.status) }}</text>
            </view>
          </view>
        </view>
      </view>
      
      <!-- 血糖参考值 -->
      <view class="reference-values">
        <view class="reference-title">血糖参考值</view>
        <view class="reference-list">
          <view 
            v-for="(item, index) in referenceValues" 
            :key="index" 
            class="reference-item"
          >
            <view class="reference-type">{{ item.type }}</view>
            <view class="reference-range">
              <text class="range-min">{{ item.min }}</text>
              <text class="range-separator">-</text>
              <text class="range-max">{{ item.max }}</text>
              <text class="range-unit">mmol/L</text>
            </view>
          </view>
        </view>
      </view>
      
      <!-- 血糖趋势图 -->
      <view class="trend-chart">
        <view class="chart-header">
          <text class="chart-title">血糖趋势</text>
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
          <canvas canvas-id="bloodSugarChart" class="chart"></canvas>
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
              <text class="unit">mmol/L</text>
            </view>
            <view class="record-type">{{ getMeasureTypeText(record.measureType) }}</view>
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
        value: '5.8',
        measureTime: '2023-12-10 08:30',
        measureType: 'fasting',
        status: 'normal'
      },
      referenceValues: [
        { type: '空腹血糖', min: '3.9', max: '6.1' },
        { type: '餐后2小时', min: '3.9', max: '7.8' },
        { type: '随机血糖', min: '3.9', max: '11.1' }
      ],
      chartTabs: ['一周', '一月', '三月', '半年'],
      currentTab: 0,
      historyRecords: [
        {
          id: '1',
          value: '5.8',
          measureTime: '2023-12-10 08:30',
          measureType: 'fasting',
          status: 'normal'
        },
        {
          id: '2',
          value: '7.2',
          measureTime: '2023-12-09 13:45',
          measureType: 'after_meal',
          status: 'normal'
        },
        {
          id: '3',
          value: '6.5',
          measureTime: '2023-12-08 08:00',
          measureType: 'fasting',
          status: 'normal'
        },
        {
          id: '4',
          value: '8.9',
          measureTime: '2023-12-07 19:30',
          measureType: 'after_meal',
          status: 'high'
        },
        {
          id: '5',
          value: '5.2',
          measureTime: '2023-12-06 08:15',
          measureType: 'fasting',
          status: 'normal'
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
    getMeasureTypeText(type) {
      switch (type) {
        case 'fasting':
          return '空腹';
        case 'before_meal':
          return '餐前';
        case 'after_meal':
          return '餐后2小时';
        case 'random':
          return '随机';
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
      const ctx = uni.createCanvasContext('bloodSugarChart', this);
      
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
        { x: 80, y: 120, value: 5.2 },
        { x: 150, y: 100, value: 5.8 },
        { x: 220, y: 80, value: 6.5 },
        { x: 290, y: 60, value: 7.2 },
        { x: 360, y: 90, value: 5.8 }
      ];
      
      // 绘制曲线
      ctx.beginPath();
      ctx.moveTo(dataPoints[0].x, dataPoints[0].y);
      for (let i = 1; i < dataPoints.length; i++) {
        ctx.lineTo(dataPoints[i].x, dataPoints[i].y);
      }
      ctx.setStrokeStyle('#4A90E2');
      ctx.stroke();
      
      // 绘制数据点
      dataPoints.forEach(point => {
        ctx.beginPath();
        ctx.arc(point.x, point.y, 5, 0, 2 * Math.PI);
        ctx.setFillStyle('#4A90E2');
        ctx.fill();
      });
      
      // 绘制正常范围区域
      ctx.setFillStyle('rgba(52, 199, 89, 0.1)');
      ctx.fillRect(40, 100, canvasWidth - 60, 80);
      
      ctx.draw();
    },
    viewAllRecords() {
      uni.navigateTo({
        url: '/pages/health/blood-sugar-history'
      });
    },
    viewRecordDetail(record) {
      uni.navigateTo({
        url: `/pages/health/blood-sugar-record-detail?id=${record.id}`
      });
    },
    addMeasurement() {
      uni.navigateTo({
        url: '/pages/health/add-blood-sugar'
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

.blood-sugar-detail {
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
    align-items: baseline;
    justify-content: center;
    margin-bottom: 30rpx;
    
    .value-number {
      font-size: 80rpx;
      font-weight: bold;
      color: #333333;
    }
    
    .value-unit {
      font-size: 32rpx;
      color: #666666;
      margin-left: 10rpx;
    }
  }
  
  .data-info {
    .measure-type, .measure-status {
      display: flex;
      align-items: center;
      margin-bottom: 15rpx;
      
      .type-label, .status-label {
        font-size: 28rpx;
        color: #666666;
        width: 160rpx;
      }
      
      .type-value {
        font-size: 28rpx;
        color: #333333;
      }
    }
    
    .status-indicator {
      display: flex;
      align-items: center;
      
      .status-text {
        margin-left: 10rpx;
        font-size: 28rpx;
      }
    }
    
    .status-normal {
      .status-text {
        color: #34C759;
      }
    }
    
    .status-high {
      .status-text {
        color: #FF9500;
      }
    }
    
    .status-low {
      .status-text {
        color: #5AC8FA;
      }
    }
    
    .status-critical {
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
  
  .reference-list {
    .reference-item {
      display: flex;
      align-items: center;
      padding: 15rpx 0;
      border-bottom: 1rpx solid #F0F0F0;
      
      &:last-child {
        border-bottom: none;
      }
      
      .reference-type {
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
          color: #333333;
        }
        
        .unit {
          font-size: 24rpx;
          color: #999999;
          margin-left: 5rpx;
        }
      }
      
      .record-type {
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
</style>