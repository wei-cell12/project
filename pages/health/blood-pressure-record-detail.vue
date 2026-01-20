<template>
  <view class="container">
    <u-navbar title="血压记录详情" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="record-detail" v-if="record">
      <!-- 基本信息 -->
      <view class="info-card">
        <view class="card-header">
          <text class="title">测量信息</text>
          <view class="date">{{ record.date }} {{ record.time }}</view>
        </view>
        
        <view class="measurement-data">
          <view class="blood-pressure">
            <view class="pressure-item">
              <text class="value">{{ record.systolic }}</text>
              <text class="unit">mmHg</text>
              <text class="label">收缩压</text>
            </view>
            <view class="divider">/</view>
            <view class="pressure-item">
              <text class="value">{{ record.diastolic }}</text>
              <text class="unit">mmHg</text>
              <text class="label">舒张压</text>
            </view>
          </view>
          
          <view class="heart-rate">
            <text class="value">{{ record.heartRate }}</text>
            <text class="unit">次/分</text>
            <text class="label">心率</text>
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
          <text class="title">血压参考值</text>
        </view>
        
        <view class="reference-table">
          <view class="table-header">
            <text class="col">分类</text>
            <text class="col">收缩压</text>
            <text class="col">舒张压</text>
          </view>
          
          <view class="table-row" :class="{ active: record.category === 'optimal' }">
            <text class="col">理想血压</text>
            <text class="col">&lt;120</text>
            <text class="col">&lt;80</text>
          </view>
          
          <view class="table-row" :class="{ active: record.category === 'normal' }">
            <text class="col">正常血压</text>
            <text class="col">120-129</text>
            <text class="col">80-84</text>
          </view>
          
          <view class="table-row" :class="{ active: record.category === 'high-normal' }">
            <text class="col">正常高值</text>
            <text class="col">130-139</text>
            <text class="col">85-89</text>
          </view>
          
          <view class="table-row" :class="{ active: record.category === 'mild-hypertension' }">
            <text class="col">轻度高血压</text>
            <text class="col">140-159</text>
            <text class="col">90-99</text>
          </view>
          
          <view class="table-row" :class="{ active: record.category === 'moderate-hypertension' }">
            <text class="col">中度高血压</text>
            <text class="col">160-179</text>
            <text class="col">100-109</text>
          </view>
          
          <view class="table-row" :class="{ active: record.category === 'severe-hypertension' }">
            <text class="col">重度高血压</text>
            <text class="col">≥180</text>
            <text class="col">≥110</text>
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
            <text class="label">测量部位</text>
            <text class="value">{{ record.position }}</text>
          </view>
          
          <view class="detail-item">
            <text class="label">测量姿势</text>
            <text class="value">{{ record.posture }}</text>
          </view>
          
          <view class="detail-item">
            <text class="label">测量设备</text>
            <text class="value">{{ record.device }}</text>
          </view>
          
          <view class="detail-item" v-if="record.notes">
            <text class="label">备注</text>
            <text class="value">{{ record.notes }}</text>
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
        'high-normal': 'alert-circle',
        'hypertension': 'close-circle'
      };
      return iconMap[this.record.status] || 'help-circle';
    },
    statusColor() {
      const colorMap = {
        'normal': '#34C759',
        'high-normal': '#FF9500',
        'hypertension': '#FF3B30'
      };
      return colorMap[this.record.status] || '#8E8E93';
    },
    statusText() {
      const textMap = {
        'normal': '血压正常',
        'high-normal': '血压偏高',
        'hypertension': '血压过高'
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
      // 模拟加载血压记录详情
      // 在实际应用中，这里应该调用API获取数据
      
      // 模拟数据
      const mockData = {
        id: id,
        date: '2023-10-15',
        time: '08:30',
        systolic: '135',
        diastolic: '85',
        heartRate: '72',
        status: 'high-normal',
        category: 'high-normal',
        position: '左臂',
        posture: '坐姿',
        device: '欧姆龙电子血压计 HEM-7124',
        notes: '早上起床后测量，情绪稳定'
      };
      
      this.record = mockData;
    },
    editRecord() {
      uni.navigateTo({
        url: `/pages/health/edit-blood-pressure?id=${this.recordId}`
      });
    },
    deleteRecord() {
      uni.showModal({
        title: '删除确认',
        content: '确定要删除这条血压记录吗？删除后无法恢复。',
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
      const shareContent = `血压测量记录\n日期：${this.record.date} ${this.record.time}\n血压：${this.record.systolic}/${this.record.diastolic} mmHg\n心率：${this.record.heartRate} 次/分\n状态：${this.statusText}`;
      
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

.info-card, .reference-card, .detail-card {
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

.measurement-data {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30rpx;
}

.blood-pressure {
  display: flex;
  align-items: center;
}

.pressure-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  
  .value {
    font-size: 48rpx;
    font-weight: bold;
    color: #4A90E2;
    line-height: 1;
  }
  
  .unit {
    font-size: 24rpx;
    color: #666666;
    margin-top: 5rpx;
  }
  
  .label {
    font-size: 24rpx;
    color: #666666;
    margin-top: 5rpx;
  }
}

.divider {
  font-size: 40rpx;
  color: #4A90E2;
  margin: 0 20rpx;
  font-weight: bold;
}

.heart-rate {
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: rgba(74, 144, 226, 0.1);
  padding: 20rpx 30rpx;
  border-radius: 12rpx;
  
  .value {
    font-size: 36rpx;
    font-weight: bold;
    color: #4A90E2;
    line-height: 1;
  }
  
  .unit {
    font-size: 22rpx;
    color: #666666;
    margin-top: 5rpx;
  }
  
  .label {
    font-size: 22rpx;
    color: #666666;
    margin-top: 5rpx;
  }
}

.status {
  display: flex;
  align-items: center;
  padding: 20rpx;
  border-radius: 12rpx;
  
  &.normal {
    background-color: rgba(52, 199, 89, 0.1);
  }
  
  &.high-normal {
    background-color: rgba(255, 149, 0, 0.1);
  }
  
  &.hypertension {
    background-color: rgba(255, 59, 48, 0.1);
  }
  
  .status-text {
    font-size: 30rpx;
    font-weight: bold;
    margin-left: 10rpx;
  }
}

.reference-table {
  border-radius: 12rpx;
  overflow: hidden;
  border: 1rpx solid #e6e6e6;
}

.table-header, .table-row {
  display: flex;
  
  .col {
    flex: 1;
    padding: 20rpx;
    font-size: 28rpx;
    text-align: center;
    border-right: 1rpx solid #e6e6e6;
    
    &:last-child {
      border-right: none;
    }
  }
}

.table-header {
  background-color: #f5f5f5;
  font-weight: bold;
}

.table-row {
  &:not(:last-child) {
    border-bottom: 1rpx solid #e6e6e6;
  }
  
  &.active {
    background-color: rgba(74, 144, 226, 0.1);
    font-weight: bold;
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