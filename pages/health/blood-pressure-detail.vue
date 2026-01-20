<template>
  <view class="container">
    <u-navbar title="血压详情" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="blood-pressure-detail">
      <!-- 最新血压数据 -->
      <view class="latest-data">
        <view class="data-header">
          <text class="title">最新血压</text>
          <text class="time">{{ latestData.measureTime }}</text>
        </view>
        
        <view class="data-values">
          <view class="value-item">
            <text class="value">{{ latestData.systolic }}</text>
            <text class="unit">mmHg</text>
            <text class="label">收缩压</text>
          </view>
          
          <view class="divider"></view>
          
          <view class="value-item">
            <text class="value">{{ latestData.diastolic }}</text>
            <text class="unit">mmHg</text>
            <text class="label">舒张压</text>
          </view>
        </view>
        
        <view class="status" :class="getStatusClass(latestData.status)">
          <u-icon :name="getStatusIcon(latestData.status)" size="36" :color="getStatusColor(latestData.status)"></u-icon>
          <text :style="{ color: getStatusColor(latestData.status) }">{{ getStatusText(latestData.status) }}</text>
        </view>
      </view>
      
      <!-- 血压趋势图 -->
      <view class="chart-section">
        <view class="section-header">
          <text class="title">血压趋势</text>
          <view class="time-range">
            <text 
              v-for="(item, index) in timeRanges" 
              :key="index"
              class="range-item"
              :class="{ active: currentTimeRange === item.value }"
              @click="switchTimeRange(item.value)"
            >
              {{ item.name }}
            </text>
          </view>
        </view>
        
        <view class="chart-container">
          <canvas canvas-id="bloodPressureChart" id="bloodPressureChart" class="chart"></canvas>
        </view>
        
        <view class="chart-legend">
          <view class="legend-item">
            <view class="legend-color" style="background-color: #4A90E2;"></view>
            <text>收缩压</text>
          </view>
          <view class="legend-item">
            <view class="legend-color" style="background-color: #5AC8FA;"></view>
            <text>舒张压</text>
          </view>
        </view>
      </view>
      
      <!-- 参考值范围 -->
      <view class="reference-section">
        <view class="section-header">
          <text class="title">血压参考值</text>
          <u-icon name="question-circle" size="36" color="#999999" @click="showReferenceInfo"></u-icon>
        </view>
        
        <view class="reference-table">
          <view class="table-header">
            <text class="col-1">分类</text>
            <text class="col-2">收缩压(mmHg)</text>
            <text class="col-3">舒张压(mmHg)</text>
          </view>
          
          <view 
            v-for="(item, index) in referenceValues" 
            :key="index"
            class="table-row"
            :class="{ highlight: item.highlight }"
          >
            <text class="col-1">{{ item.category }}</text>
            <text class="col-2">{{ item.systolic }}</text>
            <text class="col-3">{{ item.diastolic }}</text>
          </view>
        </view>
      </view>
      
      <!-- 历史记录 -->
      <view class="history-section">
        <view class="section-header">
          <text class="title">历史记录</text>
          <text class="more" @click="viewAllHistory">查看全部</text>
        </view>
        
        <view class="history-list">
          <view 
            v-for="(item, index) in historyData" 
            :key="index"
            class="history-item"
            @click="viewHistoryDetail(item)"
          >
            <view class="item-left">
              <text class="date">{{ item.date }}</text>
              <text class="time">{{ item.time }}</text>
            </view>
            
            <view class="item-center">
              <view class="pressure-values">
                <text class="systolic">{{ item.systolic }}</text>
                <text class="separator">/</text>
                <text class="diastolic">{{ item.diastolic }}</text>
                <text class="unit">mmHg</text>
              </view>
              <text class="status" :style="{ color: getStatusColor(item.status) }">{{ getStatusText(item.status) }}</text>
            </view>
            
            <view class="item-right">
              <u-icon name="arrow-right" size="32" color="#999999"></u-icon>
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
          <u-icon name="plus" size="36" color="#4A90E2"></u-icon>
          <text>添加测量</text>
        </u-button>
        
        <u-button 
          type="primary" 
          @click="exportData"
          :custom-style="exportButtonStyle"
        >
          <u-icon name="download" size="36" color="#ffffff"></u-icon>
          <text>导出数据</text>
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
      latestData: {
        systolic: '128',
        diastolic: '82',
        measureTime: '2023-12-10 08:30',
        status: 'normal'
      },
      currentTimeRange: 'week',
      timeRanges: [
        { value: 'week', name: '一周' },
        { value: 'month', name: '一月' },
        { value: 'quarter', name: '三月' },
        { value: 'year', name: '一年' }
      ],
      referenceValues: [
        { category: '理想血压', systolic: '< 120', diastolic: '< 80', highlight: false },
        { category: '正常血压', systolic: '120-129', diastolic: '80-84', highlight: true },
        { category: '正常高值', systolic: '130-139', diastolic: '85-89', highlight: false },
        { category: '高血压', systolic: '≥ 140', diastolic: '≥ 90', highlight: false },
        { category: '单纯收缩期高血压', systolic: '≥ 140', diastolic: '< 90', highlight: false }
      ],
      historyData: [
        {
          id: '1',
          date: '12月10日',
          time: '08:30',
          systolic: '128',
          diastolic: '82',
          status: 'normal'
        },
        {
          id: '2',
          date: '12月09日',
          time: '09:15',
          systolic: '135',
          diastolic: '88',
          status: 'high_normal'
        },
        {
          id: '3',
          date: '12月08日',
          time: '08:45',
          systolic: '125',
          diastolic: '80',
          status: 'normal'
        },
        {
          id: '4',
          date: '12月07日',
          time: '09:00',
          systolic: '142',
          diastolic: '92',
          status: 'high'
        },
        {
          id: '5',
          date: '12月06日',
          time: '08:20',
          systolic: '130',
          diastolic: '85',
          status: 'high_normal'
        }
      ],
      navbarStyle: {
        background: 'linear-gradient(to right, #4A90E2, #5BA0F2)'
      },
      addButtonStyle: {
        fontSize: '32rpx',
        height: '88rpx',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10rpx'
      },
      exportButtonStyle: {
        fontSize: '32rpx',
        height: '88rpx',
        background: 'linear-gradient(to right, #4A90E2, #5BA0F2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10rpx'
      }
    };
  },
  onReady() {
    this.drawChart();
  },
  methods: {
    getStatusClass(status) {
      const statusMap = {
        'low': 'status-low',
        'normal': 'status-normal',
        'high_normal': 'status-high-normal',
        'high': 'status-high',
        'very_high': 'status-very-high'
      };
      return statusMap[status] || 'status-normal';
    },
    getStatusIcon(status) {
      const iconMap = {
        'low': 'arrow-down-circle',
        'normal': 'checkmark-circle',
        'high_normal': 'alert-circle',
        'high': 'warning',
        'very_high': 'close-circle'
      };
      return iconMap[status] || 'help-circle';
    },
    getStatusColor(status) {
      const colorMap = {
        'low': '#5AC8FA',
        'normal': '#34C759',
        'high_normal': '#FF9500',
        'high': '#FF9500',
        'very_high': '#FF3B30'
      };
      return colorMap[status] || '#999999';
    },
    getStatusText(status) {
      const textMap = {
        'low': '偏低',
        'normal': '正常',
        'high_normal': '正常高值',
        'high': '偏高',
        'very_high': '过高'
      };
      return textMap[status] || '未知';
    },
    switchTimeRange(range) {
      this.currentTimeRange = range;
      // 重新绘制图表
      this.drawChart();
    },
    drawChart() {
      const ctx = uni.createCanvasContext('bloodPressureChart', this);
      
      // 获取画布尺寸
      const query = uni.createSelectorQuery().in(this);
      query.select('.chart').boundingClientRect(data => {
        if (!data) return;
        
        const width = data.width;
        const height = data.height;
        
        // 清空画布
        ctx.clearRect(0, 0, width, height);
        
        // 模拟数据
        const chartData = this.getChartData();
        
        // 绘制坐标轴
        this.drawAxis(ctx, width, height);
        
        // 绘制网格线
        this.drawGrid(ctx, width, height);
        
        // 绘制收缩压曲线
        this.drawLine(ctx, chartData.systolic, width, height, '#4A90E2');
        
        // 绘制舒张压曲线
        this.drawLine(ctx, chartData.diastolic, width, height, '#5AC8FA');
        
        // 绘制数据点
        this.drawPoints(ctx, chartData.systolic, width, height, '#4A90E2');
        this.drawPoints(ctx, chartData.diastolic, width, height, '#5AC8FA');
        
        ctx.draw();
      }).exec();
    },
    getChartData() {
      // 模拟不同时间范围的数据
      const dataMap = {
        'week': {
          labels: ['12-04', '12-05', '12-06', '12-07', '12-08', '12-09', '12-10'],
          systolic: [125, 130, 142, 125, 130, 135, 128],
          diastolic: [80, 85, 92, 80, 85, 88, 82]
        },
        'month': {
          labels: ['第1周', '第2周', '第3周', '第4周'],
          systolic: [128, 132, 125, 130],
          diastolic: [82, 85, 80, 84]
        },
        'quarter': {
          labels: ['10月', '11月', '12月'],
          systolic: [130, 128, 128],
          diastolic: [85, 82, 82]
        },
        'year': {
          labels: ['1月', '3月', '5月', '7月', '9月', '11月'],
          systolic: [135, 132, 130, 128, 128, 128],
          diastolic: [88, 86, 85, 82, 82, 82]
        }
      };
      
      return dataMap[this.currentTimeRange] || dataMap['week'];
    },
    drawAxis(ctx, width, height) {
      const padding = 40;
      const chartHeight = height - padding * 2;
      const chartWidth = width - padding * 2;
      
      ctx.setStrokeStyle('#E5E5E5');
      ctx.setLineWidth(1);
      
      // Y轴
      ctx.beginPath();
      ctx.moveTo(padding, padding);
      ctx.lineTo(padding, height - padding);
      ctx.stroke();
      
      // X轴
      ctx.beginPath();
      ctx.moveTo(padding, height - padding);
      ctx.lineTo(width - padding, height - padding);
      ctx.stroke();
    },
    drawGrid(ctx, width, height) {
      const padding = 40;
      const chartHeight = height - padding * 2;
      const chartWidth = width - padding * 2;
      
      ctx.setStrokeStyle('#F5F5F5');
      ctx.setLineWidth(1);
      
      // 水平网格线
      for (let i = 1; i <= 4; i++) {
        const y = padding + (chartHeight / 4) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
      }
      
      // 垂直网格线
      const data = this.getChartData();
      const pointGap = chartWidth / (data.labels.length - 1);
      
      for (let i = 0; i < data.labels.length; i++) {
        const x = padding + pointGap * i;
        ctx.beginPath();
        ctx.moveTo(x, padding);
        ctx.lineTo(x, height - padding);
        ctx.stroke();
      }
    },
    drawLine(ctx, data, width, height, color) {
      const padding = 40;
      const chartHeight = height - padding * 2;
      const chartWidth = width - padding * 2;
      const pointGap = chartWidth / (data.length - 1);
      
      // 找出最大值和最小值
      const maxValue = 180;
      const minValue = 60;
      const valueRange = maxValue - minValue;
      
      ctx.setStrokeStyle(color);
      ctx.setLineWidth(2);
      
      ctx.beginPath();
      for (let i = 0; i < data.length; i++) {
        const x = padding + pointGap * i;
        const y = padding + chartHeight - ((data[i] - minValue) / valueRange) * chartHeight;
        
        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();
    },
    drawPoints(ctx, data, width, height, color) {
      const padding = 40;
      const chartHeight = height - padding * 2;
      const chartWidth = width - padding * 2;
      const pointGap = chartWidth / (data.length - 1);
      
      // 找出最大值和最小值
      const maxValue = 180;
      const minValue = 60;
      const valueRange = maxValue - minValue;
      
      ctx.setFillStyle(color);
      
      for (let i = 0; i < data.length; i++) {
        const x = padding + pointGap * i;
        const y = padding + chartHeight - ((data[i] - minValue) / valueRange) * chartHeight;
        
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, 2 * Math.PI);
        ctx.fill();
      }
    },
    showReferenceInfo() {
      uni.showModal({
        title: '血压参考值说明',
        content: '血压参考值根据世界卫生组织(WHO)和国际高血压学会(ISH)的指南制定。不同年龄段的血压正常范围可能有所不同，请咨询医生获取个性化建议。',
        showCancel: false
      });
    },
    viewAllHistory() {
      uni.navigateTo({
        url: '/pages/health/blood-pressure-history'
      });
    },
    viewHistoryDetail(item) {
      uni.navigateTo({
        url: `/pages/health/blood-pressure-record-detail?id=${item.id}`
      });
    },
    addMeasurement() {
      uni.navigateTo({
        url: '/pages/health/add-blood-pressure'
      });
    },
    exportData() {
      uni.showLoading({
        title: '导出中...'
      });
      
      // 模拟导出操作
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
  background-color: #f8f9fa;
}

.blood-pressure-detail {
  padding: 20rpx;
}

.latest-data {
  background-color: #ffffff;
  border-radius: 16rpx;
  padding: 40rpx 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.05);
}

.data-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30rpx;
  
  .title {
    font-size: 36rpx;
    font-weight: bold;
    color: #333333;
  }
  
  .time {
    font-size: 28rpx;
    color: #999999;
  }
}

.data-values {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 30rpx;
  
  .value-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    
    .value {
      font-size: 72rpx;
      font-weight: bold;
      color: #333333;
      line-height: 1;
    }
    
    .unit {
      font-size: 24rpx;
      color: #999999;
      margin-top: 10rpx;
    }
    
    .label {
      font-size: 28rpx;
      color: #666666;
      margin-top: 10rpx;
    }
  }
  
  .divider {
    width: 2rpx;
    height: 100rpx;
    background-color: #E5E5E5;
    margin: 0 60rpx;
  }
}

.status {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10rpx;
  
  text {
    font-size: 32rpx;
    font-weight: bold;
  }
}

.chart-section, .reference-section, .history-section {
  background-color: #ffffff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.05);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30rpx;
  
  .title {
    font-size: 36rpx;
    font-weight: bold;
    color: #333333;
  }
  
  .more {
    font-size: 28rpx;
    color: #4A90E2;
  }
}

.time-range {
  display: flex;
  gap: 20rpx;
  
  .range-item {
    padding: 10rpx 20rpx;
    font-size: 28rpx;
    color: #666666;
    border-radius: 30rpx;
    
    &.active {
      background-color: rgba(74, 144, 226, 0.1);
      color: #4A90E2;
    }
  }
}

.chart-container {
  width: 100%;
  height: 400rpx;
  margin-bottom: 20rpx;
}

.chart {
  width: 100%;
  height: 100%;
}

.chart-legend {
  display: flex;
  justify-content: center;
  gap: 40rpx;
  
  .legend-item {
    display: flex;
    align-items: center;
    gap: 10rpx;
    
    .legend-color {
      width: 20rpx;
      height: 20rpx;
      border-radius: 4rpx;
    }
    
    text {
      font-size: 28rpx;
      color: #666666;
    }
  }
}

.reference-table {
  .table-header, .table-row {
    display: flex;
    padding: 20rpx 0;
    border-bottom: 1rpx solid #E5E5E5;
    
    .col-1 {
      flex: 1.5;
      font-size: 28rpx;
      color: #333333;
    }
    
    .col-2, .col-3 {
      flex: 1;
      font-size: 28rpx;
      color: #333333;
      text-align: center;
    }
  }
  
  .table-header {
    font-weight: bold;
    border-bottom: 2rpx solid #E5E5E5;
  }
  
  .table-row {
    &.highlight {
      background-color: rgba(74, 144, 226, 0.05);
    }
  }
}

.history-list {
  .history-item {
    display: flex;
    align-items: center;
    padding: 30rpx 0;
    border-bottom: 1rpx solid #E5E5E5;
    
    &:last-child {
      border-bottom: none;
    }
    
    .item-left {
      flex: 1.5;
      
      .date {
        font-size: 32rpx;
        color: #333333;
        display: block;
        margin-bottom: 10rpx;
      }
      
      .time {
        font-size: 26rpx;
        color: #999999;
      }
    }
    
    .item-center {
      flex: 2;
      display: flex;
      flex-direction: column;
      align-items: center;
      
      .pressure-values {
        display: flex;
        align-items: baseline;
        margin-bottom: 10rpx;
        
        .systolic, .diastolic {
          font-size: 36rpx;
          font-weight: bold;
          color: #333333;
        }
        
        .separator {
          font-size: 32rpx;
          color: #999999;
          margin: 0 10rpx;
        }
        
        .unit {
          font-size: 24rpx;
          color: #999999;
          margin-left: 10rpx;
        }
      }
      
      .status {
        font-size: 26rpx;
      }
    }
    
    .item-right {
      flex: 0.5;
      display: flex;
      justify-content: flex-end;
    }
  }
}

.action-buttons {
  display: flex;
  gap: 20rpx;
  margin-top: 40rpx;
  margin-bottom: 40rpx;
}

.action-buttons .u-button {
  flex: 1;
}
</style>