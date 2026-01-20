<template>
  <view class="container">
    <u-navbar title="科室列表" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="departments">
      <view class="search-section">
        <u-search 
          v-model="searchKeyword" 
          placeholder="搜索科室名称" 
          :show-action="false"
          @search="searchDepartments"
          @custom="searchDepartments"
          :custom-style="searchStyle"
        ></u-search>
      </view>
      
      <view class="department-list">
        <view 
          v-for="(department, index) in filteredDepartments" 
          :key="index" 
          class="department-item"
          @click="viewDepartmentDoctors(department.id)"
        >
          <view class="department-icon">
            <u-icon :name="department.icon" :color="department.color" size="60"></u-icon>
          </view>
          <view class="department-info">
            <text class="department-name">{{ department.name }}</text>
            <text class="department-desc">{{ department.description }}</text>
            <view class="department-stats">
              <text class="stat-item">{{ department.doctorCount }}位医生</text>
              <text class="stat-item">{{ department.consultationCount }}次问诊</text>
            </view>
          </view>
          <view class="department-action">
            <u-icon name="arrow-right" color="#c0c4cc" size="32"></u-icon>
          </view>
        </view>
      </view>
      
      <view class="no-departments" v-if="filteredDepartments.length === 0">
        <text>暂无科室</text>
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
        background: 'linear-gradient(to right, #4A90E2, #357ABD)'
      },
      departments: [
        {
          id: '1',
          name: '内科',
          icon: 'heart',
          color: '#ff6b6b',
          description: '内科是研究人体各系统器官疾病的病因、诊断、治疗和预防的临床医学学科',
          doctorCount: 15,
          consultationCount: 5230
        },
        {
          id: '2',
          name: '外科',
          icon: 'cut',
          color: '#4A90E2',
          description: '外科是以手术或手法为主要治疗方法的临床学科，包括普通外科、骨科、神经外科等',
          doctorCount: 12,
          consultationCount: 3890
        },
        {
          id: '3',
          name: '妇产科',
          icon: 'woman',
          color: '#ff9ff3',
          description: '妇产科是专门研究女性生殖系统疾病的诊断、治疗和预防的医学学科',
          doctorCount: 10,
          consultationCount: 4120
        },
        {
          id: '4',
          name: '儿科',
          icon: 'baby-carriage',
          color: '#54a0ff',
          description: '儿科是研究小儿生长发育、营养、疾病预防和治疗的临床医学学科',
          doctorCount: 8,
          consultationCount: 3560
        },
        {
          id: '5',
          name: '老年科',
          icon: 'account',
          color: '#5f27cd',
          description: '老年科是专门研究老年人疾病预防、诊断、治疗和康复的临床医学学科',
          doctorCount: 6,
          consultationCount: 2890
        },
        {
          id: '6',
          name: '中医科',
          icon: 'medal',
          color: '#00d2d3',
          description: '中医科是运用中医药理论和方法预防、治疗疾病的临床医学学科',
          doctorCount: 9,
          consultationCount: 3120
        },
        {
          id: '7',
          name: '眼科',
          icon: 'eye',
          color: '#ff9ff3',
          description: '眼科是研究视觉器官疾病的诊断、治疗和预防的医学学科',
          doctorCount: 7,
          consultationCount: 2340
        },
        {
          id: '8',
          name: '耳鼻喉科',
          icon: 'volume',
          color: '#feca57',
          description: '耳鼻喉科是研究耳、鼻、咽喉疾病的诊断、治疗和预防的医学学科',
          doctorCount: 8,
          consultationCount: 2560
        },
        {
          id: '9',
          name: '口腔科',
          icon: 'smile',
          color: '#48dbfb',
          description: '口腔科是研究口腔及颌面部疾病的诊断、治疗和预防的医学学科',
          doctorCount: 10,
          consultationCount: 3450
        },
        {
          id: '10',
          name: '皮肤科',
          icon: 'heart-fill',
          color: '#ff6b6b',
          description: '皮肤科是研究皮肤疾病的诊断、治疗和预防的医学学科',
          doctorCount: 6,
          consultationCount: 1890
        },
        {
          id: '11',
          name: '精神心理科',
          icon: 'man-add',
          color: '#a29bfe',
          description: '精神心理科是研究精神障碍和心理疾病的诊断、治疗和预防的医学学科',
          doctorCount: 5,
          consultationCount: 1780
        },
        {
          id: '12',
          name: '康复医学科',
          icon: 'checkmark-circle',
          color: '#1dd1a1',
          description: '康复医学科是研究功能障碍的预防、诊断、评估和治疗的医学学科',
          doctorCount: 7,
          consultationCount: 2230
        }
      ],
      searchKeyword: '',
      searchStyle: {
        backgroundColor: '#ffffff',
        borderRadius: '40rpx',
        padding: '10rpx 20rpx'
      }
    }
  },
  computed: {
    filteredDepartments() {
      if (!this.searchKeyword) {
        return this.departments;
      }
      
      return this.departments.filter(department => 
        department.name.includes(this.searchKeyword) || 
        department.description.includes(this.searchKeyword)
      );
    }
  },
  methods: {
    searchDepartments() {
      // 搜索功能已通过计算属性实现
    },
    
    viewDepartmentDoctors(departmentId) {
      uni.navigateTo({
        url: `/pages/health/department-doctors?id=${departmentId}`
      });
    }
  }
}
</script>

<style lang="scss" scoped>
.container {
  background-color: #f5f5f5;
  min-height: 100vh;
}

.departments {
  padding: 20rpx;
}

.search-section {
  margin-bottom: 20rpx;
}

.department-list {
  .department-item {
    background-color: #ffffff;
    border-radius: 16rpx;
    padding: 30rpx;
    margin-bottom: 20rpx;
    display: flex;
    align-items: center;
    
    .department-icon {
      width: 100rpx;
      height: 100rpx;
      border-radius: 50rpx;
      background-color: #f5f5f5;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 20rpx;
    }
    
    .department-info {
      flex: 1;
      
      .department-name {
        font-size: 32rpx;
        font-weight: bold;
        color: #333333;
        margin-bottom: 10rpx;
        display: block;
      }
      
      .department-desc {
        font-size: 26rpx;
        color: #666666;
        line-height: 1.4;
        margin-bottom: 10rpx;
        display: block;
      }
      
      .department-stats {
        display: flex;
        
        .stat-item {
          font-size: 24rpx;
          color: #999999;
          margin-right: 20rpx;
        }
      }
    }
    
    .department-action {
      margin-left: 10rpx;
    }
  }
}

.no-departments {
  text-align: center;
  padding: 100rpx 0;
  
  text {
    font-size: 28rpx;
    color: #999999;
  }
}
</style>