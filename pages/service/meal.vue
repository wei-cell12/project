<template>
  <view class="container">
    <!-- 页面标题 -->
    <view class="page-header">
      <view class="header-title">助餐服务</view>
      <view class="header-desc">营养配餐，健康饮食，让老年人吃得安心</view>
    </view>
    
    <!-- 服务分类 -->
    <view class="service-tabs">
      <view 
        class="tab-item" 
        v-for="(tab, index) in serviceTabs" 
        :key="index"
        :class="{ active: currentTab === tab.id }"
        @click="switchTab(tab.id)"
      >
        <text class="tab-text">{{ tab.name }}</text>
      </view>
    </view>
    
    <!-- 营养配餐配送 -->
    <view v-if="currentTab === 'delivery'" class="tab-content">
      <!-- 健康状况选择 -->
      <view class="health-selector">
        <view class="selector-title">请选择您的健康状况</view>
        <view class="health-options">
          <view 
            class="health-option" 
            v-for="(option, index) in healthOptions" 
            :key="index"
            :class="{ active: selectedHealth === option.id }"
            @click="selectHealth(option.id)"
          >
            <view class="option-icon">
              <u-icon :name="option.icon" :color="selectedHealth === option.id ? '#fff' : '#FF6B6B'" size="24"></u-icon>
            </view>
            <text class="option-name">{{ option.name }}</text>
          </view>
        </view>
      </view>
      
      <!-- 推荐餐品 -->
      <view class="section-title">
        <u-icon name="heart" color="#FF6B6B" size="20"></u-icon>
        <text class="title-text">推荐餐品</text>
      </view>
      
      <view class="meal-list">
        <view 
          class="meal-card" 
          v-for="(meal, index) in recommendedMeals" 
          :key="index"
          @click="viewMealDetail(meal)"
        >
          <view class="meal-image">
            <image :src="meal.image" mode="aspectFill"></image>
            <view class="meal-tag" v-if="meal.tag">{{ meal.tag }}</view>
          </view>
          <view class="meal-content">
            <view class="meal-title">{{ meal.title }}</view>
            <view class="meal-desc">{{ meal.description }}</view>
            <view class="meal-nutrition">
              <view class="nutrition-item">
                <text class="nutrition-label">热量</text>
                <text class="nutrition-value">{{ meal.calories }}千卡</text>
              </view>
              <view class="nutrition-item">
                <text class="nutrition-label">蛋白质</text>
                <text class="nutrition-value">{{ meal.protein }}g</text>
              </view>
              <view class="nutrition-item">
                <text class="nutrition-label">脂肪</text>
                <text class="nutrition-value">{{ meal.fat }}g</text>
              </view>
            </view>
            <view class="meal-footer">
              <view class="meal-price">
                <text class="price-symbol">¥</text>
                <text class="price-value">{{ meal.price }}</text>
              </view>
              <u-button type="primary" size="mini" @click.stop="orderMeal(meal)">
                订餐
              </u-button>
            </view>
          </view>
        </view>
      </view>
    </view>
    
    <!-- 上门做饭 -->
    <view v-if="currentTab === 'cooking'" class="tab-content">
      <view class="section-title">
        <u-icon name="home" color="#FF6B6B" size="20"></u-icon>
        <text class="title-text">上门做饭服务</text>
      </view>
      
      <view class="cooking-services">
        <view 
          class="service-card" 
          v-for="(service, index) in cookingServices" 
          :key="index"
          @click="selectCookingService(service)"
        >
          <view class="service-image">
            <image :src="service.image" mode="aspectFill"></image>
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
    </view>
    
    <!-- 老年食堂 -->
    <view v-if="currentTab === 'canteen'" class="tab-content">
      <view class="section-title">
        <u-icon name="map" color="#FF6B6B" size="20"></u-icon>
        <text class="title-text">附近老年食堂</text>
      </view>
      
      <view class="canteen-list">
        <view 
          class="canteen-card" 
          v-for="(canteen, index) in nearbyCanteens" 
          :key="index"
          @click="viewCanteenDetail(canteen)"
        >
          <view class="canteen-image">
            <image :src="canteen.image" mode="aspectFill"></image>
            <view class="canteen-distance">{{ canteen.distance }}</view>
          </view>
          <view class="canteen-content">
            <view class="canteen-title">{{ canteen.name }}</view>
            <view class="canteen-address">
              <u-icon name="map" color="#999" size="16"></u-icon>
              <text>{{ canteen.address }}</text>
            </view>
            <view class="canteen-info">
              <view class="info-item">
                <u-icon name="clock" color="#999" size="16"></u-icon>
                <text>{{ canteen.openTime }}</text>
              </view>
              <view class="info-item">
                <u-icon name="phone" color="#999" size="16"></u-icon>
                <text>{{ canteen.phone }}</text>
              </view>
            </view>
            <view class="canteen-special">
              <view class="special-title">特色菜品</view>
              <view class="special-dishes">
                <text 
                  class="dish-tag" 
                  v-for="(dish, idx) in canteen.specialDishes" 
                  :key="idx"
                >
                  {{ dish }}
                </text>
              </view>
            </view>
            <view class="canteen-footer">
              <view class="canteen-price">
                <text>人均</text>
                <text class="price-value">¥{{ canteen.avgPrice }}</text>
              </view>
              <u-button type="primary" size="mini" @click.stop="reserveCanteen(canteen)">
                预订餐位
              </u-button>
            </view>
          </view>
        </view>
      </view>
    </view>
    
    <!-- 预订餐位弹窗 -->
    <u-popup v-model="showReserveModal" mode="bottom" border-radius="20">
      <view class="reserve-modal">
        <view class="modal-header">
          <text class="modal-title">预订餐位</text>
          <u-icon name="close" color="#999" size="24" @click="closeReserveModal"></u-icon>
        </view>
        
        <view class="modal-content">
          <!-- 食堂信息 -->
          <view class="canteen-info-card" v-if="selectedCanteen">
            <view class="canteen-name">{{ selectedCanteen.name }}</view>
            <view class="canteen-address">{{ selectedCanteen.address }}</view>
          </view>
          
          <!-- 预订日期 -->
          <view class="form-item">
            <view class="form-label">预订日期</view>
            <u-picker 
              mode="date" 
              v-model="reserveForm.date" 
              @change="onDateChange"
            >
              <view class="picker-content">
                {{ reserveForm.date || '请选择日期' }}
                <u-icon name="calendar" color="#999" size="16"></u-icon>
              </view>
            </u-picker>
          </view>
          
          <!-- 预订时间 -->
          <view class="form-item">
            <view class="form-label">预订时间</view>
            <u-picker 
              mode="time" 
              v-model="reserveForm.time" 
              @change="onTimeChange"
            >
              <view class="picker-content">
                {{ reserveForm.time || '请选择时间' }}
                <u-icon name="clock" color="#999" size="16"></u-icon>
              </view>
            </u-picker>
          </view>
          
          <!-- 用餐人数 -->
          <view class="form-item">
            <view class="form-label">用餐人数</view>
            <u-number-box 
              v-model="reserveForm.peopleCount" 
              :min="1" 
              :max="10"
              @change="onPeopleCountChange"
            ></u-number-box>
          </view>
          
          <!-- 联系电话 -->
          <view class="form-item">
            <view class="form-label">联系电话</view>
            <u-input 
              v-model="reserveForm.phone" 
              placeholder="请输入联系电话" 
              :custom-style="inputStyle"
            ></u-input>
          </view>
          
          <!-- 备注 -->
          <view class="form-item">
            <view class="form-label">备注</view>
            <u-textarea 
              v-model="reserveForm.remark" 
              placeholder="请输入特殊要求或备注" 
              :custom-style="textareaStyle"
            ></u-textarea>
          </view>
        </view>
        
        <view class="modal-footer">
          <u-button type="primary" size="large" @click="submitReserve">
            确认预订
          </u-button>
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
        <text>{{ isRecording ? '正在录音...' : '语音点餐' }}</text>
      </view>
    </view>
  </view>
</template>

<script>
var vk = uni.vk;
import voiceHelper from '@/utils/voice.js';

export default {
  data() {
    return {
      isRecording: false,
      currentTab: 'delivery',
      selectedHealth: 'normal',
      showReserveModal: false,
      selectedCanteen: null,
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
      serviceTabs: [
        { id: 'delivery', name: '营养配餐' },
        { id: 'cooking', name: '上门做饭' },
        { id: 'canteen', name: '老年食堂' }
      ],
      healthOptions: [
        { id: 'normal', name: '正常', icon: 'checkmark-circle-fill' },
        { id: 'diabetes', name: '糖尿病', icon: 'heart' },
        { id: 'hypertension', name: '高血压', icon: 'heart-fill' },
        { id: 'hyperlipidemia', name: '高血脂', icon: 'heart-fill' }
      ],
      recommendedMeals: [
        {
          id: 1,
          title: '低糖营养套餐',
          description: '适合糖尿病患者，低糖低脂，营养均衡',
          calories: 450,
          protein: 25,
          fat: 12,
          price: 25,
          tag: '糖尿病专用',
          image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          healthTypes: ['diabetes']
        },
        {
          id: 2,
          title: '低盐营养套餐',
          description: '适合高血压患者，低盐低脂，富含钾元素',
          calories: 480,
          protein: 28,
          fat: 15,
          price: 28,
          tag: '高血压专用',
          image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          healthTypes: ['hypertension']
        },
        {
          id: 3,
          title: '低脂营养套餐',
          description: '适合高血脂患者，低脂高纤维，有助于降血脂',
          calories: 420,
          protein: 30,
          fat: 10,
          price: 26,
          tag: '高血脂专用',
          image: 'https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          healthTypes: ['hyperlipidemia']
        },
        {
          id: 4,
          title: '均衡营养套餐',
          description: '适合健康老年人，营养均衡，易于消化',
          calories: 500,
          protein: 32,
          fat: 18,
          price: 22,
          image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          healthTypes: ['normal']
        }
      ],
      cookingServices: [
        {
          id: 1,
          title: '家常菜制作',
          description: '专业厨师上门制作家常菜，健康美味',
          price: 80,
          unit: '/小时',
          duration: '2-3小时',
          image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          features: ['专业厨师', '自备食材', '清洁厨房']
        },
        {
          id: 2,
          title: '营养餐定制',
          description: '根据健康状况定制营养餐，科学配比',
          price: 120,
          unit: '/次',
          duration: '3-4小时',
          image: 'https://images.unsplash.com/photo-1504754524776-8f4f923d0c56?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          features: ['营养师定制', '特殊需求', '健康食谱']
        },
        {
          id: 3,
          title: '节日宴席',
          description: '传统节日宴席制作，家庭团聚更温馨',
          price: 300,
          unit: '/桌',
          duration: '4-5小时',
          image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          features: ['传统菜肴', '节日特色', '10人份']
        }
      ],
      nearbyCanteens: [
        {
          id: 1,
          name: '阳光老年食堂',
          address: '幸福路123号',
          distance: '500m',
          phone: '010-12345678',
          openTime: '06:30-20:00',
          avgPrice: 18,
          specialDishes: ['红烧肉', '清蒸鱼', '豆腐脑'],
          image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
        },
        {
          id: 2,
          name: '温馨老年餐厅',
          address: '健康路456号',
          distance: '800m',
          phone: '010-87654321',
          openTime: '07:00-19:30',
          avgPrice: 20,
          specialDishes: ['糖醋排骨', '麻婆豆腐', '银耳汤'],
          image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
        },
        {
          id: 3,
          name: '康乐老年食堂',
          address: '长寿路789号',
          distance: '1.2km',
          phone: '010-11223344',
          openTime: '06:00-21:00',
          avgPrice: 16,
          specialDishes: ['蒸蛋羹', '白切鸡', '绿豆汤'],
          image: 'https://images.unsplash.com/photo-1428515613728-6b4607eab0f2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
        }
      ],
      reserveForm: {
        date: '',
        time: '',
        peopleCount: 1,
        phone: '',
        remark: ''
      }
    };
  },
  computed: {
    filteredMeals() {
      if (this.selectedHealth === 'normal') {
        return this.recommendedMeals;
      }
      return this.recommendedMeals.filter(meal => 
        meal.healthTypes.includes(this.selectedHealth)
      );
    }
  },
  onLoad() {
    // 语音播报页面标题
    voiceHelper.speak('助餐服务页面，您可以预订营养配餐、上门做饭或老年食堂');
  },
  methods: {
    // 切换标签页
    switchTab(tabId) {
      this.currentTab = tabId;
      
      // 语音播报切换的标签
      const tab = this.serviceTabs.find(t => t.id === tabId);
      if (tab) {
        voiceHelper.speak(`已切换到${tab.name}页面`);
      }
    },
    
    // 选择健康状况
    selectHealth(healthId) {
      this.selectedHealth = healthId;
      
      // 语音播报选择的健康状况
      const health = this.healthOptions.find(h => h.id === healthId);
      if (health) {
        voiceHelper.speak(`已选择${health.name}健康状况`);
      }
    },
    
    // 查看餐品详情
    viewMealDetail(meal) {
      // 语音播报餐品信息
      voiceHelper.speak(`${meal.title}，${meal.description}，热量${meal.calories}千卡，价格${meal.price}元`);
      
      // 跳转到餐品详情页
      uni.navigateTo({
        url: `/pages/service/service?id=${meal.id}`
      });
    },
    
    // 订餐
    orderMeal(meal) {
      // 语音播报订餐成功
      voiceHelper.speak(`已成功订购${meal.title}，我们将尽快为您配送`);
      
      // 显示成功提示
      uni.showToast({
        title: '订餐成功',
        icon: 'success'
      });
      
      // 跳转到订单详情页
      setTimeout(() => {
        uni.navigateTo({
          url: `/pages/service/service?type=meal&id=${meal.id}`
        });
      }, 1500);
    },
    
    // 选择上门做饭服务
    selectCookingService(service) {
      // 语音播报服务信息
      voiceHelper.speak(`${service.title}，${service.description}，价格${service.price}元${service.unit}`);
      
      // 跳转到服务预约页
      uni.navigateTo({
        url: `/pages/service/service?id=${service.id}`
      });
    },
    
    // 查看食堂详情
    viewCanteenDetail(canteen) {
      // 语音播报食堂信息
      voiceHelper.speak(`${canteen.name}，位于${canteen.address}，人均消费${canteen.avgPrice}元`);
      
      // 跳转到食堂详情页
      uni.navigateTo({
        url: `/pages/service/service?id=${canteen.id}`
      });
    },
    
    // 预订餐位
    reserveCanteen(canteen) {
      this.selectedCanteen = canteen;
      this.showReserveModal = true;
      voiceHelper.speak(`请选择预订${canteen.name}的餐位`);
    },
    
    // 关闭预订弹窗
    closeReserveModal() {
      this.showReserveModal = false;
    },
    
    // 日期选择变化
    onDateChange(e) {
      this.reserveForm.date = e.detail.value;
      voiceHelper.speak(`已选择日期：${this.formatDate(e.detail.value)}`);
    },
    
    // 时间选择变化
    onTimeChange(e) {
      this.reserveForm.time = e.detail.value;
      voiceHelper.speak(`已选择时间：${e.detail.value}`);
    },
    
    // 人数变化
    onPeopleCountChange(value) {
      voiceHelper.speak(`用餐人数：${value}人`);
    },
    
    // 格式化日期
    formatDate(dateStr) {
      const date = new Date(dateStr);
      const year = date.getFullYear();
      const month = date.getMonth() + 1;
      const day = date.getDate();
      return `${year}年${month}月${day}日`;
    },
    
    // 提交预订
    submitReserve() {
      // 表单验证
      if (!this.reserveForm.date) {
        uni.showToast({
          title: '请选择预订日期',
          icon: 'none'
        });
        return;
      }
      
      if (!this.reserveForm.time) {
        uni.showToast({
          title: '请选择预订时间',
          icon: 'none'
        });
        return;
      }
      
      if (!this.reserveForm.phone) {
        uni.showToast({
          title: '请输入联系电话',
          icon: 'none'
        });
        return;
      }
      
      // 语音播报预订成功
      voiceHelper.speak('餐位预订成功，我们会为您保留位置');
      
      // 显示成功提示
      uni.showToast({
        title: '预订成功',
        icon: 'success'
      });
      
      // 关闭弹窗
      this.closeReserveModal();
      
      // 跳转到预订详情页
      setTimeout(() => {
        uni.navigateTo({
          url: '/pages/service/service'
        });
      }, 1500);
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
      if (text.includes('配餐') || text.includes('外卖')) {
        this.switchTab('delivery');
        voiceHelper.speak('已为您选择营养配餐服务');
      } else if (text.includes('做饭') || text.includes('上门')) {
        this.switchTab('cooking');
        voiceHelper.speak('已为您选择上门做饭服务');
      } else if (text.includes('食堂') || text.includes('餐厅')) {
        this.switchTab('canteen');
        voiceHelper.speak('已为您选择老年食堂服务');
      } else if (text.includes('糖尿病') || text.includes('低糖')) {
        this.selectHealth('diabetes');
      } else if (text.includes('高血压') || text.includes('低盐')) {
        this.selectHealth('hypertension');
      } else if (text.includes('血脂') || text.includes('低脂')) {
        this.selectHealth('hyperlipidemia');
      } else if (text.includes('正常') || text.includes('健康')) {
        this.selectHealth('normal');
      } else {
        voiceHelper.speak('抱歉，我没有理解您的需求，请重试');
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

.service-tabs {
  display: flex;
  background-color: #fff;
  border-radius: 16rpx;
  margin-bottom: 20rpx;
  overflow: hidden;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  
  .tab-item {
    flex: 1;
    padding: 30rpx 0;
    text-align: center;
    position: relative;
    
    &.active {
      background-color: #FF6B6B;
      
      .tab-text {
        color: #fff;
        font-weight: bold;
      }
    }
    
    .tab-text {
      font-size: 32rpx;
      color: #333;
    }
  }
}

.tab-content {
  .section-title {
    display: flex;
    align-items: center;
    font-size: 36rpx;
    font-weight: bold;
    color: #333;
    margin: 30rpx 0 20rpx;
    
    .u-icon {
      margin-right: 10rpx;
    }
  }
}

.health-selector {
  background-color: #fff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  
  .selector-title {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 20rpx;
  }
  
  .health-options {
    display: flex;
    flex-wrap: wrap;
    
    .health-option {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      width: 160rpx;
      height: 160rpx;
      margin-right: 20rpx;
      margin-bottom: 20rpx;
      background-color: #f8f8f8;
      border-radius: 20rpx;
      transition: all 0.3s ease;
      
      &:nth-child(4n) {
        margin-right: 0;
      }
      
      &.active {
        background-color: #FF6B6B;
        
        .option-name {
          color: #fff;
        }
      }
      
      .option-icon {
        margin-bottom: 10rpx;
      }
      
      .option-name {
        font-size: 28rpx;
        color: #333;
      }
    }
  }
}

.meal-list {
  .meal-card {
    background-color: #fff;
    border-radius: 16rpx;
    overflow: hidden;
    margin-bottom: 20rpx;
    box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
    
    .meal-image {
      position: relative;
      height: 200rpx;
      
      image {
        width: 100%;
        height: 100%;
      }
      
      .meal-tag {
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
    
    .meal-content {
      padding: 20rpx;
      
      .meal-title {
        font-size: 36rpx;
        font-weight: bold;
        color: #333;
        margin-bottom: 10rpx;
      }
      
      .meal-desc {
        font-size: 28rpx;
        color: #666;
        margin-bottom: 16rpx;
        line-height: 1.4;
      }
      
      .meal-nutrition {
        display: flex;
        justify-content: space-between;
        margin-bottom: 16rpx;
        padding: 16rpx;
        background-color: #f8f8f8;
        border-radius: 12rpx;
        
        .nutrition-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          
          .nutrition-label {
            font-size: 24rpx;
            color: #999;
            margin-bottom: 6rpx;
          }
          
          .nutrition-value {
            font-size: 28rpx;
            font-weight: bold;
            color: #333;
          }
        }
      }
      
      .meal-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        
        .meal-price {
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
        }
      }
    }
  }
}

.cooking-services {
  .service-card {
    background-color: #fff;
    border-radius: 16rpx;
    overflow: hidden;
    margin-bottom: 20rpx;
    box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
    
    .service-image {
      height: 200rpx;
      
      image {
        width: 100%;
        height: 100%;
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

.canteen-list {
  .canteen-card {
    background-color: #fff;
    border-radius: 16rpx;
    overflow: hidden;
    margin-bottom: 20rpx;
    box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
    
    .canteen-image {
      position: relative;
      height: 200rpx;
      
      image {
        width: 100%;
        height: 100%;
      }
      
      .canteen-distance {
        position: absolute;
        top: 20rpx;
        right: 20rpx;
        background-color: rgba(0, 0, 0, 0.6);
        color: #fff;
        font-size: 24rpx;
        padding: 6rpx 16rpx;
        border-radius: 20rpx;
      }
    }
    
    .canteen-content {
      padding: 20rpx;
      
      .canteen-title {
        font-size: 36rpx;
        font-weight: bold;
        color: #333;
        margin-bottom: 10rpx;
      }
      
      .canteen-address {
        display: flex;
        align-items: center;
        font-size: 28rpx;
        color: #666;
        margin-bottom: 16rpx;
        
        .u-icon {
          margin-right: 6rpx;
        }
      }
      
      .canteen-info {
        display: flex;
        justify-content: space-between;
        margin-bottom: 16rpx;
        
        .info-item {
          display: flex;
          align-items: center;
          font-size: 28rpx;
          color: #666;
          
          .u-icon {
            margin-right: 6rpx;
          }
        }
      }
      
      .canteen-special {
        margin-bottom: 16rpx;
        
        .special-title {
          font-size: 28rpx;
          font-weight: bold;
          color: #333;
          margin-bottom: 10rpx;
        }
        
        .special-dishes {
          display: flex;
          flex-wrap: wrap;
          
          .dish-tag {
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
      
      .canteen-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        
        .canteen-price {
          display: flex;
          align-items: baseline;
          font-size: 28rpx;
          color: #666;
          
          .price-value {
            font-size: 36rpx;
            color: #FF6B6B;
            font-weight: bold;
            margin-left: 10rpx;
          }
        }
      }
    }
  }
}

.reserve-modal {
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
    
    .canteen-info-card {
      background-color: #f8f8f8;
      border-radius: 16rpx;
      padding: 20rpx;
      margin-bottom: 30rpx;
      
      .canteen-name {
        font-size: 32rpx;
        font-weight: bold;
        color: #333;
        margin-bottom: 10rpx;
      }
      
      .canteen-address {
        font-size: 28rpx;
        color: #666;
      }
    }
    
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

.voice-assistant {
  position: fixed;
  bottom: 120rpx;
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