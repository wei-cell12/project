<template>
  <view class="container">
    <u-navbar title="睡眠记录详情" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="sleep-detail" v-if="sleepRecord">
      <!-- 日期和评分 -->
      <view class="date-score">
        <view class="date-info">
          <text class="date">{{ sleepRecord.date }}</text>
          <text class="weekday">{{ sleepRecord.weekday }}</text>
        </view>
        
        <view class="score-info">
          <u-circle-progress 
            :percent="sleepRecord.score" 
            active-color="#4A90E2"
            width="150"
            border-width="8"
          >
            <view class="score-content">
              <text class="score-value">{{ sleepRecord.score }}</text>
              <text class="score-label">睡眠评分</text>
            </view>
          </u-circle-progress>
          
          <view class="status" :class="getStatusClass(sleepRecord.status)">
            <u-icon :name="getStatusIcon(sleepRecord.status)" size="36" :color="getStatusColor(sleepRecord.status)"></u-icon>
            <text :style="{ color: getStatusColor(sleepRecord.status) }">{{ getStatusText(sleepRecord.status) }}</text>
          </view>
        </view>
      </view>
      
      <!-- 睡眠时长 -->
      <view class="sleep-duration">
        <view class="section-title">睡眠时长</view>
        
        <view class="duration-chart">
          <view class="total-duration">
            <text class="duration-value">{{ sleepRecord.duration }}</text>
            <text class="duration-label">总睡眠时长</text>
          </view>
          
          <view class="duration-breakdown">
            <view class="breakdown-item">
              <view class="color-indicator" style="background-color: #5AC8FA;"></view>
              <text class="breakdown-label">浅度睡眠</text>
              <text class="breakdown-value">{{ sleepRecord.lightSleep }}</text>
            </view>
            
            <view class="breakdown-item">
              <view class="color-indicator" style="background-color: #4A90E2;"></view>
              <text class="breakdown-label">深度睡眠</text>
              <text class="breakdown-value">{{ sleepRecord.deepSleep }}</text>
            </view>
            
            <view class="breakdown-item">
              <view class="color-indicator" style="background-color: #FFCC00;"></view>
              <text class="breakdown-label">清醒时间</text>
              <text class="breakdown-value">{{ sleepRecord.awakeTime }}</text>
            </view>
          </view>
        </view>
      </view>
      
      <!-- 睡眠阶段 -->
      <view class="sleep-stages">
        <view class="section-title">睡眠阶段分布</view>
        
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
            <text class="legend-percent">{{ stage.percent }}%</text>
          </view>
        </view>
      </view>
      
      <!-- 睡眠质量分析 -->
      <view class="quality-analysis">
        <view class="section-title">睡眠质量分析</view>
        
        <view class="analysis-items">
          <view 
            v-for="(item, index) in qualityAnalysis" 
            :key="index"
            class="analysis-item"
          >
            <view class="item-icon">
              <u-icon :name="item.icon" size="40" :color="item.color"></u-icon>
            </view>
            <view class="item-content">
              <text class="item-title">{{ item.title }}</text>
              <text class="item-value">{{ item.value }}</text>
              <text class="item-desc">{{ item.description }}</text>
            </view>
          </view>
        </view>
      </view>
      
      <!-- 睡眠建议 -->
      <view class="sleep-advice">
        <view class="section-title">睡眠建议</view>
        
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
      
      <!-- 备注 -->
      <view class="notes-section" v-if="sleepRecord.notes">
        <view class="section-title">备注</view>
        
        <view class="notes-content">
          <text>{{ sleepRecord.notes }}</text>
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
          <text>编辑记录</text>
        </u-button>
        
        <u-button 
          type="error" 
          @click="deleteRecord"
          :custom-style="deleteButtonStyle"
        >
          <u-icon name="trash" size="36" color="#ffffff"></u-icon>
          <text>删除记录</text>
        </u-button>
      </view>
    </view>
    
    <view v-else class="loading">
      <u-loading mode="flower" size="80"></u-loading>
      <text class="loading-text">加载中...</text>
    </view>
  </view>
</template>

<script>
var vk = uni.vk;
export default {
  data() {
    return {
      recordId: '',
      sleepRecord: null,
      sleepStages: [],
      qualityAnalysis: [],
      sleepAdvice: [],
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
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10rpx'
      }
    };
  },
  onLoad(options) {
    if (options.id) {
      this.recordId = options.id;
      this.loadSleepRecord();
    }
  },
  onReady() {
    // 等待数据加载完成后再绘制图表
    if (this.sleepRecord) {
      this.drawStagesChart();
    }
  },
  methods: {
    loadSleepRecord() {
      // 模拟加载睡眠记录数据
      const recordData = {
        id: this.recordId,
        date: '12月10日',
        weekday: '周日',
        duration: '7小时30分',
        score: 85,
        status: 'good',
        deepSleep: '2小时15分',
        lightSleep: '5小时15分',
        awakeTime: '15分钟',
        sleepDate: '2023-12-10',
        notes: '昨晚睡眠质量较好，深度睡眠时间充足，但入睡时间稍晚，建议提前15分钟上床。'
      };
      
      this.sleepRecord = recordData;
      
      // 设置睡眠阶段数据
      this.sleepStages = [
        { name: '清醒', time: '15分钟', percent: 3, color: '#FFCC00' },
        { name: '浅睡眠', time: '4小时', percent: 53, color: '#5AC8FA' },
        { name: '深睡眠', time: '2小时', percent: 27, color: '#4A90E2' },
        { name: 'REM睡眠', time: '1小时15分', percent: 17, color: '#9C27B0' }
      ];
      
      // 设置睡眠质量分析
      this.qualityAnalysis = [
        {
          icon: 'moon',
          title: '入睡时间',
          value: '23:15',
          description: '比平时晚15分钟，建议提前入睡',
          color: '#FF9500'
        },
        {
          icon: 'sunny',
          title: '起床时间',
          value: '06:45',
          description: '起床时间规律，保持良好习惯',
          color: '#4A90E2'
        },
        {
          icon: 'clock',
          title: '睡眠效率',
          value: '92%',
          description: '睡眠效率较高，睡眠质量良好',
          color: '#34C759'
        },
        {
          icon: 'heart',
          title: '平均心率',
          value: '62次/分',
          description: '睡眠期间心率平稳，处于健康范围',
          color: '#4A90E2'
        }
      ];
      
      // 设置睡眠建议
      this.sleepAdvice = [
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
        }
      ];
      
      // 绘制图表
      this.$nextTick(() => {
        this.drawStagesChart();
      });
    },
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
    drawStagesChart() {
      if (!this.sleepRecord) return;
      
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
    editRecord() {
      uni.navigateTo({
        url: `/pages/health/edit-sleep-record?id=${this.recordId}`
      });
    },
    deleteRecord() {
      uni.showModal({
        title: '删除确认',
        content: '确定要删除这条睡眠记录吗？删除后无法恢复。',
        confirmText: '删除',
        confirmColor: '#FF3B30',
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
    }
  }
};
</script>

<style lang="scss" scoped>
.container {
  background-color: #f5f5f5;
  min-height: 100vh;
}

.sleep-detail {
  padding: 20rpx;
}

.date-score {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 30rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  .date-info {
    .date {
      display: block;
      font-size: 40rpx;
      font-weight: bold;
      color: #333333;
      margin-bottom: 10rpx;
    }
    
    .weekday {
      font-size: 28rpx;
      color: #666666;
    }
  }
  
  .score-info {
    display: flex;
    flex-direction: column;
    align-items: center;
    
    .score-content {
      display: flex;
      flex-direction: column;
      align-items: center;
      
      .score-value {
        font-size: 40rpx;
        font-weight: bold;
        color: #4A90E2;
      }
      
      .score-label {
        font-size: 24rpx;
        color: #666666;
        margin-top: 5rpx;
      }
    }
    
    .status {
      display: flex;
      align-items: center;
      margin-top: 20rpx;
      gap: 10rpx;
      
      text {
        font-size: 28rpx;
        font-weight: bold;
      }
    }
  }
}

.sleep-duration, .sleep-stages, .quality-analysis, .sleep-advice, .notes-section {
  background-color: #ffffff;
  border-radius: 20rpx;
  margin-bottom: 30rpx;
  overflow: hidden;
}

.section-title {
  padding: 30rpx;
  font-size: 36rpx;
  font-weight: bold;
  color: #333333;
  background-color: #f8f8f8;
  border-bottom: 1rpx solid #eeeeee;
}

.duration-chart {
  padding: 30rpx;
  
  .total-duration {
    text-align: center;
    margin-bottom: 30rpx;
    
    .duration-value {
      display: block;
      font-size: 48rpx;
      font-weight: bold;
      color: #4A90E2;
      margin-bottom: 10rpx;
    }
    
    .duration-label {
      font-size: 28rpx;
      color: #666666;
    }
  }
  
  .duration-breakdown {
    display: flex;
    justify-content: space-between;
    
    .breakdown-item {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10rpx;
      
      .color-indicator {
        width: 20rpx;
        height: 20rpx;
        border-radius: 50%;
      }
      
      .breakdown-label {
        font-size: 26rpx;
        color: #666666;
      }
      
      .breakdown-value {
        font-size: 32rpx;
        font-weight: bold;
        color: #333333;
      }
    }
  }
}

.stages-chart {
  padding: 30rpx;
  
  .chart {
    width: 100%;
    height: 100rpx;
    border-radius: 10rpx;
    overflow: hidden;
  }
}

.stages-legend {
  padding: 0 30rpx 30rpx;
  display: flex;
  flex-direction: column;
  gap: 20rpx;
  
  .legend-item {
    display: flex;
    align-items: center;
    
    .legend-color {
      width: 20rpx;
      height: 20rpx;
      border-radius: 4rpx;
      margin-right: 20rpx;
    }
    
    .legend-name {
      flex: 1;
      font-size: 28rpx;
      color: #333333;
    }
    
    .legend-time {
      font-size: 28rpx;
      color: #666666;
      margin-right: 20rpx;
    }
    
    .legend-percent {
      font-size: 28rpx;
      font-weight: bold;
      color: #4A90E2;
    }
  }
}

.analysis-items {
  padding: 30rpx;
  display: flex;
  flex-direction: column;
  gap: 30rpx;
  
  .analysis-item {
    display: flex;
    align-items: flex-start;
    gap: 20rpx;
    
    .item-icon {
      width: 80rpx;
      height: 80rpx;
      border-radius: 50%;
      background-color: #f0f0f0;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    .item-content {
      flex: 1;
      
      .item-title {
        display: block;
        font-size: 32rpx;
        font-weight: bold;
        color: #333333;
        margin-bottom: 10rpx;
      }
      
      .item-value {
        display: block;
        font-size: 36rpx;
        font-weight: bold;
        color: #4A90E2;
        margin-bottom: 10rpx;
      }
      
      .item-desc {
        font-size: 26rpx;
        color: #666666;
        line-height: 1.5;
      }
    }
  }
}

.advice-list {
  padding: 30rpx;
  display: flex;
  flex-direction: column;
  gap: 30rpx;
  
  .advice-item {
    display: flex;
    align-items: flex-start;
    gap: 20rpx;
    
    .advice-icon {
      width: 80rpx;
      height: 80rpx;
      border-radius: 50%;
      background-color: #f0f0f0;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    .advice-content {
      flex: 1;
      
      .advice-title {
        display: block;
        font-size: 32rpx;
        font-weight: bold;
        color: #333333;
        margin-bottom: 10rpx;
      }
      
      .advice-desc {
        font-size: 26rpx;
        color: #666666;
        line-height: 1.5;
      }
    }
  }
}

.notes-content {
  padding: 30rpx;
  
  text {
    font-size: 30rpx;
    color: #333333;
    line-height: 1.6;
  }
}

.action-buttons {
  display: flex;
  gap: 30rpx;
  margin-top: 30rpx;
  margin-bottom: 50rpx;
  
  .u-button {
    flex: 1;
  }
}

.loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 60vh;
  
  .loading-text {
    font-size: 32rpx;
    color: #666666;
    margin-top: 30rpx;
  }
}
</style>