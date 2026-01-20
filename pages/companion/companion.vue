<template>
  <view class="container">
    <!-- 今日心情 -->
    <view class="mood-section">
      <view class="section-header">
        <view class="section-title">今日心情</view>
        <view class="section-more" @click="viewMoodHistory">
          <text>历史记录</text>
          <u-icon name="arrow-right" color="#999" size="16"></u-icon>
        </view>
      </view>
      <view class="mood-selector">
        <view class="mood-item" v-for="(item, index) in moodList" :key="index" @click="selectMood(item)">
          <view class="mood-icon">{{ item.icon }}</view>
          <view class="mood-name">{{ item.name }}</view>
        </view>
      </view>
      <view class="mood-note" v-if="selectedMood">
        <u-input
          v-model="moodNote"
          type="textarea"
          placeholder="记录一下今天的心情..."
          height="120"
          maxlength="200"
        ></u-input>
        <view class="note-actions">
          <view class="note-btn" @click="saveMoodNote">
            <u-icon name="checkmark" color="#fff" size="28"></u-icon>
            <text>保存</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 陪伴服务 -->
    <view class="companion-section">
      <view class="section-header">
        <view class="section-title">陪伴服务</view>
        <view class="section-more" @click="viewAllCompanions">
          <text>更多</text>
          <u-icon name="arrow-right" color="#999" size="16"></u-icon>
        </view>
      </view>
      <view class="companion-tabs">
        <view 
          class="tab-item" 
          :class="{ active: currentTab === item.id }"
          v-for="(item, index) in companionTabs" 
          :key="index"
          @click="switchTab(item.id)"
        >
          {{ item.name }}
        </view>
      </view>
      <view class="companion-list">
        <view class="companion-item" v-for="(item, index) in currentCompanions" :key="index" @click="selectCompanion(item)">
          <image class="companion-avatar" :src="item.avatar" mode="aspectFill"></image>
          <view class="companion-info">
            <view class="companion-name">{{ item.name }}</view>
            <view class="companion-desc">{{ item.desc }}</view>
            <view class="companion-tags">
              <view class="tag" v-for="(tag, tagIndex) in item.tags" :key="tagIndex">{{ tag }}</view>
            </view>
          </view>
          <view class="companion-price" v-if="item.price">
            <text class="price-symbol">¥</text>
            <text class="price-value">{{ item.price }}</text>
            <text class="price-unit">{{ item.unit }}</text>
          </view>
          <view class="companion-tag free" v-else>免费</view>
        </view>
      </view>
    </view>

    <!-- 文化娱乐 -->
    <view class="entertainment-section">
      <view class="section-header">
        <view class="section-title">文化娱乐</view>
        <view class="section-more" @click="viewAllEntertainment">
          <text>更多</text>
          <u-icon name="arrow-right" color="#999" size="16"></u-icon>
        </view>
      </view>
      <view class="entertainment-grid">
        <view class="entertainment-item" v-for="(item, index) in entertainmentList" :key="index" @click="navigateToEntertainment(item)">
          <image class="entertainment-image" :src="item.image" mode="aspectFill"></image>
          <view class="entertainment-info">
            <view class="entertainment-title">{{ item.title }}</view>
            <view class="entertainment-desc">{{ item.desc }}</view>
            <view class="entertainment-meta">
              <view class="meta-item">
                <u-icon name="clock" color="#999" size="24"></u-icon>
                <text>{{ item.duration }}</text>
              </view>
              <view class="meta-item">
                <u-icon name="eye" color="#999" size="24"></u-icon>
                <text>{{ item.views }}</text>
              </view>
            </view>
          </view>
        </view>
      </view>
    </view>

    <!-- 心理健康 -->
    <view class="mental-health-section">
      <view class="section-header">
        <view class="section-title">心理健康</view>
        <view class="section-more" @click="viewAllMentalHealth">
          <text>更多</text>
          <u-icon name="arrow-right" color="#999" size="16"></u-icon>
        </view>
      </view>
      <view class="mental-health-list">
        <view class="health-item" v-for="(item, index) in mentalHealthList" :key="index" @click="navigateToMentalHealth(item)">
          <view class="health-icon" :style="{ backgroundColor: item.bgColor }">
            <u-icon :name="item.icon" :color="item.color" size="32"></u-icon>
          </view>
          <view class="health-info">
            <view class="health-title">{{ item.title }}</view>
            <view class="health-desc">{{ item.desc }}</view>
          </view>
          <view class="health-arrow">
            <u-icon name="arrow-right" color="#999" size="24"></u-icon>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
var vk = uni.vk;

export default {
  data() {
    return {
      selectedMood: null,
      moodNote: '',
      currentTab: 0,
      moodList: [
        { id: 1, name: '开心', icon: '😊' },
        { id: 2, name: '平静', icon: '😌' },
        { id: 3, name: '低落', icon: '😔' },
        { id: 4, name: '焦虑', icon: '😟' },
        { id: 5, name: '孤独', icon: '😢' }
      ],
      companionTabs: [
        { id: 0, name: '线上陪伴' },
        { id: 1, name: '线下陪伴' },
        { id: 2, name: '专业咨询' }
      ],
      onlineCompanions: [
        {
          id: 1,
          name: '小雅',
          desc: '温柔耐心，擅长聊天解闷',
          avatar: 'https://images.unsplash.com/photo-1494790108755-2616b332c1ca?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          tags: ['聊天', '倾听', '读书'],
          price: 30,
          unit: '小时'
        },
        {
          id: 2,
          name: '小明',
          desc: '活泼开朗，喜欢讲笑话',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          tags: ['聊天', '娱乐', '游戏'],
          price: 30,
          unit: '小时'
        },
        {
          id: 3,
          name: '王老师',
          desc: '退休教师，知识渊博',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          tags: ['读书', '新闻', '知识'],
          price: 40,
          unit: '小时'
        }
      ],
      offlineCompanions: [
        {
          id: 4,
          name: '李阿姨',
          desc: '细心周到，擅长生活照料',
          avatar: 'https://images.unsplash.com/photo-1494790108755-2616b332c1ca?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          tags: ['散步', '购物', '就医'],
          price: 80,
          unit: '次'
        },
        {
          id: 5,
          name: '张大哥',
          desc: '体力好，喜欢户外活动',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          tags: ['散步', '运动', '旅游'],
          price: 100,
          unit: '半天'
        },
        {
          id: 6,
          name: '陈医生',
          desc: '退休医生，专业护理',
          avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          tags: ['护理', '康复', '健康'],
          price: 120,
          unit: '次'
        }
      ],
      professionalConsultants: [
        {
          id: 7,
          name: '刘心理师',
          desc: '国家二级心理咨询师，擅长老年心理',
          avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          tags: ['心理咨询', '情绪疏导', '家庭关系'],
          price: 200,
          unit: '小时'
        },
        {
          id: 8,
          name: '赵社工',
          desc: '资深社工，熟悉老年社会问题',
          avatar: 'https://images.unsplash.com/photo-1494790108755-2616b332c1ca?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          tags: ['社会适应', '养老规划', '资源对接'],
          price: 150,
          unit: '小时'
        },
        {
          id: 9,
          name: '孙营养师',
          desc: '专业营养师，关注老年营养健康',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          tags: ['营养咨询', '饮食指导', '健康管理'],
          price: 180,
          unit: '小时'
        }
      ],
      entertainmentList: [
        {
          id: 1,
          title: '京剧经典选段',
          desc: '梅兰芳经典唱段欣赏',
          image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          duration: '45分钟',
          views: '1.2万'
        },
        {
          id: 2,
          title: '太极拳教学',
          desc: '24式太极拳完整教学',
          image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          duration: '30分钟',
          views: '8.5千'
        },
        {
          id: 3,
          title: '书法入门课程',
          desc: '楷书基础笔画教学',
          image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          duration: '60分钟',
          views: '6.3千'
        },
        {
          id: 4,
          title: '经典老歌欣赏',
          desc: '80年代经典歌曲合集',
          image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          duration: '90分钟',
          views: '2.1万'
        }
      ],
      mentalHealthList: [
        {
          id: 1,
          title: '心理测评',
          desc: '专业心理健康状况评估',
          icon: 'assessment',
          color: '#fff',
          bgColor: '#007AFF'
        },
        {
          id: 2,
          title: '情绪管理',
          desc: '学习情绪调节技巧',
          icon: 'emotion',
          color: '#fff',
          bgColor: '#34C759'
        },
        {
          id: 3,
          title: '睡眠改善',
          desc: '改善睡眠质量的方法',
          icon: 'sleep',
          color: '#fff',
          bgColor: '#FF9500'
        },
        {
          id: 4,
          title: '记忆训练',
          desc: '延缓认知衰退的训练',
          icon: 'memory',
          color: '#fff',
          bgColor: '#FF6B6B'
        }
      ]
    };
  },
  computed: {
    currentCompanions() {
      switch (this.currentTab) {
        case 0:
          return this.onlineCompanions;
        case 1:
          return this.offlineCompanions;
        case 2:
          return this.professionalConsultants;
        default:
          return this.onlineCompanions;
      }
    }
  },
  onLoad() {
    this.loadCompanionData();
  },
  methods: {
    loadCompanionData() {
      // 加载陪伴数据
      console.log('加载陪伴服务数据');
    },
    selectMood(mood) {
      this.selectedMood = mood;
    },
    saveMoodNote() {
      if (!this.selectedMood) {
        uni.showToast({
          title: '请先选择心情',
          icon: 'none'
        });
        return;
      }
      
      // 保存心情记录
      const moodRecord = {
        mood: this.selectedMood,
        note: this.moodNote,
        time: this.getCurrentTime()
      };
      
      // 保存到本地存储
      let moodHistory = uni.getStorageSync('moodHistory') || [];
      moodHistory.unshift(moodRecord);
      uni.setStorageSync('moodHistory', moodHistory);
      
      uni.showToast({
        title: '心情已记录',
        icon: 'success'
      });
      
      // 清空输入
      this.selectedMood = null;
      this.moodNote = '';
    },
    getCurrentTime() {
      const now = new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const day = String(now.getDate()).padStart(2, '0');
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      
      return `${year}-${month}-${day} ${hours}:${minutes}`;
    },
    viewMoodHistory() {
      uni.navigateTo({
        url: '/pages/companion/mood-history'
      });
    },
    switchTab(id) {
      this.currentTab = id;
    },
    selectCompanion(companion) {
      uni.navigateTo({
        url: `/pages/companion/companion-detail?id=${companion.id}`
      });
    },
    viewAllCompanions() {
      uni.navigateTo({
        url: '/pages/companion/companion-list'
      });
    },
    navigateToEntertainment(entertainment) {
      uni.navigateTo({
        url: `/pages/companion/entertainment-detail?id=${entertainment.id}`
      });
    },
    viewAllEntertainment() {
      uni.navigateTo({
        url: '/pages/companion/entertainment-list'
      });
    },
    navigateToMentalHealth(health) {
      uni.navigateTo({
        url: `/pages/companion/mental-health-detail?id=${health.id}`
      });
    },
    viewAllMentalHealth() {
      uni.navigateTo({
        url: '/pages/companion/mental-health-list'
      });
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

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
  
  .section-title {
    font-size: 36rpx;
    font-weight: bold;
    color: #333;
  }
  
  .section-more {
    display: flex;
    align-items: center;
    color: #999;
    font-size: 28rpx;
  }
}

.mood-section {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  
  .mood-selector {
    display: flex;
    justify-content: space-between;
    margin-bottom: 20rpx;
    
    .mood-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 20rpx;
      border-radius: 16rpx;
      background-color: #f9f9f9;
      
      .mood-icon {
        font-size: 48rpx;
        margin-bottom: 8rpx;
      }
      
      .mood-name {
        font-size: 26rpx;
        color: #666;
      }
    }
  }
  
  .mood-note {
    .note-actions {
      display: flex;
      justify-content: flex-end;
      margin-top: 16rpx;
      
      .note-btn {
        display: flex;
        align-items: center;
        padding: 12rpx 24rpx;
        background-color: #FF6B6B;
        color: #fff;
        border-radius: 40rpx;
        font-size: 28rpx;
        
        text {
          margin-left: 8rpx;
        }
      }
    }
  }
}

.companion-section {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  
  .companion-tabs {
    display: flex;
    margin-bottom: 20rpx;
    
    .tab-item {
      flex: 1;
      text-align: center;
      padding: 16rpx 0;
      font-size: 30rpx;
      color: #666;
      border-bottom: 4rpx solid transparent;
      
      &.active {
        color: #FF6B6B;
        border-bottom-color: #FF6B6B;
      }
    }
  }
  
  .companion-list {
    .companion-item {
      display: flex;
      padding: 20rpx 0;
      border-bottom: 1rpx solid #f0f0f0;
      
      &:last-child {
        border-bottom: none;
      }
      
      .companion-avatar {
        width: 100rpx;
        height: 100rpx;
        border-radius: 50%;
        margin-right: 20rpx;
      }
      
      .companion-info {
        flex: 1;
        
        .companion-name {
          font-size: 32rpx;
          color: #333;
          margin-bottom: 8rpx;
          font-weight: bold;
        }
        
        .companion-desc {
          font-size: 26rpx;
          color: #666;
          margin-bottom: 12rpx;
        }
        
        .companion-tags {
          display: flex;
          flex-wrap: wrap;
          
          .tag {
            padding: 6rpx 12rpx;
            background-color: #f5f5f5;
            color: #666;
            font-size: 24rpx;
            border-radius: 8rpx;
            margin-right: 12rpx;
            margin-bottom: 8rpx;
          }
        }
      }
      
      .companion-price {
        display: flex;
        align-items: baseline;
        margin-left: 20rpx;
        
        .price-symbol {
          font-size: 24rpx;
          color: #FF6B6B;
        }
        
        .price-value {
          font-size: 36rpx;
          color: #FF6B6B;
          font-weight: bold;
        }
        
        .price-unit {
          font-size: 24rpx;
          color: #999;
          margin-left: 4rpx;
        }
      }
      
      .companion-tag.free {
        display: inline-block;
        padding: 6rpx 12rpx;
        background-color: #34C759;
        color: #fff;
        font-size: 24rpx;
        border-radius: 8rpx;
        margin-left: 20rpx;
      }
    }
  }
}

.entertainment-section {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  
  .entertainment-grid {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    
    .entertainment-item {
      width: 48%;
      margin-bottom: 20rpx;
      border-radius: 16rpx;
      overflow: hidden;
      background-color: #f9f9f9;
      
      .entertainment-image {
        width: 100%;
        height: 200rpx;
      }
      
      .entertainment-info {
        padding: 20rpx;
        
        .entertainment-title {
          font-size: 30rpx;
          color: #333;
          margin-bottom: 8rpx;
          font-weight: bold;
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        
        .entertainment-desc {
          font-size: 24rpx;
          color: #666;
          margin-bottom: 12rpx;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        
        .entertainment-meta {
          display: flex;
          justify-content: space-between;
          
          .meta-item {
            display: flex;
            align-items: center;
            font-size: 22rpx;
            color: #999;
            
            text {
              margin-left: 6rpx;
            }
          }
        }
      }
    }
  }
}

.mental-health-section {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  
  .mental-health-list {
    .health-item {
      display: flex;
      align-items: center;
      padding: 20rpx 0;
      border-bottom: 1rpx solid #f0f0f0;
      
      &:last-child {
        border-bottom: none;
      }
      
      .health-icon {
        width: 70rpx;
        height: 70rpx;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-right: 20rpx;
      }
      
      .health-info {
        flex: 1;
        
        .health-title {
          font-size: 32rpx;
          color: #333;
          margin-bottom: 8rpx;
        }
        
        .health-desc {
          font-size: 26rpx;
          color: #666;
        }
      }
      
      .health-arrow {
        padding: 10rpx;
      }
    }
  }
}
</style>