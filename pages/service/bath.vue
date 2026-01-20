<template>
  <view class="container">
    <!-- 页面标题 -->
    <view class="page-header">
      <view class="header-title">助浴助行服务</view>
      <view class="header-desc">专业护理服务，让生活更便利</view>
    </view>
    
    <!-- 服务分类 -->
    <view class="service-categories">
      <view 
        class="category-item" 
        v-for="(category, index) in serviceCategories" 
        :key="index"
        :class="{ active: currentCategory === category.id }"
        @click="selectCategory(category.id)"
      >
        <view class="category-icon">
          <u-icon :name="category.icon" :color="currentCategory === category.id ? '#fff' : '#FF6B6B'" size="28"></u-icon>
        </view>
        <text class="category-name">{{ category.name }}</text>
      </view>
    </view>
    
    <!-- 服务列表 -->
    <view class="service-list">
      <view 
        class="service-card" 
        v-for="(service, index) in filteredServices" 
        :key="index"
        @click="viewServiceDetail(service)"
      >
        <view class="service-image">
          <image :src="service.image" mode="aspectFill"></image>
          <view class="service-tag" v-if="service.tag">{{ service.tag }}</view>
        </view>
        <view class="service-content">
          <view class="service-title">{{ service.title }}</view>
          <view class="service-desc">{{ service.description }}</view>
          <view class="service-info">
            <view class="service-price">
              <text class="price-symbol">¥</text>
              <text class="price-value">{{ service.price }}</text>
              <text class="price-unit">{{ service.unit }}</text>
            </view>
            <view class="service-duration">
              <u-icon name="clock" color="#999" size="16"></u-icon>
              <text>{{ service.duration }}</text>
            </view>
          </view>
          <view class="service-features">
            <view 
              class="feature-tag" 
              v-for="(feature, idx) in service.features" 
              :key="idx"
            >
              {{ feature }}
            </view>
          </view>
        </view>
      </view>
    </view>
    
    <!-- 预约按钮 -->
    <view class="booking-section">
      <u-button type="primary" size="large" @click="showBookingModal">
        <u-icon name="calendar" color="#fff" size="20"></u-icon>
        预约服务
      </u-button>
    </view>
    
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
    
    <!-- 预约弹窗 -->
    <u-popup v-model="showBooking" mode="bottom" border-radius="20">
      <view class="booking-modal">
        <view class="modal-header">
          <text class="modal-title">预约服务</text>
          <u-icon name="close" color="#999" size="24" @click="closeBookingModal"></u-icon>
        </view>
        
        <view class="modal-content">
          <!-- 服务选择 -->
          <view class="form-item">
            <view class="form-label">选择服务</view>
            <u-picker 
              v-model="bookingForm.serviceIndex" 
              :range="filteredServices" 
              range-key="title"
              @change="onServiceChange"
            >
              <view class="picker-content">
                {{ bookingForm.serviceTitle || '请选择服务' }}
                <u-icon name="arrow-down" color="#999" size="16"></u-icon>
              </view>
            </u-picker>
          </view>
          
          <!-- 服务时间 -->
          <view class="form-item">
            <view class="form-label">服务时间</view>
            <u-picker 
              mode="multiSelector" 
              v-model="bookingForm.timeValue" 
              :range="timeOptions"
              @change="onTimeChange"
            >
              <view class="picker-content">
                {{ formatBookingTime() }}
                <u-icon name="arrow-down" color="#999" size="16"></u-icon>
              </view>
            </u-picker>
          </view>
          
          <!-- 服务地址 -->
          <view class="form-item">
            <view class="form-label">服务地址</view>
            <u-input 
              v-model="bookingForm.address" 
              placeholder="请输入服务地址" 
              :custom-style="inputStyle"
            ></u-input>
          </view>
          
          <!-- 联系电话 -->
          <view class="form-item">
            <view class="form-label">联系电话</view>
            <u-input 
              v-model="bookingForm.phone" 
              placeholder="请输入联系电话" 
              :custom-style="inputStyle"
            ></u-input>
          </view>
          
          <!-- 特殊需求 -->
          <view class="form-item">
            <view class="form-label">特殊需求</view>
            <u-checkbox-group v-model="bookingForm.specialNeeds" direction="row" wrap>
              <u-checkbox 
                v-for="(item, index) in specialNeedsOptions" 
                :key="index"
                :name="item.value"
                :label="item.label"
                active-color="#FF6B6B"
              ></u-checkbox>
            </u-checkbox-group>
          </view>
          
          <!-- 支付方式 -->
          <view class="form-item">
            <view class="form-label">支付方式</view>
            <u-radio-group v-model="bookingForm.paymentMethod" direction="row">
              <u-radio 
                v-for="(item, index) in paymentOptions" 
                :key="index"
                :name="item.value"
                :label="item.label"
                active-color="#FF6B6B"
              ></u-radio>
            </u-radio-group>
          </view>
          
          <!-- 备注 -->
          <view class="form-item">
            <view class="form-label">备注</view>
            <u-textarea 
              v-model="bookingForm.remark" 
              placeholder="请输入特殊要求或备注" 
              :custom-style="textareaStyle"
            ></u-textarea>
          </view>
        </view>
        
        <view class="modal-footer">
          <u-button type="primary" size="large" @click="submitBooking">
            确认预约
          </u-button>
        </view>
      </view>
    </u-popup>
  </view>
</template>

<script>
var vk = uni.vk;
import voiceHelper from '@/utils/voice.js';

export default {
  data() {
    return {
      isRecording: false,
      currentCategory: 'all',
      showBooking: false,
      inputStyle: {
        fontSize: '32rpx',
        padding: '20rpx',
        borderRadius: '16rpx',
        backgroundColor: '#f8f8f8'
      },
      textareaStyle: {
        fontSize: '32rpx',
        padding: '20rpx',
        borderRadius: '16rpx',
        backgroundColor: '#f8f8f8',
        minHeight: '120rpx'
      },
      serviceCategories: [
        { id: 'all', name: '全部', icon: 'grid' },
        { id: 'bath', name: '助浴服务', icon: 'water' },
        { id: 'mobility', name: '助行服务', icon: 'map' },
        { id: 'personal', name: '个人护理', icon: 'heart' },
        { id: 'accompany', name: '陪同服务', icon: 'account' }
      ],
      services: [
        {
          id: 1,
          category: 'bath',
          title: '上门助浴服务',
          description: '专业护理人员上门提供助浴服务，配备防滑设备，确保安全',
          price: 120,
          unit: '/次',
          duration: '60分钟',
          tag: '热门',
          image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          features: ['专业护理', '防滑设备', '安全保障']
        },
        {
          id: 2,
          category: 'bath',
          title: '专业洗浴护理',
          description: '针对行动不便老人的专业洗浴护理，包括全身清洁、按摩放松',
          price: 150,
          unit: '/次',
          duration: '90分钟',
          image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          features: ['全身清洁', '按摩放松', '皮肤护理']
        },
        {
          id: 3,
          category: 'mobility',
          title: '轮椅租赁服务',
          description: '提供各类轮椅租赁，包括手动轮椅、电动轮椅，上门配送与回收',
          price: 30,
          unit: '/天',
          duration: '长期租赁',
          image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          features: ['多种型号', '上门配送', '定期维护']
        },
        {
          id: 4,
          category: 'mobility',
          title: '拐杖助行器租赁',
          description: '提供各类拐杖和助行器租赁，适合不同身体状况的老人',
          price: 15,
          unit: '/天',
          duration: '长期租赁',
          image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          features: ['多种类型', '高度可调', '防滑设计']
        },
        {
          id: 5,
          category: 'personal',
          title: '上门理发服务',
          description: '专业理发师上门为老人提供理发、洗发、吹干等服务',
          price: 50,
          unit: '/次',
          duration: '45分钟',
          image: 'https://images.unsplash.com/photo-1560066984-f088b0f5f914?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          features: ['专业理发师', '上门服务', '卫生安全']
        },
        {
          id: 6,
          category: 'personal',
          title: '上门剪指甲服务',
          description: '专业护理人员上门为老人提供剪指甲、足部护理等服务',
          price: 40,
          unit: '/次',
          duration: '30分钟',
          image: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          features: ['专业工具', '足部护理', '卫生消毒']
        },
        {
          id: 7,
          category: 'accompany',
          title: '陪同就医服务',
          description: '专业陪护人员陪同老人就医，协助挂号、取药、记录医嘱',
          price: 100,
          unit: '/次',
          duration: '3-4小时',
          image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          features: ['专业陪护', '协助挂号', '记录医嘱']
        },
        {
          id: 8,
          category: 'accompany',
          title: '陪同购物服务',
          description: '陪同老人外出购物，协助挑选商品、搬运物品',
          price: 80,
          unit: '/次',
          duration: '2-3小时',
          image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          features: ['陪同购物', '协助挑选', '搬运物品']
        }
      ],
      bookingForm: {
        serviceIndex: 0,
        serviceTitle: '',
        timeValue: [0, 0, 0],
        address: '',
        phone: '',
        specialNeeds: [],
        paymentMethod: 'self',
        remark: ''
      },
      timeOptions: [
        ['今天', '明天', '后天'],
        ['上午', '下午', '晚上'],
        ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00']
      ],
      specialNeedsOptions: [
        { label: '行动不便', value: 'mobility' },
        { label: '听力障碍', value: 'hearing' },
        { label: '视力障碍', value: 'vision' },
        { label: '语言障碍', value: 'speech' },
        { label: '认知障碍', value: 'cognitive' }
      ],
      paymentOptions: [
        { label: '自己支付', value: 'self' },
        { label: '子女代付', value: 'children' }
      ]
    };
  },
  computed: {
    filteredServices() {
      if (this.currentCategory === 'all') {
        return this.services;
      }
      return this.services.filter(service => service.category === this.currentCategory);
    }
  },
  onLoad() {
    // 语音播报页面标题
    voiceHelper.speak('助浴助行服务页面，您可以预约各类助浴助行服务');
  },
  methods: {
    // 选择服务分类
    selectCategory(categoryId) {
      this.currentCategory = categoryId;
      
      // 语音播报选择的分类
      const category = this.serviceCategories.find(cat => cat.id === categoryId);
      if (category) {
        voiceHelper.speak(`已选择${category.name}分类`);
      }
    },
    
    // 查看服务详情
    viewServiceDetail(service) {
      // 语音播报服务信息
      voiceHelper.speak(`${service.title}，${service.description}，价格${service.price}元${service.unit}`);
      
      // 跳转到服务详情页
      uni.navigateTo({
        url: `/pages/service/service?id=${service.id}`
      });
    },
    
    // 显示预约弹窗
    showBookingModal() {
      this.showBooking = true;
      voiceHelper.speak('请选择您需要的服务和时间');
    },
    
    // 关闭预约弹窗
    closeBookingModal() {
      this.showBooking = false;
    },
    
    // 服务选择变化
    onServiceChange(e) {
      const index = e.detail.value;
      this.bookingForm.serviceIndex = index;
      this.bookingForm.serviceTitle = this.filteredServices[index].title;
      
      // 语音播报选择的服务
      voiceHelper.speak(`已选择${this.bookingForm.serviceTitle}`);
    },
    
    // 时间选择变化
    onTimeChange(e) {
      this.bookingForm.timeValue = e.detail.value;
    },
    
    // 格式化预约时间
    formatBookingTime() {
      const [dayIndex, periodIndex, timeIndex] = this.bookingForm.timeValue;
      const day = this.timeOptions[0][dayIndex];
      const period = this.timeOptions[1][periodIndex];
      const time = this.timeOptions[2][timeIndex];
      
      return `${day} ${period} ${time}`;
    },
    
    // 切换语音助手
    toggleVoiceAssistant() {
      if (this.isRecording) {
        this.stopVoiceAssistant();
      } else {
        this.startVoiceAssistant();
      }
    },
    
    // 开始语音助手
    startVoiceAssistant() {
      this.isRecording = true;
      
      voiceHelper.startRecognition().then(text => {
        this.isRecording = false;
        this.processVoiceCommand(text);
      }).catch(error => {
        this.isRecording = false;
        uni.showToast({
          title: '语音识别失败，请重试',
          icon: 'none'
        });
      });
    },
    
    // 停止语音助手
    stopVoiceAssistant() {
      this.isRecording = false;
    },
    
    // 处理语音命令
    processVoiceCommand(text) {
      // 简单的语音命令处理
      if (text.includes('助浴') || text.includes('洗澡')) {
        this.selectCategory('bath');
        voiceHelper.speak('已为您选择助浴服务');
      } else if (text.includes('助行') || text.includes('轮椅') || text.includes('拐杖')) {
        this.selectCategory('mobility');
        voiceHelper.speak('已为您选择助行服务');
      } else if (text.includes('理发') || text.includes('剪指甲')) {
        this.selectCategory('personal');
        voiceHelper.speak('已为您选择个人护理服务');
      } else if (text.includes('陪同') || text.includes('就医') || text.includes('购物')) {
        this.selectCategory('accompany');
        voiceHelper.speak('已为您选择陪同服务');
      } else if (text.includes('预约')) {
        this.showBookingModal();
      } else {
        voiceHelper.speak('抱歉，我没有理解您的需求，请重试');
      }
    },
    
    // 提交预约
    submitBooking() {
      // 表单验证
      if (!this.bookingForm.serviceTitle) {
        uni.showToast({
          title: '请选择服务',
          icon: 'none'
        });
        return;
      }
      
      if (!this.bookingForm.address) {
        uni.showToast({
          title: '请输入服务地址',
          icon: 'none'
        });
        return;
      }
      
      if (!this.bookingForm.phone) {
        uni.showToast({
          title: '请输入联系电话',
          icon: 'none'
        });
        return;
      }
      
      // 语音播报预约成功
      voiceHelper.speak('预约成功，我们的服务人员会按时上门服务');
      
      // 显示成功提示
      uni.showToast({
        title: '预约成功',
        icon: 'success'
      });
      
      // 关闭弹窗
      this.closeBookingModal();
      
      // 跳转到预约详情页
      setTimeout(() => {
        uni.navigateTo({
          url: '/pages/service/service'
        });
      }, 1500);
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

.page-header {
  background-color: #fff;
  padding: 30rpx;
  border-radius: 16rpx;
  margin-bottom: 20rpx;
  text-align: center;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  
  .header-title {
    font-size: 40rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 10rpx;
  }
  
  .header-desc {
    font-size: 28rpx;
    color: #666;
  }
}

.service-categories {
  display: flex;
  overflow-x: auto;
  padding: 10rpx 0 20rpx;
  margin-bottom: 20rpx;
  
  .category-item {
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 140rpx;
    height: 140rpx;
    margin-right: 20rpx;
    background-color: #fff;
    border-radius: 20rpx;
    box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
    transition: all 0.3s ease;
    
    &.active {
      background-color: #FF6B6B;
      
      .category-name {
        color: #fff;
      }
    }
    
    .category-icon {
      margin-bottom: 10rpx;
    }
    
    .category-name {
      font-size: 24rpx;
      color: #333;
    }
  }
}

.service-list {
  margin-bottom: 120rpx;
  
  .service-card {
    background-color: #fff;
    border-radius: 16rpx;
    overflow: hidden;
    margin-bottom: 20rpx;
    box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
    
    .service-image {
      position: relative;
      height: 200rpx;
      
      image {
        width: 100%;
        height: 100%;
      }
      
      .service-tag {
        position: absolute;
        top: 20rpx;
        right: 20rpx;
        background-color: #FF6B6B;
        color: #fff;
        font-size: 24rpx;
        padding: 6rpx 16rpx;
        border-radius: 20rpx;
      }
    }
    
    .service-content {
      padding: 20rpx;
      
      .service-title {
        font-size: 36rpx;
        font-weight: bold;
        color: #333;
        margin-bottom: 10rpx;
      }
      
      .service-desc {
        font-size: 28rpx;
        color: #666;
        margin-bottom: 16rpx;
        line-height: 1.4;
      }
      
      .service-info {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 16rpx;
        
        .service-price {
          display: flex;
          align-items: baseline;
          
          .price-symbol {
            font-size: 28rpx;
            color: #FF6B6B;
            font-weight: bold;
          }
          
          .price-value {
            font-size: 40rpx;
            color: #FF6B6B;
            font-weight: bold;
          }
          
          .price-unit {
            font-size: 24rpx;
            color: #999;
          }
        }
        
        .service-duration {
          display: flex;
          align-items: center;
          font-size: 28rpx;
          color: #666;
          
          .u-icon {
            margin-right: 6rpx;
          }
        }
      }
      
      .service-features {
        display: flex;
        flex-wrap: wrap;
        
        .feature-tag {
          background-color: #f5f5f5;
          color: #666;
          font-size: 24rpx;
          padding: 6rpx 16rpx;
          border-radius: 20rpx;
          margin-right: 10rpx;
          margin-bottom: 10rpx;
        }
      }
    }
  }
}

.booking-section {
  position: fixed;
  bottom: 100rpx;
  left: 20rpx;
  right: 20rpx;
  z-index: 10;
  
  .u-button {
    height: 100rpx;
    font-size: 36rpx;
    font-weight: bold;
    border-radius: 50rpx;
  }
}

.voice-assistant {
  position: fixed;
  bottom: 220rpx;
  right: 20rpx;
  z-index: 10;
  
  .voice-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 120rpx;
    height: 120rpx;
    border-radius: 60rpx;
    background-color: #fff;
    border: 4rpx solid #FF6B6B;
    box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.15);
    
    &.recording {
      background-color: #FF6B6B;
      animation: pulse 1.5s infinite;
    }
    
    .u-icon {
      margin-bottom: 6rpx;
    }
    
    text {
      font-size: 20rpx;
      color: #666;
      
      .recording & {
        color: #fff;
      }
    }
  }
}

.booking-modal {
  background-color: #fff;
  border-radius: 20rpx 20rpx 0 0;
  max-height: 80vh;
  overflow-y: auto;
  
  .modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 30rpx;
    border-bottom: 1rpx solid #f0f0f0;
    
    .modal-title {
      font-size: 36rpx;
      font-weight: bold;
      color: #333;
    }
  }
  
  .modal-content {
    padding: 30rpx;
    
    .form-item {
      margin-bottom: 30rpx;
      
      &:last-child {
        margin-bottom: 0;
      }
      
      .form-label {
        font-size: 32rpx;
        font-weight: bold;
        color: #333;
        margin-bottom: 16rpx;
      }
      
      .picker-content {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 20rpx;
        background-color: #f8f8f8;
        border-radius: 16rpx;
        font-size: 32rpx;
        color: #333;
      }
    }
  }
  
  .modal-footer {
    padding: 30rpx;
    border-top: 1rpx solid #f0f0f0;
    
    .u-button {
      height: 100rpx;
      font-size: 36rpx;
      font-weight: bold;
      border-radius: 50rpx;
    }
  }
}

@keyframes pulse {
  0% {
    box-shadow: 0 0 0 0 rgba(255, 107, 107, 0.4);
  }
  70% {
    box-shadow: 0 0 0 20rpx rgba(255, 107, 107, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(255, 107, 107, 0);
  }
}
</style>