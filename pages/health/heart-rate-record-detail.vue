<template>
  <view class="container">
    <u-navbar title="心率记录详情" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="record-detail" v-if="record">
      <!-- 基本信息 -->
      <view class="info-card">
        <view class="card-header">
          <text class="title">测量信息</text>
          <view class="date">{{ record.date }} {{ record.time }}</view>
        </view>
        
        <view class="heart-rate-display">
          <view class="heart-rate-value">
            <text class="value">{{ record.heartRate }}</text>
            <text class="unit">次/分</text>
          </view>
          
          <view class="heart-rate-icon">
            <u-icon name="heart-fill" size="80" color="#FF3B30"></u-icon>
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
          <text class="title">心率参考值</text>
        </view>
        
        <view class="reference-list">
          <view class="reference-item" :class="{ active: record.category === 'resting' }">
            <view class="reference-title">静息心率</view>
            <view class="reference-range">60-100次/分</view>
            <view class="reference-desc">正常成年人在安静状态下的心率</view>
          </view>
          
          <view class="reference-item" :class="{ active: record.category === 'exercise' }">
            <view class="reference-title">运动心率</view>
            <view class="reference-range">100-160次/分</view>
            <view class="reference-desc">中等强度运动时的心率范围</view>
          </view>
          
          <view class="reference-item" :class="{ active: record.category === 'bradycardia' }">
            <view class="reference-title">心动过缓</view>
            <view class="reference-range">&lt;60次/分</view>
            <view class="reference-desc">心率低于正常范围，可能需要医疗关注</view>
          </view>
          
          <view class="reference-item" :class="{ active: record.category === 'tachycardia' }">
            <view class="reference-title">心动过速</view>
            <view class="reference-range">&gt;100次/分</view>
            <view class="reference-desc">心率高于正常范围，可能需要医疗关注</view>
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
            <text class="label">测量状态</text>
            <text class="value">{{ record.measurementState }}</text>
          </view>
          
          <view class="detail-item">
            <text class="label">测量设备</text>
            <text class="value">{{ record.device }}</text>
          </view>
          
          <view class="detail-item" v-if="record.activity">
            <text class="label">活动状态</text>
            <text class="value">{{ record.activity }}</text>
          </view>
          
          <view class="detail-item" v-if="record.mood">
            <text class="label">情绪状态</text>
            <text class="value">{{ record.mood }}</text>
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
          <canvas canvas-id="heartRateChart" id="heartRateChart" class="chart"></canvas>
        </view>
        
        <view class="trend-info">
          <view class="trend-item">
            <text class="trend-label">7天平均</text>
            <text class="trend-value">{{ record.weeklyAvg }}次/分</text>
          </view>
          <view class="trend-item">
            <text class="trend-label">最高值</text>
            <text class="trend-value">{{ record.weeklyMax }}次/分</text>
          </view>
          <view class="trend-item">
            <text class="trend-label">最低值</text>
            <text class="trend-value">{{ record.weeklyMin }}次/分</text>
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
        'normal': '心率正常',
        'high': '心率偏高',
        'low': '心率偏低'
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
      // 模拟加载心率记录详情
      // 在实际应用中，这里应该调用API获取数据
      
      // 模拟数据
      const mockData = {
        id: id,
        date: '2023-10-15',
        time: '09:30',
        heartRate: '72',
        status: 'normal',
        category: 'resting',
        measurementState: '静息状态',
        device: '华为手环 B6',
        activity: '静坐',
        mood: '平静',
        notes: '早晨起床后测量',
        weeklyAvg: '75',
        weeklyMax: '95',
        weeklyMin: '62',
        history: [
          { date: '10-09', value: 68 },
          { date: '10-10', value: 72 },
          { date: '10-11', value: 75 },
          { date: '10-12', value: 80 },
          { date: '10-13', value: 70 },
          { date: '10-14', value: 74 },
          { date: '10-15', value: 72 }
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
      
      const ctx = uni.createCanvasContext('heartRateChart', this);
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
      const maxValue = Math.max(...values) + 10;
      const minValue = Math.min(...values) - 10;
      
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
        const value = Math.round(maxValue - yStepValue * i);
        
        // 绘制刻度线
        ctx.beginPath();
        ctx.moveTo(margin.left - 10, y);
        ctx.lineTo(margin.left, y);
        ctx.setStrokeStyle('#E0E0E0');
        ctx.stroke();
        
        // 绘制刻度值
        ctx.fillText(value.toString(), margin.left - 15, y + 8);
        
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
      ctx.fillText('7天心率趋势', canvasWidth / 2, 25);
      
      ctx.draw();
    },
    editRecord() {
      uni.navigateTo({
        url: `/pages/health/edit-heart-rate?id=${this.recordId}`
      });
    },
    deleteRecord() {
      uni.showModal({
        title: '删除确认',
        content: '确定要删除这条心率记录吗？删除后无法恢复。',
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
      const shareContent = `心率测量记录\n日期：${this.record.date} ${this.record.time}\n心率：${this.record.heartRate} 次/分\n状态：${this.statusText}`;
      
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
  min-height: 100vh;
  background-color: #f5f7fa;
}

.record-detail {
  padding: 20rpx;
}

.info-card, .reference-card, .detail-card, .trend-card {
  background-color: #ffffff;
  border-radius: 16rpx;
  margin-bottom: 30rpx;
  padding: 30rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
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

.heart-rate-display {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30rpx;
}

.heart-rate-value {
  display: flex;
  align-items: baseline;
  
  .value {
    font-size: 80rpx;
    font-weight: bold;
    color: #FF3B30;
    line-height: 1;
  }
  
  .unit {
    font-size: 30rpx;
    color: #666666;
    margin-left: 15rpx;
  }
}

.heart-rate-icon {
  animation: heartbeat 1.5s ease-in-out infinite;
}

@keyframes heartbeat {
  0% { transform: scale(1); }
  25% { transform: scale(1.1); }
  50% { transform: scale(1); }
  75% { transform: scale(1.1); }
  100% { transform: scale(1); }
}

.status {
  display: flex;
  align-items: center;
  padding: 20rpx;
  border-radius: 12rpx;
  
  &.normal {
    background-color: rgba(52, 199, 89, 0.1);
  }
  
  &.high, &.low {
    background-color: rgba(255, 149, 0, 0.1);
  }
  
  .status-text {
    font-size: 30rpx;
    font-weight: bold;
    margin-left: 10rpx;
  }
}

.reference-list {
  .reference-item {
    padding: 20rpx;
    border-radius: 12rpx;
    margin-bottom: 15rpx;
    border: 1rpx solid #f0f0f0;
    
    &.active {
      background-color: rgba(74, 144, 226, 0.1);
      border-color: #4A90E2;
    }
    
    &:last-child {
      margin-bottom: 0;
    }
    
    .reference-title {
      font-size: 32rpx;
      font-weight: bold;
      color: #333333;
      margin-bottom: 10rpx;
    }
    
    .reference-range {
      font-size: 28rpx;
      color: #4A90E2;
      margin-bottom: 8rpx;
    }
    
    .reference-desc {
      font-size: 26rpx;
      color: #666666;
      line-height: 1.4;
    }
  }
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
    }
    
    .value {
      font-size: 30rpx;
      color: #333333;
      font-weight: bold;
    }
  }
}

.chart-container {
  width: 100%;
  height: 300rpx;
  margin-bottom: 20rpx;
}

.chart {
  width: 100%;
  height: 100%;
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
      margin-bottom: 8rpx;
    }
    
    .trend-value {
      font-size: 32rpx;
      font-weight: bold;
      color: #4A90E2;
    }
  }
}

.action-buttons {
  display: flex;
  gap: 20rpx;
  margin-top: 40rpx;
}

.action-buttons .u-button {
  flex: 1;
}

.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 400rpx;
}

.loading-text {
  font-size: 30rpx;
  color: #666666;
  margin-top: 20rpx;
}
</style>