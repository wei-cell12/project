<template>
  <view class="container">
    <u-navbar title="科室医生" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="department-doctors">
      <view class="department-info">
        <view class="dept-header">
          <view class="dept-icon">
            <u-icon :name="department.icon" :color="department.color" size="60"></u-icon>
          </view>
          <view class="dept-details">
            <text class="dept-name">{{ department.name }}</text>
            <text class="dept-desc">{{ department.description }}</text>
          </view>
        </view>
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
            </view>
            <view class="doctor-specialty">
              <text class="specialty-label">擅长：</text>
              <text class="specialty-text">{{ doctor.specialty }}</text>
            </view>
          </view>
          <view class="doctor-price">
            <text class="price-value">¥{{ doctor.price }}</text>
            <text class="price-unit">/次</text>
          </view>
        </view>
      </view>
      
      <view class="no-doctors" v-if="filteredDoctors.length === 0">
        <text>暂无医生</text>
      </view>
      
      <view class="bottom-actions">
        <u-button 
          type="primary" 
          @click="bookConsultation" 
          :custom-style="submitButtonStyle"
        >
          预约问诊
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
      navbarStyle: {
        background: 'linear-gradient(135deg, #4A90E2, #357ABD)'
      },
      departmentId: '',
      department: {
        id: '1',
        name: '内科',
        icon: 'heart-fill',
        color: '#4A90E2',
        description: '内科常见疾病诊治，包括心血管、消化、呼吸等系统疾病'
      },
      filterTabs: ['全部', '主任医师', '副主任医师', '主治医师'],
      activeFilter: 0,
      sortOptions: ['综合排序', '问诊量最高', '好评率最高', '价格最低'],
      sortIndex: 0,
      doctors: [
        {
          id: '1',
          name: '张明华',
          title: '主任医师',
          hospital: '北京协和医院',
          avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
          tags: ['心血管', '高血压', '冠心病'],
          consultations: 2580,
          rating: 98,
          price: 60,
          specialty: '高血压、冠心病、心律失常等心血管疾病的诊治'
        },
        {
          id: '2',
          name: '李晓红',
          title: '副主任医师',
          hospital: '北京同仁医院',
          avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ce2?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
          tags: ['消化内科', '胃病', '肠病'],
          consultations: 1920,
          rating: 96,
          price: 50,
          specialty: '胃炎、胃溃疡、肠易激综合征等消化系统疾病'
        },
        {
          id: '3',
          name: '王建国',
          title: '主任医师',
          hospital: '北京天坛医院',
          avatar: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
          tags: ['呼吸内科', '哮喘', '慢阻肺'],
          consultations: 2150,
          rating: 97,
          price: 60,
          specialty: '哮喘、慢性阻塞性肺疾病、肺炎等呼吸系统疾病'
        },
        {
          id: '4',
          name: '赵秀英',
          title: '主治医师',
          hospital: '北京友谊医院',
          avatar: 'https://images.unsplash.com/photo-1594824475065-8c243bda003d?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
          tags: ['内分泌', '糖尿病', '甲状腺'],
          consultations: 1380,
          rating: 95,
          price: 40,
          specialty: '糖尿病、甲状腺疾病、骨质疏松等内分泌疾病'
        }
      ],
      selectedDoctorId: '',
      submitButtonStyle: {
        width: '100%',
        height: '88rpx',
        fontSize: '32rpx',
        borderRadius: '44rpx',
        background: 'linear-gradient(135deg, #4A90E2, #357ABD)'
      }
    };
  },
  computed: {
    filteredDoctors() {
      let result = [...this.doctors];
      
      // 根据职称筛选
      if (this.activeFilter === 1) {
        result = result.filter(doctor => doctor.title === '主任医师');
      } else if (this.activeFilter === 2) {
        result = result.filter(doctor => doctor.title === '副主任医师');
      } else if (this.activeFilter === 3) {
        result = result.filter(doctor => doctor.title === '主治医师');
      }
      
      // 根据排序方式排序
      if (this.sortIndex === 1) {
        result.sort((a, b) => b.consultations - a.consultations);
      } else if (this.sortIndex === 2) {
        result.sort((a, b) => b.rating - a.rating);
      } else if (this.sortIndex === 3) {
        result.sort((a, b) => a.price - b.price);
      }
      
      return result;
    }
  },
  onLoad(options) {
    if (options.id) {
      this.departmentId = options.id;
      this.loadDepartmentInfo();
      this.loadDoctors();
    }
  },
  methods: {
    loadDepartmentInfo() {
      // 模拟加载科室信息
      const departments = [
        { id: '1', name: '内科', icon: 'heart-fill', color: '#4A90E2', description: '内科常见疾病诊治，包括心血管、消化、呼吸等系统疾病' },
        { id: '2', name: '外科', icon: 'grid', color: '#FF9500', description: '外科手术治疗，包括普外、骨科、泌尿等科室' },
        { id: '3', name: '妇产科', icon: 'heart', color: '#FF6B81', description: '妇科疾病诊治、产科保健、计划生育等服务' },
        { id: '4', name: '儿科', icon: 'star', color: '#5AC8FA', description: '儿童常见疾病诊治、预防接种、生长发育评估' },
        { id: '5', name: '中医科', icon: 'checkmark-circle-fill', color: '#4CD964', description: '中医辨证施治、针灸推拿、中药调理' },
        { id: '6', name: '眼科', icon: 'eye', color: '#007AFF', description: '眼部疾病诊治、视力检查、配镜服务' },
        { id: '7', name: '耳鼻喉科', icon: 'volume', color: '#5856D6', description: '耳鼻喉疾病诊治、听力检查、助听器验配' },
        { id: '8', name: '口腔科', icon: 'camera', color: '#FF3B30', description: '口腔疾病治疗、牙齿矫正、种植牙服务' }
      ];
      
      const dept = departments.find(item => item.id === this.departmentId);
      if (dept) {
        this.department = dept;
      }
    },
    
    loadDoctors() {
      // 模拟加载医生列表
      uni.showLoading({
        title: '加载中...'
      });
      
      setTimeout(() => {
        uni.hideLoading();
      }, 1000);
    },
    
    switchFilter(index) {
      this.activeFilter = index;
    },
    
    confirmSort(e) {
      this.sortIndex = e.detail.value;
    },
    
    viewDoctorDetail(doctorId) {
      uni.navigateTo({
        url: `/pages/health/doctor-detail?id=${doctorId}`
      });
    },
    
    bookConsultation() {
      if (this.selectedDoctorId) {
        uni.navigateTo({
          url: `/pages/health/online-consultation?doctorId=${this.selectedDoctorId}`
        });
      } else {
        uni.showToast({
          title: '请选择医生',
          icon: 'none'
        });
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.container {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.department-doctors {
  padding: 20rpx;
}

.department-info {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  
  .dept-header {
    display: flex;
    align-items: center;
    
    .dept-icon {
      margin-right: 20rpx;
    }
    
    .dept-details {
      flex: 1;
      
      .dept-name {
        font-size: 36rpx;
        font-weight: bold;
        color: #333333;
        margin-bottom: 10rpx;
        display: block;
      }
      
      .dept-desc {
        font-size: 28rpx;
        color: #666666;
        line-height: 1.5;
        display: block;
      }
    }
  }
}

.filter-section {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 20rpx;
  margin-bottom: 20rpx;
  
  .filter-tabs {
    display: flex;
    margin-bottom: 20rpx;
    
    .filter-tab {
      flex: 1;
      text-align: center;
      font-size: 28rpx;
      color: #666666;
      padding: 16rpx 0;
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
      justify-content: center;
      
      .price-value {
        font-size: 32rpx;
        font-weight: bold;
        color: #FF9500;
      }
      
      .price-unit {
        font-size: 24rpx;
        color: #999999;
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

.bottom-actions {
  padding: 30rpx 0;
}
</style>