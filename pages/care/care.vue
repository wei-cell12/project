<template>
  <view class="container">
    <!-- 情感问候区 -->
    <view class="greeting-section">
      <view class="greeting-content">
        <view class="greeting-text">{{ greetingText }}</view>
        <view class="greeting-date">{{ currentDate }}</view>
      </view>
      <view class="weather-info">
        <u-icon name="warning" color="#FFD700" size="36"></u-icon>
        <text class="temperature">26°C</text>
      </view>
    </view>

    <!-- 快捷功能 -->
    <view class="quick-functions">
      <view class="function-item" v-for="(item, index) in quickFunctions" :key="index" @click="navigateTo(item.path)">
        <view class="function-icon" :style="{ backgroundColor: item.bgColor }">
          <u-icon :name="item.icon" :color="item.color" size="36"></u-icon>
        </view>
        <view class="function-name">{{ item.name }}</view>
      </view>
    </view>

    <!-- 今日心情 -->
    <view class="mood-section">
      <view class="section-header">
        <view class="section-title">今日心情</view>
        <view class="section-more" @click="navigateTo('/pages/companion/companion')">
          <text>记录</text>
          <u-icon name="arrow-right" color="#999" size="16"></u-icon>
        </view>
      </view>
      <view class="mood-selector">
        <view class="mood-item" v-for="(item, index) in moodList" :key="index" @click="selectMood(item)">
          <view class="mood-icon">{{ item.icon }}</view>
          <view class="mood-name">{{ item.name }}</view>
        </view>
      </view>
    </view>

    <!-- 情感陪伴服务 -->
    <view class="companion-services">
      <view class="section-header">
        <view class="section-title">情感陪伴</view>
        <view class="section-more" @click="navigateTo('/pages/companion/companion-service')">
          <text>更多</text>
          <u-icon name="arrow-right" color="#999" size="16"></u-icon>
        </view>
      </view>
      <view class="service-cards">
        <view class="service-card" v-for="(item, index) in companionServices" :key="index" @click="navigateTo(item.path)">
          <image class="service-image" :src="item.image" mode="aspectFill"></image>
          <view class="service-info">
            <view class="service-title">{{ item.title }}</view>
            <view class="service-desc">{{ item.desc }}</view>
            <view class="service-price" v-if="item.price">
              <text class="price-symbol">¥</text>
              <text class="price-value">{{ item.price }}</text>
              <text class="price-unit">{{ item.unit }}</text>
            </view>
            <view class="service-tag" v-else>免费</view>
          </view>
        </view>
      </view>
    </view>

    <!-- 文化娱乐 -->
    <view class="cultural-entertainment">
      <view class="section-header">
        <view class="section-title">文化娱乐</view>
        <view class="section-more" @click="navigateTo('/pages/companion/university')">
          <text>更多</text>
          <u-icon name="arrow-right" color="#999" size="16"></u-icon>
        </view>
      </view>
      <scroll-view scroll-x="true" class="entertainment-scroll">
        <view class="entertainment-list">
          <view class="entertainment-item" v-for="(item, index) in entertainmentList" :key="index" @click="navigateTo(item.path)">
            <image class="entertainment-image" :src="item.image" mode="aspectFill"></image>
            <view class="entertainment-info">
              <view class="entertainment-title">{{ item.title }}</view>
              <view class="entertainment-tag">{{ item.tag }}</view>
            </view>
          </view>
        </view>
      </scroll-view>
    </view>

    <!-- 活动推荐 -->
    <view class="activity-recommendation">
      <view class="section-header">
        <view class="section-title">活动推荐</view>
        <view class="section-more" @click="navigateTo('/pages/activity/activity')">
          <text>更多</text>
          <u-icon name="arrow-right" color="#999" size="16"></u-icon>
        </view>
      </view>
      <view class="activity-list">
        <view class="activity-item" v-for="(item, index) in activityList" :key="index" @click="navigateToActivity(item)">
          <image class="activity-image" :src="item.image" mode="aspectFill"></image>
          <view class="activity-content">
            <view class="activity-title">{{ item.title }}</view>
            <view class="activity-info">
              <view class="activity-date">
                <u-icon name="calendar" color="#999" size="14"></u-icon>
                <text>{{ item.date }}</text>
              </view>
              <view class="activity-location">
                <u-icon name="map" color="#999" size="14"></u-icon>
                <text>{{ item.location }}</text>
              </view>
            </view>
            <view class="activity-participants">
              <text>已有{{ item.participants }}人报名</text>
            </view>
          </view>
        </view>
      </view>
    </view>

    <!-- 健康资讯 -->
    <view class="health-news">
      <view class="section-header">
        <view class="section-title">健康资讯</view>
        <view class="section-more">
          <text>更多</text>
          <u-icon name="arrow-right" color="#999" size="16"></u-icon>
        </view>
      </view>
      <view class="news-list">
        <view class="news-item" v-for="(item, index) in newsList" :key="index" @click="viewNews(item)">
          <view class="news-content">
            <view class="news-title">{{ item.title }}</view>
            <view class="news-desc">{{ item.desc }}</view>
            <view class="news-info">
              <view class="news-category">{{ item.category }}</view>
              <view class="news-date">{{ item.date }}</view>
            </view>
          </view>
          <image class="news-image" :src="item.image" mode="aspectFill"></image>
        </view>
      </view>
    </view>

    <!-- 语音助手 -->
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
        <text>{{ isRecording ? '正在录音...' : '语音聊天' }}</text>
      </view>
    </view>
  </view>
</template>

<script>
var vk = uni.vk;
export default {
  data() {
    return {
      currentDate: '',
      greetingText: '',
      isRecording: false,
      selectedMood: null,
      
      // 快捷功能
      quickFunctions: [
        { 
          name: '陪伴服务', 
          icon: 'heart', 
          color: '#FF6B6B', 
          bgColor: '#FFEBEE',
          path: '/pages/companion/companion-service'
        },
        { 
          name: '老年大学', 
          icon: 'bookmark', 
          color: '#4CAF50', 
          bgColor: '#E8F5E9',
          path: '/pages/companion/university'
        },
        { 
          name: '文体活动', 
          icon: 'star', 
          color: '#2196F3', 
          bgColor: '#E3F2FD',
          path: '/pages/companion/activities'
        },
        { 
          name: '健康资讯', 
          icon: 'file-text', 
          color: '#FF9800', 
          bgColor: '#FFF3E0',
          path: '/pages/health/health'
        }
      ],
      
      // 心情列表
      moodList: [
        { icon: '😊', name: '开心' },
        { icon: '😔', name: '难过' },
        { icon: '😡', name: '生气' },
        { icon: '😴', name: '疲惫' },
        { icon: '😌', name: '平静' }
      ],
      
      // 情感陪伴服务
      companionServices: [
        {
          id: 1,
          title: '线上语音陪伴',
          desc: '专业陪伴师与您聊天，倾听您的心声',
          price: 0,
          unit: '',
          image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          path: '/pages/companion/companion-service'
        },
        {
          id: 2,
          title: '线下上门陪伴',
          desc: '陪伴师上门服务，陪您聊天、散步、下棋',
          price: 68,
          unit: '/小时',
          image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          path: '/pages/companion/companion-service'
        }
      ],
      
      // 文化娱乐
      entertainmentList: [
        {
          title: '书法入门课程',
          tag: '艺术',
          image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          path: '/pages/companion/university'
        },
        {
          title: '广场舞教学',
          tag: '运动',
          image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          path: '/pages/companion/activities'
        },
        {
          title: '智能手机使用',
          tag: '技能',
          image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          path: '/pages/companion/university'
        },
        {
          title: '健康养生讲座',
          tag: '健康',
          image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          path: '/pages/companion/university'
        }
      ],
      
      // 活动推荐
      activityList: [
        {
          title: '社区春季踏青活动',
          date: '4月15日',
          location: '中山公园',
          participants: 23,
          image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
        },
        {
          title: '老年人书法展览',
          date: '4月20日',
          location: '社区文化中心',
          participants: 45,
          image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
        },
        {
          title: '健康养生讲座',
          date: '4月25日',
          location: '社区活动室',
          participants: 67,
          image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
        }
      ],
      
      // 健康资讯
      newsList: [
        {
          title: '春季养生：老年人如何预防过敏',
          desc: '春季是过敏高发季节，老年人应如何做好防护，预防过敏反应',
          category: '健康养生',
          date: '2天前',
          image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
        },
        {
          title: '老年人睡眠质量提升小技巧',
          desc: '良好的睡眠对老年人健康至关重要，这些方法可以帮助您改善睡眠',
          category: '睡眠健康',
          date: '3天前',
          image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
        },
        {
          title: '适合老年人的室内运动推荐',
          desc: '适度运动有助于老年人保持身体健康，这些室内运动简单易学',
          category: '运动健身',
          date: '5天前',
          image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
        }
      ]
    };
  },
  onLoad() {
    this.initData();
  },
  methods: {
    // 初始化数据
    initData() {
      this.updateDateTime();
      this.setGreetingText();
    },
    
    // 更新日期时间
    updateDateTime() {
      const now = new Date();
      const year = now.getFullYear();
      const month = (now.getMonth() + 1).toString().padStart(2, '0');
      const day = now.getDate().toString().padStart(2, '0');
      const weekDays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
      const weekDay = weekDays[now.getDay()];
      
      this.currentDate = `${year}年${month}月${day}日 ${weekDay}`;
    },
    
    // 设置问候语
    setGreetingText() {
      const hour = new Date().getHours();
      
      if (hour < 6) {
        this.greetingText = '夜深了，注意休息';
      } else if (hour < 9) {
        this.greetingText = '早上好，美好的一天开始了';
      } else if (hour < 12) {
        this.greetingText = '上午好，记得多喝水';
      } else if (hour < 14) {
        this.greetingText = '中午好，该休息一下了';
      } else if (hour < 18) {
        this.greetingText = '下午好，保持好心情';
      } else if (hour < 22) {
        this.greetingText = '晚上好，今天辛苦了';
      } else {
        this.greetingText = '夜深了，早点休息';
      }
    },
    
    // 选择心情
    selectMood(mood) {
      this.selectedMood = mood;
      this.$u.toast(`今天心情${mood.name}，我们会多加关注`);
      
      // 实际应用中这里会记录用户心情数据
    },
    
    // 导航到活动详情
    navigateToActivity(activity) {
      uni.showModal({
        title: activity.title,
        content: `时间：${activity.date}\n地点：${activity.location}\n已有${activity.participants}人报名`,
        confirmText: '立即报名',
        success: (res) => {
          if (res.confirm) {
            this.$u.toast('报名成功，我们会尽快与您联系');
          }
        }
      });
    },
    
    // 查看资讯详情
    viewNews(news) {
      uni.showModal({
        title: news.title,
        content: news.desc,
        showCancel: false,
        confirmText: '我知道了'
      });
    },
    
    // 页面跳转
    navigateTo(url) {
      // 定义所有tabBar页面
      const tabBarPages = [
        '/pages/index/index',
        '/pages/safety/safety',
        '/pages/service/service',
        '/pages/care/care',
        '/pages/user/user'
      ];
      
      // 检查是否为tabBar页面
      if (tabBarPages.includes(url)) {
        uni.switchTab({
          url: url
        });
      } else {
        uni.navigateTo({
          url: url
        });
      }
    },
    
    // 切换语音助手
    toggleVoiceAssistant() {
      this.isRecording = !this.isRecording;
      
      if (this.isRecording) {
        this.$u.toast('开始语音识别...');
        // 模拟语音识别
        setTimeout(() => {
          this.isRecording = false;
          this.$u.toast('识别完成：我想听音乐');
          // 实际应用中这里会处理语音指令
        }, 3000);
      } else {
        this.$u.toast('停止语音识别');
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.container {
  padding: 20rpx;
  background-color: #f5f5f5;
  min-height: 100vh;
}

// 情感问候区
.greeting-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: white;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  
  .greeting-content {
    .greeting-text {
      font-size: 36rpx;
      font-weight: bold;
      color: #333;
      margin-bottom: 10rpx;
    }
    
    .greeting-date {
      font-size: 26rpx;
      color: #999;
    }
  }
  
  .weather-info {
    display: flex;
    align-items: center;
    
    .temperature {
      font-size: 32rpx;
      font-weight: bold;
      color: #333;
      margin-left: 10rpx;
    }
  }
}

// 快捷功能
.quick-functions {
  display: flex;
  justify-content: space-between;
  background-color: white;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  
  .function-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 22%;
    
    .function-icon {
      width: 100rpx;
      height: 100rpx;
      border-radius: 20rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 16rpx;
    }
    
    .function-name {
      font-size: 26rpx;
      color: #333;
      text-align: center;
    }
  }
}

// 通用区域标题样式
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
  
  .section-title {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
  }
  
  .section-more {
    display: flex;
    align-items: center;
    font-size: 26rpx;
    color: #999;
    
    text {
      margin-right: 6rpx;
    }
  }
}

// 今日心情
.mood-section {
  background-color: white;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  
  .mood-selector {
    display: flex;
    justify-content: space-between;
    
    .mood-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 20rpx;
      border-radius: 12rpx;
      
      &:active {
        background-color: #f5f5f5;
      }
      
      .mood-icon {
        font-size: 48rpx;
        margin-bottom: 10rpx;
      }
      
      .mood-name {
        font-size: 26rpx;
        color: #666;
      }
    }
  }
}

// 情感陪伴服务
.companion-services {
  background-color: white;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  
  .service-cards {
    display: flex;
    justify-content: space-between;
    
    .service-card {
      width: 48%;
      border-radius: 12rpx;
      overflow: hidden;
      background-color: #fff;
      box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.08);
      
      .service-image {
        width: 100%;
        height: 160rpx;
      }
      
      .service-info {
        padding: 20rpx;
        
        .service-title {
          font-size: 28rpx;
          font-weight: bold;
          color: #333;
          margin-bottom: 8rpx;
        }
        
        .service-desc {
          font-size: 24rpx;
          color: #666;
          margin-bottom: 12rpx;
          line-height: 1.4;
        }
        
        .service-price {
          .price-symbol {
            font-size: 24rpx;
            color: #FF6B6B;
          }
          
          .price-value {
            font-size: 32rpx;
            font-weight: bold;
            color: #FF6B6B;
          }
          
          .price-unit {
            font-size: 24rpx;
            color: #999;
          }
        }
        
        .service-tag {
          display: inline-block;
          padding: 4rpx 12rpx;
          background-color: #E8F5E9;
          color: #4CAF50;
          border-radius: 8rpx;
          font-size: 24rpx;
        }
      }
    }
  }
}

// 文化娱乐
.cultural-entertainment {
  background-color: white;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  
  .entertainment-scroll {
    white-space: nowrap;
  }
  
  .entertainment-list {
    display: flex;
    
    .entertainment-item {
      display: inline-block;
      width: 240rpx;
      margin-right: 20rpx;
      border-radius: 12rpx;
      overflow: hidden;
      background-color: #fff;
      box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.08);
      
      &:last-child {
        margin-right: 0;
      }
      
      .entertainment-image {
        width: 100%;
        height: 140rpx;
      }
      
      .entertainment-info {
        padding: 16rpx;
        
        .entertainment-title {
          font-size: 26rpx;
          font-weight: bold;
          color: #333;
          margin-bottom: 8rpx;
          line-height: 1.3;
        }
        
        .entertainment-tag {
          display: inline-block;
          padding: 4rpx 12rpx;
          background-color: #E3F2FD;
          color: #2196F3;
          border-radius: 8rpx;
          font-size: 22rpx;
        }
      }
    }
  }
}

// 活动推荐
.activity-recommendation {
  background-color: white;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  
  .activity-list {
    .activity-item {
      display: flex;
      margin-bottom: 20rpx;
      
      &:last-child {
        margin-bottom: 0;
      }
      
      .activity-image {
        width: 200rpx;
        height: 140rpx;
        border-radius: 12rpx;
        margin-right: 20rpx;
        flex-shrink: 0;
      }
      
      .activity-content {
        flex: 1;
        
        .activity-title {
          font-size: 28rpx;
          font-weight: bold;
          color: #333;
          margin-bottom: 12rpx;
          line-height: 1.4;
        }
        
        .activity-info {
          display: flex;
          margin-bottom: 12rpx;
          
          .activity-date,
          .activity-location {
            display: flex;
            align-items: center;
            font-size: 24rpx;
            color: #666;
            margin-right: 20rpx;
            
            text {
              margin-left: 6rpx;
            }
          }
        }
        
        .activity-participants {
          font-size: 24rpx;
          color: #FF6B6B;
        }
      }
    }
  }
}

// 健康资讯
.health-news {
  background-color: white;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  
  .news-list {
    .news-item {
      display: flex;
      margin-bottom: 20rpx;
      
      &:last-child {
        margin-bottom: 0;
      }
      
      .news-content {
        flex: 1;
        margin-right: 20rpx;
        
        .news-title {
          font-size: 28rpx;
          font-weight: bold;
          color: #333;
          margin-bottom: 8rpx;
          line-height: 1.4;
        }
        
        .news-desc {
          font-size: 24rpx;
          color: #666;
          margin-bottom: 12rpx;
          line-height: 1.4;
          overflow: hidden;
          text-overflow: ellipsis;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
        }
        
        .news-info {
          display: flex;
          justify-content: space-between;
          align-items: center;
          
          .news-category {
            padding: 4rpx 12rpx;
            background-color: #E3F2FD;
            color: #2196F3;
            border-radius: 8rpx;
            font-size: 22rpx;
          }
          
          .news-date {
            font-size: 22rpx;
            color: #999;
          }
        }
      }
      
      .news-image {
        width: 160rpx;
        height: 120rpx;
        border-radius: 12rpx;
        flex-shrink: 0;
      }
    }
  }
}

// 语音助手按钮
.voice-assistant {
  position: fixed;
  right: 30rpx;
  bottom: 200rpx;
  z-index: 999;
  
  .voice-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 120rpx;
    height: 120rpx;
    background-color: white;
    border-radius: 50%;
    box-shadow: 0 4rpx 20rpx rgba(255, 107, 107, 0.3);
    
    &.recording {
      background-color: #FF6B6B;
      animation: pulse 1.5s infinite;
    }
    
    text {
      font-size: 22rpx;
      color: #FF6B6B;
      margin-top: 8rpx;
      
      .recording & {
        color: white;
      }
    }
  }
}

// 动画效果
@keyframes pulse {
  0% {
    transform: scale(1);
    opacity: 0.8;
  }
  70% {
    transform: scale(1.3);
    opacity: 0;
  }
  100% {
    transform: scale(1);
    opacity: 0;
  }
}
</style>