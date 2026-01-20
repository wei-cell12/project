<template>
  <view class="container">
    <!-- 页面标题 -->
    <view class="page-header">
      <view class="header-title">老年大学线上课堂</view>
      <view class="header-desc">学习新知识，丰富晚年生活</view>
    </view>
    
    <!-- 课程分类 -->
    <view class="section-title">
      <u-icon name="grid" color="#FF6B6B" size="20"></u-icon>
      <text class="title-text">课程分类</text>
    </view>
    
    <view class="course-categories">
      <view 
        class="category-card" 
        v-for="(category, index) in categories" 
        :key="index"
        :class="{ 'active': selectedCategory === category.id }"
        @click="selectCategory(category)"
      >
        <view class="category-icon">
          <u-icon :name="category.icon" :color="category.color" size="32"></u-icon>
        </view>
        <view class="category-name">{{ category.name }}</view>
        <view class="category-count">{{ category.count }}门课程</view>
      </view>
    </view>
    
    <!-- 推荐课程 -->
    <view class="section-title">
      <u-icon name="star" color="#FF6B6B" size="20"></u-icon>
      <text class="title-text">推荐课程</text>
    </view>
    
    <view class="recommended-courses">
      <scroll-view scroll-x="true" class="course-scroll">
        <view class="course-item" v-for="(course, index) in recommendedCourses" :key="index">
          <view class="course-image">
            <image :src="course.image" mode="aspectFill"></image>
            <view class="course-tag" :class="course.typeClass">{{ course.typeText }}</view>
          </view>
          <view class="course-info">
            <view class="course-title">{{ course.title }}</view>
            <view class="course-teacher">讲师：{{ course.teacher }}</view>
            <view class="course-stats">
              <view class="stat-item">
                <u-icon name="account" color="#999" size="16"></u-icon>
                <text>{{ course.students }}人学习</text>
              </view>
              <view class="stat-item">
                <u-icon name="star" color="#FFD700" size="16"></u-icon>
                <text>{{ course.rating }}</text>
              </view>
            </view>
            <view class="course-price">
              <text v-if="course.price === 0" class="free">免费</text>
              <text v-else class="price">¥{{ course.price }}</text>
            </view>
          </view>
        </view>
      </scroll-view>
    </view>
    
    <!-- 课程列表 -->
    <view class="section-title">
      <u-icon name="list" color="#FF6B6B" size="20"></u-icon>
      <text class="title-text">全部课程</text>
      <view class="filter-btn" @click="showFilter = true">
        <u-icon name="grid" color="#999" size="16"></u-icon>
        <text>筛选</text>
      </view>
    </view>
    
    <view class="course-list">
      <view 
        class="course-card" 
        v-for="(course, index) in filteredCourses" 
        :key="index"
        @click="viewCourseDetail(course)"
      >
        <view class="course-image">
          <image :src="course.image" mode="aspectFill"></image>
          <view class="course-tag" :class="course.typeClass">{{ course.typeText }}</view>
        </view>
        <view class="course-content">
          <view class="course-title">{{ course.title }}</view>
          <view class="course-desc">{{ course.description }}</view>
          <view class="course-meta">
            <view class="meta-item">
              <u-icon name="account" color="#999" size="16"></u-icon>
              <text>{{ course.teacher }}</text>
            </view>
            <view class="meta-item">
              <u-icon name="clock" color="#999" size="16"></u-icon>
              <text>{{ course.duration }}</text>
            </view>
            <view class="meta-item">
              <u-icon name="calendar" color="#999" size="16"></u-icon>
              <text>{{ course.schedule }}</text>
            </view>
          </view>
          <view class="course-footer">
            <view class="course-stats">
              <view class="stat-item">
                <u-icon name="account" color="#999" size="16"></u-icon>
                <text>{{ course.students }}人学习</text>
              </view>
              <view class="stat-item">
                <u-icon name="star" color="#FFD700" size="16"></u-icon>
                <text>{{ course.rating }}</text>
              </view>
            </view>
            <view class="course-price">
              <text v-if="course.price === 0" class="free">免费</text>
              <text v-else class="price">¥{{ course.price }}</text>
            </view>
          </view>
        </view>
      </view>
    </view>
    
    <!-- 学习进度 -->
    <view class="section-title">
      <u-icon name="bookmark" color="#FF6B6B" size="20"></u-icon>
      <text class="title-text">我的学习进度</text>
    </view>
    
    <view class="learning-progress">
      <view 
        class="progress-card" 
        v-for="(progress, index) in learningProgress" 
        :key="index"
        @click="continueLearning(progress)"
      >
        <view class="progress-image">
          <image :src="progress.image" mode="aspectFill"></image>
        </view>
        <view class="progress-info">
          <view class="progress-title">{{ progress.title }}</view>
          <view class="progress-desc">{{ progress.description }}</view>
          <view class="progress-bar">
            <view class="progress-bg">
              <view class="progress-fill" :style="{ width: progress.percentage + '%' }"></view>
            </view>
            <text class="progress-text">{{ progress.percentage }}%</text>
          </view>
          <view class="progress-next">
            <text>下一节：{{ progress.nextLesson }}</text>
          </view>
        </view>
      </view>
    </view>
    
    <!-- 筛选弹窗 -->
    <u-popup v-model="showFilter" mode="bottom" height="60%">
      <view class="filter-popup">
        <view class="filter-header">
          <text>课程筛选</text>
          <u-icon name="close" @click="showFilter = false"></u-icon>
        </view>
        
        <view class="filter-section">
          <view class="filter-title">课程类型</view>
          <u-checkbox-group v-model="filterOptions.types" direction="row" wrap>
            <u-checkbox 
              v-for="(item, index) in courseTypes" 
              :key="index"
              :name="item.value"
              :label="item.label"
              active-color="#FF6B6B"
            ></u-checkbox>
          </u-checkbox-group>
        </view>
        
        <view class="filter-section">
          <view class="filter-title">课程价格</view>
          <u-checkbox-group v-model="filterOptions.prices" direction="row" wrap>
            <u-checkbox 
              v-for="(item, index) in priceRanges" 
              :key="index"
              :name="item.value"
              :label="item.label"
              active-color="#FF6B6B"
            ></u-checkbox>
          </u-checkbox-group>
        </view>
        
        <view class="filter-section">
          <view class="filter-title">上课时间</view>
          <u-checkbox-group v-model="filterOptions.times" direction="row" wrap>
            <u-checkbox 
              v-for="(item, index) in timeRanges" 
              :key="index"
              :name="item.value"
              :label="item.label"
              active-color="#FF6B6B"
            ></u-checkbox>
          </u-checkbox-group>
        </view>
        
        <view class="filter-actions">
          <u-button type="default" size="large" @click="resetFilter">重置</u-button>
          <u-button type="primary" size="large" @click="applyFilter">确定</u-button>
        </view>
      </view>
    </u-popup>
    
    <!-- 语音助手按钮 -->
    <view class="voice-assistant">
      <view 
        class="voice-btn" 
        :class="{ 'recording': isRecording }"
        @click="toggleVoiceAssistant"
      >
        <u-icon 
          :name="isRecording ? 'mic' : 'volume'" 
          :color="isRecording ? '#fff' : '#FF6B6B'" 
          size="24"
        ></u-icon>
        <text>{{ isRecording ? '正在录音...' : '语音搜索' }}</text>
      </view>
    </view>
  </view>
</template>

<script>
var vk = uni.vk;
export default {
  data() {
    return {
      selectedCategory: 'all',
      showFilter: false,
      isRecording: false,
      categories: [
        {
          id: 'all',
          name: '全部课程',
          icon: 'grid',
          color: '#FF6B6B',
          count: 48
        },
        {
          id: 'calligraphy',
          name: '书法',
          icon: 'edit-pen',
          color: '#4CAF50',
          count: 12
        },
        {
          id: 'painting',
          name: '绘画',
          icon: 'brush',
          color: '#2196F3',
          count: 10
        },
        {
          id: 'dance',
          name: '舞蹈',
          icon: 'music',
          color: '#9C27B0',
          count: 8
        },
        {
          id: 'smartphone',
          name: '智能手机',
          icon: 'phone',
          color: '#FF9800',
          count: 6
        },
        {
          id: 'health',
          name: '健康养生',
          icon: 'heart',
          color: '#F44336',
          count: 12
        }
      ],
      recommendedCourses: [
        {
          id: 1,
          title: '书法入门基础',
          teacher: '王老师',
          image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=300',
          typeText: '免费',
          typeClass: 'free',
          students: 1256,
          rating: 4.9,
          price: 0,
          categoryId: 'calligraphy'
        },
        {
          id: 2,
          title: '智能手机使用技巧',
          teacher: '李老师',
          image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300',
          typeText: '热门',
          typeClass: 'hot',
          students: 3421,
          rating: 4.8,
          price: 0,
          categoryId: 'smartphone'
        },
        {
          id: 3,
          title: '太极拳基础教学',
          teacher: '张老师',
          image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300',
          typeText: '精品',
          typeClass: 'premium',
          students: 892,
          rating: 4.9,
          price: 29,
          categoryId: 'health'
        }
      ],
      courses: [
        {
          id: 4,
          title: '楷书基础教程',
          description: '从基本笔画到简单字体的楷书学习，适合零基础学员',
          teacher: '王老师',
          image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=300',
          typeText: '免费',
          typeClass: 'free',
          duration: '12课时',
          schedule: '每周二、四 14:00',
          students: 1256,
          rating: 4.9,
          price: 0,
          categoryId: 'calligraphy',
          timeSlot: 'afternoon',
          priceRange: 'free'
        },
        {
          id: 5,
          title: '水彩画入门',
          description: '学习水彩画基本技巧，创作美丽的水彩作品',
          teacher: '刘老师',
          image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=300',
          typeText: '精品',
          typeClass: 'premium',
          duration: '8课时',
          schedule: '每周一、三 10:00',
          students: 623,
          rating: 4.7,
          price: 39,
          categoryId: 'painting',
          timeSlot: 'morning',
          priceRange: 'paid'
        },
        {
          id: 6,
          title: '广场舞基础',
          description: '学习流行广场舞，锻炼身体，结交朋友',
          teacher: '赵老师',
          image: 'https://images.unsplash.com/photo-1547153760-18fc86324498?w=300',
          typeText: '免费',
          typeClass: 'free',
          duration: '6课时',
          schedule: '每周六 09:00',
          students: 2156,
          rating: 4.8,
          price: 0,
          categoryId: 'dance',
          timeSlot: 'morning',
          priceRange: 'free'
        },
        {
          id: 7,
          title: '微信使用全攻略',
          description: '从零开始学习微信使用，包括聊天、支付、小程序等功能',
          teacher: '陈老师',
          image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=300',
          typeText: '热门',
          typeClass: 'hot',
          duration: '4课时',
          schedule: '每周三、五 15:00',
          students: 3421,
          rating: 4.8,
          price: 0,
          categoryId: 'smartphone',
          timeSlot: 'afternoon',
          priceRange: 'free'
        },
        {
          id: 8,
          title: '中医养生基础',
          description: '学习中医基础理论，了解四季养生方法',
          teacher: '孙老师',
          image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300',
          typeText: '精品',
          typeClass: 'premium',
          duration: '10课时',
          schedule: '每周二、四 19:00',
          students: 1523,
          rating: 4.9,
          price: 49,
          categoryId: 'health',
          timeSlot: 'evening',
          priceRange: 'paid'
        }
      ],
      learningProgress: [
        {
          id: 1,
          title: '书法入门基础',
          description: '已学习3/12课时',
          image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=300',
          percentage: 25,
          nextLesson: '第4课：基本笔画练习'
        },
        {
          id: 2,
          title: '微信使用全攻略',
          description: '已学习2/4课时',
          image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=300',
          percentage: 50,
          nextLesson: '第3课：微信支付功能'
        }
      ],
      filterOptions: {
        types: [],
        prices: [],
        times: []
      },
      courseTypes: [
        { value: 'free', label: '免费课程' },
        { value: 'premium', label: '精品课程' },
        { value: 'hot', label: '热门课程' }
      ],
      priceRanges: [
        { value: 'free', label: '免费' },
        { value: 'paid', label: '付费' }
      ],
      timeRanges: [
        { value: 'morning', label: '上午' },
        { value: 'afternoon', label: '下午' },
        { value: 'evening', label: '晚上' }
      ]
    }
  },
  computed: {
    filteredCourses() {
      let result = this.courses;
      
      // 按分类筛选
      if (this.selectedCategory !== 'all') {
        result = result.filter(course => course.categoryId === this.selectedCategory);
      }
      
      // 按类型筛选
      if (this.filterOptions.types.length > 0) {
        result = result.filter(course => 
          this.filterOptions.types.includes(course.typeClass)
        );
      }
      
      // 按价格筛选
      if (this.filterOptions.prices.length > 0) {
        result = result.filter(course => 
          this.filterOptions.prices.includes(course.priceRange)
        );
      }
      
      // 按时间筛选
      if (this.filterOptions.times.length > 0) {
        result = result.filter(course => 
          this.filterOptions.times.includes(course.timeSlot)
        );
      }
      
      return result;
    }
  },
  methods: {
    // 选择课程分类
    selectCategory(category) {
      this.selectedCategory = category.id;
    },
    
    // 查看课程详情
    viewCourseDetail(course) {
      vk.navigateTo('/pages/university/course-detail?id=' + course.id);
    },
    
    // 继续学习
    continueLearning(progress) {
      vk.navigateTo('/pages/university/course-learn?id=' + progress.id);
    },
    
    // 重置筛选
    resetFilter() {
      this.filterOptions = {
        types: [],
        prices: [],
        times: []
      };
    },
    
    // 应用筛选
    applyFilter() {
      this.showFilter = false;
    },
    
    // 语音助手
    toggleVoiceAssistant() {
      if (this.isRecording) {
        // 停止录音，进行语音识别
        this.isRecording = false;
        
        vk.showLoading('识别中...');
        
        // 模拟语音识别结果
        setTimeout(() => {
          vk.hideLoading();
          
          // 模拟识别结果："我想学习书法课程"
          const recognizedText = '我想学习书法课程';
          
          // 处理语音识别结果
          this.processVoiceCommand(recognizedText);
        }, 1500);
      } else {
        // 开始录音
        this.isRecording = true;
        
        // 模拟开始语音识别
        vk.toast('开始录音，请说出您想学习的课程');
      }
    },
    
    // 处理语音命令
    processVoiceCommand(text) {
      // 简单的语音命令处理逻辑
      if (text.includes('书法')) {
        this.selectedCategory = 'calligraphy';
        vk.toast('已为您筛选书法课程');
      } else if (text.includes('绘画')) {
        this.selectedCategory = 'painting';
        vk.toast('已为您筛选绘画课程');
      } else if (text.includes('舞蹈')) {
        this.selectedCategory = 'dance';
        vk.toast('已为您筛选舞蹈课程');
      } else if (text.includes('手机')) {
        this.selectedCategory = 'smartphone';
        vk.toast('已为您筛选智能手机课程');
      } else if (text.includes('健康') || text.includes('养生')) {
        this.selectedCategory = 'health';
        vk.toast('已为您筛选健康养生课程');
      } else {
        vk.toast('抱歉，未能识别您的需求，请重试');
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.container {
  padding: 30rpx;
  background-color: #f8f8f8;
  min-height: 100vh;
}

.page-header {
  background: linear-gradient(135deg, #FF6B6B, #FF8E8E);
  border-radius: 20rpx;
  padding: 40rpx 30rpx;
  margin-bottom: 30rpx;
  color: white;
  
  .header-title {
    font-size: 40rpx;
    font-weight: bold;
    margin-bottom: 10rpx;
  }
  
  .header-desc {
    font-size: 28rpx;
    opacity: 0.9;
  }
}

.section-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 40rpx 0 20rpx;
  
  .title-content {
    display: flex;
    align-items: center;
    
    .title-text {
      font-size: 34rpx;
      font-weight: bold;
      color: #333;
      margin-left: 10rpx;
    }
  }
  
  .filter-btn {
    display: flex;
    align-items: center;
    font-size: 26rpx;
    color: #999;
    
    text {
      margin-left: 5rpx;
    }
  }
}

.course-categories {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  margin-bottom: 30rpx;
  
  .category-card {
    width: 30%;
    background: white;
    border-radius: 20rpx;
    padding: 30rpx 15rpx;
    margin-bottom: 20rpx;
    text-align: center;
    box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
    transition: all 0.3s ease;
    
    &.active {
      background: #FFF5F5;
      border: 2rpx solid #FF6B6B;
      transform: translateY(-5rpx);
    }
    
    .category-icon {
      margin-bottom: 15rpx;
    }
    
    .category-name {
      font-size: 28rpx;
      font-weight: bold;
      color: #333;
      margin-bottom: 8rpx;
    }
    
    .category-count {
      font-size: 22rpx;
      color: #999;
    }
  }
}

.recommended-courses {
  margin-bottom: 30rpx;
  
  .course-scroll {
    white-space: nowrap;
    
    .course-item {
      display: inline-block;
      width: 300rpx;
      background: white;
      border-radius: 20rpx;
      overflow: hidden;
      margin-right: 20rpx;
      box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
      vertical-align: top;
      
      &:last-child {
        margin-right: 0;
      }
      
      .course-image {
        position: relative;
        width: 100%;
        height: 180rpx;
        
        image {
          width: 100%;
          height: 100%;
        }
        
        .course-tag {
          position: absolute;
          top: 10rpx;
          right: 10rpx;
          padding: 4rpx 12rpx;
          border-radius: 20rpx;
          font-size: 20rpx;
          color: white;
          
          &.free {
            background: #4CAF50;
          }
          
          &.hot {
            background: #F44336;
          }
          
          &.premium {
            background: #FF9800;
          }
        }
      }
      
      .course-info {
        padding: 20rpx;
        
        .course-title {
          font-size: 28rpx;
          font-weight: bold;
          color: #333;
          margin-bottom: 8rpx;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        
        .course-teacher {
          font-size: 24rpx;
          color: #666;
          margin-bottom: 10rpx;
        }
        
        .course-stats {
          display: flex;
          margin-bottom: 10rpx;
          
          .stat-item {
            display: flex;
            align-items: center;
            font-size: 22rpx;
            color: #999;
            margin-right: 15rpx;
            
            text {
              margin-left: 4rpx;
            }
          }
        }
        
        .course-price {
          .free {
            font-size: 28rpx;
            font-weight: bold;
            color: #4CAF50;
          }
          
          .price {
            font-size: 28rpx;
            font-weight: bold;
            color: #FF6B6B;
          }
        }
      }
    }
  }
}

.course-list {
  margin-bottom: 30rpx;
  
  .course-card {
    background: white;
    border-radius: 20rpx;
    overflow: hidden;
    margin-bottom: 20rpx;
    box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
    
    .course-image {
      position: relative;
      width: 100%;
      height: 200rpx;
      
      image {
        width: 100%;
        height: 100%;
      }
      
      .course-tag {
        position: absolute;
        top: 10rpx;
        right: 10rpx;
        padding: 4rpx 12rpx;
        border-radius: 20rpx;
        font-size: 20rpx;
        color: white;
        
        &.free {
          background: #4CAF50;
        }
        
        &.hot {
          background: #F44336;
        }
        
        &.premium {
          background: #FF9800;
        }
      }
    }
    
    .course-content {
      padding: 20rpx;
      
      .course-title {
        font-size: 32rpx;
        font-weight: bold;
        color: #333;
        margin-bottom: 10rpx;
      }
      
      .course-desc {
        font-size: 26rpx;
        color: #666;
        margin-bottom: 15rpx;
        line-height: 1.4;
      }
      
      .course-meta {
        display: flex;
        flex-wrap: wrap;
        margin-bottom: 15rpx;
        
        .meta-item {
          display: flex;
          align-items: center;
          font-size: 24rpx;
          color: #999;
          margin-right: 20rpx;
          margin-bottom: 8rpx;
          
          text {
            margin-left: 5rpx;
          }
        }
      }
      
      .course-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        
        .course-stats {
          display: flex;
          
          .stat-item {
            display: flex;
            align-items: center;
            font-size: 24rpx;
            color: #999;
            margin-right: 15rpx;
            
            text {
              margin-left: 4rpx;
            }
          }
        }
        
        .course-price {
          .free {
            font-size: 30rpx;
            font-weight: bold;
            color: #4CAF50;
          }
          
          .price {
            font-size: 30rpx;
            font-weight: bold;
            color: #FF6B6B;
          }
        }
      }
    }
  }
}

.learning-progress {
  margin-bottom: 30rpx;
  
  .progress-card {
    background: white;
    border-radius: 20rpx;
    padding: 20rpx;
    margin-bottom: 20rpx;
    display: flex;
    box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
    
    .progress-image {
      width: 120rpx;
      height: 120rpx;
      border-radius: 15rpx;
      overflow: hidden;
      margin-right: 20rpx;
      flex-shrink: 0;
      
      image {
        width: 100%;
        height: 100%;
      }
    }
    
    .progress-info {
      flex: 1;
      
      .progress-title {
        font-size: 30rpx;
        font-weight: bold;
        color: #333;
        margin-bottom: 8rpx;
      }
      
      .progress-desc {
        font-size: 24rpx;
        color: #666;
        margin-bottom: 15rpx;
      }
      
      .progress-bar {
        display: flex;
        align-items: center;
        margin-bottom: 10rpx;
        
        .progress-bg {
          flex: 1;
          height: 10rpx;
          background: #f0f0f0;
          border-radius: 5rpx;
          overflow: hidden;
          margin-right: 10rpx;
          
          .progress-fill {
            height: 100%;
            background: #FF6B6B;
          }
        }
        
        .progress-text {
          font-size: 24rpx;
          color: #FF6B6B;
          font-weight: bold;
        }
      }
      
      .progress-next {
        font-size: 24rpx;
        color: #666;
      }
    }
  }
}

.filter-popup {
  padding: 30rpx;
  
  .filter-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30rpx;
    
    text {
      font-size: 32rpx;
      font-weight: bold;
      color: #333;
    }
  }
  
  .filter-section {
    margin-bottom: 30rpx;
    
    .filter-title {
      font-size: 30rpx;
      font-weight: bold;
      color: #333;
      margin-bottom: 15rpx;
    }
  }
  
  .filter-actions {
    display: flex;
    justify-content: space-between;
    margin-top: 40rpx;
    
    button {
      width: 48%;
    }
  }
}

.voice-assistant {
  position: fixed;
  right: 30rpx;
  bottom: 150rpx;
  z-index: 100;
  
  .voice-btn {
    width: 120rpx;
    height: 120rpx;
    border-radius: 60rpx;
    background: white;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    box-shadow: 0 8rpx 20rpx rgba(255, 107, 107, 0.3);
    
    &.recording {
      background: #FF6B6B;
      animation: pulse 1.5s infinite;
    }
    
    text {
      font-size: 22rpx;
      margin-top: 8rpx;
      color: #FF6B6B;
      
      .recording & {
        color: white;
      }
    }
  }
}

@keyframes pulse {
  0% {
    box-shadow: 0 0 0 0 rgba(255, 107, 107, 0.7);
  }
  70% {
    box-shadow: 0 0 0 20rpx rgba(255, 107, 107, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(255, 107, 107, 0);
  }
}
</style>