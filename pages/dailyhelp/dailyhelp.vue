<template>
  <view class="container">
    <!-- 搜索栏 -->
    <view class="search-section">
      <u-search
        v-model="searchKeyword"
        placeholder="搜索日常帮助服务"
        bg-color="#f5f5f5"
        :show-action="false"
        @search="handleSearch"
      ></u-search>
    </view>

    <!-- 服务分类 -->
    <view class="service-categories">
      <scroll-view scroll-x="true" class="category-scroll">
        <view class="category-list">
          <view 
            class="category-item" 
            :class="{ active: currentCategory === item.id }"
            v-for="(item, index) in categories" 
            :key="index"
            @click="selectCategory(item.id)"
          >
            <text>{{ item.name }}</text>
          </view>
        </view>
      </scroll-view>
    </view>

    <!-- 热门服务 -->
    <view class="popular-services">
      <view class="section-header">
        <view class="section-title">热门服务</view>
      </view>
      <view class="service-grid">
        <view class="service-card" v-for="(item, index) in popularServices" :key="index" @click="navigateToService(item)">
          <view class="service-icon" :style="{ backgroundColor: item.bgColor }">
            <u-icon :name="item.icon" :color="item.color" size="36"></u-icon>
          </view>
          <view class="service-title">{{ item.title }}</view>
          <view class="service-desc">{{ item.desc }}</view>
        </view>
      </view>
    </view>

    <!-- 服务列表 -->
    <view class="service-list">
      <view class="section-header">
        <view class="section-title">全部服务</view>
        <view class="filter-btn" @click="showFilter">
          <u-icon name="grid" color="#999" size="28"></u-icon>
          <text>筛选</text>
        </view>
      </view>
      
      <view class="list-container">
        <view class="service-item" v-for="(item, index) in filteredServices" :key="index" @click="navigateToService(item)">
          <image class="service-image" :src="item.image" mode="aspectFill"></image>
          <view class="service-info">
            <view class="service-title">{{ item.title }}</view>
            <view class="service-desc">{{ item.desc }}</view>
            <view class="service-tags">
              <view class="tag" v-for="(tag, tagIndex) in item.tags" :key="tagIndex">{{ tag }}</view>
            </view>
            <view class="service-price" v-if="item.price">
              <text class="price-symbol">¥</text>
              <text class="price-value">{{ item.price }}</text>
              <text class="price-unit">{{ item.unit }}</text>
            </view>
            <view class="service-tag free" v-else>免费</view>
          </view>
          <view class="service-rating">
            <u-rate v-model="item.rating" size="20" readonly></u-rate>
            <text class="rating-text">{{ item.rating }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 筛选弹窗 -->
    <u-popup v-model="showFilterPopup" mode="bottom" height="70%">
      <view class="filter-popup">
        <view class="popup-header">
          <view class="popup-title">筛选条件</view>
          <view class="close-btn" @click="closeFilter">
            <u-icon name="close" color="#999" size="32"></u-icon>
          </view>
        </view>
        
        <view class="filter-section">
          <view class="filter-title">服务类型</view>
          <view class="filter-options">
            <view 
              class="filter-option" 
              :class="{ active: selectedType === item.id }"
              v-for="(item, index) in serviceTypes" 
              :key="index"
              @click="selectType(item.id)"
            >
              {{ item.name }}
            </view>
          </view>
        </view>
        
        <view class="filter-section">
          <view class="filter-title">价格区间</view>
          <view class="filter-options">
            <view 
              class="filter-option" 
              :class="{ active: selectedPriceRange === item.id }"
              v-for="(item, index) in priceRanges" 
              :key="index"
              @click="selectPriceRange(item.id)"
            >
              {{ item.name }}
            </view>
          </view>
        </view>
        
        <view class="filter-section">
          <view class="filter-title">服务时间</view>
          <view class="filter-options">
            <view 
              class="filter-option" 
              :class="{ active: selectedTime === item.id }"
              v-for="(item, index) in serviceTimes" 
              :key="index"
              @click="selectTime(item.id)"
            >
              {{ item.name }}
            </view>
          </view>
        </view>
        
        <view class="filter-actions">
          <view class="reset-btn" @click="resetFilter">重置</view>
          <view class="confirm-btn" @click="applyFilter">确定</view>
        </view>
      </view>
    </u-popup>
  </view>
</template>

<script>
var vk = uni.vk;

export default {
  data() {
    return {
      searchKeyword: '',
      currentCategory: 0,
      showFilterPopup: false,
      selectedType: 0,
      selectedPriceRange: 0,
      selectedTime: 0,
      categories: [
        { id: 0, name: '全部' },
        { id: 1, name: '家政服务' },
        { id: 2, name: '助餐服务' },
        { id: 3, name: '助浴助行' },
        { id: 4, name: '生活代办' },
        { id: 5, name: '陪同服务' }
      ],
      popularServices: [
        {
          id: 1,
          title: '日常保洁',
          desc: '全屋清洁整理',
          icon: 'clean',
          color: '#fff',
          bgColor: '#FF6B6B',
          path: '/pages/service/housekeeping'
        },
        {
          id: 2,
          title: '送餐上门',
          desc: '营养餐食配送',
          icon: 'meal',
          color: '#fff',
          bgColor: '#34C759',
          path: '/pages/service/meal'
        },
        {
          id: 3,
          title: '陪同就医',
          desc: '医院就诊陪同',
          icon: 'hospital',
          color: '#fff',
          bgColor: '#007AFF',
          path: '/pages/service/accompany'
        },
        {
          id: 4,
          title: '代购代办',
          desc: '生活物品采购',
          icon: 'shopping',
          color: '#fff',
          bgColor: '#FF9500',
          path: '/pages/service/errand'
        }
      ],
      services: [
        {
          id: 1,
          title: '全屋深度清洁',
          desc: '专业家政团队提供全屋深度清洁服务，包括厨房、卫生间、卧室等区域',
          image: 'https://images.unsplash.com/photo-1581578261546-f7d633d4fb68?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          tags: ['家政服务', '深度清洁'],
          price: 120,
          unit: '次',
          rating: 4.8,
          categoryId: 1,
          priceRangeId: 2,
          timeId: 1
        },
        {
          id: 2,
          title: '营养配餐配送',
          desc: '专业营养师定制适合老年人的营养餐，准时配送到家',
          image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          tags: ['助餐服务', '营养餐'],
          price: 25,
          unit: '份',
          rating: 4.7,
          categoryId: 2,
          priceRangeId: 1,
          timeId: 1
        },
        {
          id: 3,
          title: '上门助浴服务',
          desc: '专业护理人员提供上门助浴服务，配备防滑设备和护理用品',
          image: 'https://images.unsplash.com/photo-1581578261546-f7d633d4fb68?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          tags: ['助浴助行', '专业护理'],
          price: 80,
          unit: '次',
          rating: 4.9,
          categoryId: 3,
          priceRangeId: 2,
          timeId: 2
        },
        {
          id: 4,
          title: '陪同就医服务',
          desc: '专业陪诊员陪同就医，协助挂号、缴费、取药等流程',
          image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          tags: ['陪同服务', '就医陪诊'],
          price: 150,
          unit: '次',
          rating: 4.8,
          categoryId: 5,
          priceRangeId: 2,
          timeId: 3
        },
        {
          id: 5,
          title: '生活用品代购',
          desc: '代购生活用品、药品等，送货上门，支持货到付款',
          image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          tags: ['生活代办', '代购服务'],
          price: 20,
          unit: '次',
          rating: 4.6,
          categoryId: 4,
          priceRangeId: 1,
          timeId: 1
        },
        {
          id: 6,
          title: '衣物清洗晾晒',
          desc: '专业洗衣服务，包括衣物清洗、晾晒、折叠整理',
          image: 'https://images.unsplash.com/photo-1524863479829-916d8e77f114?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          tags: ['家政服务', '洗衣服务'],
          price: 40,
          unit: '次',
          rating: 4.7,
          categoryId: 1,
          priceRangeId: 1,
          timeId: 2
        }
      ],
      serviceTypes: [
        { id: 0, name: '全部' },
        { id: 1, name: '家政服务' },
        { id: 2, name: '助餐服务' },
        { id: 3, name: '助浴助行' },
        { id: 4, name: '生活代办' },
        { id: 5, name: '陪同服务' }
      ],
      priceRanges: [
        { id: 0, name: '不限' },
        { id: 1, name: '50元以下' },
        { id: 2, name: '50-100元' },
        { id: 3, name: '100-200元' },
        { id: 4, name: '200元以上' }
      ],
      serviceTimes: [
        { id: 0, name: '不限' },
        { id: 1, name: '工作日' },
        { id: 2, name: '周末' },
        { id: 3, name: '随时' }
      ]
    };
  },
  computed: {
    filteredServices() {
      let result = this.services;
      
      // 按分类筛选
      if (this.currentCategory !== 0) {
        result = result.filter(item => item.categoryId === this.currentCategory);
      }
      
      // 按关键词搜索
      if (this.searchKeyword) {
        const keyword = this.searchKeyword.toLowerCase();
        result = result.filter(item => 
          item.title.toLowerCase().includes(keyword) || 
          item.desc.toLowerCase().includes(keyword) ||
          item.tags.some(tag => tag.toLowerCase().includes(keyword))
        );
      }
      
      // 按筛选条件筛选
      if (this.selectedType !== 0) {
        result = result.filter(item => item.categoryId === this.selectedType);
      }
      
      if (this.selectedPriceRange !== 0) {
        result = result.filter(item => item.priceRangeId === this.selectedPriceRange);
      }
      
      if (this.selectedTime !== 0) {
        result = result.filter(item => item.timeId === this.selectedTime);
      }
      
      return result;
    }
  },
  onLoad() {
    this.loadServices();
  },
  methods: {
    loadServices() {
      // 加载服务数据
      console.log('加载日常帮助服务数据');
    },
    handleSearch() {
      // 处理搜索
      console.log('搜索关键词:', this.searchKeyword);
    },
    selectCategory(id) {
      this.currentCategory = id;
    },
    navigateToService(service) {
      uni.navigateTo({
        url: service.path || `/pages/service/detail?id=${service.id}`
      });
    },
    showFilter() {
      this.showFilterPopup = true;
    },
    closeFilter() {
      this.showFilterPopup = false;
    },
    selectType(id) {
      this.selectedType = id;
    },
    selectPriceRange(id) {
      this.selectedPriceRange = id;
    },
    selectTime(id) {
      this.selectedTime = id;
    },
    resetFilter() {
      this.selectedType = 0;
      this.selectedPriceRange = 0;
      this.selectedTime = 0;
    },
    applyFilter() {
      this.currentCategory = this.selectedType;
      this.showFilterPopup = false;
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

.search-section {
  margin-bottom: 20rpx;
}

.service-categories {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 20rpx 0;
  margin-bottom: 20rpx;
  
  .category-scroll {
    white-space: nowrap;
  }
  
  .category-list {
    display: flex;
    padding: 0 20rpx;
    
    .category-item {
      flex-shrink: 0;
      padding: 16rpx 32rpx;
      margin-right: 20rpx;
      border-radius: 40rpx;
      font-size: 28rpx;
      color: #666;
      background-color: #f5f5f5;
      
      &.active {
        color: #fff;
        background-color: #FF6B6B;
      }
    }
  }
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
  
  .filter-btn {
    display: flex;
    align-items: center;
    color: #999;
    font-size: 28rpx;
    
    text {
      margin-left: 8rpx;
    }
  }
}

.popular-services {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  
  .service-grid {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    
    .service-card {
      width: 48%;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 30rpx 20rpx;
      margin-bottom: 20rpx;
      border-radius: 16rpx;
      background-color: #f9f9f9;
      
      .service-icon {
        width: 80rpx;
        height: 80rpx;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 16rpx;
      }
      
      .service-title {
        font-size: 30rpx;
        color: #333;
        margin-bottom: 8rpx;
        font-weight: bold;
      }
      
      .service-desc {
        font-size: 24rpx;
        color: #999;
        text-align: center;
      }
    }
  }
}

.service-list {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  
  .list-container {
    .service-item {
      display: flex;
      padding: 20rpx 0;
      border-bottom: 1rpx solid #f0f0f0;
      
      &:last-child {
        border-bottom: none;
      }
      
      .service-image {
        width: 160rpx;
        height: 160rpx;
        border-radius: 12rpx;
        margin-right: 20rpx;
      }
      
      .service-info {
        flex: 1;
        
        .service-title {
          font-size: 32rpx;
          color: #333;
          margin-bottom: 8rpx;
          font-weight: bold;
        }
        
        .service-desc {
          font-size: 26rpx;
          color: #666;
          margin-bottom: 12rpx;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        
        .service-tags {
          display: flex;
          flex-wrap: wrap;
          margin-bottom: 12rpx;
          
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
        
        .service-price {
          display: flex;
          align-items: baseline;
          margin-bottom: 8rpx;
          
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
        
        .service-tag.free {
          display: inline-block;
          padding: 6rpx 12rpx;
          background-color: #34C759;
          color: #fff;
          font-size: 24rpx;
          border-radius: 8rpx;
        }
      }
      
      .service-rating {
        display: flex;
        flex-direction: column;
        align-items: center;
        margin-left: 20rpx;
        
        .rating-text {
          font-size: 24rpx;
          color: #999;
          margin-top: 8rpx;
        }
      }
    }
  }
}

.filter-popup {
  padding: 40rpx;
  
  .popup-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 40rpx;
    
    .popup-title {
      font-size: 36rpx;
      font-weight: bold;
      color: #333;
    }
  }
  
  .filter-section {
    margin-bottom: 40rpx;
    
    .filter-title {
      font-size: 30rpx;
      color: #333;
      margin-bottom: 20rpx;
    }
    
    .filter-options {
      display: flex;
      flex-wrap: wrap;
      
      .filter-option {
        padding: 16rpx 32rpx;
        margin-right: 20rpx;
        margin-bottom: 20rpx;
        border-radius: 40rpx;
        font-size: 28rpx;
        color: #666;
        background-color: #f5f5f5;
        
        &.active {
          color: #fff;
          background-color: #FF6B6B;
        }
      }
    }
  }
  
  .filter-actions {
    display: flex;
    justify-content: space-between;
    margin-top: 40rpx;
    
    .reset-btn, .confirm-btn {
      flex: 1;
      height: 80rpx;
      line-height: 80rpx;
      text-align: center;
      border-radius: 40rpx;
      font-size: 32rpx;
    }
    
    .reset-btn {
      margin-right: 20rpx;
      background-color: #f5f5f5;
      color: #666;
    }
    
    .confirm-btn {
      background-color: #FF6B6B;
      color: #fff;
    }
  }
}
</style>