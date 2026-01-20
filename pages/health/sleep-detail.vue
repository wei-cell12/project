<template>
  <view class="container">
    <u-navbar title="睡眠详情" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="sleep-detail">
      <!-- 最新睡眠数据 -->
      <view class="latest-data">
        <view class="data-header">
          <text class="title">昨晚睡眠</text>
          <text class="time">{{ latestData.sleepDate }}</text>
        </view>
        
        <view class="sleep-score">
          <view class="score-circle">
            <u-circle-progress 
              :percent="latestData.sleepScore" 
              active-color="#4A90E2"
              width="200"
              border-width="10"
            >
              <view class="score-content">
                <text class="score-value">{{ latestData.sleepScore }}</text>
                <text class="score-label">睡眠评分</text>
              </view>
            </u-circle-progress>
          </view>
          
          <view class="sleep-info">
            <view class="info-item">
              <u-icon name="clock" size="40" color="#4A90E2"></u-icon>
              <view class="info-content">
                <text class="info-value">{{ latestData.duration }}</text>
                <text class="info-label">睡眠时长</text>
              </view>
            </view>
            
            <view class="info-item">
              <u-icon name="moon" size="40" color="#5AC8FA"></u-icon>
              <view class="info-content">
                <text class="info-value">{{ latestData.deepSleep }}</text>
                <text class="info-label">深度睡眠</text>
              </view>
            </view>
            
            <view class="info-item">
              <u-icon name="sunny" size="40" color="#FFCC00"></u-icon>
              <view class="info-content">
                <text class="info-value">{{ latestData.lightSleep }}</text>
                <text class="info-label">浅度睡眠</text>
              </view>
            </view>
          </view>
        </view>
        
        <view class="sleep-status" :class="getStatusClass(latestData.status)">
          <u-icon :name="getStatusIcon(latestData.status)" size="36" :color="getStatusColor(latestData.status)"></u-icon>
          <text :style="{ color: getStatusColor(latestData.status) }">{{ getStatusText(latestData.status) }}</text>
        </view>
      </view>
      
      <!-- 睡眠阶段分布 -->
      <view class="sleep-stages-section">
        <view class="section-header">
          <text class="title">睡眠阶段分布</text>
          <text class="time">{{ latestData.sleepDate }}</text>
        </view>
        
        <view class="stages-chart">
          <canvas canvas-id="sleepStagesChart" id="sleepStagesChart" class="chart"></canvas>
        </view>
        
        <view class="stages-legend">
          <view 
            v-for="(stage, index) in sleepStages" 
            :key="index"
            class="legend-item"
          >
            <view class="legend-color" :style="{ backgroundColor: stage.color }"></view>
            <text class="legend-name">{{ stage.name }}</text>
            <text class="legend-time">{{ stage.time }}</text>
          </view>
        </view>
      </view>
      
      <!-- 睡眠趋势 -->
      <view class="trend-section">
        <view class="section-header">
          <text class="title">睡眠趋势</text>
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
        
        <view class="trend-chart">
          <canvas canvas-id="sleepTrendChart" id="sleepTrendChart" class="chart"></canvas>
        </view>
        
        <view class="trend-legend">
          <view class="legend-item">
            <view class="legend-color" style="background-color: #4A90E2;"></view>
            <text>睡眠时长</text>
          </view>
          <view class="legend-item">
            <view class="legend-color" style="background-color: #5AC8FA;"></view>
            <text>深度睡眠</text>
          </view>
        </view>
      </view>
      
      <!-- 睡眠建议 -->
      <view class="advice-section">
        <view class="section-header">
          <text class="title">睡眠建议</text>
          <u-icon name="refresh" size="36" color="#4A90E2" @click="refreshAdvice"></u-icon>
        </view>
        
        <view class="advice-list">
          <view 
            v-for="(advice, index) in sleepAdvice" 
            :key="index"
            class="advice-item"
          >
            <view class="advice-icon">
              <u-icon :name="advice.icon" size="40" :color="advice.color"></u-icon>
            </view>
            <view class="advice-content">
              <text class="advice-title">{{ advice.title }}</text>
              <text class="advice-desc">{{ advice.description }}</text>
            </view>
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
              <text class="weekday">{{ item.weekday }}</text>
            </view>
            
            <view class="item-center">
              <view class="sleep-info">
                <text class="duration">{{ item.duration }}</text>
                <text class="score" :style="{ color: getScoreColor(item.score) }">{{ item.score }}分</text>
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
          @click="addSleepData"
          :custom-style="addButtonStyle"
        >
          <u-icon name="plus" size="36" color="#4A90E2"></u-icon>
          <text>添加睡眠</text>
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
        sleepDate: '2023-12-10',
        sleepScore: 85,
        duration: '7小时30分',
        deepSleep: '2小时15分',
        lightSleep: '5小时15分',
        status: 'good'
      },
      sleepStages: [
        { name: '清醒', time: '15分钟', color: '#FFCC00' },
        { name: '浅睡眠', time: '4小时', color: '#5AC8FA' },
        { name: '深睡眠', time: '2小时', color: '#4A90E2' },
        { name: 'REM睡眠', time: '1小时15分', color: '#9C27B0' }
      ],
      currentTimeRange: 'week',
      timeRanges: [
        { value: 'week', name: '一周' },
        { value: 'month', name: '一月' },
        { value: 'quarter', name: '三月' },
        { value: 'year', name: '一年' }
      ],
      sleepAdvice: [
        {
          icon: 'clock',
          title: '规律作息',
          description: '建议每天同一时间上床睡觉和起床，有助于调节生物钟',
          color: '#4A90E2'
        },
        {
          icon: 'moon',
          title: '改善睡眠环境',
          description: '保持卧室安静、黑暗、凉爽，使用舒适的床垫和枕头',
          color: '#5AC8FA'
        },
        {
          icon: 'coffee',
          title: '避免刺激物',
          description: '睡前6小时避免咖啡因，睡前3小时避免酒精和尼古丁',
          color: '#FF9500'
        },
        {
          icon: 'phone',
          title: '减少屏幕时间',
          description: '睡前1小时避免使用电子设备，蓝光会影响褪黑素分泌',
          color: '#9C27B0'
        }
      ],
      historyData: [
        {
          id: '1',
          date: '12月10日',
          weekday: '周日',
          duration: '7小时30分',
          score: 85,
          status: 'good'
        },
        {
          id: '2',
          date: '12月09日',
          weekday: '周六',
          duration: '8小时15分',
          score: 90,
          status: 'excellent'
        },
        {
          id: '3',
          date: '12月08日',
          weekday: '周五',
          duration: '6小时45分',
          score: 75,
          status: 'fair'
        },
        {
          id: '4',
          date: '12月07日',
          weekday: '周四',
          duration: '7小时',
          score: 80,
          status: 'good'
        },
        {
          id: '5',
          date: '12月06日',
          weekday: '周三',
          duration: '5小时30分',
          score: 65,
          status: 'poor'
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
    this.drawStagesChart();
    this.drawTrendChart();
  },
  methods: {
    getStatusClass(status) {
      const statusMap = {
        'excellent': 'status-excellent',
        'good': 'status-good',
        'fair': 'status-fair',
        'poor': 'status-poor'
      };
      return statusMap[status] || 'status-good';
    },
    getStatusIcon(status) {
      const iconMap = {
        'excellent': 'star-fill',
        'good': 'checkmark-circle',
        'fair': 'alert-circle',
        'poor': 'close-circle'
      };
      return iconMap[status] || 'help-circle';
    },
    getStatusColor(status) {
      const colorMap = {
        'excellent': '#34C759',
        'good': '#4A90E2',
        'fair': '#FF9500',
        'poor': '#FF3B30'
      };
      return colorMap[status] || '#999999';
    },
    getStatusText(status) {
      const textMap = {
        'excellent': '优秀',
        'good': '良好',
        'fair': '一般',
        'poor': '较差'
      };
      return textMap[status] || '未知';
    },
    getScoreColor(score) {
      if (score >= 90) return '#34C759';
      if (score >= 80) return '#4A90E2';
      if (score >= 70) return '#FF9500';
      return '#FF3B30';
    },
    switchTimeRange(range) {
      this.currentTimeRange = range;
      // 重新绘制趋势图
      this.drawTrendChart();
    },
    drawStagesChart() {
      const ctx = uni.createCanvasContext('sleepStagesChart', this);
      
      // 获取画布尺寸
      const query = uni.createSelectorQuery().in(this);
      query.select('.stages-chart .chart').boundingClientRect(data => {
        if (!data) return;
        
        const width = data.width;
        const height = data.height;
        
        // 清空画布
        ctx.clearRect(0, 0, width, height);
        
        // 计算每个阶段的时间占比
        const totalMinutes = 450; // 总睡眠时间（分钟）
        const stages = [
          { name: '清醒', minutes: 15, color: '#FFCC00' },
          { name: '浅睡眠', minutes: 240, color: '#5AC8FA' },
          { name: '深睡眠', minutes: 120, color: '#4A90E2' },
          { name: 'REM睡眠', minutes: 75, color: '#9C27B0' }
        ];
        
        // 绘制睡眠阶段条形图
        let currentX = 0;
        stages.forEach(stage => {
          const stageWidth = (stage.minutes / totalMinutes) * width;
          
          ctx.setFillStyle(stage.color);
          ctx.fillRect(currentX, 0, stageWidth, height);
          
          currentX += stageWidth;
        });
        
        ctx.draw();
      }).exec();
    },
    drawTrendChart() {
      const ctx = uni.createCanvasContext('sleepTrendChart', this);
      
      // 获取画布尺寸
      const query = uni.createSelectorQuery().in(this);
      query.select('.trend-chart .chart').boundingClientRect(data => {
        if (!data) return;
        
        const width = data.width;
        const height = data.height;
        
        // 清空画布
        ctx.clearRect(0, 0, width, height);
        
        // 获取趋势数据
        const trendData = this.getTrendData();
        
        // 绘制坐标轴
        this.drawAxis(ctx, width, height);
        
        // 绘制网格线
        this.drawGrid(ctx, width, height);
        
        // 绘制睡眠时长曲线
        this.drawLine(ctx, trendData.duration, width, height, '#4A90E2');
        
        // 绘制深度睡眠曲线
        this.drawLine(ctx, trendData.deepSleep, width, height, '#5AC8FA');
        
        // 绘制数据点
        this.drawPoints(ctx, trendData.duration, width, height, '#4A90E2');
        this.drawPoints(ctx, trendData.deepSleep, width, height, '#5AC8FA');
        
        ctx.draw();
      }).exec();
    },
    getTrendData() {
      // 模拟不同时间范围的数据
      const dataMap = {
        'week': {
          labels: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
          duration: [7.5, 6.8, 5.5, 7.0, 6.8, 8.2, 7.5],
          deepSleep: [2.0, 1.8, 1.2, 1.9, 1.7, 2.5, 2.2]
        },
        'month': {
          labels: ['第1周', '第2周', '第3周', '第4周'],
          duration: [7.2, 7.5, 7.0, 7.3],
          deepSleep: [2.0, 2.1, 1.9, 2.0]
        },
        'quarter': {
          labels: ['10月', '11月', '12月'],
          duration: [7.0, 7.2, 7.3],
          deepSleep: [1.8, 2.0, 2.0]
        },
        'year': {
          labels: ['1月', '3月', '5月', '7月', '9月', '11月'],
          duration: [6.8, 7.0, 7.2, 7.3, 7.2, 7.3],
          deepSleep: [1.7, 1.8, 1.9, 2.0, 2.0, 2.0]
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
      const data = this.getTrendData();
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
      const maxValue = 10;
      const minValue = 0;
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
      const maxValue = 10;
      const minValue = 0;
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
    refreshAdvice() {
      uni.showLoading({
        title: '刷新中...'
      });
      
      // 模拟刷新建议
      setTimeout(() => {
        uni.hideLoading();
        uni.showToast({
          title: '已更新建议',
          icon: 'success'
        });
      }, 1500);
    },
    viewAllHistory() {
      uni.navigateTo({
        url: '/pages/health/sleep-history'
      });
    },
    viewHistoryDetail(item) {
      uni.navigateTo({
        url: `/pages/health/sleep-record-detail?id=${item.id}`
      });
    },
    addSleepData() {
      uni.navigateTo({
        url: '/pages/health/add-sleep-data'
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

.sleep-detail {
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

.sleep-score {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 30rpx;
}

.score-circle {
  flex: 1;
  display: flex;
  justify-content: center;
}

.score-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  
  .score-value {
    font-size: 48rpx;
    font-weight: bold;
    color: #333333;
    line-height: 1;
  }
  
  .score-label {
    font-size: 24rpx;
    color: #666666;
    margin-top: 10rpx;
  }
}

.sleep-info {
  flex: 1.5;
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 20rpx;
}

.info-content {
  display: flex;
  flex-direction: column;
  
  .info-value {
    font-size: 32rpx;
    font-weight: bold;
    color: #333333;
    line-height: 1;
  }
  
  .info-label {
    font-size: 24rpx;
    color: #666666;
    margin-top: 5rpx;
  }
}

.sleep-status {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10rpx;
  
  text {
    font-size: 32rpx;
    font-weight: bold;
  }
}

.sleep-stages-section, .trend-section, .advice-section, .history-section {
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
  
  .time {
    font-size: 28rpx;
    color: #999999;
  }
  
  .more {
    font-size: 28rpx;
    color: #4A90E2;
  }
}

.stages-chart, .trend-chart {
  width: 100%;
  height: 200rpx;
  margin-bottom: 20rpx;
}

.chart {
  width: 100%;
  height: 100%;
}

.stages-legend, .trend-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 20rpx;
  justify-content: center;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 10rpx;
  
  .legend-color {
    width: 20rpx;
    height: 20rpx;
    border-radius: 4rpx;
  }
  
  .legend-name {
    font-size: 28rpx;
    color: #333333;
  }
  
  .legend-time {
    font-size: 26rpx;
    color: #666666;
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

.advice-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.advice-item {
  display: flex;
  align-items: flex-start;
  gap: 20rpx;
  padding: 20rpx;
  border-radius: 12rpx;
  background-color: #f8f9fa;
}

.advice-icon {
  flex-shrink: 0;
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  background-color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.advice-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  
  .advice-title {
    font-size: 32rpx;
    font-weight: bold;
    color: #333333;
    margin-bottom: 10rpx;
  }
  
  .advice-desc {
    font-size: 28rpx;
    color: #666666;
    line-height: 1.5;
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
      
      .weekday {
        font-size: 26rpx;
        color: #999999;
      }
    }
    
    .item-center {
      flex: 2;
      display: flex;
      flex-direction: column;
      align-items: center;
      
      .sleep-info {
        display: flex;
        align-items: center;
        gap: 20rpx;
        margin-bottom: 10rpx;
        
        .duration {
          font-size: 32rpx;
          font-weight: bold;
          color: #333333;
        }
        
        .score {
          font-size: 32rpx;
          font-weight: bold;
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