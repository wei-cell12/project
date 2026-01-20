<template>
  <view class="container">
    <u-navbar title="血糖记录详情" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="record-detail" v-if="record">
      <!-- 基本信息 -->
      <view class="info-card">
        <view class="card-header">
          <text class="title">测量信息</text>
          <view class="date">{{ record.date }} {{ record.time }}</view>
        </view>
        
        <view class="blood-sugar-display">
          <view class="blood-sugar-value">
            <text class="value">{{ record.bloodSugar }}</text>
            <text class="unit">mmol/L</text>
          </view>
          
          <view class="blood-sugar-icon">
            <u-icon name="drop" size="80" color="#FF3B30"></u-icon>
          </view>
        </view>
        
        <view class="status" :class="record.status">
          <u-icon :name="statusIcon" size="36" :color="statusColor"></u-icon>
          <text class="status-text">{{ statusText }}</text>
        </view>
      </view>
      
      <!-- 参考值 -->
      <view class="reference-card">
        <view class="card-header">
          <text class="title">血糖参考值</text>
        </view>
        
        <view class="reference-list">
          <view class="reference-item" :class="{ active: record.category === 'fasting' }">
            <view class="reference-title">空腹血糖</view>
            <view class="reference-range">3.9-6.1 mmol/L</view>
            <view class="reference-desc">空腹8小时以上的血糖值</view>
          </view>
          
          <view class="reference-item" :class="{ active: record.category === 'postprandial' }">
            <view class="reference-title">餐后血糖</view>
            <view class="reference-range">≤7.8 mmol/L</view>
            <view class="reference-desc">餐后2小时的血糖值</view>
          </view>
          
          <view class="reference-item" :class="{ active: record.category === 'random' }">
            <view class="reference-title">随机血糖</view>
            <view class="reference-range">≤11.1 mmol/L</view>
            <view class="reference-desc">一天中任意时间的血糖值</view>
          </view>
          
          <view class="reference-item" :class="{ active: record.category === 'hypoglycemia' }">
            <view class="reference-title">低血糖</view>
            <view class="reference-range">&lt;3.9 mmol/L</view>
            <view class="reference-desc">血糖值过低，可能需要立即处理</view>
          </view>
          
          <view class="reference-item" :class="{ active: record.category === 'hyperglycemia' }">
            <view class="reference-title">高血糖</view>
            <view class="reference-range">&gt;11.1 mmol/L</view>
            <view class="reference-desc">血糖值过高，需要医疗关注</view>
          </view>
        </view>
      </view>
      
      <!-- 测量详情 -->
      <view class="detail-card">
        <view class="card-header">
          <text class="title">测量详情</text>
        </view>
        
        <view class="detail-list">
          <view class="detail-item">
            <text class="label">测量时段</text>
            <text class="value">{{ record.measurementPeriod }}</text>
          </view>
          
          <view class="detail-item">
            <text class="label">测量设备</text>
            <text class="value">{{ record.device }}</text>
          </view>
          
          <view class="detail-item" v-if="record.mealTime">
            <text class="label">用餐时间</text>
            <text class="value">{{ record.mealTime }}</text>
          </view>
          
          <view class="detail-item" v-if="record.medication">
            <text class="label">用药情况</text>
            <text class="value">{{ record.medication }}</text>
          </view>
          
          <view class="detail-item" v-if="record.exercise">
            <text class="label">运动情况</text>
            <text class="value">{{ record.exercise }}</text>
          </view>
          
          <view class="detail-item" v-if="record.notes">
            <text class="label">备注</text>
            <text class="value">{{ record.notes }}</text>
          </view>
        </view>
      </view>
      
      <!-- 趋势分析 -->
      <view class="trend-card">
        <view class="card-header">
          <text class="title">趋势分析</text>
        </view>
        
        <view class="chart-container">
          <canvas canvas-id="bloodSugarChart" id="bloodSugarChart" class="chart"></canvas>
        </view>
        
        <view class="trend-info">
          <view class="trend-item">
            <text class="trend-label">7天平均</text>
            <text class="trend-value">{{ record.weeklyAvg }} mmol/L</text>
          </view>
          <view class="trend-item">
            <text class="trend-label">最高值</text>
            <text class="trend-value">{{ record.weeklyMax }} mmol/L</text>
          </view>
          <view class="trend-item">
            <text class="trend-label">最低值</text>
            <text class="trend-value">{{ record.weeklyMin }} mmol/L</text>
          </view>
        </view>
      </view>
      
      <!-- 操作按钮 -->
      <view class="action-buttons">
        <u-button 
          type="default" 
          @click="editRecord"
          :custom-style="editButtonStyle"
        >
          <u-icon name="edit" size="36" color="#4A90E2"></u-icon>
          <text>编辑</text>
        </u-button>
        
        <u-button 
          type="warning" 
          @click="deleteRecord"
          :custom-style="deleteButtonStyle"
        >
          <u-icon name="trash" size="36" color="#ffffff"></u-icon>
          <text>删除</text>
        </u-button>
        
        <u-button 
          type="primary" 
          @click="shareRecord"
          :custom-style="shareButtonStyle"
        >
          <u-icon name="share" size="36" color="#ffffff"></u-icon>
          <text>分享</text>
        </u-button>
      </view>
    </view>
    
    <!-- 加载状态 -->
    <view v-else class="loading-container">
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
      recordId: null,
      record: null,
      navbarStyle: {
        background: 'linear-gradient(to right, #4A90E2, #5BA0F2)'
      },
      editButtonStyle: {
        fontSize: '32rpx',
        height: '88rpx',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10rpx'
      },
      deleteButtonStyle: {
        fontSize: '32rpx',
        height: '88rpx',
        background: '#FF9500',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10rpx'
      },
      shareButtonStyle: {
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
  computed: {
    statusIcon() {
      const iconMap = {
        'normal': 'checkmark-circle',
        'high': 'alert-circle',
        'low': 'alert-circle'
      };
      return iconMap[this.record.status] || 'help-circle';
    },
    statusColor() {
      const colorMap = {
        'normal': '#34C759',
        'high': '#FF9500',
        'low': '#FF9500'
      };
      return colorMap[this.record.status] || '#8E8E93';
    },
    statusText() {
      const textMap = {
        'normal': '血糖正常',
        'high': '血糖偏高',
        'low': '血糖偏低'
      };
      return textMap[this.record.status] || '未知状态';
    }
  },
  onLoad(options) {
    if (options.id) {
      this.recordId = options.id;
      this.loadRecordDetail(options.id);
    }
  },
  onReady() {
    if (this.record) {
      this.drawChart();
    }
  },
  methods: {
    loadRecordDetail(id) {
      // 模拟加载血糖记录详情
      // 在实际应用中，这里应该调用API获取数据
      
      // 模拟数据
      const mockData = {
        id: id,
        date: '2023-10-15',
        time: '07:30',
        bloodSugar: '5.6',
        status: 'normal',
        category: 'fasting',
        measurementPeriod: '空腹',
        device: '强生稳捷血糖仪',
        mealTime: '',
        medication: '未服用降糖药',
        exercise: '昨晚散步30分钟',
        notes: '空腹8小时后测量',
        weeklyAvg: '6.2',
        weeklyMax: '8.5',
        weeklyMin: '4.8',
        history: [
          { date: '10-09', value: 5.8, period: '空腹' },
          { date: '10-10', value: 7.2, period: '餐后' },
          { date: '10-11', value: 5.2, period: '空腹' },
          { date: '10-12', value: 8.5, period: '餐后' },
          { date: '10-13', value: 6.1, period: '空腹' },
          { date: '10-14', value: 7.8, period: '餐后' },
          { date: '10-15', value: 5.6, period: '空腹' }
        ]
      };
      
      this.record = mockData;
      
      // 延迟绘制图表，确保DOM已渲染
      setTimeout(() => {
        this.drawChart();
      }, 500);
    },
    drawChart() {
      if (!this.record || !this.record.history) return;
      
      const ctx = uni.createCanvasContext('bloodSugarChart', this);
      const canvasWidth = 750; // 画布宽度，单位rpx
      const canvasHeight = 300; // 画布高度，单位rpx
      
      // 获取实际像素尺寸
      const systemInfo = uni.getSystemInfoSync();
      const pixelRatio = systemInfo.pixelRatio;
      const width = canvasWidth * pixelRatio;
      const height = canvasHeight * pixelRatio;
      
      // 设置画布尺寸
      ctx.scale(pixelRatio, pixelRatio);
      
      // 清空画布
      ctx.clearRect(0, 0, canvasWidth, canvasHeight);
      
      // 设置图表边距
      const margin = {
        top: 40,
        right: 40,
        bottom: 60,
        left: 60
      };
      
      // 计算图表区域
      const chartWidth = canvasWidth - margin.left - margin.right;
      const chartHeight = canvasHeight - margin.top - margin.bottom;
      
      // 获取数据
      const data = this.record.history;
      const dataLength = data.length;
      
      // 计算最大值和最小值
      const values = data.map(item => item.value);
      const maxValue = Math.max(...values) + 1;
      const minValue = Math.min(...values) - 1;
      
      // 绘制坐标轴
      ctx.beginPath();
      ctx.moveTo(margin.left, margin.top);
      ctx.lineTo(margin.left, canvasHeight - margin.bottom);
      ctx.lineTo(canvasWidth - margin.right, canvasHeight - margin.bottom);
      ctx.setStrokeStyle('#E0E0E0');
      ctx.stroke();
      
      // 绘制Y轴刻度
      const ySteps = 5;
      const yStepValue = (maxValue - minValue) / ySteps;
      
      ctx.setFontSize(24);
      ctx.setFillStyle('#666666');
      ctx.setTextAlign('right');
      
      for (let i = 0; i <= ySteps; i++) {
        const y = margin.top + (chartHeight / ySteps) * i;
        const value = (maxValue - yStepValue * i).toFixed(1);
        
        // 绘制刻度线
        ctx.beginPath();
        ctx.moveTo(margin.left - 10, y);
        ctx.lineTo(margin.left, y);
        ctx.setStrokeStyle('#E0E0E0');
        ctx.stroke();
        
        // 绘制刻度值
        ctx.fillText(value, margin.left - 15, y + 8);
        
        // 绘制网格线
        if (i > 0) {
          ctx.beginPath();
          ctx.setLineDash([5, 5]);
          ctx.moveTo(margin.left, y);
          ctx.lineTo(canvasWidth - margin.right, y);
          ctx.setStrokeStyle('#F0F0F0');
          ctx.stroke();
          ctx.setLineDash([]);
        }
      }
      
      // 绘制X轴刻度
      ctx.setTextAlign('center');
      const xStep = chartWidth / (dataLength - 1);
      
      for (let i = 0; i < dataLength; i++) {
        const x = margin.left + xStep * i;
        
        // 绘制刻度线
        ctx.beginPath();
        ctx.moveTo(x, canvasHeight - margin.bottom);
        ctx.lineTo(x, canvasHeight - margin.bottom + 10);
        ctx.setStrokeStyle('#E0E0E0');
        ctx.stroke();
        
        // 绘制刻度值
        ctx.fillText(data[i].date, x, canvasHeight - margin.bottom + 30);
        
        // 绘制测量时段标签
        ctx.setFontSize(20);
        ctx.setFillStyle('#999999');
        ctx.fillText(data[i].period, x, canvasHeight - margin.bottom + 50);
        ctx.setFontSize(24);
        ctx.setFillStyle('#666666');
      }
      
      // 绘制数据线
      ctx.beginPath();
      ctx.setLineWidth(3);
      ctx.setStrokeStyle('#4A90E2');
      
      for (let i = 0; i < dataLength; i++) {
        const x = margin.left + xStep * i;
        const y = margin.top + chartHeight - ((data[i].value - minValue) / (maxValue - minValue)) * chartHeight;
        
        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      
      ctx.stroke();
      
      // 绘制数据点
      for (let i = 0; i < dataLength; i++) {
        const x = margin.left + xStep * i;
        const y = margin.top + chartHeight - ((data[i].value - minValue) / (maxValue - minValue)) * chartHeight;
        
        // 外圆
        ctx.beginPath();
        ctx.arc(x, y, 8, 0, 2 * Math.PI);
        ctx.setFillStyle('#FFFFFF');
        ctx.fill();
        ctx.setStrokeStyle('#4A90E2');
        ctx.setLineWidth(3);
        ctx.stroke();
        
        // 内圆
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, 2 * Math.PI);
        ctx.setFillStyle('#4A90E2');
        ctx.fill();
      }
      
      // 绘制当前值点
      const currentIndex = dataLength - 1;
      const currentX = margin.left + xStep * currentIndex;
      const currentY = margin.top + chartHeight - ((data[currentIndex].value - minValue) / (maxValue - minValue)) * chartHeight;
      
      // 外圆
      ctx.beginPath();
      ctx.arc(currentX, currentY, 10, 0, 2 * Math.PI);
      ctx.setFillStyle('#FFFFFF');
      ctx.fill();
      ctx.setStrokeStyle('#FF3B30');
      ctx.setLineWidth(3);
      ctx.stroke();
      
      // 内圆
      ctx.beginPath();
      ctx.arc(currentX, currentY, 5, 0, 2 * Math.PI);
      ctx.setFillStyle('#FF3B30');
      ctx.fill();
      
      // 绘制当前值标签
      ctx.beginPath();
      ctx.arc(currentX, currentY - 30, 30, 0, 2 * Math.PI);
      ctx.setFillStyle('#FF3B30');
      ctx.fill();
      
      ctx.setFontSize(20);
      ctx.setFillStyle('#FFFFFF');
      ctx.setTextAlign('center');
      ctx.fillText(data[currentIndex].value.toString(), currentX, currentY - 25);
      
      // 绘制图表标题
      ctx.setFontSize(28);
      ctx.setFillStyle('#333333');
      ctx.setTextAlign('center');
      ctx.fillText('7天血糖趋势', canvasWidth / 2, 25);
      
      ctx.draw();
    },
    editRecord() {
      uni.navigateTo({
        url: `/pages/health/edit-blood-sugar?id=${this.recordId}`
      });
    },
    deleteRecord() {
      uni.showModal({
        title: '删除确认',
        content: '确定要删除这条血糖记录吗？删除后无法恢复。',
        success: (res) => {
          if (res.confirm) {
            uni.showLoading({
              title: '删除中...'
            });
            
            // 模拟删除操作
            setTimeout(() => {
              uni.hideLoading();
              uni.showToast({
                title: '删除成功',
                icon: 'success'
              });
              
              setTimeout(() => {
                uni.navigateBack();
              }, 1500);
            }, 1500);
          }
        }
      });
    },
    shareRecord() {
      // 构建分享内容
      const shareContent = `血糖测量记录\n日期：${this.record.date} ${this.record.time}\n血糖：${this.record.bloodSugar} mmol/L\n时段：${this.record.measurementPeriod}\n状态：${this.statusText}`;
      
      // 复制到剪贴板
      uni.setClipboardData({
        data: shareContent,
        success: () => {
          uni.showToast({
            title: '已复制到剪贴板',
            icon: 'success'
          });
        }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.container {
  background-color: #f5f7fa;
  min-height: 100vh;
}

.record-detail {
  padding: 20rpx;
}

.info-card {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30rpx;
  
  .title {
    font-size: 36rpx;
    font-weight: bold;
    color: #333333;
  }
  
  .date {
    font-size: 28rpx;
    color: #666666;
  }
}

.blood-sugar-display {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30rpx;
  
  .blood-sugar-value {
    display: flex;
    align-items: baseline;
    
    .value {
      font-size: 80rpx;
      font-weight: bold;
      color: #333333;
      line-height: 1;
    }
    
    .unit {
      font-size: 28rpx;
      color: #666666;
      margin-left: 10rpx;
    }
  }
  
  .blood-sugar-icon {
    animation: pulse 2s infinite;
  }
}

@keyframes pulse {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
  100% {
    transform: scale(1);
  }
}

.status {
  display: flex;
  align-items: center;
  padding: 20rpx 30rpx;
  border-radius: 16rpx;
  
  &.normal {
    background-color: rgba(52, 199, 89, 0.1);
  }
  
  &.high {
    background-color: rgba(255, 149, 0, 0.1);
  }
  
  &.low {
    background-color: rgba(255, 149, 0, 0.1);
  }
  
  .status-text {
    font-size: 32rpx;
    font-weight: bold;
    margin-left: 20rpx;
  }
  
  &.normal .status-text {
    color: #34C759;
  }
  
  &.high .status-text {
    color: #FF9500;
  }
  
  &.low .status-text {
    color: #FF9500;
  }
}

.reference-card {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.reference-list {
  .reference-item {
    padding: 24rpx 0;
    border-bottom: 1rpx solid #f0f0f0;
    
    &:last-child {
      border-bottom: none;
    }
    
    &.active {
      background-color: rgba(74, 144, 226, 0.05);
      border-radius: 12rpx;
      padding: 24rpx;
      margin: 0 -24rpx;
      
      .reference-title {
        color: #4A90E2;
        font-weight: bold;
      }
    }
    
    .reference-title {
      font-size: 32rpx;
      font-weight: bold;
      color: #333333;
      margin-bottom: 8rpx;
    }
    
    .reference-range {
      font-size: 30rpx;
      color: #4A90E2;
      font-weight: bold;
      margin-bottom: 8rpx;
    }
    
    .reference-desc {
      font-size: 26rpx;
      color: #666666;
      line-height: 1.4;
    }
  }
}

.detail-card {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.detail-list {
  .detail-item {
    display: flex;
    justify-content: space-between;
    padding: 20rpx 0;
    border-bottom: 1rpx solid #f0f0f0;
    
    &:last-child {
      border-bottom: none;
    }
    
    .label {
      font-size: 30rpx;
      color: #666666;
      width: 180rpx;
    }
    
    .value {
      font-size: 30rpx;
      color: #333333;
      flex: 1;
      text-align: right;
    }
  }
}

.trend-card {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.chart-container {
  margin: 30rpx 0;
  
  .chart {
    width: 100%;
    height: 300rpx;
  }
}

.trend-info {
  display: flex;
  justify-content: space-between;
  
  .trend-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    
    .trend-label {
      font-size: 26rpx;
      color: #666666;
      margin-bottom: 10rpx;
    }
    
    .trend-value {
      font-size: 32rpx;
      font-weight: bold;
      color: #333333;
    }
  }
}

.action-buttons {
  display: flex;
  gap: 20rpx;
  margin-top: 30rpx;
  
  button {
    flex: 1;
  }
}

.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 60vh;
  
  .loading-text {
    font-size: 30rpx;
    color: #666666;
    margin-top: 20rpx;
  }
}
</style>