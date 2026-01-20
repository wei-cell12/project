<template>
  <view class="container">
    <u-navbar title="问诊记录" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="consultation-history">
      <view class="filter-section">
        <view class="filter-tabs">
          <text 
            v-for="(tab, index) in filterTabs" 
            :key="index"
            class="filter-tab"
            :class="{ active: activeFilter === index }"
            @click="switchFilter(index)"
          >
            {{ tab }}
          </text>
        </view>
        
        <view class="date-filter">
          <u-button 
            type="default" 
            size="mini" 
            @click="showDatePicker"
            :custom-style="dateButtonStyle"
          >
            {{ dateRangeText }}
          </u-button>
        </view>
      </view>
      
      <view class="consultation-list">
        <view 
          v-for="(item, index) in filteredConsultations" 
          :key="index" 
          class="consultation-item"
          @click="viewConsultationDetail(item.id)"
        >
          <view class="consultation-header">
            <view class="consultation-type">
              <u-icon :name="getTypeIcon(item.type)" :color="getTypeColor(item.type)" size="40"></u-icon>
              <text class="type-name">{{ item.typeName }}</text>
            </view>
            <view class="consultation-status">
              <text class="status-text" :class="getStatusClass(item.status)">
                {{ getStatusText(item.status) }}
              </text>
            </view>
          </view>
          
          <view class="consultation-info">
            <view class="doctor-info">
              <image class="doctor-avatar" :src="item.doctorAvatar" mode="aspectFill"></image>
              <view class="doctor-details">
                <text class="doctor-name">{{ item.doctorName }}</text>
                <text class="doctor-title">{{ item.doctorTitle }}</text>
                <text class="doctor-hospital">{{ item.doctorHospital }}</text>
              </view>
            </view>
            
            <view class="consultation-details">
              <view class="detail-item">
                <text class="detail-label">患者：</text>
                <text class="detail-value">{{ item.patientName }}</text>
              </view>
              <view class="detail-item">
                <text class="detail-label">时间：</text>
                <text class="detail-value">{{ item.consultationTime }}</text>
              </view>
              <view class="detail-item">
                <text class="detail-label">费用：</text>
                <text class="detail-value">¥{{ item.price }}</text>
              </view>
            </view>
            
            <view class="consultation-symptoms" v-if="item.symptoms">
              <text class="symptoms-label">症状：</text>
              <text class="symptoms-text">{{ item.symptoms }}</text>
            </view>
          </view>
          
          <view class="consultation-actions">
            <u-button 
              v-if="item.status === 'completed' && !item.evaluated" 
              type="primary" 
              size="mini" 
              @click.stop="evaluateDoctor(item)"
              :custom-style="actionButtonStyle"
            >
              评价医生
            </u-button>
            <u-button 
              v-if="item.status === 'completed'" 
              type="default" 
              size="mini" 
              @click.stop="rebookConsultation(item)"
              :custom-style="actionButtonStyle"
            >
              再次预约
            </u-button>
            <u-button 
              v-if="item.status === 'pending'" 
              type="default" 
              size="mini" 
              @click.stop="cancelConsultation(item)"
              :custom-style="actionButtonStyle"
            >
              取消问诊
            </u-button>
          </view>
        </view>
      </view>
      
      <view class="no-consultations" v-if="filteredConsultations.length === 0">
        <text>暂无问诊记录</text>
      </view>
      
      <view class="load-more" v-if="hasMore && filteredConsultations.length > 0">
        <u-button 
          type="default" 
          @click="loadMore" 
          :loading="loadingMore"
          :custom-style="loadMoreButtonStyle"
        >
          {{ loadingMore ? '加载中...' : '加载更多' }}
        </u-button>
      </view>
      
      <view class="no-more" v-if="!hasMore && filteredConsultations.length > 0">
        <text>没有更多记录了</text>
      </view>
    </view>
    
    <u-datetime-picker
      ref="datetimePicker"
      v-model="datePickerValue"
      mode="date"
      :min-date="minDate"
      :max-date="maxDate"
      @confirm="confirmDate"
    ></u-datetime-picker>
  </view>
</template>

<script>
var vk = uni.vk;

export default {
  data() {
    return {
      navbarStyle: {
        background: 'linear-gradient(135deg, #4A90E2, #357ABD)'
      },
      filterTabs: ['全部', '进行中', '已完成', '已取消'],
      activeFilter: 0,
      dateRangeText: '选择日期',
      datePickerValue: '',
      minDate: '',
      maxDate: '',
      consultations: [
        {
          id: '1',
          type: 'text',
          typeName: '图文问诊',
          status: 'completed',
          evaluated: false,
          doctorId: '1',
          doctorName: '张明华',
          doctorTitle: '主任医师',
          doctorHospital: '北京协和医院',
          doctorAvatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
          patientName: '李明',
          consultationTime: '2023-10-20 14:30',
          price: 60,
          symptoms: '最近一周感到胸闷气短，有时伴有心悸，特别是上楼梯时更加明显。',
          timestamp: new Date('2023-10-20 14:30').getTime()
        },
        {
          id: '2',
          type: 'voice',
          typeName: '语音问诊',
          status: 'completed',
          evaluated: true,
          doctorId: '2',
          doctorName: '李晓红',
          doctorTitle: '副主任医师',
          doctorHospital: '北京同仁医院',
          doctorAvatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ce2?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
          patientName: '王芳',
          consultationTime: '2023-10-15 10:20',
          price: 80,
          symptoms: '胃部不适，经常胃痛，食欲不振，已经持续两周。',
          timestamp: new Date('2023-10-15 10:20').getTime()
        },
        {
          id: '3',
          type: 'video',
          typeName: '视频问诊',
          status: 'in_progress',
          evaluated: false,
          doctorId: '3',
          doctorName: '王建国',
          doctorTitle: '主任医师',
          doctorHospital: '北京天坛医院',
          doctorAvatar: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
          patientName: '赵强',
          consultationTime: '2023-10-22 16:00',
          price: 100,
          symptoms: '咳嗽、气喘，特别是夜间加重，已经有一周时间。',
          timestamp: new Date('2023-10-22 16:00').getTime()
        },
        {
          id: '4',
          type: 'text',
          typeName: '图文问诊',
          status: 'pending',
          evaluated: false,
          doctorId: '4',
          doctorName: '赵秀英',
          doctorTitle: '主治医师',
          doctorHospital: '北京友谊医院',
          doctorAvatar: 'https://images.unsplash.com/photo-1594824475065-8c243bda003d?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
          patientName: '刘丽',
          consultationTime: '2023-10-23 09:30',
          price: 40,
          symptoms: '血糖偏高，想咨询饮食控制和用药调整。',
          timestamp: new Date('2023-10-23 09:30').getTime()
        },
        {
          id: '5',
          type: 'text',
          typeName: '图文问诊',
          status: 'cancelled',
          evaluated: false,
          doctorId: '5',
          doctorName: '刘志强',
          doctorTitle: '主任医师',
          doctorHospital: '北京301医院',
          doctorAvatar: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
          patientName: '张伟',
          consultationTime: '2023-10-10 14:00',
          price: 80,
          symptoms: '腹部不适，想咨询是否需要进一步检查。',
          timestamp: new Date('2023-10-10 14:00').getTime()
        }
      ],
      loadingMore: false,
      hasMore: true,
      currentPage: 1,
      pageSize: 10,
      selectedDate: '',
      actionButtonStyle: {
        width: '140rpx',
        height: '60rpx',
        fontSize: '24rpx',
        borderRadius: '30rpx',
        marginRight: '20rpx'
      },
      dateButtonStyle: {
        height: '60rpx',
        fontSize: '26rpx',
        borderRadius: '30rpx'
      },
      loadMoreButtonStyle: {
        width: '100%',
        height: '80rpx',
        fontSize: '28rpx',
        borderRadius: '40rpx'
      }
    };
  },
  computed: {
    filteredConsultations() {
      let result = [...this.consultations];
      
      // 根据状态筛选
      if (this.activeFilter === 1) {
        result = result.filter(item => item.status === 'in_progress');
      } else if (this.activeFilter === 2) {
        result = result.filter(item => item.status === 'completed');
      } else if (this.activeFilter === 3) {
        result = result.filter(item => item.status === 'cancelled');
      }
      
      // 根据日期筛选
      if (this.selectedDate) {
        const selectedDate = new Date(this.selectedDate);
        selectedDate.setHours(0, 0, 0, 0);
        const nextDate = new Date(selectedDate);
        nextDate.setDate(nextDate.getDate() + 1);
        
        result = result.filter(item => {
          const itemDate = new Date(item.timestamp);
          return itemDate >= selectedDate && itemDate < nextDate;
        });
      }
      
      // 按时间倒序排序
      result.sort((a, b) => b.timestamp - a.timestamp);
      
      return result;
    }
  },
  onLoad() {
    this.initDatePicker();
    this.loadConsultations();
  },
  onReachBottom() {
    if (this.hasMore && !this.loadingMore) {
      this.loadMore();
    }
  },
  onPullDownRefresh() {
    this.refreshConsultations();
  },
  methods: {
    initDatePicker() {
      const today = new Date();
      const lastYear = new Date(today);
      lastYear.setFullYear(today.getFullYear() - 1);
      
      this.minDate = lastYear.getTime();
      this.maxDate = today.getTime();
    },
    
    loadConsultations() {
      uni.showLoading({
        title: '加载中...'
      });
      
      setTimeout(() => {
        uni.hideLoading();
      }, 1000);
    },
    
    refreshConsultations() {
      setTimeout(() => {
        uni.stopPullDownRefresh();
        uni.showToast({
          title: '刷新成功',
          icon: 'success'
        });
      }, 1500);
    },
    
    loadMore() {
      this.loadingMore = true;
      
      setTimeout(() => {
        this.loadingMore = false;
        this.currentPage++;
        
        if (this.currentPage >= 3) {
          this.hasMore = false;
        }
      }, 1500);
    },
    
    switchFilter(index) {
      this.activeFilter = index;
    },
    
    showDatePicker() {
      this.$refs.datetimePicker.show();
    },
    
    confirmDate(e) {
      const date = new Date(e.value);
      const year = date.getFullYear();
      const month = (date.getMonth() + 1).toString().padStart(2, '0');
      const day = date.getDate().toString().padStart(2, '0');
      
      this.selectedDate = `${year}-${month}-${day}`;
      this.dateRangeText = `${year}年${month}月${day}日`;
    },
    
    getTypeIcon(type) {
      switch (type) {
        case 'text':
          return 'chat';
        case 'voice':
          return 'volume';
        case 'video':
          return 'camera';
        default:
          return 'chat';
      }
    },
    
    getTypeColor(type) {
      switch (type) {
        case 'text':
          return '#4A90E2';
        case 'voice':
          return '#5AC8FA';
        case 'video':
          return '#FF9500';
        default:
          return '#4A90E2';
      }
    },
    
    getStatusText(status) {
      switch (status) {
        case 'pending':
          return '待接诊';
        case 'in_progress':
          return '问诊中';
        case 'completed':
          return '已完成';
        case 'cancelled':
          return '已取消';
        default:
          return '未知状态';
      }
    },
    
    getStatusClass(status) {
      switch (status) {
        case 'pending':
          return 'status-pending';
        case 'in_progress':
          return 'status-in-progress';
        case 'completed':
          return 'status-completed';
        case 'cancelled':
          return 'status-cancelled';
        default:
          return '';
      }
    },
    
    viewConsultationDetail(consultationId) {
      uni.navigateTo({
        url: `/pages/health/consultation-detail?id=${consultationId}`
      });
    },
    
    evaluateDoctor(item) {
      uni.navigateTo({
        url: `/pages/health/doctor-evaluation?consultationId=${item.id}&doctorId=${item.doctorId}`
      });
    },
    
    rebookConsultation(item) {
      uni.navigateTo({
        url: `/pages/health/online-consultation?doctorId=${item.doctorId}`
      });
    },
    
    cancelConsultation(item) {
      uni.showModal({
        title: '确认取消',
        content: '取消后可能需要重新预约，确定要取消问诊吗？',
        success: (res) => {
          if (res.confirm) {
            // 更新状态
            const index = this.consultations.findIndex(c => c.id === item.id);
            if (index !== -1) {
              this.consultations[index].status = 'cancelled';
            }
            
            uni.showToast({
              title: '已取消问诊',
              icon: 'success'
            });
          }
        }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.container {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.consultation-history {
  padding: 20rpx;
}

.filter-section {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 20rpx;
  margin-bottom: 20rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  .filter-tabs {
    display: flex;
    
    .filter-tab {
      padding: 16rpx 24rpx;
      font-size: 28rpx;
      color: #666666;
      margin-right: 20rpx;
      border-radius: 30rpx;
      background-color: #f5f5f5;
      
      &.active {
        color: #ffffff;
        background-color: #4A90E2;
      }
      
      &:last-child {
        margin-right: 0;
      }
    }
  }
}

.consultation-list {
  .consultation-item {
    background-color: #ffffff;
    border-radius: 20rpx;
    padding: 30rpx;
    margin-bottom: 20rpx;
    
    .consultation-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20rpx;
      
      .consultation-type {
        display: flex;
        align-items: center;
        
        .type-name {
          font-size: 28rpx;
          color: #333333;
          margin-left: 10rpx;
        }
      }
      
      .consultation-status {
        .status-text {
          font-size: 26rpx;
          padding: 6rpx 16rpx;
          border-radius: 20rpx;
          
          &.status-pending {
            background-color: rgba(255, 149, 0, 0.1);
            color: #FF9500;
          }
          
          &.status-in-progress {
            background-color: rgba(74, 144, 226, 0.1);
            color: #4A90E2;
          }
          
          &.status-completed {
            background-color: rgba(76, 217, 100, 0.1);
            color: #4CD964;
          }
          
          &.status-cancelled {
            background-color: rgba(142, 142, 147, 0.1);
            color: #8E8E93;
          }
        }
      }
    }
    
    .consultation-info {
      margin-bottom: 20rpx;
      
      .doctor-info {
        display: flex;
        align-items: center;
        margin-bottom: 20rpx;
        
        .doctor-avatar {
          width: 80rpx;
          height: 80rpx;
          border-radius: 40rpx;
          margin-right: 20rpx;
        }
        
        .doctor-details {
          .doctor-name {
            font-size: 30rpx;
            font-weight: bold;
            color: #333333;
            margin-bottom: 6rpx;
            display: block;
          }
          
          .doctor-title {
            font-size: 26rpx;
            color: #4A90E2;
            margin-bottom: 6rpx;
            display: block;
          }
          
          .doctor-hospital {
            font-size: 24rpx;
            color: #666666;
            display: block;
          }
        }
      }
      
      .consultation-details {
        margin-bottom: 20rpx;
        
        .detail-item {
          display: flex;
          margin-bottom: 10rpx;
          
          &:last-child {
            margin-bottom: 0;
          }
          
          .detail-label {
            width: 120rpx;
            font-size: 26rpx;
            color: #666666;
          }
          
          .detail-value {
            flex: 1;
            font-size: 26rpx;
            color: #333333;
          }
        }
      }
      
      .consultation-symptoms {
        .symptoms-label {
          font-size: 26rpx;
          color: #666666;
          margin-right: 10rpx;
        }
        
        .symptoms-text {
          font-size: 26rpx;
          color: #333333;
          line-height: 1.5;
        }
      }
    }
    
    .consultation-actions {
      display: flex;
      justify-content: flex-end;
      border-top: 1rpx solid #f0f0f0;
      padding-top: 20rpx;
    }
  }
}

.no-consultations {
  text-align: center;
  padding: 100rpx 0;
  color: #999999;
  font-size: 28rpx;
}

.load-more {
  padding: 20rpx 0;
}

.no-more {
  text-align: center;
  padding: 30rpx 0;
  color: #999999;
  font-size: 26rpx;
}
</style>