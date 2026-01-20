<template>
  <view class="container">
    <!-- 页面标题 -->
    <view class="page-header">
      <view class="header-title">文体活动组织</view>
      <view class="header-desc">丰富生活，结交朋友，享受快乐时光</view>
    </view>
    
    <!-- 活动分类 -->
    <view class="section-title">
      <u-icon name="grid" color="#FF6B6B" size="20"></u-icon>
      <text class="title-text">活动分类</text>
    </view>
    
    <view class="activity-categories">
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
        <view class="category-count">{{ category.count }}个活动</view>
      </view>
    </view>
    
    <!-- 热门活动 -->
    <view class="section-title">
      <u-icon name="fire" color="#FF6B6B" size="20"></u-icon>
      <text class="title-text">热门活动</text>
    </view>
    
    <view class="hot-activities">
      <scroll-view scroll-x="true" class="activity-scroll">
        <view class="activity-item" v-for="(activity, index) in hotActivities" :key="index">
          <view class="activity-image">
            <image :src="activity.image" mode="aspectFill"></image>
            <view class="activity-tag" :class="activity.statusClass">{{ activity.statusText }}</view>
          </view>
          <view class="activity-info">
            <view class="activity-title">{{ activity.title }}</view>
            <view class="activity-time">{{ activity.time }}</view>
            <view class="activity-location">{{ activity.location }}</view>
            <view class="activity-participants">
              <u-icon name="account" color="#999" size="16"></u-icon>
              <text>{{ activity.participants }}/{{ activity.maxParticipants }}人</text>
            </view>
          </view>
        </view>
      </scroll-view>
    </view>
    
    <!-- 活动列表 -->
    <view class="section-title">
      <u-icon name="list" color="#FF6B6B" size="20"></u-icon>
      <text class="title-text">全部活动</text>
      <view class="filter-btn" @click="showFilter = true">
        <u-icon name="grid" color="#999" size="16"></u-icon>
        <text>筛选</text>
      </view>
    </view>
    
    <view class="activity-list">
      <view 
        class="activity-card" 
        v-for="(activity, index) in filteredActivities" 
        :key="index"
        @click="viewActivityDetail(activity)"
      >
        <view class="activity-image">
          <image :src="activity.image" mode="aspectFill"></image>
          <view class="activity-tag" :class="activity.statusClass">{{ activity.statusText }}</view>
        </view>
        <view class="activity-content">
          <view class="activity-title">{{ activity.title }}</view>
          <view class="activity-desc">{{ activity.description }}</view>
          <view class="activity-meta">
            <view class="meta-item">
              <u-icon name="calendar" color="#999" size="16"></u-icon>
              <text>{{ activity.date }}</text>
            </view>
            <view class="meta-item">
              <u-icon name="clock" color="#999" size="16"></u-icon>
              <text>{{ activity.time }}</text>
            </view>
            <view class="meta-item">
              <u-icon name="map" color="#999" size="16"></u-icon>
              <text>{{ activity.location }}</text>
            </view>
          </view>
          <view class="activity-footer">
            <view class="activity-participants">
              <u-icon name="account" color="#999" size="16"></u-icon>
              <text>{{ activity.participants }}/{{ activity.maxParticipants }}人</text>
            </view>
            <view class="activity-fee">
              <text v-if="activity.fee === 0" class="free">免费</text>
              <text v-else class="fee">¥{{ activity.fee }}</text>
            </view>
          </view>
        </view>
      </view>
    </view>
    
    <!-- 我的活动 -->
    <view class="section-title">
      <u-icon name="bookmark" color="#FF6B6B" size="20"></u-icon>
      <text class="title-text">我的活动</text>
    </view>
    
    <view class="my-activities">
      <view 
        class="my-activity-card" 
        v-for="(activity, index) in myActivities" 
        :key="index"
        @click="viewMyActivity(activity)"
      >
        <view class="activity-image">
          <image :src="activity.image" mode="aspectFill"></image>
        </view>
        <view class="activity-info">
          <view class="activity-title">{{ activity.title }}</view>
          <view class="activity-status" :class="activity.statusClass">{{ activity.statusText }}</view>
          <view class="activity-time">{{ activity.date }} {{ activity.time }}</view>
          <view class="activity-location">{{ activity.location }}</view>
          <view class="activity-actions">
            <u-button 
              v-if="activity.status === 'upcoming'" 
              type="default" 
              size="mini" 
              @click.stop="cancelActivity(activity)"
            >
              取消报名
            </u-button>
            <u-button 
              v-if="activity.status === 'completed'" 
              type="primary" 
              size="mini" 
              @click.stop="reviewActivity(activity)"
            >
              评价活动
            </u-button>
          </view>
        </view>
      </view>
    </view>
    
    <!-- 筛选弹窗 -->
    <u-popup v-model="showFilter" mode="bottom" height="60%">
      <view class="filter-popup">
        <view class="filter-header">
          <text>活动筛选</text>
          <u-icon name="close" @click="showFilter = false"></u-icon>
        </view>
        
        <view class="filter-section">
          <view class="filter-title">活动类型</view>
          <u-checkbox-group v-model="filterOptions.types" direction="row" wrap>
            <u-checkbox 
              v-for="(item, index) in activityTypes" 
              :key="index"
              :name="item.value"
              :label="item.label"
              active-color="#FF6B6B"
            ></u-checkbox>
          </u-checkbox-group>
        </view>
        
        <view class="filter-section">
          <view class="filter-title">活动费用</view>
          <u-checkbox-group v-model="filterOptions.fees" direction="row" wrap>
            <u-checkbox 
              v-for="(item, index) in feeRanges" 
              :key="index"
              :name="item.value"
              :label="item.label"
              active-color="#FF6B6B"
            ></u-checkbox>
          </u-checkbox-group>
        </view>
        
        <view class="filter-section">
          <view class="filter-title">活动时间</view>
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
          name: '全部活动',
          icon: 'grid',
          color: '#FF6B6B',
          count: 32
        },
        {
          id: 'sports',
          name: '体育运动',
          icon: 'basketball',
          color: '#4CAF50',
          count: 10
        },
        {
          id: 'culture',
          name: '文化艺术',
          icon: 'brush',
          color: '#2196F3',
          count: 8
        },
        {
          id: 'social',
          name: '社交聚会',
          icon: 'account-group',
          color: '#9C27B0',
          count: 7
        },
        {
          id: 'outdoor',
          name: '户外活动',
          icon: 'map',
          color: '#FF9800',
          count: 7
        }
      ],
      hotActivities: [
        {
          id: 1,
          title: '社区广场舞比赛',
          time: '本周六 09:00',
          location: '社区活动中心',
          image: 'https://images.unsplash.com/photo-1547153760-18fc86324498?w=300',
          statusText: '报名中',
          statusClass: 'registering',
          participants: 45,
          maxParticipants: 60
        },
        {
          id: 2,
          title: '老年书画展览',
          time: '下周日 14:00',
          location: '市文化中心',
          image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=300',
          statusText: '报名中',
          statusClass: 'registering',
          participants: 28,
          maxParticipants: 50
        },
        {
          id: 3,
          title: '春日踏青活动',
          time: '本周日 08:00',
          location: '城市公园',
          image: 'https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?w=300',
          statusText: '即将满员',
          statusClass: 'almost-full',
          participants: 38,
          maxParticipants: 40
        }
      ],
      activities: [
        {
          id: 4,
          title: '太极拳晨练',
          description: '每日早晨太极拳练习，强身健体，结交朋友',
          date: '每周一至周五',
          time: '07:00-08:00',
          location: '社区广场',
          image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300',
          statusText: '报名中',
          statusClass: 'registering',
          participants: 25,
          maxParticipants: 40,
          fee: 0,
          categoryId: 'sports',
          feeRange: 'free',
          timeRange: 'morning'
        },
        {
          id: 5,
          title: '书法交流会',
          description: '书法爱好者交流学习，互相点评作品',
          date: '每周三',
          time: '14:00-16:00',
          location: '社区文化室',
          image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=300',
          statusText: '报名中',
          statusClass: 'registering',
          participants: 12,
          maxParticipants: 20,
          fee: 0,
          categoryId: 'culture',
          feeRange: 'free',
          timeRange: 'afternoon'
        },
        {
          id: 6,
          title: '棋牌友谊赛',
          description: '象棋、围棋、麻将等棋牌活动，切磋技艺',
          date: '每周六',
          time: '14:00-17:00',
          location: '社区活动中心',
          image: 'https://images.unsplash.com/photo-1520975916516-3842f236062d?w=300',
          statusText: '报名中',
          statusClass: 'registering',
          participants: 18,
          maxParticipants: 30,
          fee: 5,
          categoryId: 'social',
          feeRange: 'paid',
          timeRange: 'afternoon'
        },
        {
          id: 7,
          title: '春游赏花',
          description: '前往植物园赏花踏青，感受春天的美好',
          date: '4月15日',
          time: '08:00-16:00',
          location: '市植物园',
          image: 'https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?w=300',
          statusText: '即将满员',
          statusClass: 'almost-full',
          participants: 38,
          maxParticipants: 40,
          fee: 20,
          categoryId: 'outdoor',
          feeRange: 'paid',
          timeRange: 'morning'
        },
        {
          id: 8,
          title: '合唱团排练',
          description: '社区合唱团每周排练，欢迎音乐爱好者加入',
          date: '每周二、四',
          time: '19:00-21:00',
          location: '社区文化中心',
          image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300',
          statusText: '报名中',
          statusClass: 'registering',
          participants: 22,
          maxParticipants: 35,
          fee: 0,
          categoryId: 'culture',
          feeRange: 'free',
          timeRange: 'evening'
        }
      ],
      myActivities: [
        {
          id: 9,
          title: '社区广场舞比赛',
          date: '4月10日',
          time: '09:00-11:00',
          location: '社区活动中心',
          image: 'https://images.unsplash.com/photo-1547153760-18fc86324498?w=300',
          statusText: '即将开始',
          status: 'upcoming',
          statusClass: 'upcoming'
        },
        {
          id: 10,
          title: '书法交流会',
          date: '4月5日',
          time: '14:00-16:00',
          location: '社区文化室',
          image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=300',
          statusText: '已结束',
          status: 'completed',
          statusClass: 'completed'
        }
      ],
      filterOptions: {
        types: [],
        fees: [],
        times: []
      },
      activityTypes: [
        { value: 'sports', label: '体育运动' },
        { value: 'culture', label: '文化艺术' },
        { value: 'social', label: '社交聚会' },
        { value: 'outdoor', label: '户外活动' }
      ],
      feeRanges: [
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
    filteredActivities() {
      let result = this.activities;
      
      // 按分类筛选
      if (this.selectedCategory !== 'all') {
        result = result.filter(activity => activity.categoryId === this.selectedCategory);
      }
      
      // 按类型筛选
      if (this.filterOptions.types.length > 0) {
        result = result.filter(activity => 
          this.filterOptions.types.includes(activity.categoryId)
        );
      }
      
      // 按费用筛选
      if (this.filterOptions.fees.length > 0) {
        result = result.filter(activity => 
          this.filterOptions.fees.includes(activity.feeRange)
        );
      }
      
      // 按时间筛选
      if (this.filterOptions.times.length > 0) {
        result = result.filter(activity => 
          this.filterOptions.times.includes(activity.timeRange)
        );
      }
      
      return result;
    }
  },
  methods: {
    // 选择活动分类
    selectCategory(category) {
      this.selectedCategory = category.id;
    },
    
    // 查看活动详情
    viewActivityDetail(activity) {
      vk.navigateTo('/pages/activity/activity-detail?id=' + activity.id);
    },
    
    // 查看我的活动
    viewMyActivity(activity) {
      vk.navigateTo('/pages/activity/my-activity-detail?id=' + activity.id);
    },
    
    // 取消活动报名
    cancelActivity(activity) {
      vk.showModal({
        title: '取消报名',
        content: '确定要取消报名"' + activity.title + '"吗？',
        success: (res) => {
          if (res.confirm) {
            // 取消报名逻辑
            vk.showLoading('取消中...');
            
            setTimeout(() => {
              vk.hideLoading();
              
              // 更新活动状态
              const index = this.myActivities.findIndex(item => item.id === activity.id);
              if (index !== -1) {
                this.myActivities.splice(index, 1);
              }
              
              vk.toast('已取消报名');
            }, 1500);
          }
        }
      });
    },
    
    // 评价活动
    reviewActivity(activity) {
      vk.navigateTo('/pages/activity/review-activity?id=' + activity.id);
    },
    
    // 重置筛选
    resetFilter() {
      this.filterOptions = {
        types: [],
        fees: [],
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
          
          // 模拟识别结果："我想参加明天的广场舞活动"
          const recognizedText = '我想参加明天的广场舞活动';
          
          // 处理语音识别结果
          this.processVoiceCommand(recognizedText);
        }, 1500);
      } else {
        // 开始录音
        this.isRecording = true;
        
        // 模拟开始语音识别
        vk.toast('开始录音，请说出您想参加的活动');
      }
    },
    
    // 处理语音命令
    processVoiceCommand(text) {
      // 简单的语音命令处理逻辑
      if (text.includes('广场舞')) {
        this.selectedCategory = 'sports';
        vk.toast('已为您筛选广场舞相关活动');
      } else if (text.includes('书法') || text.includes('书画')) {
        this.selectedCategory = 'culture';
        vk.toast('已为您筛选书法书画活动');
      } else if (text.includes('棋牌')) {
        this.selectedCategory = 'social';
        vk.toast('已为您筛选棋牌活动');
      } else if (text.includes('户外') || text.includes('踏青')) {
        this.selectedCategory = 'outdoor';
        vk.toast('已为您筛选户外活动');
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

.activity-categories {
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

.hot-activities {
  margin-bottom: 30rpx;
  
  .activity-scroll {
    white-space: nowrap;
    
    .activity-item {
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
      
      .activity-image {
        position: relative;
        width: 100%;
        height: 180rpx;
        
        image {
          width: 100%;
          height: 100%;
        }
        
        .activity-tag {
          position: absolute;
          top: 10rpx;
          right: 10rpx;
          padding: 4rpx 12rpx;
          border-radius: 20rpx;
          font-size: 20rpx;
          color: white;
          
          &.registering {
            background: #4CAF50;
          }
          
          &.almost-full {
            background: #FF9800;
          }
          
          &.full {
            background: #F44336;
          }
        }
      }
      
      .activity-info {
        padding: 20rpx;
        
        .activity-title {
          font-size: 28rpx;
          font-weight: bold;
          color: #333;
          margin-bottom: 8rpx;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        
        .activity-time {
          font-size: 24rpx;
          color: #666;
          margin-bottom: 5rpx;
        }
        
        .activity-location {
          font-size: 24rpx;
          color: #666;
          margin-bottom: 10rpx;
        }
        
        .activity-participants {
          display: flex;
          align-items: center;
          font-size: 22rpx;
          color: #999;
          
          text {
            margin-left: 4rpx;
          }
        }
      }
    }
  }
}

.activity-list {
  margin-bottom: 30rpx;
  
  .activity-card {
    background: white;
    border-radius: 20rpx;
    overflow: hidden;
    margin-bottom: 20rpx;
    box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
    
    .activity-image {
      position: relative;
      width: 100%;
      height: 200rpx;
      
      image {
        width: 100%;
        height: 100%;
      }
      
      .activity-tag {
        position: absolute;
        top: 10rpx;
        right: 10rpx;
        padding: 4rpx 12rpx;
        border-radius: 20rpx;
        font-size: 20rpx;
        color: white;
        
        &.registering {
          background: #4CAF50;
        }
        
        &.almost-full {
          background: #FF9800;
        }
        
        &.full {
          background: #F44336;
        }
      }
    }
    
    .activity-content {
      padding: 20rpx;
      
      .activity-title {
        font-size: 32rpx;
        font-weight: bold;
        color: #333;
        margin-bottom: 10rpx;
      }
      
      .activity-desc {
        font-size: 26rpx;
        color: #666;
        margin-bottom: 15rpx;
        line-height: 1.4;
      }
      
      .activity-meta {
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
      
      .activity-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        
        .activity-participants {
          display: flex;
          align-items: center;
          font-size: 24rpx;
          color: #999;
          
          text {
            margin-left: 4rpx;
          }
        }
        
        .activity-fee {
          .free {
            font-size: 30rpx;
            font-weight: bold;
            color: #4CAF50;
          }
          
          .fee {
            font-size: 30rpx;
            font-weight: bold;
            color: #FF6B6B;
          }
        }
      }
    }
  }
}

.my-activities {
  margin-bottom: 30rpx;
  
  .my-activity-card {
    background: white;
    border-radius: 20rpx;
    padding: 20rpx;
    margin-bottom: 20rpx;
    display: flex;
    box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
    
    .activity-image {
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
    
    .activity-info {
      flex: 1;
      
      .activity-title {
        font-size: 30rpx;
        font-weight: bold;
        color: #333;
        margin-bottom: 8rpx;
      }
      
      .activity-status {
        display: inline-block;
        padding: 4rpx 12rpx;
        border-radius: 20rpx;
        font-size: 22rpx;
        color: white;
        margin-bottom: 8rpx;
        
        &.upcoming {
          background: #2196F3;
        }
        
        &.completed {
          background: #999;
        }
      }
      
      .activity-time {
        font-size: 24rpx;
        color: #666;
        margin-bottom: 5rpx;
      }
      
      .activity-location {
        font-size: 24rpx;
        color: #666;
        margin-bottom: 10rpx;
      }
      
      .activity-actions {
        display: flex;
        justify-content: flex-end;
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