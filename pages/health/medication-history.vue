<template>
  <view class="container">
    <u-navbar title="用药历史" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="medication-history" v-if="dataLoaded">
      <!-- 筛选和搜索 -->
      <view class="filter-section">
        <view class="search-bar">
          <u-search 
            v-model="searchKeyword" 
            placeholder="搜索药品名称" 
            :show-action="false"
            @search="searchMedications"
            @custom="searchMedications"
            :custom-style="searchStyle"
          ></u-search>
        </view>
        
        <view class="filter-tabs">
          <text 
            v-for="(tab, index) in filterTabs" 
            :key="index" 
            class="filter-tab"
            :class="{ active: currentFilter === index }"
            @click="switchFilter(index)"
          >
            {{ tab }}
          </text>
        </view>
        
        <view class="date-filter" v-if="currentFilter === 0">
          <u-picker 
            mode="date" 
            v-model="startDate"
            @change="onStartDateChange"
          ></u-picker>
          <text class="date-separator">至</text>
          <u-picker 
            mode="date" 
            v-model="endDate"
            @change="onEndDateChange"
          ></u-picker>
        </view>
      </view>
      
      <!-- 用药记录列表 -->
      <view class="medication-list">
        <view 
          v-for="(record, index) in filteredRecords" 
          :key="index" 
          class="medication-item"
          @click="viewRecordDetail(record)"
        >
          <view class="item-header">
            <view class="medicine-info">
              <text class="medicine-name">{{ record.medicineName }}</text>
              <text class="medicine-spec">{{ record.specification }}</text>
            </view>
            <view class="medicine-status" :class="getStatusClass(record.status)">
              {{ getStatusText(record.status) }}
            </view>
          </view>
          
          <view class="item-content">
            <view class="info-row">
              <text class="info-label">用药剂量：</text>
              <text class="info-value">{{ record.dosage }}{{ record.dosageUnit }}</text>
            </view>
            <view class="info-row">
              <text class="info-label">用药频率：</text>
              <text class="info-value">{{ record.frequency }}</text>
            </view>
            <view class="info-row">
              <text class="info-label">用药时间：</text>
              <text class="info-value">{{ record.startDate }} 至 {{ record.endDate }}</text>
            </view>
            <view class="info-row">
              <text class="info-label">用药目的：</text>
              <text class="info-value">{{ record.purpose || '无' }}</text>
            </view>
          </view>
          
          <view class="item-footer">
            <view class="reminder-times">
              <text class="times-label">提醒时间：</text>
              <view class="times-list">
                <text 
                  v-for="(time, timeIndex) in record.reminderTimes" 
                  :key="timeIndex" 
                  class="time-item"
                >
                  {{ time }}
                </text>
              </view>
            </view>
            <view class="item-actions">
              <u-icon name="arrow-right" color="#c0c4cc" size="32"></u-icon>
            </view>
          </view>
        </view>
        
        <view class="no-records" v-if="filteredRecords.length === 0">
          <text>暂无用药记录</text>
        </view>
      </view>
      
      <!-- 统计信息 -->
      <view class="statistics-section">
        <view class="statistics-title">用药统计</view>
        <view class="statistics-content">
          <view class="stat-item">
            <text class="stat-value">{{ statistics.totalMedications }}</text>
            <text class="stat-label">用药种类</text>
          </view>
          <view class="stat-item">
            <text class="stat-value">{{ statistics.totalDays }}</text>
            <text class="stat-label">累计天数</text>
          </view>
          <view class="stat-item">
            <text class="stat-value">{{ statistics.currentMedications }}</text>
            <text class="stat-label">正在用药</text>
          </view>
          <view class="stat-item">
            <text class="stat-value">{{ statistics.complianceRate }}%</text>
            <text class="stat-label">用药依从性</text>
          </view>
        </view>
      </view>
      
      <!-- 操作按钮 -->
      <view class="action-buttons">
        <u-button 
          type="default" 
          @click="exportData"
          :custom-style="exportButtonStyle"
        >
          导出记录
        </u-button>
        <u-button 
          type="primary" 
          @click="addMedication"
          :custom-style="addButtonStyle"
        >
          添加用药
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
      searchKeyword: '',
      filterTabs: ['全部', '进行中', '已结束', '已暂停'],
      currentFilter: 0,
      startDate: '',
      endDate: '',
      medicationRecords: [
        {
          id: '1',
          medicineName: '阿司匹林肠溶片',
          specification: '100mg',
          dosage: '1',
          dosageUnit: '片',
          frequency: '每日一次',
          startDate: '2023-11-01',
          endDate: '2023-12-31',
          purpose: '预防心脑血管疾病',
          reminderTimes: ['08:00'],
          status: 'ongoing'
        },
        {
          id: '2',
          medicineName: '二甲双胍片',
          specification: '500mg',
          dosage: '1',
          dosageUnit: '片',
          frequency: '每日两次',
          startDate: '2023-10-15',
          endDate: '2024-01-15',
          purpose: '控制血糖',
          reminderTimes: ['08:00', '20:00'],
          status: 'ongoing'
        },
        {
          id: '3',
          medicineName: '氨氯地平片',
          specification: '5mg',
          dosage: '1',
          dosageUnit: '片',
          frequency: '每日一次',
          startDate: '2023-09-01',
          endDate: '2023-11-30',
          purpose: '降压',
          reminderTimes: ['09:00'],
          status: 'completed'
        },
        {
          id: '4',
          medicineName: '奥美拉唑胶囊',
          specification: '20mg',
          dosage: '1',
          dosageUnit: '粒',
          frequency: '每日一次',
          startDate: '2023-08-15',
          endDate: '2023-09-15',
          purpose: '胃溃疡治疗',
          reminderTimes: ['07:00'],
          status: 'completed'
        },
        {
          id: '5',
          medicineName: '布洛芬缓释胶囊',
          specification: '300mg',
          dosage: '1',
          dosageUnit: '粒',
          frequency: '按需服用',
          startDate: '2023-07-01',
          endDate: '2023-12-31',
          purpose: '缓解关节疼痛',
          reminderTimes: ['12:00', '18:00'],
          status: 'paused'
        }
      ],
      statistics: {
        totalMedications: 5,
        totalDays: 180,
        currentMedications: 2,
        complianceRate: 92
      },
      navbarStyle: {
        background: 'linear-gradient(to right, #4A90E2, #5BA0F2)'
      },
      searchStyle: {
        backgroundColor: '#f5f7fa',
        borderRadius: '30rpx'
      },
      exportButtonStyle: {
        fontSize: '32rpx',
        height: '88rpx'
      },
      addButtonStyle: {
        fontSize: '32rpx',
        height: '88rpx',
        background: 'linear-gradient(to right, #4A90E2, #5BA0F2)'
      }
    };
  },
  computed: {
    filteredRecords() {
      let records = [...this.medicationRecords];
      
      // 按状态筛选
      if (this.currentFilter === 1) {
        records = records.filter(record => record.status === 'ongoing');
      } else if (this.currentFilter === 2) {
        records = records.filter(record => record.status === 'completed');
      } else if (this.currentFilter === 3) {
        records = records.filter(record => record.status === 'paused');
      }
      
      // 按关键词搜索
      if (this.searchKeyword) {
        records = records.filter(record => 
          record.medicineName.includes(this.searchKeyword) ||
          record.purpose.includes(this.searchKeyword)
        );
      }
      
      // 按日期范围筛选
      if (this.startDate && this.endDate) {
        records = records.filter(record => {
          return record.startDate >= this.startDate && record.endDate <= this.endDate;
        });
      }
      
      return records;
    }
  },
  onLoad() {
    this.loadData();
  },
  methods: {
    loadData() {
      // 设置默认日期范围
      const today = new Date();
      const threeMonthsAgo = new Date(today);
      threeMonthsAgo.setMonth(today.getMonth() - 3);
      
      this.endDate = this.formatDate(today);
      this.startDate = this.formatDate(threeMonthsAgo);
      
      // 模拟从服务器获取数据
      setTimeout(() => {
        this.dataLoaded = true;
      }, 1000);
    },
    formatDate(date) {
      const year = date.getFullYear();
      const month = (date.getMonth() + 1).toString().padStart(2, '0');
      const day = date.getDate().toString().padStart(2, '0');
      return `${year}-${month}-${day}`;
    },
    searchMedications() {
      // 搜索功能由计算属性处理
    },
    switchFilter(index) {
      this.currentFilter = index;
    },
    onStartDateChange(e) {
      this.startDate = e.detail.value;
    },
    onEndDateChange(e) {
      this.endDate = e.detail.value;
    },
    getStatusClass(status) {
      switch (status) {
        case 'ongoing':
          return 'status-ongoing';
        case 'completed':
          return 'status-completed';
        case 'paused':
          return 'status-paused';
        default:
          return 'status-ongoing';
      }
    },
    getStatusText(status) {
      switch (status) {
        case 'ongoing':
          return '进行中';
        case 'completed':
          return '已结束';
        case 'paused':
          return '已暂停';
        default:
          return '进行中';
      }
    },
    viewRecordDetail(record) {
      uni.navigateTo({
        url: `/pages/health/medication-record-detail?id=${record.id}`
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
    },
    addMedication() {
      uni.navigateTo({
        url: '/pages/health/add-medication-reminder'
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

.medication-history {
  padding: 20rpx;
}

.filter-section {
  background-color: #ffffff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  
  .search-bar {
    margin-bottom: 20rpx;
  }
  
  .filter-tabs {
    display: flex;
    margin-bottom: 20rpx;
    
    .filter-tab {
      flex: 1;
      text-align: center;
      padding: 15rpx 0;
      font-size: 28rpx;
      color: #666666;
      position: relative;
      
      &.active {
        color: #4A90E2;
        font-weight: bold;
        
        &::after {
          content: '';
          position: absolute;
          bottom: 0;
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
  
  .date-filter {
    display: flex;
    align-items: center;
    justify-content: center;
    
    .date-separator {
      margin: 0 20rpx;
      font-size: 28rpx;
      color: #666666;
    }
  }
}

.medication-list {
  margin-bottom: 20rpx;
  
  .medication-item {
    background-color: #ffffff;
    border-radius: 16rpx;
    padding: 30rpx;
    margin-bottom: 20rpx;
    
    .item-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20rpx;
      
      .medicine-info {
        .medicine-name {
          font-size: 32rpx;
          font-weight: bold;
          color: #333333;
          margin-bottom: 5rpx;
          display: block;
        }
        
        .medicine-spec {
          font-size: 24rpx;
          color: #666666;
        }
      }
      
      .medicine-status {
        padding: 8rpx 16rpx;
        border-radius: 20rpx;
        font-size: 24rpx;
        
        &.status-ongoing {
          background-color: rgba(52, 199, 89, 0.1);
          color: #34C759;
        }
        
        &.status-completed {
          background-color: rgba(142, 142, 146, 0.1);
          color: #8E8E93;
        }
        
        &.status-paused {
          background-color: rgba(255, 149, 0, 0.1);
          color: #FF9500;
        }
      }
    }
    
    .item-content {
      margin-bottom: 20rpx;
      
      .info-row {
        display: flex;
        margin-bottom: 10rpx;
        
        .info-label {
          width: 160rpx;
          font-size: 28rpx;
          color: #666666;
        }
        
        .info-value {
          flex: 1;
          font-size: 28rpx;
          color: #333333;
        }
      }
    }
    
    .item-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      
      .reminder-times {
        flex: 1;
        display: flex;
        align-items: center;
        
        .times-label {
          font-size: 24rpx;
          color: #666666;
          margin-right: 10rpx;
        }
        
        .times-list {
          display: flex;
          flex-wrap: wrap;
          
          .time-item {
            font-size: 24rpx;
            color: #4A90E2;
            background-color: rgba(74, 144, 226, 0.1);
            padding: 5rpx 10rpx;
            border-radius: 10rpx;
            margin-right: 10rpx;
            margin-bottom: 5rpx;
          }
        }
      }
      
      .item-actions {
        display: flex;
        align-items: center;
      }
    }
  }
  
  .no-records {
    background-color: #ffffff;
    border-radius: 16rpx;
    padding: 60rpx;
    text-align: center;
    font-size: 28rpx;
    color: #999999;
  }
}

.statistics-section {
  background-color: #ffffff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  
  .statistics-title {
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
  
  .statistics-content {
    display: flex;
    justify-content: space-between;
    
    .stat-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      
      .stat-value {
        font-size: 40rpx;
        font-weight: bold;
        color: #4A90E2;
        margin-bottom: 10rpx;
      }
      
      .stat-label {
        font-size: 24rpx;
        color: #666666;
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