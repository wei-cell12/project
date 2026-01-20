<template>
  <view class="container">
    <u-navbar title="医生列表" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="doctors">
      <view class="search-section">
        <u-search 
          v-model="searchKeyword" 
          placeholder="搜索医生姓名、科室" 
          :show-action="false"
          @search="searchDoctors"
          @custom="searchDoctors"
          :custom-style="searchStyle"
        ></u-search>
      </view>
      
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
        
        <view class="sort-options">
          <text class="sort-label">排序：</text>
          <u-picker 
            mode="selector" 
            :range="sortOptions" 
            v-model="sortIndex"
            @confirm="confirmSort"
          ></u-picker>
        </view>
      </view>
      
      <view class="doctor-list">
        <view 
          v-for="(doctor, index) in filteredDoctors" 
          :key="index" 
          class="doctor-item"
          @click="viewDoctorDetail(doctor.id)"
        >
          <image class="doctor-avatar" :src="doctor.avatar" mode="aspectFill"></image>
          <view class="doctor-info">
            <view class="doctor-name">{{ doctor.name }}</view>
            <view class="doctor-title">{{ doctor.title }}</view>
            <view class="doctor-hospital">{{ doctor.hospital }}</view>
            <view class="doctor-department">{{ doctor.department }}</view>
            <view class="doctor-tags">
              <text 
                v-for="(tag, tagIndex) in doctor.tags" 
                :key="tagIndex" 
                class="doctor-tag"
              >
                {{ tag }}
              </text>
            </view>
            <view class="doctor-stats">
              <text class="stat-item">问诊量 {{ doctor.consultations }}</text>
              <text class="stat-item">好评率 {{ doctor.rating }}%</text>
              <text class="stat-item">响应 {{ doctor.responseTime }}分钟</text>
            </view>
            <view class="doctor-specialty">
              <text class="specialty-label">擅长：</text>
              <text class="specialty-text">{{ doctor.specialty }}</text>
            </view>
          </view>
          <view class="doctor-price">
            <text class="price-value">¥{{ doctor.price }}</text>
            <text class="price-unit">/次</text>
            <view class="doctor-status">
              <text class="status-text" :class="{ online: doctor.isOnline }">
                {{ doctor.isOnline ? '在线' : '离线' }}
              </text>
            </view>
          </view>
        </view>
      </view>
      
      <view class="no-doctors" v-if="filteredDoctors.length === 0">
        <text>暂无相关医生</text>
      </view>
      
      <view class="load-more" v-if="hasMore && filteredDoctors.length > 0">
        <u-button 
          type="default" 
          @click="loadMore" 
          :loading="loadingMore"
          :custom-style="loadMoreButtonStyle"
        >
          {{ loadingMore ? '加载中...' : '加载更多' }}
        </u-button>
      </view>
      
      <view class="no-more" v-if="!hasMore && filteredDoctors.length > 0">
        <text>没有更多医生了</text>
      </view>
    </view>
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
      searchKeyword: '',
      filterTabs: ['全部', '内科', '外科', '妇产儿科', '五官科', '中医科', '其他'],
      activeFilter: 0,
      sortOptions: ['综合排序', '问诊量最高', '好评率最高', '价格最低', '响应最快'],
      sortIndex: 0,
      doctors: [
        {
          id: '1',
          name: '张明华',
          title: '主任医师',
          hospital: '北京协和医院',
          department: '内科',
          avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
          tags: ['心血管', '高血压', '冠心病'],
          consultations: 2580,
          rating: 98,
          responseTime: 15,
          price: 60,
          isOnline: true,
          specialty: '高血压、冠心病、心律失常等心血管疾病的诊治',
          category: 1
        },
        {
          id: '2',
          name: '李晓红',
          title: '副主任医师',
          hospital: '北京同仁医院',
          department: '内科',
          avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ce2?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
          tags: ['消化内科', '胃病', '肠病'],
          consultations: 1920,
          rating: 96,
          responseTime: 20,
          price: 50,
          isOnline: true,
          specialty: '胃炎、胃溃疡、肠易激综合征等消化系统疾病',
          category: 1
        },
        {
          id: '3',
          name: '王建国',
          title: '主任医师',
          hospital: '北京天坛医院',
          department: '内科',
          avatar: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
          tags: ['呼吸内科', '哮喘', '慢阻肺'],
          consultations: 2150,
          rating: 97,
          responseTime: 18,
          price: 60,
          isOnline: false,
          specialty: '哮喘、慢性阻塞性肺疾病、肺炎等呼吸系统疾病',
          category: 1
        },
        {
          id: '4',
          name: '赵秀英',
          title: '主治医师',
          hospital: '北京友谊医院',
          department: '内科',
          avatar: 'https://images.unsplash.com/photo-1594824475065-8c243bda003d?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
          tags: ['内分泌', '糖尿病', '甲状腺'],
          consultations: 1380,
          rating: 95,
          responseTime: 25,
          price: 40,
          isOnline: true,
          specialty: '糖尿病、甲状腺疾病、骨质疏松等内分泌疾病',
          category: 1
        },
        {
          id: '5',
          name: '刘志强',
          title: '主任医师',
          hospital: '北京301医院',
          department: '外科',
          avatar: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
          tags: ['普外科', '肝胆', '胃肠'],
          consultations: 3200,
          rating: 99,
          responseTime: 12,
          price: 80,
          isOnline: true,
          specialty: '肝胆疾病、胃肠道肿瘤、甲状腺疾病的外科治疗',
          category: 2
        },
        {
          id: '6',
          name: '陈美玲',
          title: '副主任医师',
          hospital: '北京妇产医院',
          department: '妇产科',
          avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ce2?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
          tags: ['妇科', '产科', '不孕不育'],
          consultations: 2850,
          rating: 98,
          responseTime: 16,
          price: 70,
          isOnline: true,
          specialty: '妇科肿瘤、高危妊娠、不孕不育症诊治',
          category: 3
        },
        {
          id: '7',
          name: '孙小明',
          title: '主任医师',
          hospital: '北京儿童医院',
          department: '儿科',
          avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
          tags: ['新生儿', '小儿呼吸', '小儿消化'],
          consultations: 3100,
          rating: 97,
          responseTime: 14,
          price: 65,
          isOnline: true,
          specialty: '新生儿疾病、小儿呼吸系统疾病、小儿消化系统疾病',
          category: 3
        },
        {
          id: '8',
          name: '周华强',
          title: '主任医师',
          hospital: '北京同仁医院',
          department: '眼科',
          avatar: 'https://images.unsplash.com/photo-1594824475065-8c243bda003d?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
          tags: ['白内障', '青光眼', '眼底病'],
          consultations: 2250,
          rating: 96,
          responseTime: 22,
          price: 75,
          isOnline: false,
          specialty: '白内障、青光眼、视网膜脱离等眼科疾病的诊治',
          category: 4
        },
        {
          id: '9',
          name: '吴文静',
          title: '副主任医师',
          hospital: '北京中医医院',
          department: '中医科',
          avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ce2?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
          tags: ['中医内科', '针灸', '推拿'],
          consultations: 1680,
          rating: 95,
          responseTime: 30,
          price: 50,
          isOnline: true,
          specialty: '中医辨证施治、针灸治疗、推拿按摩',
          category: 5
        },
        {
          id: '10',
          name: '郑晓东',
          title: '主任医师',
          hospital: '北京口腔医院',
          department: '口腔科',
          avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
          tags: ['口腔修复', '种植牙', '牙齿矫正'],
          consultations: 1950,
          rating: 97,
          responseTime: 20,
          price: 90,
          isOnline: true,
          specialty: '牙齿修复、种植牙、牙齿矫正、口腔美容',
          category: 4
        }
      ],
      loadingMore: false,
      hasMore: true,
      currentPage: 1,
      pageSize: 10,
      searchStyle: {
        backgroundColor: '#ffffff',
        borderRadius: '30rpx',
        padding: '10rpx 20rpx'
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
    filteredDoctors() {
      let result = [...this.doctors];
      
      // 根据分类筛选
      if (this.activeFilter > 0) {
        result = result.filter(doctor => doctor.category === this.activeFilter);
      }
      
      // 根据关键词搜索
      if (this.searchKeyword) {
        const keyword = this.searchKeyword.toLowerCase();
        result = result.filter(doctor => 
          doctor.name.toLowerCase().includes(keyword) || 
          doctor.department.toLowerCase().includes(keyword) ||
          doctor.hospital.toLowerCase().includes(keyword) ||
          doctor.tags.some(tag => tag.toLowerCase().includes(keyword))
        );
      }
      
      // 根据排序方式排序
      if (this.sortIndex === 1) {
        result.sort((a, b) => b.consultations - a.consultations);
      } else if (this.sortIndex === 2) {
        result.sort((a, b) => b.rating - a.rating);
      } else if (this.sortIndex === 3) {
        result.sort((a, b) => a.price - b.price);
      } else if (this.sortIndex === 4) {
        result.sort((a, b) => a.responseTime - b.responseTime);
      }
      
      return result;
    }
  },
  onLoad() {
    this.loadDoctors();
  },
  onReachBottom() {
    if (this.hasMore && !this.loadingMore) {
      this.loadMore();
    }
  },
  onPullDownRefresh() {
    this.refreshDoctors();
  },
  methods: {
    loadDoctors() {
      // 模拟加载医生列表
      uni.showLoading({
        title: '加载中...'
      });
      
      setTimeout(() => {
        uni.hideLoading();
      }, 1000);
    },
    
    refreshDoctors() {
      // 模拟刷新医生列表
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
      
      // 模拟加载更多医生
      setTimeout(() => {
        this.loadingMore = false;
        this.currentPage++;
        
        // 模拟没有更多数据
        if (this.currentPage >= 3) {
          this.hasMore = false;
        }
        
        // 模拟添加新数据
        // this.doctors = [...this.doctors, ...moreDoctors];
      }, 1500);
    },
    
    switchFilter(index) {
      this.activeFilter = index;
    },
    
    confirmSort(e) {
      this.sortIndex = e.detail.value;
    },
    
    searchDoctors() {
      // 搜索功能已在计算属性中实现
    },
    
    viewDoctorDetail(doctorId) {
      uni.navigateTo({
        url: `/pages/health/doctor-detail?id=${doctorId}`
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

.doctors {
  padding: 20rpx;
}

.search-section {
  margin-bottom: 20rpx;
}

.filter-section {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 20rpx;
  margin-bottom: 20rpx;
  
  .filter-tabs {
    display: flex;
    margin-bottom: 20rpx;
    overflow-x: auto;
    
    .filter-tab {
      flex-shrink: 0;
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
  
  .sort-options {
    display: flex;
    align-items: center;
    
    .sort-label {
      font-size: 28rpx;
      color: #333333;
      margin-right: 20rpx;
    }
  }
}

.doctor-list {
  .doctor-item {
    display: flex;
    background-color: #ffffff;
    border-radius: 20rpx;
    padding: 30rpx;
    margin-bottom: 20rpx;
    
    .doctor-avatar {
      width: 120rpx;
      height: 120rpx;
      border-radius: 60rpx;
      margin-right: 20rpx;
    }
    
    .doctor-info {
      flex: 1;
      
      .doctor-name {
        font-size: 32rpx;
        font-weight: bold;
        color: #333333;
        margin-bottom: 10rpx;
        display: block;
      }
      
      .doctor-title {
        font-size: 28rpx;
        color: #4A90E2;
        margin-bottom: 10rpx;
        display: block;
      }
      
      .doctor-hospital {
        font-size: 26rpx;
        color: #666666;
        margin-bottom: 10rpx;
        display: block;
      }
      
      .doctor-department {
        font-size: 26rpx;
        color: #666666;
        margin-bottom: 10rpx;
        display: block;
      }
      
      .doctor-tags {
        margin-bottom: 10rpx;
        
        .doctor-tag {
          display: inline-block;
          font-size: 24rpx;
          color: #4A90E2;
          background-color: rgba(74, 144, 226, 0.1);
          padding: 6rpx 12rpx;
          border-radius: 20rpx;
          margin-right: 10rpx;
          margin-bottom: 10rpx;
        }
      }
      
      .doctor-stats {
        margin-bottom: 10rpx;
        
        .stat-item {
          font-size: 24rpx;
          color: #666666;
          margin-right: 20rpx;
        }
      }
      
      .doctor-specialty {
        .specialty-label {
          font-size: 24rpx;
          color: #666666;
        }
        
        .specialty-text {
          font-size: 24rpx;
          color: #333333;
        }
      }
    }
    
    .doctor-price {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      justify-content: space-between;
      
      .price-value {
        font-size: 32rpx;
        font-weight: bold;
        color: #FF9500;
      }
      
      .price-unit {
        font-size: 24rpx;
        color: #999999;
      }
      
      .doctor-status {
        .status-text {
          font-size: 24rpx;
          padding: 6rpx 12rpx;
          border-radius: 20rpx;
          background-color: #f5f5f5;
          color: #999999;
          
          &.online {
            background-color: rgba(76, 217, 100, 0.1);
            color: #4CD964;
          }
        }
      }
    }
  }
}

.no-doctors {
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