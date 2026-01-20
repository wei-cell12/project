<template>
  <view class="container">
    <u-navbar title="睡眠历史" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="sleep-history">
      <!-- 统计概览 -->
      <view class="stats-overview">
        <view class="stats-title">睡眠统计</view>
        <view class="stats-content">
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
          
          <view class="stats-cards">
            <view class="stats-card">
              <text class="stats-value">{{ averageDuration }}</text>
              <text class="stats-label">平均睡眠时长</text>
            </view>
            
            <view class="stats-card">
              <text class="stats-value">{{ averageScore }}</text>
              <text class="stats-label">平均睡眠评分</text>
            </view>
            
            <view class="stats-card">
              <text class="stats-value">{{ averageDeepSleep }}</text>
              <text class="stats-label">平均深度睡眠</text>
            </view>
          </view>
        </view>
      </view>
      
      <!-- 筛选和排序 -->
      <view class="filter-section">
        <view class="filter-item">
          <text class="filter-label">日期范围</text>
          <view class="date-range">
            <u-picker 
              mode="date" 
              v-model="filterStartDate"
              @change="onStartDateChange"
            >
              <view class="date-picker">
                {{ filterStartDate || '开始日期' }}
                <u-icon name="calendar" size="28" color="#4A90E2"></u-icon>
              </view>
            </u-picker>
            
            <text class="separator">至</text>
            
            <u-picker 
              mode="date" 
              v-model="filterEndDate"
              @change="onEndDateChange"
            >
              <view class="date-picker">
                {{ filterEndDate || '结束日期' }}
                <u-icon name="calendar" size="28" color="#4A90E2"></u-icon>
              </view>
            </u-picker>
          </view>
        </view>
        
        <view class="filter-item">
          <text class="filter-label">睡眠质量</text>
          <view class="quality-filter">
            <text 
              v-for="(item, index) in qualityOptions" 
              :key="index"
              class="quality-item"
              :class="{ active: currentQuality === item.value }"
              @click="switchQuality(item.value)"
            >
              {{ item.name }}
            </text>
          </view>
        </view>
      </view>
      
      <!-- 历史记录列表 -->
      <view class="history-list">
        <view class="list-header">
          <text class="header-title">历史记录</text>
          <text class="record-count">共 {{ filteredHistory.length }} 条记录</text>
        </view>
        
        <view 
          v-for="(item, index) in filteredHistory" 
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
        
        <view v-if="filteredHistory.length === 0" class="empty-state">
          <u-icon name="moon" size="80" color="#CCCCCC"></u-icon>
          <text class="empty-text">暂无睡眠记录</text>
        </view>
      </view>
      
      <!-- 底部操作 -->
      <view class="bottom-actions">
        <u-button 
          type="default" 
          @click="exportData"
          :custom-style="exportButtonStyle"
        >
          <u-icon name="download" size="36" color="#4A90E2"></u-icon>
          <text>导出数据</text>
        </u-button>
        
        <u-button 
          type="primary" 
          @click="addSleepData"
          :custom-style="addButtonStyle"
        >
          <u-icon name="plus" size="36" color="#ffffff"></u-icon>
          <text>添加睡眠</text>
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
      currentTimeRange: 'week',
      timeRanges: [
        { value: 'week', name: '一周' },
        { value: 'month', name: '一月' },
        { value: 'quarter', name: '三月' },
        { value: 'year', name: '一年' }
      ],
      currentQuality: 'all',
      qualityOptions: [
        { value: 'all', name: '全部' },
        { value: 'excellent', name: '优秀' },
        { value: 'good', name: '良好' },
        { value: 'fair', name: '一般' },
        { value: 'poor', name: '较差' }
      ],
      filterStartDate: '',
      filterEndDate: '',
      historyData: [
        {
          id: '1',
          date: '12月10日',
          weekday: '周日',
          duration: '7小时30分',
          score: 85,
          status: 'good',
          deepSleep: '2小时15分',
          lightSleep: '5小时15分',
          sleepDate: '2023-12-10'
        },
        {
          id: '2',
          date: '12月09日',
          weekday: '周六',
          duration: '8小时15分',
          score: 90,
          status: 'excellent',
          deepSleep: '2小时45分',
          lightSleep: '5小时30分',
          sleepDate: '2023-12-09'
        },
        {
          id: '3',
          date: '12月08日',
          weekday: '周五',
          duration: '6小时45分',
          score: 75,
          status: 'fair',
          deepSleep: '1小时45分',
          lightSleep: '5小时00分',
          sleepDate: '2023-12-08'
        },
        {
          id: '4',
          date: '12月07日',
          weekday: '周四',
          duration: '7小时',
          score: 80,
          status: 'good',
          deepSleep: '2小时00分',
          lightSleep: '5小时00分',
          sleepDate: '2023-12-07'
        },
        {
          id: '5',
          date: '12月06日',
          weekday: '周三',
          duration: '5小时30分',
          score: 65,
          status: 'poor',
          deepSleep: '1小时15分',
          lightSleep: '4小时15分',
          sleepDate: '2023-12-06'
        },
        {
          id: '6',
          date: '12月05日',
          weekday: '周二',
          duration: '7小时45分',
          score: 88,
          status: 'excellent',
          deepSleep: '2小时30分',
          lightSleep: '5小时15分',
          sleepDate: '2023-12-05'
        },
        {
          id: '7',
          date: '12月04日',
          weekday: '周一',
          duration: '8小时',
          score: 92,
          status: 'excellent',
          deepSleep: '3小时00分',
          lightSleep: '5小时00分',
          sleepDate: '2023-12-04'
        },
        {
          id: '8',
          date: '12月03日',
          weekday: '周日',
          duration: '6小时15分',
          score: 70,
          status: 'fair',
          deepSleep: '1小时30分',
          lightSleep: '4小时45分',
          sleepDate: '2023-12-03'
        },
        {
          id: '9',
          date: '12月02日',
          weekday: '周六',
          duration: '7小时30分',
          score: 85,
          status: 'good',
          deepSleep: '2小时15分',
          lightSleep: '5小时15分',
          sleepDate: '2023-12-02'
        },
        {
          id: '10',
          date: '12月01日',
          weekday: '周五',
          duration: '8小时30分',
          score: 95,
          status: 'excellent',
          deepSleep: '3小时15分',
          lightSleep: '5小时15分',
          sleepDate: '2023-12-01'
        }
      ],
      navbarStyle: {
        background: 'linear-gradient(to right, #4A90E2, #5BA0F2)'
      },
      addButtonStyle: {
        fontSize: '32rpx',
        height: '88rpx',
        background: 'linear-gradient(to right, #4A90E2, #5BA0F2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10rpx'
      },
      exportButtonStyle: {
        fontSize: '32rpx',
        height: '88rpx',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10rpx'
      }
    };
  },
  computed: {
    // 根据筛选条件过滤历史记录
    filteredHistory() {
      let filtered = [...this.historyData];
      
      // 按日期范围筛选
      if (this.filterStartDate) {
        filtered = filtered.filter(item => item.sleepDate >= this.filterStartDate);
      }
      
      if (this.filterEndDate) {
        filtered = filtered.filter(item => item.sleepDate <= this.filterEndDate);
      }
      
      // 按睡眠质量筛选
      if (this.currentQuality !== 'all') {
        filtered = filtered.filter(item => item.status === this.currentQuality);
      }
      
      // 按时间范围筛选
      const today = new Date();
      let startDate = new Date();
      
      switch (this.currentTimeRange) {
        case 'week':
          startDate.setDate(today.getDate() - 7);
          break;
        case 'month':
          startDate.setMonth(today.getMonth() - 1);
          break;
        case 'quarter':
          startDate.setMonth(today.getMonth() - 3);
          break;
        case 'year':
          startDate.setFullYear(today.getFullYear() - 1);
          break;
      }
      
      const startDateStr = this.formatDate(startDate);
      filtered = filtered.filter(item => item.sleepDate >= startDateStr);
      
      return filtered;
    },
    // 计算平均睡眠时长
    averageDuration() {
      if (this.filteredHistory.length === 0) return '0小时';
      
      const totalMinutes = this.filteredHistory.reduce((total, item) => {
        const [hours, minutes] = item.duration.split('小时').map(part => {
          if (part.includes('分')) {
            return parseInt(part.split('分')[0]) / 60;
          }
          return parseInt(part) || 0;
        });
        return total + hours + minutes;
      }, 0);
      
      const avgMinutes = totalMinutes / this.filteredHistory.length;
      const avgHours = Math.floor(avgMinutes);
      const avgMins = Math.round((avgMinutes - avgHours) * 60);
      
      return `${avgHours}小时${avgMins > 0 ? avgMins + '分' : ''}`;
    },
    // 计算平均睡眠评分
    averageScore() {
      if (this.filteredHistory.length === 0) return '0';
      
      const totalScore = this.filteredHistory.reduce((total, item) => total + item.score, 0);
      return Math.round(totalScore / this.filteredHistory.length);
    },
    // 计算平均深度睡眠
    averageDeepSleep() {
      if (this.filteredHistory.length === 0) return '0小时';
      
      const totalMinutes = this.filteredHistory.reduce((total, item) => {
        const [hours, minutes] = item.deepSleep.split('小时').map(part => {
          if (part.includes('分')) {
            return parseInt(part.split('分')[0]) / 60;
          }
          return parseInt(part) || 0;
        });
        return total + hours + minutes;
      }, 0);
      
      const avgMinutes = totalMinutes / this.filteredHistory.length;
      const avgHours = Math.floor(avgMinutes);
      const avgMins = Math.round((avgMinutes - avgHours) * 60);
      
      return `${avgHours}小时${avgMins > 0 ? avgMins + '分' : ''}`;
    }
  },
  methods: {
    switchTimeRange(range) {
      this.currentTimeRange = range;
    },
    switchQuality(quality) {
      this.currentQuality = quality;
    },
    onStartDateChange(date) {
      this.filterStartDate = date;
    },
    onEndDateChange(date) {
      this.filterEndDate = date;
    },
    formatDate(date) {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    },
    getScoreColor(score) {
      if (score >= 90) return '#34C759';
      if (score >= 80) return '#4A90E2';
      if (score >= 70) return '#FF9500';
      return '#FF3B30';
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
  background-color: #f5f5f5;
  min-height: 100vh;
}

.sleep-history {
  padding: 20rpx;
}

.stats-overview {
  background-color: #ffffff;
  border-radius: 20rpx;
  margin-bottom: 30rpx;
  overflow: hidden;
  
  .stats-title {
    padding: 30rpx;
    font-size: 36rpx;
    font-weight: bold;
    color: #333333;
    background-color: #f8f8f8;
    border-bottom: 1rpx solid #eeeeee;
  }
  
  .stats-content {
    padding: 30rpx;
    
    .time-range {
      display: flex;
      justify-content: space-between;
      margin-bottom: 30rpx;
      
      .range-item {
        padding: 10rpx 20rpx;
        font-size: 28rpx;
        color: #666666;
        background-color: #f0f0f0;
        border-radius: 30rpx;
        
        &.active {
          color: #ffffff;
          background-color: #4A90E2;
        }
      }
    }
    
    .stats-cards {
      display: flex;
      justify-content: space-between;
      
      .stats-card {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 20rpx;
        
        .stats-value {
          font-size: 40rpx;
          font-weight: bold;
          color: #4A90E2;
          margin-bottom: 10rpx;
        }
        
        .stats-label {
          font-size: 26rpx;
          color: #666666;
          text-align: center;
        }
      }
    }
  }
}

.filter-section {
  background-color: #ffffff;
  border-radius: 20rpx;
  margin-bottom: 30rpx;
  overflow: hidden;
  
  .filter-item {
    padding: 30rpx;
    border-bottom: 1rpx solid #f0f0f0;
    
    &:last-child {
      border-bottom: none;
    }
    
    .filter-label {
      display: block;
      font-size: 32rpx;
      color: #333333;
      margin-bottom: 20rpx;
    }
    
    .date-range {
      display: flex;
      align-items: center;
      gap: 20rpx;
      
      .date-picker {
        flex: 1;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 20rpx;
        font-size: 28rpx;
        color: #333333;
        background-color: #f8f8f8;
        border-radius: 10rpx;
      }
      
      .separator {
        font-size: 28rpx;
        color: #666666;
      }
    }
    
    .quality-filter {
      display: flex;
      flex-wrap: wrap;
      gap: 20rpx;
      
      .quality-item {
        padding: 10rpx 20rpx;
        font-size: 28rpx;
        color: #666666;
        background-color: #f0f0f0;
        border-radius: 30rpx;
        
        &.active {
          color: #ffffff;
          background-color: #4A90E2;
        }
      }
    }
  }
}

.history-list {
  background-color: #ffffff;
  border-radius: 20rpx;
  margin-bottom: 30rpx;
  overflow: hidden;
  
  .list-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 30rpx;
    background-color: #f8f8f8;
    border-bottom: 1rpx solid #eeeeee;
    
    .header-title {
      font-size: 36rpx;
      font-weight: bold;
      color: #333333;
    }
    
    .record-count {
      font-size: 28rpx;
      color: #666666;
    }
  }
  
  .history-item {
    display: flex;
    align-items: center;
    padding: 30rpx;
    border-bottom: 1rpx solid #f0f0f0;
    
    &:last-child {
      border-bottom: none;
    }
    
    .item-left {
      flex: 1;
      
      .date {
        display: block;
        font-size: 32rpx;
        color: #333333;
        margin-bottom: 10rpx;
      }
      
      .weekday {
        font-size: 26rpx;
        color: #666666;
      }
    }
    
    .item-center {
      flex: 2;
      
      .sleep-info {
        display: flex;
        justify-content: space-between;
        margin-bottom: 10rpx;
        
        .duration {
          font-size: 32rpx;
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
      display: flex;
      align-items: center;
    }
  }
  
  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 80rpx 30rpx;
    
    .empty-text {
      font-size: 32rpx;
      color: #CCCCCC;
      margin-top: 20rpx;
    }
  }
}

.bottom-actions {
  display: flex;
  gap: 30rpx;
  margin-top: 30rpx;
  margin-bottom: 50rpx;
  
  .u-button {
    flex: 1;
  }
}
</style>