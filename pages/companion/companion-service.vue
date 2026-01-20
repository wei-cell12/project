<template>
  <view class="container">
    <!-- 页面标题 -->
    <view class="page-header">
      <view class="header-title">陪伴服务</view>
      <view class="header-desc">专业陪伴，温暖您的每一天</view>
    </view>
    
    <!-- 陪伴类型选择 -->
    <view class="section-title">
      <u-icon name="heart" color="#FF6B6B" size="20"></u-icon>
      <text class="title-text">陪伴类型</text>
    </view>
    
    <view class="companion-types">
      <view 
        class="type-card" 
        v-for="(type, index) in companionTypes" 
        :key="index"
        :class="{ 'active': selectedType === type.id }"
        @click="selectCompanionType(type)"
      >
        <view class="type-icon">
          <u-icon :name="type.icon" :color="type.color" size="32"></u-icon>
        </view>
        <view class="type-name">{{ type.name }}</view>
        <view class="type-desc">{{ type.desc }}</view>
      </view>
    </view>
    
    <!-- 陪伴师列表 -->
    <view class="section-title">
      <u-icon name="account" color="#FF6B6B" size="20"></u-icon>
      <text class="title-text">专业陪伴师</text>
    </view>
    
    <view class="companion-list">
      <view 
        class="companion-card" 
        v-for="(companion, index) in filteredCompanions" 
        :key="index"
        @click="viewCompanionDetail(companion)"
      >
        <view class="companion-avatar">
          <image :src="companion.avatar" mode="aspectFill"></image>
        </view>
        <view class="companion-info">
          <view class="companion-name">{{ companion.name }}</view>
          <view class="companion-tags">
            <text 
              class="tag" 
              v-for="(tag, tagIndex) in companion.tags" 
              :key="tagIndex"
            >{{ tag }}</text>
          </view>
          <view class="companion-desc">{{ companion.desc }}</view>
          <view class="companion-stats">
            <view class="stat-item">
              <u-icon name="star" color="#FFD700" size="16"></u-icon>
              <text>{{ companion.rating }}</text>
            </view>
            <view class="stat-item">
              <u-icon name="account" color="#999" size="16"></u-icon>
              <text>{{ companion.serviceCount }}次服务</text>
            </view>
            <view class="stat-item">
              <u-icon name="clock" color="#999" size="16"></u-icon>
              <text>{{ companion.experience }}年经验</text>
            </view>
          </view>
        </view>
        <view class="companion-price">
          <text class="price">¥{{ companion.price }}</text>
          <text class="unit">/小时</text>
        </view>
      </view>
    </view>
    
    <!-- 陪伴服务预约表单 -->
    <view class="booking-section" v-if="showBookingForm">
      <view class="section-title">
        <u-icon name="calendar" color="#FF6B6B" size="20"></u-icon>
        <text class="title-text">预约陪伴服务</text>
      </view>
      
      <view class="booking-form">
        <!-- 陪伴师 -->
        <view class="form-item">
          <view class="form-label">陪伴师</view>
          <view class="selected-companion" @click="showCompanionSelector = true">
            <image v-if="selectedCompanion" :src="selectedCompanion.avatar" mode="aspectFill"></image>
            <text>{{ selectedCompanion ? selectedCompanion.name : '请选择陪伴师' }}</text>
            <u-icon name="arrow-down" color="#999" size="16"></u-icon>
          </view>
        </view>
        
        <!-- 陪伴类型 -->
        <view class="form-item">
          <view class="form-label">陪伴类型</view>
          <u-picker 
            v-model="bookingForm.typeIndex" 
            :range="companionTypes" 
            range-key="name"
            @change="onTypeChange"
          >
            <view class="picker-content">
              {{ bookingForm.typeName || '请选择陪伴类型' }}
              <u-icon name="arrow-down" color="#999" size="16"></u-icon>
            </view>
          </u-picker>
        </view>
        
        <!-- 服务日期 -->
        <view class="form-item">
          <view class="form-label">服务日期</view>
          <u-picker 
            mode="date" 
            v-model="bookingForm.date" 
            @change="onDateChange"
          >
            <view class="picker-content">
              {{ bookingForm.date || '请选择日期' }}
              <u-icon name="calendar" color="#999" size="16"></u-icon>
            </view>
          </u-picker>
        </view>
        
        <!-- 服务时间 -->
        <view class="form-item">
          <view class="form-label">服务时间</view>
          <u-picker 
            mode="time" 
            v-model="bookingForm.time" 
            @change="onTimeChange"
          >
            <view class="picker-content">
              {{ bookingForm.time || '请选择时间' }}
              <u-icon name="clock" color="#999" size="16"></u-icon>
            </view>
          </u-picker>
        </view>
        
        <!-- 服务时长 -->
        <view class="form-item">
          <view class="form-label">服务时长</view>
          <u-radio-group v-model="bookingForm.duration" direction="row">
            <u-radio 
              v-for="(item, index) in durationOptions" 
              :key="index"
              :name="item.value"
              :label="item.label"
              active-color="#FF6B6B"
            ></u-radio>
          </u-radio-group>
        </view>
        
        <!-- 服务地点 -->
        <view class="form-item">
          <view class="form-label">服务地点</view>
          <u-radio-group v-model="bookingForm.location" direction="row">
            <u-radio 
              v-for="(item, index) in locationOptions" 
              :key="index"
              :name="item.value"
              :label="item.label"
              active-color="#FF6B6B"
            ></u-radio>
          </u-radio-group>
        </view>
        
        <!-- 详细地址 -->
        <view class="form-item" v-if="bookingForm.location === 'home'">
          <view class="form-label">详细地址</view>
          <u-input 
            v-model="bookingForm.address" 
            placeholder="请输入详细地址"
          ></u-input>
        </view>
        
        <!-- 特殊需求 -->
        <view class="form-item">
          <view class="form-label">特殊需求</view>
          <u-textarea 
            v-model="bookingForm.requirements" 
            placeholder="请描述您的特殊需求或注意事项"
            :custom-style="textareaStyle"
          ></u-textarea>
        </view>
        
        <!-- 紧急联系人 -->
        <view class="form-item">
          <view class="form-label">紧急联系人</view>
          <u-input 
            v-model="bookingForm.emergencyContact" 
            placeholder="请输入紧急联系人姓名"
          ></u-input>
        </view>
        
        <!-- 联系电话 -->
        <view class="form-item">
          <view class="form-label">联系电话</view>
          <u-input 
            v-model="bookingForm.emergencyPhone" 
            placeholder="请输入紧急联系电话"
          ></u-input>
        </view>
        
        <!-- 提交按钮 -->
        <view class="form-submit">
          <u-button type="primary" size="large" @click="submitBooking">
            <u-icon name="checkmark" color="#fff" size="20"></u-icon>
            提交预约
          </u-button>
        </view>
      </view>
    </view>
    
    <!-- 陪伴师选择器 -->
    <u-popup v-model="showCompanionSelector" mode="bottom" height="70%">
      <view class="companion-selector">
        <view class="selector-header">
          <text>选择陪伴师</text>
          <u-icon name="close" @click="showCompanionSelector = false"></u-icon>
        </view>
        <scroll-view scroll-y="true" class="selector-content">
          <view 
            class="selector-item" 
            v-for="(companion, index) in filteredCompanions" 
            :key="index"
            @click="selectCompanion(companion)"
          >
            <image :src="companion.avatar" mode="aspectFill"></image>
            <view class="selector-info">
              <view class="selector-name">{{ companion.name }}</view>
              <view class="selector-tags">
                <text 
                  class="tag" 
                  v-for="(tag, tagIndex) in companion.tags" 
                  :key="tagIndex"
                >{{ tag }}</text>
              </view>
              <view class="selector-price">¥{{ companion.price }}/小时</view>
            </view>
          </view>
        </scroll-view>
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
        <text>{{ isRecording ? '正在录音...' : '语音预约' }}</text>
      </view>
    </view>
  </view>
</template>

<script>
var vk = uni.vk;
export default {
  data() {
    return {
      selectedType: 'online',
      showBookingForm: false,
      showCompanionSelector: false,
      selectedCompanion: null,
      isRecording: false,
      companionTypes: [
        {
          id: 'online',
          name: '线上语音陪伴',
          desc: '聊天、读新闻、讲戏曲',
          icon: 'phone',
          color: '#FF6B6B'
        },
        {
          id: 'offline',
          name: '线下上门陪伴',
          desc: '下棋、散步、唠家常',
          icon: 'home',
          color: '#4CAF50'
        }
      ],
      companions: [
        {
          id: 1,
          name: '王阿姨',
          avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
          tags: ['耐心', '善于倾听', '戏曲'],
          desc: '退休教师，擅长戏曲和传统文化，有丰富陪伴经验',
          rating: 4.9,
          serviceCount: 326,
          experience: 5,
          price: 45,
          types: ['online', 'offline']
        },
        {
          id: 2,
          name: '李叔叔',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
          tags: ['幽默', '象棋', '书法'],
          desc: '退休干部，象棋高手，擅长书法，性格开朗',
          rating: 4.8,
          serviceCount: 285,
          experience: 4,
          price: 40,
          types: ['offline']
        },
        {
          id: 3,
          name: '张老师',
          avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
          tags: ['心理学', '沟通', '倾听'],
          desc: '心理咨询师，专业沟通技巧，善于情感疏导',
          rating: 4.9,
          serviceCount: 412,
          experience: 6,
          price: 60,
          types: ['online', 'offline']
        },
        {
          id: 4,
          name: '刘阿姨',
          avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
          tags: ['舞蹈', '音乐', '手工'],
          desc: '文艺工作者，擅长舞蹈和音乐，热爱手工制作',
          rating: 4.7,
          serviceCount: 198,
          experience: 3,
          price: 35,
          types: ['offline']
        },
        {
          id: 5,
          name: '陈叔叔',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
          tags: ['历史', '新闻', '阅读'],
          desc: '退休记者，知识渊博，擅长朗读新闻和讲故事',
          rating: 4.8,
          serviceCount: 267,
          experience: 4,
          price: 40,
          types: ['online']
        }
      ],
      bookingForm: {
        typeIndex: null,
        typeName: '',
        date: '',
        time: '',
        duration: 2,
        location: 'home',
        address: '',
        requirements: '',
        emergencyContact: '',
        emergencyPhone: ''
      },
      durationOptions: [
        { value: 1, label: '1小时' },
        { value: 2, label: '2小时' },
        { value: 3, label: '3小时' },
        { value: 4, label: '半天' }
      ],
      locationOptions: [
        { value: 'home', label: '上门服务' },
        { value: 'outdoor', label: '户外陪伴' },
        { value: 'online', label: '线上陪伴' }
      ],
      textareaStyle: {
        height: '120rpx'
      }
    }
  },
  computed: {
    filteredCompanions() {
      if (this.selectedType === 'all') {
        return this.companions;
      }
      return this.companions.filter(companion => 
        companion.types.includes(this.selectedType)
      );
    }
  },
  onLoad(options) {
    // 如果从其他页面跳转过来，可能带有预设类型
    if (options.type) {
      this.selectedType = options.type;
    }
  },
  methods: {
    // 选择陪伴类型
    selectCompanionType(type) {
      this.selectedType = type.id;
      this.bookingForm.typeIndex = this.companionTypes.findIndex(t => t.id === type.id);
      this.bookingForm.typeName = type.name;
      
      // 如果是线上陪伴，默认地点改为线上
      if (type.id === 'online') {
        this.bookingForm.location = 'online';
      }
      
      vk.vuex('selectedCompanionType', type);
    },
    
    // 查看陪伴师详情
    viewCompanionDetail(companion) {
      vk.navigateTo('/pages/companion/companion-detail?id=' + companion.id);
    },
    
    // 选择陪伴师
    selectCompanion(companion) {
      this.selectedCompanion = companion;
      this.showCompanionSelector = false;
    },
    
    // 类型变更
    onTypeChange(e) {
      const index = e.detail.value;
      this.bookingForm.typeName = this.companionTypes[index].name;
    },
    
    // 日期变更
    onDateChange(e) {
      this.bookingForm.date = e.detail.value;
    },
    
    // 时间变更
    onTimeChange(e) {
      this.bookingForm.time = e.detail.value;
    },
    
    // 提交预约
    submitBooking() {
      // 表单验证
      if (!this.selectedCompanion) {
        return vk.toast('请选择陪伴师');
      }
      
      if (!this.bookingForm.typeName) {
        return vk.toast('请选择陪伴类型');
      }
      
      if (!this.bookingForm.date) {
        return vk.toast('请选择服务日期');
      }
      
      if (!this.bookingForm.time) {
        return vk.toast('请选择服务时间');
      }
      
      if (this.bookingForm.location === 'home' && !this.bookingForm.address) {
        return vk.toast('请填写详细地址');
      }
      
      if (!this.bookingForm.emergencyContact) {
        return vk.toast('请填写紧急联系人');
      }
      
      if (!this.bookingForm.emergencyPhone) {
        return vk.toast('请填写紧急联系电话');
      }
      
      // 提交预约请求
      vk.showLoading('提交中...');
      
      // 模拟API请求
      setTimeout(() => {
        vk.hideLoading();
        
        // 预约成功
        vk.showModal({
          title: '预约成功',
          content: `您已成功预约${this.selectedCompanion.name}的陪伴服务，服务时间：${this.bookingForm.date} ${this.bookingForm.time}`,
          showCancel: false,
          success: () => {
            // 跳转到预约成功页面
            vk.navigateTo('/pages/companion/booking-success');
          }
        });
      }, 1500);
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
          
          // 模拟识别结果："我想预约明天下午2点的线上陪伴"
          const recognizedText = '我想预约明天下午2点的线上陪伴';
          
          // 处理语音识别结果
          this.processVoiceCommand(recognizedText);
        }, 1500);
      } else {
        // 开始录音
        this.isRecording = true;
        
        // 模拟开始语音识别
        vk.toast('开始录音，请说出您的需求');
      }
    },
    
    // 处理语音命令
    processVoiceCommand(text) {
      // 简单的语音命令处理逻辑
      if (text.includes('预约') || text.includes('约')) {
        // 解析时间
        if (text.includes('明天')) {
          const tomorrow = new Date();
          tomorrow.setDate(tomorrow.getDate() + 1);
          this.bookingForm.date = tomorrow.toISOString().split('T')[0];
        }
        
        // 解析时间点
        if (text.includes('下午') && text.includes('2点')) {
          this.bookingForm.time = '14:00';
        }
        
        // 解析类型
        if (text.includes('线上')) {
          this.bookingForm.location = 'online';
          this.selectedType = 'online';
          this.bookingForm.typeIndex = 0;
          this.bookingForm.typeName = '线上语音陪伴';
        }
        
        // 显示预约表单
        this.showBookingForm = true;
        
        vk.toast('已为您填写预约信息，请确认并提交');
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
  margin: 40rpx 0 20rpx;
  
  .title-text {
    font-size: 34rpx;
    font-weight: bold;
    color: #333;
    margin-left: 10rpx;
  }
}

.companion-types {
  display: flex;
  justify-content: space-between;
  margin-bottom: 30rpx;
  
  .type-card {
    flex: 1;
    background: white;
    border-radius: 20rpx;
    padding: 30rpx 20rpx;
    margin: 0 10rpx;
    text-align: center;
    box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
    transition: all 0.3s ease;
    
    &:first-child {
      margin-left: 0;
    }
    
    &:last-child {
      margin-right: 0;
    }
    
    &.active {
      background: #FFF5F5;
      border: 2rpx solid #FF6B6B;
      transform: translateY(-5rpx);
    }
    
    .type-icon {
      margin-bottom: 15rpx;
    }
    
    .type-name {
      font-size: 30rpx;
      font-weight: bold;
      color: #333;
      margin-bottom: 10rpx;
    }
    
    .type-desc {
      font-size: 24rpx;
      color: #666;
    }
  }
}

.companion-list {
  margin-bottom: 30rpx;
  
  .companion-card {
    background: white;
    border-radius: 20rpx;
    padding: 30rpx;
    margin-bottom: 20rpx;
    display: flex;
    box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
    
    .companion-avatar {
      width: 120rpx;
      height: 120rpx;
      border-radius: 60rpx;
      overflow: hidden;
      margin-right: 20rpx;
      flex-shrink: 0;
      
      image {
        width: 100%;
        height: 100%;
      }
    }
    
    .companion-info {
      flex: 1;
      
      .companion-name {
        font-size: 32rpx;
        font-weight: bold;
        color: #333;
        margin-bottom: 10rpx;
      }
      
      .companion-tags {
        display: flex;
        flex-wrap: wrap;
        margin-bottom: 10rpx;
        
        .tag {
          background: #FFF5F5;
          color: #FF6B6B;
          font-size: 22rpx;
          padding: 4rpx 12rpx;
          border-radius: 20rpx;
          margin-right: 10rpx;
          margin-bottom: 8rpx;
        }
      }
      
      .companion-desc {
        font-size: 26rpx;
        color: #666;
        margin-bottom: 15rpx;
        line-height: 1.4;
      }
      
      .companion-stats {
        display: flex;
        
        .stat-item {
          display: flex;
          align-items: center;
          font-size: 24rpx;
          color: #999;
          margin-right: 20rpx;
          
          text {
            margin-left: 5rpx;
          }
        }
      }
    }
    
    .companion-price {
      display: flex;
      align-items: baseline;
      justify-content: center;
      flex-direction: column;
      
      .price {
        font-size: 36rpx;
        font-weight: bold;
        color: #FF6B6B;
      }
      
      .unit {
        font-size: 24rpx;
        color: #999;
      }
    }
  }
}

.booking-section {
  background: white;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.booking-form {
  .form-item {
    margin-bottom: 30rpx;
    
    .form-label {
      font-size: 30rpx;
      color: #333;
      margin-bottom: 15rpx;
      font-weight: bold;
    }
    
    .selected-companion {
      display: flex;
      align-items: center;
      background: #f8f8f8;
      padding: 20rpx;
      border-radius: 15rpx;
      
      image {
        width: 60rpx;
        height: 60rpx;
        border-radius: 30rpx;
        margin-right: 15rpx;
      }
      
      text {
        flex: 1;
        font-size: 28rpx;
        color: #333;
      }
    }
    
    .picker-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: #f8f8f8;
      padding: 20rpx;
      border-radius: 15rpx;
      font-size: 28rpx;
      color: #333;
    }
  }
  
  .form-submit {
    margin-top: 40rpx;
  }
}

.companion-selector {
  .selector-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 30rpx;
    border-bottom: 1rpx solid #eee;
    
    text {
      font-size: 32rpx;
      font-weight: bold;
      color: #333;
    }
  }
  
  .selector-content {
    height: calc(100% - 100rpx);
    
    .selector-item {
      display: flex;
      align-items: center;
      padding: 30rpx;
      border-bottom: 1rpx solid #f5f5f5;
      
      image {
        width: 80rpx;
        height: 80rpx;
        border-radius: 40rpx;
        margin-right: 20rpx;
      }
      
      .selector-info {
        flex: 1;
        
        .selector-name {
          font-size: 30rpx;
          font-weight: bold;
          color: #333;
          margin-bottom: 8rpx;
        }
        
        .selector-tags {
          display: flex;
          flex-wrap: wrap;
          margin-bottom: 8rpx;
          
          .tag {
            background: #FFF5F5;
            color: #FF6B6B;
            font-size: 22rpx;
            padding: 4rpx 12rpx;
            border-radius: 20rpx;
            margin-right: 10rpx;
            margin-bottom: 8rpx;
          }
        }
        
        .selector-price {
          font-size: 28rpx;
          color: #FF6B6B;
          font-weight: bold;
        }
      }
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