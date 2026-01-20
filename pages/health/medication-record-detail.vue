<template>
  <view class="container">
    <u-navbar title="用药记录详情" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="record-detail" v-if="record">
      <!-- 基本信息 -->
      <view class="info-card">
        <view class="card-header">
          <text class="title">用药信息</text>
          <view class="date">{{ record.date }} {{ record.time }}</view>
        </view>
        
        <view class="medication-info">
          <view class="medication-name">{{ record.medicationName }}</view>
          <view class="medication-spec">{{ record.specification }}</view>
          <view class="medication-dosage">
            <text class="dosage-value">{{ record.dosage }}</text>
            <text class="dosage-unit">{{ record.unit }}</text>
          </view>
        </view>
        
        <view class="status" :class="record.status">
          <u-icon :name="statusIcon" size="36" :color="statusColor"></u-icon>
          <text class="status-text">{{ statusText }}</text>
        </view>
      </view>
      
      <!-- 用药详情 -->
      <view class="detail-card">
        <view class="card-header">
          <text class="title">用药详情</text>
        </view>
        
        <view class="detail-list">
          <view class="detail-item">
            <text class="label">用药时间</text>
            <text class="value">{{ record.time }}</text>
          </view>
          
          <view class="detail-item">
            <text class="label">用药方式</text>
            <text class="value">{{ record.method }}</text>
          </view>
          
          <view class="detail-item">
            <text class="label">用药部位</text>
            <text class="value">{{ record.position || '无' }}</text>
          </view>
          
          <view class="detail-item">
            <text class="label">提醒设置</text>
            <text class="value">{{ record.reminder ? '已开启' : '未开启' }}</text>
          </view>
          
          <view class="detail-item" v-if="record.notes">
            <text class="label">备注</text>
            <text class="value">{{ record.notes }}</text>
          </view>
        </view>
      </view>
      
      <!-- 药品信息 -->
      <view class="medicine-card">
        <view class="card-header">
          <text class="title">药品信息</text>
        </view>
        
        <view class="medicine-info">
          <view class="medicine-image">
            <image :src="record.medicineImage" mode="aspectFill"></image>
          </view>
          
          <view class="medicine-details">
            <view class="medicine-name">{{ record.medicineName }}</view>
            <view class="medicine-spec">{{ record.specification }}</view>
            <view class="medicine-manufacturer">生产厂家：{{ record.manufacturer }}</view>
            <view class="medicine-category">药品分类：{{ record.category }}</view>
            <view class="medicine-indications">适应症：{{ record.indications }}</view>
          </view>
        </view>
      </view>
      
      <!-- 用药历史 -->
      <view class="history-card">
        <view class="card-header">
          <text class="title">用药历史</text>
          <text class="view-all" @click="viewAllHistory">查看全部</text>
        </view>
        
        <view class="history-list">
          <view 
            v-for="(item, index) in record.history" 
            :key="index"
            class="history-item"
          >
            <view class="history-date">{{ item.date }}</view>
            <view class="history-time">{{ item.time }}</view>
            <view class="history-status" :class="item.status">
              <u-icon :name="item.status === 'taken' ? 'checkmark-circle' : 'close-circle'" size="24" :color="item.status === 'taken' ? '#34C759' : '#FF3B30'"></u-icon>
              <text>{{ item.status === 'taken' ? '已服用' : '未服用' }}</text>
            </view>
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
        'taken': 'checkmark-circle',
        'missed': 'close-circle',
        'pending': 'clock'
      };
      return iconMap[this.record.status] || 'help-circle';
    },
    statusColor() {
      const colorMap = {
        'taken': '#34C759',
        'missed': '#FF3B30',
        'pending': '#FF9500'
      };
      return colorMap[this.record.status] || '#8E8E93';
    },
    statusText() {
      const textMap = {
        'taken': '已服用',
        'missed': '已错过',
        'pending': '待服用'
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
  methods: {
    loadRecordDetail(id) {
      // 模拟加载用药记录详情
      // 在实际应用中，这里应该调用API获取数据
      
      // 模拟数据
      const mockData = {
        id: id,
        date: '2023-10-15',
        time: '08:00',
        medicationName: '阿司匹林肠溶片',
        specification: '100mg',
        dosage: '1',
        unit: '片',
        method: '口服',
        position: '饭后',
        status: 'taken',
        reminder: true,
        notes: '早餐后服用，避免空腹',
        medicineImage: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800',
        manufacturer: '拜耳医药保健有限公司',
        category: '解热镇痛抗炎药',
        indications: '用于预防心肌梗死复发、脑卒中复发等',
        history: [
          { date: '10-15', time: '08:00', status: 'taken' },
          { date: '10-14', time: '08:00', status: 'taken' },
          { date: '10-13', time: '08:00', status: 'missed' },
          { date: '10-12', time: '08:00', status: 'taken' },
          { date: '10-11', time: '08:00', status: 'taken' }
        ]
      };
      
      this.record = mockData;
    },
    editRecord() {
      uni.navigateTo({
        url: `/pages/health/edit-medication-record?id=${this.recordId}`
      });
    },
    deleteRecord() {
      uni.showModal({
        title: '删除确认',
        content: '确定要删除这条用药记录吗？删除后无法恢复。',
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
      const shareContent = `用药记录\n药品：${this.record.medicationName} ${this.record.specification}\n剂量：${this.record.dosage}${this.record.unit}\n时间：${this.record.date} ${this.record.time}\n状态：${this.statusText}`;
      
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
    },
    viewAllHistory() {
      uni.navigateTo({
        url: `/pages/health/medication-history?medicineId=${this.recordId}`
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

.info-card, .detail-card, .medicine-card, .history-card {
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
  
  .view-all {
    font-size: 28rpx;
    color: #4A90E2;
  }
}

.medication-info {
  margin-bottom: 30rpx;
  
  .medication-name {
    font-size: 36rpx;
    font-weight: bold;
    color: #333333;
    margin-bottom: 10rpx;
  }
  
  .medication-spec {
    font-size: 28rpx;
    color: #666666;
    margin-bottom: 20rpx;
  }
  
  .medication-dosage {
    display: flex;
    align-items: baseline;
    
    .dosage-value {
      font-size: 48rpx;
      font-weight: bold;
      color: #4A90E2;
      line-height: 1;
    }
    
    .dosage-unit {
      font-size: 28rpx;
      color: #666666;
      margin-left: 10rpx;
    }
  }
}

.status {
  display: flex;
  align-items: center;
  padding: 20rpx;
  border-radius: 12rpx;
  
  &.taken {
    background-color: rgba(52, 199, 89, 0.1);
  }
  
  &.missed {
    background-color: rgba(255, 59, 48, 0.1);
  }
  
  &.pending {
    background-color: rgba(255, 149, 0, 0.1);
  }
  
  .status-text {
    font-size: 30rpx;
    font-weight: bold;
    margin-left: 10rpx;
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

.medicine-info {
  display: flex;
  gap: 20rpx;
}

.medicine-image {
  width: 160rpx;
  height: 160rpx;
  border-radius: 12rpx;
  overflow: hidden;
  
  image {
    width: 100%;
    height: 100%;
  }
}

.medicine-details {
  flex: 1;
  
  .medicine-name {
    font-size: 32rpx;
    font-weight: bold;
    color: #333333;
    margin-bottom: 10rpx;
  }
  
  .medicine-spec {
    font-size: 28rpx;
    color: #666666;
    margin-bottom: 10rpx;
  }
  
  .medicine-manufacturer, .medicine-category, .medicine-indications {
    font-size: 26rpx;
    color: #666666;
    margin-bottom: 8rpx;
    line-height: 1.4;
  }
}

.history-list {
  .history-item {
    display: flex;
    align-items: center;
    padding: 15rpx 0;
    border-bottom: 1rpx solid #f0f0f0;
    
    &:last-child {
      border-bottom: none;
    }
    
    .history-date {
      width: 100rpx;
      font-size: 28rpx;
      color: #333333;
    }
    
    .history-time {
      width: 120rpx;
      font-size: 28rpx;
      color: #666666;
    }
    
    .history-status {
      display: flex;
      align-items: center;
      font-size: 26rpx;
      margin-left: auto;
      
      &.taken {
        color: #34C759;
      }
      
      &.missed {
        color: #FF3B30;
      }
      
      text {
        margin-left: 8rpx;
      }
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