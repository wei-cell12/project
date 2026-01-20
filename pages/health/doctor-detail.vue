<template>
  <view class="container">
    <u-navbar title="医生详情" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="doctor-detail" v-if="doctor.id">
      <view class="doctor-header">
        <image class="doctor-avatar" :src="doctor.avatar" mode="aspectFill"></image>
        <view class="doctor-info">
          <text class="doctor-name">{{ doctor.name }}</text>
          <text class="doctor-title">{{ doctor.title }}</text>
          <text class="doctor-hospital">{{ doctor.hospital }}</text>
          <text class="doctor-department">{{ doctor.department }}</text>
          <view class="doctor-status">
            <text class="status-text" :class="{ online: doctor.isOnline }">
              {{ doctor.isOnline ? '在线' : '离线' }}
            </text>
          </view>
        </view>
      </view>
      
      <view class="doctor-stats">
        <view class="stat-item">
          <text class="stat-value">{{ doctor.consultations }}</text>
          <text class="stat-label">问诊量</text>
        </view>
        <view class="stat-item">
          <text class="stat-value">{{ doctor.rating }}%</text>
          <text class="stat-label">好评率</text>
        </view>
        <view class="stat-item">
          <text class="stat-value">{{ doctor.responseTime }}分钟</text>
          <text class="stat-label">响应时间</text>
        </view>
        <view class="stat-item">
          <text class="stat-value">¥{{ doctor.price }}</text>
          <text class="stat-label">问诊费用</text>
        </view>
      </view>
      
      <view class="doctor-tags">
        <text 
          v-for="(tag, index) in doctor.tags" 
          :key="index" 
          class="doctor-tag"
        >
          {{ tag }}
        </text>
      </view>
      
      <view class="section-title">擅长领域</view>
      <view class="specialty-section">
        <text class="specialty-text">{{ doctor.specialty }}</text>
      </view>
      
      <view class="section-title">医生简介</view>
      <view class="intro-section">
        <text class="intro-text">{{ doctor.introduction }}</text>
      </view>
      
      <view class="section-title">执业信息</view>
      <view class="practice-section">
        <view class="practice-item">
          <text class="practice-label">执业证书</text>
          <text class="practice-value">{{ doctor.licenseNumber }}</text>
        </view>
        <view class="practice-item">
          <text class="practice-label">执业机构</text>
          <text class="practice-value">{{ doctor.hospital }}</text>
        </view>
        <view class="practice-item">
          <text class="practice-label">执业科室</text>
          <text class="practice-value">{{ doctor.department }}</text>
        </view>
        <view class="practice-item">
          <text class="practice-label">执业年限</text>
          <text class="practice-value">{{ doctor.experience }}年</text>
        </view>
      </view>
      
      <view class="section-title">患者评价</view>
      <view class="reviews-section">
        <view class="review-summary">
          <view class="rating-score">
            <text class="score-value">{{ doctor.rating }}</text>
            <u-rate v-model="doctor.rating" :count="5" :disabled="true" :size="28"></u-rate>
          </view>
          <view class="review-count">
            <text class="count-text">共{{ doctor.reviewCount }}条评价</text>
          </view>
        </view>
        
        <view class="review-list">
          <view 
            v-for="(review, index) in doctor.reviews" 
            :key="index" 
            class="review-item"
          >
            <view class="review-header">
              <image class="reviewer-avatar" :src="review.avatar" mode="aspectFill"></image>
              <view class="reviewer-info">
                <text class="reviewer-name">{{ review.name }}</text>
                <u-rate v-model="review.rating" :count="5" :disabled="true" :size="20"></u-rate>
              </view>
              <text class="review-time">{{ review.time }}</text>
            </view>
            <view class="review-content">
              <text class="review-text">{{ review.content }}</text>
            </view>
            <view class="review-tags" v-if="review.tags && review.tags.length > 0">
              <text 
                v-for="(tag, tagIndex) in review.tags" 
                :key="tagIndex" 
                class="review-tag"
              >
                {{ tag }}
              </text>
            </view>
          </view>
        </view>
        
        <view class="view-more-reviews" v-if="doctor.reviewCount > 3">
          <u-button 
            type="default" 
            size="mini" 
            @click="viewAllReviews"
            :custom-style="viewMoreButtonStyle"
          >
            查看全部评价
          </u-button>
        </view>
      </view>
      
      <view class="action-buttons">
        <u-button 
          type="default" 
          @click="collectDoctor"
          :custom-style="collectButtonStyle"
          :loading="collecting"
        >
          {{ doctor.isCollected ? '已收藏' : '收藏' }}
        </u-button>
        <u-button 
          type="primary" 
          @click="bookConsultation"
          :custom-style="bookButtonStyle"
          :disabled="!doctor.isOnline"
        >
          {{ doctor.isOnline ? '立即咨询' : '医生离线' }}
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
      navbarStyle: {
        background: 'linear-gradient(to right, #4A90E2, #357ABD)'
      },
      doctorId: '',
      doctor: {
        id: '',
        name: '',
        title: '',
        hospital: '',
        department: '',
        avatar: '',
        tags: [],
        consultations: 0,
        rating: 0,
        responseTime: 0,
        price: 0,
        isOnline: false,
        isCollected: false,
        specialty: '',
        introduction: '',
        licenseNumber: '',
        experience: 0,
        reviewCount: 0,
        reviews: []
      },
      collecting: false,
      viewMoreButtonStyle: {
        backgroundColor: '#f5f5f5',
        color: '#666666',
        height: '70rpx',
        fontSize: '28rpx',
        borderRadius: '35rpx',
        marginTop: '20rpx'
      },
      collectButtonStyle: {
        backgroundColor: '#ffffff',
        color: '#4A90E2',
        border: '1px solid #4A90E2',
        height: '90rpx',
        fontSize: '32rpx',
        borderRadius: '45rpx',
        flex: 1,
        marginRight: '20rpx'
      },
      bookButtonStyle: {
        backgroundColor: '#4A90E2',
        color: '#ffffff',
        height: '90rpx',
        fontSize: '32rpx',
        borderRadius: '45rpx',
        flex: 2
      }
    }
  },
  onLoad(options) {
    if (options.id) {
      this.doctorId = options.id;
      this.loadDoctorDetail();
    }
  },
  methods: {
    loadDoctorDetail() {
      // 模拟从服务器获取医生详情
      const doctors = [
        {
          id: '1',
          name: '张医生',
          title: '主任医师',
          hospital: '北京协和医院',
          department: '内科',
          avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
          tags: ['高血压', '糖尿病', '心血管'],
          consultations: 1250,
          rating: 98,
          responseTime: 5,
          price: 50,
          isOnline: true,
          isCollected: false,
          specialty: '擅长高血压、糖尿病、心血管疾病的诊治，对老年常见病、多发病有丰富的临床经验',
          introduction: '张医生，主任医师，从事内科临床工作20余年，擅长高血压、糖尿病、心血管疾病的诊治。对老年常见病、多发病有丰富的临床经验，深受患者好评。曾发表学术论文30余篇，参与编写医学专著5部。',
          licenseNumber: '110110000012345',
          experience: 20,
          reviewCount: 256,
          reviews: [
            {
              name: '李女士',
              avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
              rating: 5,
              time: '2023-10-15',
              content: '张医生非常专业，诊断准确，用药合理，对我的高血压问题给出了很好的建议，非常感谢！',
              tags: ['专业', '耐心', '细致']
            },
            {
              name: '王先生',
              avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
              rating: 5,
              time: '2023-10-10',
              content: '张医生很有耐心，详细解答了我的疑问，给出的治疗方案很有效，现在已经控制住了血糖。',
              tags: ['专业', '耐心', '有效']
            },
            {
              name: '赵女士',
              avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
              rating: 4,
              time: '2023-10-05',
              content: '张医生很专业，对老年人很友善，解释病情很清楚，推荐给身边的朋友。',
              tags: ['专业', '友善', '清晰']
            }
          ]
        },
        {
          id: '2',
          name: '李医生',
          title: '副主任医师',
          hospital: '北京协和医院',
          department: '内科',
          avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ce2?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
          tags: ['呼吸系统', '消化系统'],
          consultations: 980,
          rating: 96,
          responseTime: 8,
          price: 40,
          isOnline: true,
          isCollected: false,
          specialty: '擅长呼吸系统、消化系统疾病的诊治，对老年人慢性病管理有深入研究',
          introduction: '李医生，副主任医师，从事内科临床工作15年，擅长呼吸系统、消化系统疾病的诊治。对老年人慢性病管理有深入研究，曾参与多项国家级科研项目。',
          licenseNumber: '110110000067890',
          experience: 15,
          reviewCount: 189,
          reviews: [
            {
              name: '陈先生',
              avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
              rating: 5,
              time: '2023-10-12',
              content: '李医生对呼吸系统疾病很专业，给出的治疗方案很有效，现在已经好多了。',
              tags: ['专业', '有效']
            },
            {
              name: '刘女士',
              avatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
              rating: 4,
              time: '2023-10-08',
              content: '李医生很耐心，详细解答了我的疑问，对老年人很友善。',
              tags: ['耐心', '友善']
            },
            {
              name: '周先生',
              avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
              rating: 5,
              time: '2023-10-02',
              content: '李医生很专业，对消化系统疾病很有研究，推荐给身边的朋友。',
              tags: ['专业', '推荐']
            }
          ]
        }
      ];
      
      const doctor = doctors.find(item => item.id === this.doctorId);
      if (doctor) {
        this.doctor = doctor;
      }
    },
    
    collectDoctor() {
      this.collecting = true;
      
      setTimeout(() => {
        this.doctor.isCollected = !this.doctor.isCollected;
        this.collecting = false;
        
        uni.showToast({
          title: this.doctor.isCollected ? '收藏成功' : '取消收藏',
          icon: 'success'
        });
      }, 1000);
    },
    
    bookConsultation() {
      if (!this.doctor.isOnline) {
        uni.showToast({
          title: '医生当前离线',
          icon: 'none'
        });
        return;
      }
      
      uni.navigateTo({
        url: `/pages/health/online-consultation?doctorId=${this.doctor.id}`
      });
    },
    
    viewAllReviews() {
      uni.navigateTo({
        url: `/pages/health/doctor-reviews?doctorId=${this.doctor.id}`
      });
    }
  }
}
</script>

<style lang="scss" scoped>
.container {
  background-color: #f5f5f5;
  min-height: 100vh;
  padding-bottom: 120rpx;
}

.doctor-detail {
  padding: 20rpx;
}

.doctor-header {
  background-color: #ffffff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  display: flex;
  align-items: center;
  
  .doctor-avatar {
    width: 120rpx;
    height: 120rpx;
    border-radius: 60rpx;
    margin-right: 20rpx;
  }
  
  .doctor-info {
    flex: 1;
    
    .doctor-name {
      font-size: 36rpx;
      font-weight: bold;
      color: #333333;
      margin-bottom: 5rpx;
      display: block;
    }
    
    .doctor-title {
      font-size: 28rpx;
      color: #666666;
      margin-bottom: 5rpx;
      display: block;
    }
    
    .doctor-hospital {
      font-size: 26rpx;
      color: #666666;
      margin-bottom: 5rpx;
      display: block;
    }
    
    .doctor-department {
      font-size: 26rpx;
      color: #666666;
      margin-bottom: 10rpx;
      display: block;
    }
    
    .doctor-status {
      .status-text {
        font-size: 24rpx;
        color: #999999;
        background-color: #f5f5f5;
        padding: 5rpx 10rpx;
        border-radius: 8rpx;
        
        &.online {
          color: #52c41a;
          background-color: #f6ffed;
        }
      }
    }
  }
}

.doctor-stats {
  background-color: #ffffff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  display: flex;
  justify-content: space-between;
  
  .stat-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    
    .stat-value {
      font-size: 32rpx;
      font-weight: bold;
      color: #333333;
      margin-bottom: 5rpx;
    }
    
    .stat-label {
      font-size: 24rpx;
      color: #999999;
    }
  }
}

.doctor-tags {
  background-color: #ffffff;
  border-radius: 16rpx;
  padding: 20rpx 30rpx;
  margin-bottom: 20rpx;
  display: flex;
  flex-wrap: wrap;
  
  .doctor-tag {
    font-size: 24rpx;
    color: #4A90E2;
    background-color: #f0f8ff;
    padding: 8rpx 16rpx;
    border-radius: 20rpx;
    margin-right: 15rpx;
    margin-bottom: 10rpx;
  }
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333333;
  margin-bottom: 15rpx;
  margin-top: 20rpx;
}

.specialty-section {
  background-color: #ffffff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  
  .specialty-text {
    font-size: 28rpx;
    color: #333333;
    line-height: 1.6;
  }
}

.intro-section {
  background-color: #ffffff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  
  .intro-text {
    font-size: 28rpx;
    color: #333333;
    line-height: 1.6;
  }
}

.practice-section {
  background-color: #ffffff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  
  .practice-item {
    display: flex;
    margin-bottom: 15rpx;
    
    &:last-child {
      margin-bottom: 0;
    }
    
    .practice-label {
      font-size: 28rpx;
      color: #666666;
      width: 160rpx;
      flex-shrink: 0;
    }
    
    .practice-value {
      font-size: 28rpx;
      color: #333333;
      flex: 1;
    }
  }
}

.reviews-section {
  background-color: #ffffff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  
  .review-summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20rpx;
    padding-bottom: 20rpx;
    border-bottom: 1px solid #f0f0f0;
    
    .rating-score {
      display: flex;
      align-items: center;
      
      .score-value {
        font-size: 40rpx;
        font-weight: bold;
        color: #ff9500;
        margin-right: 10rpx;
      }
    }
    
    .review-count {
      .count-text {
        font-size: 26rpx;
        color: #999999;
      }
    }
  }
  
  .review-list {
    .review-item {
      margin-bottom: 25rpx;
      
      &:last-child {
        margin-bottom: 0;
      }
      
      .review-header {
        display: flex;
        align-items: center;
        margin-bottom: 10rpx;
        
        .reviewer-avatar {
          width: 60rpx;
          height: 60rpx;
          border-radius: 30rpx;
          margin-right: 15rpx;
        }
        
        .reviewer-info {
          flex: 1;
          
          .reviewer-name {
            font-size: 28rpx;
            color: #333333;
            margin-bottom: 5rpx;
            display: block;
          }
        }
        
        .review-time {
          font-size: 24rpx;
          color: #999999;
        }
      }
      
      .review-content {
        margin-bottom: 10rpx;
        
        .review-text {
          font-size: 28rpx;
          color: #333333;
          line-height: 1.5;
        }
      }
      
      .review-tags {
        display: flex;
        flex-wrap: wrap;
        
        .review-tag {
          font-size: 22rpx;
          color: #4A90E2;
          background-color: #f0f8ff;
          padding: 5rpx 10rpx;
          border-radius: 10rpx;
          margin-right: 10rpx;
          margin-bottom: 5rpx;
        }
      }
    }
  }
  
  .view-more-reviews {
    text-align: center;
    margin-top: 20rpx;
  }
}

.action-buttons {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: #ffffff;
  padding: 20rpx;
  display: flex;
  box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 100rpx 0;
  
  .loading-text {
    font-size: 28rpx;
    color: #999999;
    margin-top: 20rpx;
  }
}
</style>