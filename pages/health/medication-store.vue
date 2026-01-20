<template>
  <view class="container">
    <u-navbar title="药品购买" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="medication-store">
      <view class="search-section">
        <u-search 
          v-model="searchKeyword" 
          placeholder="搜索药品名称" 
          :show-action="false"
          :custom-style="searchStyle"
          @search="searchMedication"
        ></u-search>
      </view>
      
      <view class="category-section">
        <scroll-view scroll-x class="category-scroll">
          <view class="category-list">
            <view 
              v-for="(category, index) in categories" 
              :key="index"
              class="category-item"
              :class="{ active: activeCategory === index }"
              @click="selectCategory(index)"
            >
              {{ category.name }}
            </view>
          </view>
        </scroll-view>
      </view>
      
      <view class="promotion-section" v-if="promotions.length > 0">
        <u-swiper 
          :list="promotionBanners" 
          :height="200" 
          :border-radius="20"
          @click="clickPromotion"
        ></u-swiper>
      </view>
      
      <view class="medication-list">
        <view class="list-header">
          <text class="header-title">推荐药品</text>
          <view class="sort-options">
            <text 
              v-for="(option, index) in sortOptions" 
              :key="index"
              class="sort-item"
              :class="{ active: activeSort === index }"
              @click="selectSort(index)"
            >
              {{ option }}
            </text>
          </view>
        </view>
        
        <view class="medication-items">
          <view 
            v-for="(item, index) in medicationList" 
            :key="index" 
            class="medication-item"
            @click="viewMedication(item)"
          >
            <image class="medication-image" :src="item.image" mode="aspectFill"></image>
            
            <view class="medication-info">
              <view class="medication-name">{{ item.name }}</view>
              <view class="medication-spec">{{ item.specification }}</view>
              <view class="medication-manufacturer">{{ item.manufacturer }}</view>
              
              <view class="medication-tags">
                <text 
                  v-for="(tag, tagIndex) in item.tags" 
                  :key="tagIndex" 
                  class="tag-item"
                  :class="tag.type"
                >
                  {{ tag.text }}
                </text>
              </view>
              
              <view class="medication-price">
                <text class="price-symbol">¥</text>
                <text class="price-value">{{ item.price }}</text>
                <text class="price-unit">/盒</text>
              </view>
            </view>
            
            <view class="medication-action">
              <u-button 
                size="mini" 
                type="primary" 
                @click.stop="addToCart(item)"
                :custom-style="cartButtonStyle"
              >
                加入购物车
              </u-button>
            </view>
          </view>
        </view>
        
        <view class="no-more" v-if="medicationList.length === 0">
          <text>暂无相关药品</text>
        </view>
      </view>
      
      <view class="cart-float" v-if="cartCount > 0" @click="goToCart">
        <view class="cart-icon">
          <u-icon name="shopping-cart" color="#ffffff" size="40"></u-icon>
          <view class="cart-badge">{{ cartCount }}</view>
        </view>
      </view>
      
      <view class="bottom-actions">
        <u-button 
          type="default" 
          @click="viewPrescription" 
          :custom-style="secondaryButtonStyle"
        >
          处方购药
        </u-button>
        <u-button 
          type="primary" 
          @click="consultPharmacist" 
          :custom-style="primaryButtonStyle"
        >
          药师咨询
        </u-button>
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
        background: 'linear-gradient(to right, #4A90E2, #7B68EE)'
      },
      searchKeyword: '',
      searchStyle: {
        fontSize: '30rpx'
      },
      categories: [
        { name: '全部', id: 'all' },
        { name: '感冒用药', id: 'cold' },
        { name: '消化系统', id: 'digestive' },
        { name: '心血管', id: 'cardiovascular' },
        { name: '糖尿病', id: 'diabetes' },
        { name: '呼吸系统', id: 'respiratory' },
        { name: '皮肤用药', id: 'dermatology' },
        { name: '维生素', id: 'vitamins' }
      ],
      activeCategory: 0,
      promotions: [
        {
          id: 1,
          title: '老年人常用药品特惠',
          image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
          url: '/pages/health/promotion-detail?id=1'
        },
        {
          id: 2,
          title: '慢病用药满减活动',
          image: 'https://images.unsplash.com/photo-1559181567-c3190ca9959b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
          url: '/pages/health/promotion-detail?id=2'
        }
      ],
      sortOptions: ['综合', '销量', '价格', '好评'],
      activeSort: 0,
      medicationList: [
        {
          id: 1,
          name: '阿司匹林肠溶片',
          specification: '100mg×30片',
          manufacturer: '拜耳医药保健有限公司',
          price: 28.50,
          image: 'https://images.unsplash.com/photo-1584452344263-a406a36c7c5f?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
          tags: [
            { text: '热销', type: 'hot' },
            { text: '医保', type: 'insurance' }
          ],
          category: 'cardiovascular'
        },
        {
          id: 2,
          name: '二甲双胍片',
          specification: '0.5g×24片',
          manufacturer: '中美上海施贵宝制药有限公司',
          price: 35.80,
          image: 'https://images.unsplash.com/photo-1559181567-c3190ca9959b?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
          tags: [
            { text: '处方药', type: 'prescription' },
            { text: '慢病用药', type: 'chronic' }
          ],
          category: 'diabetes'
        },
        {
          id: 3,
          name: '氨氯地平片',
          specification: '5mg×14片',
          manufacturer: '辉瑞制药有限公司',
          price: 42.60,
          image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
          tags: [
            { text: '热销', type: 'hot' },
            { text: '降压药', type: 'effect' }
          ],
          category: 'cardiovascular'
        },
        {
          id: 4,
          name: '维生素D软胶囊',
          specification: '400IU×60粒',
          manufacturer: '青岛双鲸药业有限公司',
          price: 18.90,
          image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
          tags: [
            { text: '保健品', type: 'supplement' },
            { text: '补钙', type: 'effect' }
          ],
          category: 'vitamins'
        }
      ],
      cartCount: 2,
      cartButtonStyle: {
        fontSize: '24rpx',
        height: '60rpx'
      },
      secondaryButtonStyle: {
        fontSize: '32rpx',
        height: '88rpx'
      },
      primaryButtonStyle: {
        fontSize: '32rpx',
        height: '88rpx'
      }
    };
  },
  computed: {
    promotionBanners() {
      return this.promotions.map(item => item.image);
    }
  },
  methods: {
    searchMedication() {
      // 搜索药品
      this.loadMedications();
    },
    selectCategory(index) {
      this.activeCategory = index;
      this.loadMedications();
    },
    selectSort(index) {
      this.activeSort = index;
      this.loadMedications();
    },
    loadMedications() {
      // 根据分类、排序和关键词加载药品
      // 这里简化处理，实际应用中需要调用API
    },
    clickPromotion(index) {
      uni.navigateTo({
        url: this.promotions[index].url
      });
    },
    viewMedication(item) {
      uni.navigateTo({
        url: `/pages/health/medication-detail?id=${item.id}`
      });
    },
    addToCart(item) {
      // 添加到购物车
      this.cartCount++;
      
      uni.showToast({
        title: '已加入购物车',
        icon: 'success'
      });
    },
    goToCart() {
      uni.navigateTo({
        url: '/pages/health/cart'
      });
    },
    viewPrescription() {
      uni.navigateTo({
        url: '/pages/health/prescription-upload'
      });
    },
    consultPharmacist() {
      uni.navigateTo({
        url: '/pages/health/pharmacist-consultation'
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.container {
  background-color: #f5f5f5;
  min-height: 100vh;
}

.medication-store {
  padding: 20rpx;
}

.search-section {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 20rpx;
  margin-bottom: 20rpx;
}

.category-section {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 20rpx 0;
  margin-bottom: 20rpx;
}

.category-scroll {
  white-space: nowrap;
}

.category-list {
  display: flex;
  padding: 0 20rpx;
}

.category-item {
  flex-shrink: 0;
  padding: 15rpx 30rpx;
  font-size: 28rpx;
  color: #666;
  margin-right: 20rpx;
  border-radius: 30rpx;
  background-color: #f5f5f5;
  
  &.active {
    background-color: #4A90E2;
    color: #ffffff;
  }
}

.promotion-section {
  margin-bottom: 20rpx;
}

.medication-list {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 30rpx;
}

.list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30rpx;
}

.header-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.sort-options {
  display: flex;
}

.sort-item {
  font-size: 26rpx;
  color: #666;
  margin-left: 30rpx;
  
  &.active {
    color: #4A90E2;
    font-weight: bold;
  }
}

.medication-item {
  display: flex;
  padding: 30rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
  
  &:last-child {
    border-bottom: none;
  }
}

.medication-image {
  width: 160rpx;
  height: 160rpx;
  border-radius: 15rpx;
  margin-right: 20rpx;
}

.medication-info {
  flex: 1;
}

.medication-name {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 5rpx;
}

.medication-spec {
  font-size: 26rpx;
  color: #666;
  margin-bottom: 5rpx;
}

.medication-manufacturer {
  font-size: 24rpx;
  color: #999;
  margin-bottom: 15rpx;
}

.medication-tags {
  display: flex;
  flex-wrap: wrap;
  margin-bottom: 15rpx;
}

.tag-item {
  font-size: 22rpx;
  padding: 5rpx 10rpx;
  border-radius: 8rpx;
  margin-right: 10rpx;
  margin-bottom: 8rpx;
  
  &.hot {
    background-color: rgba(255, 59, 48, 0.1);
    color: #FF3B30;
  }
  
  &.insurance {
    background-color: rgba(76, 217, 100, 0.1);
    color: #4CD964;
  }
  
  &.prescription {
    background-color: rgba(0, 122, 255, 0.1);
    color: #007AFF;
  }
  
  &.chronic {
    background-color: rgba(255, 149, 0, 0.1);
    color: #FF9500;
  }
  
  &.effect {
    background-color: rgba(175, 82, 222, 0.1);
    color: #AF52DE;
  }
  
  &.supplement {
    background-color: rgba(90, 200, 250, 0.1);
    color: #5AC8FA;
  }
}

.medication-price {
  display: flex;
  align-items: baseline;
}

.price-symbol {
  font-size: 24rpx;
  color: #FF3B30;
}

.price-value {
  font-size: 36rpx;
  font-weight: bold;
  color: #FF3B30;
}

.price-unit {
  font-size: 22rpx;
  color: #666;
  margin-left: 5rpx;
}

.medication-action {
  display: flex;
  align-items: center;
  margin-left: 20rpx;
}

.no-more {
  text-align: center;
  padding: 40rpx 0;
  color: #999;
  font-size: 28rpx;
}

.cart-float {
  position: fixed;
  right: 30rpx;
  bottom: 200rpx;
  width: 100rpx;
  height: 100rpx;
  background-color: #4A90E2;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4rpx 20rpx rgba(74, 144, 226, 0.4);
}

.cart-icon {
  position: relative;
}

.cart-badge {
  position: absolute;
  top: -10rpx;
  right: -10rpx;
  background-color: #FF3B30;
  color: #ffffff;
  font-size: 20rpx;
  width: 36rpx;
  height: 36rpx;
  border-radius: 18rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.bottom-actions {
  display: flex;
  justify-content: space-between;
  margin-top: 30rpx;
  padding: 0 20rpx;
}
</style>