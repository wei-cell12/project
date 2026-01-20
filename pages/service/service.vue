<template>
  <view class="container">
    <!-- 搜索栏 -->
    <view class="search-section">
      <u-search
        v-model="searchKeyword"
        placeholder="搜索您需要的服务"
        bg-color="#f5f5f5"
        :show-action="false"
        @search="handleSearch"
      ></u-search>
    </view>

    <!-- 服务分类 -->
    <view class="service-categories">
      <view class="category-header">
        <text class="category-title">服务分类</text>
        <view class="category-indicator">
          <text class="indicator-text">{{ categories[currentCategory].name }}</text>
          <u-icon name="arrow-down" color="#999" size="14"></u-icon>
        </view>
      </view>
      <scroll-view scroll-x="true" class="category-scroll" :scroll-left="categoryScrollLeft">
        <view class="category-list">
          <view 
            class="category-item" 
            :class="{ active: currentCategory === item.id }"
            v-for="(item, index) in categories" 
            :key="index"
            @click="selectCategory(item.id)"
          >
            <view class="category-icon" v-if="item.icon">
              <u-icon :name="item.icon" :color="currentCategory === item.id ? '#fff' : '#FF6B6B'" size="38"></u-icon>
            </view>
            <text class="category-text">{{ item.name }}</text>
            <view class="category-dot" v-if="currentCategory === item.id"></view>
          </view>
        </view>
      </scroll-view>
    </view>

    <!-- 推荐服务 -->
    <view class="recommended-services">
      <view class="section-header">
        <view class="section-title">推荐服务</view>
        <view class="section-more" @click="navigateTo('/pages/service/service')">
          <text>更多</text>
          <u-icon name="arrow-right" color="#999" size="16"></u-icon>
        </view>
      </view>
      <view class="service-grid">
        <view class="service-card" v-for="(item, index) in recommendedServices" :key="index" @click="navigateToService(item)">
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

    <!-- 服务列表 -->
    <view class="service-list-section">
      <view class="section-header">
        <view class="section-title">全部服务</view>
        <view class="sort-filter">
          <view class="sort-item" :class="{ active: sortType === 'default' }" @click="changeSort('default')">
            综合
          </view>
          <view class="sort-item" :class="{ active: sortType === 'sales' }" @click="changeSort('sales')">
            销量
          </view>
          <view class="sort-item" :class="{ active: sortType === 'price' }" @click="changeSort('price')">
            价格
          </view>
        </view>
      </view>
      
      <view class="service-list">
        <view class="service-item" v-for="(item, index) in serviceList" :key="index" @click="navigateToService(item)">
          <image class="item-image" :src="item.image" mode="aspectFill"></image>
          <view class="item-content">
            <view class="item-title">{{ item.title }}</view>
            <view class="item-desc">{{ item.desc }}</view>
            <view class="item-info">
              <view class="item-rating">
                <u-rate v-model="item.rating" size="12" readonly></u-rate>
                <text class="rating-text">{{ item.rating }}</text>
              </view>
              <view class="item-sales">月售{{ item.sales }}单</view>
            </view>
            <view class="item-footer">
              <view class="item-price" v-if="item.price">
                <text class="price-symbol">¥</text>
                <text class="price-value">{{ item.price }}</text>
                <text class="price-unit">{{ item.unit }}</text>
              </view>
              <view class="item-tag" v-else>免费</view>
              <view class="item-btn" @click.stop="bookService(item)">预约</view>
            </view>
          </view>
        </view>
      </view>
    </view>

    <!-- 服务保障 -->
    <view class="service-guarantee">
      <view class="section-header">
        <view class="section-title">服务保障</view>
      </view>
      <view class="guarantee-list">
        <view class="guarantee-item" v-for="(item, index) in guaranteeList" :key="index">
          <view class="guarantee-icon" :style="{ backgroundColor: item.bgColor }">
            <u-icon :name="item.icon" :color="item.color" size="24"></u-icon>
          </view>
          <view class="guarantee-text">{{ item.text }}</view>
        </view>
      </view>
    </view>

    <!-- 底部加载更多 -->
    <view class="load-more" v-if="hasMore">
      <u-loadmore :status="loadStatus" @loadmore="loadMore"></u-loadmore>
    </view>
  </view>
</template>

<script>
var vk = uni.vk;
export default {
  data() {
    return {
      searchKeyword: '',
      currentCategory: 0,
      categoryScrollLeft: 0,
      sortType: 'default',
      hasMore: true,
      loadStatus: 'loadmore',
      categories: [
        { id: 0, name: '全部', icon: 'grid' },
        { id: 1, name: '家政服务', icon: 'home' },
        { id: 2, name: '助餐服务', icon: 'shopping-cart' },
        { id: 3, name: '助浴助行', icon: 'heart' },
        { id: 4, name: '生活代办', icon: 'order' },
        { id: 5, name: '便民服务', icon: 'star' }
      ],
      
      // 推荐服务
      recommendedServices: [
        {
          id: 1,
          title: '全屋深度保洁',
          desc: '专业团队，环保清洁剂，一次保洁，持久清新',
          price: 128,
          unit: '起',
		  image:'/static/cleaning.jpg',
          path: '/pages/service/housekeeping'
        },
        {
          id: 2,
          title: '营养配餐配送',
          desc: '专业营养师搭配，适合老年人的健康饮食',
          price: 25,
          unit: '份',
          image: 'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          path: '/pages/service/meal'
        },
        {
          id: 3,
          title: '上门助浴服务',
          desc: '专业护理人员，安全防滑设备，贴心服务',
          price: 88,
          unit: '次',
          image: '/static/bath-helping.webp',
          path: '/pages/service/bath'
        },
        {
          id: 4,
          title: '生活代办服务',
          desc: '代购生活用品，代缴水电费，代办社保手续',
          price: 0,
          unit: '',
          image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          path: '/pages/service/errand'
        }
      ],
      
      // 服务列表
      serviceList: [
        {
          id: 5,
          title: '厨房深度清洁',
          desc: '油烟机清洗，橱柜擦拭，地面清洁，消毒处理',
          price: 98,
          unit: '次',
          rating: 4.8,
          sales: 126,
          image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          category: 1
        },
        {
          id: 6,
          title: '糖尿病营养餐',
          desc: '低糖低脂，营养均衡，适合糖尿病患者的健康饮食',
          price: 28,
          unit: '份',
          rating: 4.9,
          sales: 89,
          image: 'https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          category: 2
        },
        {
          id: 7,
          title: '理发上门服务',
          desc: '专业理发师上门，提供洗发、剪发、吹干全套服务',
          price: 45,
          unit: '次',
          rating: 4.7,
          sales: 67,
          image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          category: 3
        },
        {
          id: 8,
          title: '陪同就医服务',
          desc: '陪同就诊，协助挂号，取药，记录医嘱',
          price: 120,
          unit: '次',
          rating: 4.9,
          sales: 156,
          image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          category: 4
        },
        {
          id: 9,
          title: '血压测量服务',
          desc: '专业人员上门测量血压，记录健康数据，提供健康建议',
          price: 0,
          unit: '',
          rating: 4.8,
          sales: 203,
          image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          category: 5
        },
        {
          id: 10,
          title: '卫生间清洁消毒',
          desc: '马桶、浴缸、洗手池深度清洁，消毒处理',
          price: 68,
          unit: '次',
          rating: 4.6,
          sales: 98,
          image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          category: 1
        }
      ],
      
      // 服务保障
      guaranteeList: [
        { 
          icon: 'checkmark-circle-fill', 
          color: '#4CAF50', 
          bgColor: '#E8F5E9',
          text: '专业人员认证' 
        },
        { 
          icon: 'shield', 
          color: '#2196F3', 
          bgColor: '#E3F2FD',
          text: '服务安全保障' 
        },
        { 
          icon: 'clock', 
          color: '#FF9800', 
          bgColor: '#FFF3E0',
          text: '准时上门服务' 
        },
        { 
          icon: 'star', 
          color: '#FFC107', 
          bgColor: '#FFF8E1',
          text: '服务质量保证' 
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
      // 模拟加载数据
    },
    
    // 搜索服务
    handleSearch() {
      if (!this.searchKeyword.trim()) {
        this.$u.toast('请输入搜索关键词');
        return;
      }
      
      this.$u.toast(`搜索: ${this.searchKeyword}`);
      // 实际应用中这里会调用API进行搜索
    },
    
    // 选择分类
    selectCategory(categoryId) {
      this.currentCategory = categoryId;
      
      // 计算滚动位置，使选中的分类居中
      const query = uni.createSelectorQuery().in(this);
      query.selectAll('.category-item').boundingClientRect((rects) => {
        if (rects && rects.length > categoryId) {
          const itemWidth = rects[categoryId].width;
          const itemLeft = rects[categoryId].left;
          const screenWidth = uni.getSystemInfoSync().windowWidth;
          
          // 计算使选中项居中的滚动位置
          const scrollLeft = itemLeft - (screenWidth / 2) + (itemWidth / 2);
          this.categoryScrollLeft = Math.max(0, scrollLeft);
        }
      }).exec();
      
      // 根据分类筛选服务
      if (categoryId === 0) {
        // 显示所有服务
        this.loadStatus = 'loadmore';
      } else if (categoryId === 5) {
        // 便民服务分类，导航到便民服务页面
        uni.navigateTo({
          url: '/pages/convenience/convenience'
        });
      } else {
        // 显示特定分类服务
        this.$u.toast(`已选择: ${this.categories[categoryId].name}`);
      }
    },
    
    // 切换排序方式
    changeSort(type) {
      this.sortType = type;
      
      // 根据排序方式重新排列服务列表
      if (type === 'sales') {
        this.serviceList.sort((a, b) => b.sales - a.sales);
      } else if (type === 'price') {
        this.serviceList.sort((a, b) => {
          const priceA = a.price || 0;
          const priceB = b.price || 0;
          return priceA - priceB;
        });
      }
    },
    
    // 导航到服务详情
    navigateToService(service) {
      if (service.path) {
        uni.navigateTo({
          url: service.path
        });
      } else {
        uni.showModal({
          title: service.title,
          content: service.desc,
          showCancel: false
        });
      }
    },
    
    // 预约服务
    bookService(service) {
      uni.showModal({
        title: '预约服务',
        content: `是否预约${service.title}？`,
        confirmText: '立即预约',
        success: (res) => {
          if (res.confirm) {
            this.$u.toast('预约成功，服务人员将尽快与您联系');
          }
        }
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
    
    // 加载更多
    loadMore() {
      this.loadStatus = 'loading';
      
      // 模拟加载更多数据
      setTimeout(() => {
        // 这里应该加载更多数据
        this.loadStatus = 'loadmore';
        
        // 模拟没有更多数据
        if (this.serviceList.length > 15) {
          this.hasMore = false;
          this.loadStatus = 'nomore';
        }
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

// 搜索栏
.search-section {
  margin-bottom: 20rpx;
}

// 服务分类
.service-categories {
  background-color: white;
  border-radius: 16rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  overflow: hidden;
  
  .category-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20rpx 30rpx 10rpx;
    border-bottom: 1px solid #f5f5f5;
    
    .category-title {
      font-size: 32rpx;
      font-weight: bold;
      color: #333;
    }
    
    .category-indicator {
      display: flex;
      align-items: center;
      background-color: #f8f8f8;
      padding: 8rpx 16rpx;
      border-radius: 20rpx;
      
      .indicator-text {
        font-size: 24rpx;
        color: #666;
        margin-right: 6rpx;
      }
    }
  }
  
  .category-scroll {
    white-space: nowrap;
    padding: 10rpx 0 20rpx;
  }
  
  .category-list {
    display: flex;
    padding: 0 15rpx;
    
    .category-item {
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-width: 120rpx;
      max-width: 160rpx;
      height: 140rpx;
      margin: 0 10rpx;
      padding: 16rpx 8rpx;
      border-radius: 16rpx;
      font-size: 24rpx;
      color: #666;
      background-color: #f8f8f8;
      transition: all 0.3s ease;
      position: relative;
      
      .category-icon {
        margin-bottom: 8rpx;
        width: 40rpx;
        height: 40rpx;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      
      .category-text {
        text-align: center;
        line-height: 1.2;
        word-break: break-all;
        overflow: hidden;
        text-overflow: ellipsis;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
      }
      
      .category-dot {
        position: absolute;
        bottom: 8rpx;
        width: 12rpx;
        height: 12rpx;
        border-radius: 50%;
        background-color: #fff;
      }
      
      &.active {
        background-color: #FF6B6B;
        color: white;
        transform: scale(1.05);
        box-shadow: 0 4rpx 12rpx rgba(255, 107, 107, 0.3);
      }
      
      &:active {
        transform: scale(0.98);
      }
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

// 推荐服务
.recommended-services {
  background-color: white;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  
  .service-grid {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    
    .service-card {
      width: 48%;
      margin-bottom: 20rpx;
      border-radius: 12rpx;
      overflow: hidden;
      background-color: #fff;
      box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.08);
      
      .service-image {
        width: 100%;
        height: 180rpx;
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
          overflow: hidden;
          text-overflow: ellipsis;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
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

// 服务列表
.service-list-section {
  background-color: white;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  
  .sort-filter {
    display: flex;
    
    .sort-item {
      margin-right: 30rpx;
      font-size: 28rpx;
      color: #666;
      
      &.active {
        color: #FF6B6B;
        font-weight: bold;
      }
    }
  }
  
  .service-list {
    .service-item {
      display: flex;
      padding: 20rpx 0;
      border-bottom: 1rpx solid #f0f0f0;
      
      &:last-child {
        border-bottom: none;
      }
      
      .item-image {
        width: 200rpx;
        height: 150rpx;
        border-radius: 12rpx;
        margin-right: 20rpx;
        flex-shrink: 0;
      }
      
      .item-content {
        flex: 1;
        display: flex;
        flex-direction: column;
        
        .item-title {
          font-size: 30rpx;
          font-weight: bold;
          color: #333;
          margin-bottom: 8rpx;
        }
        
        .item-desc {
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
        
        .item-info {
          display: flex;
          align-items: center;
          margin-bottom: 12rpx;
          
          .item-rating {
            display: flex;
            align-items: center;
            margin-right: 20rpx;
            
            .rating-text {
              font-size: 24rpx;
              color: #FF9800;
              margin-left: 6rpx;
            }
          }
          
          .item-sales {
            font-size: 24rpx;
            color: #999;
          }
        }
        
        .item-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          
          .item-price {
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
          
          .item-tag {
            display: inline-block;
            padding: 4rpx 12rpx;
            background-color: #E8F5E9;
            color: #4CAF50;
            border-radius: 8rpx;
            font-size: 24rpx;
          }
          
          .item-btn {
            padding: 8rpx 24rpx;
            background-color: #FF6B6B;
            color: white;
            border-radius: 30rpx;
            font-size: 26rpx;
          }
        }
      }
    }
  }
}

// 服务保障
.service-guarantee {
  background-color: white;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  
  .guarantee-list {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    
    .guarantee-item {
      display: flex;
      align-items: center;
      width: 48%;
      margin-bottom: 20rpx;
      
      .guarantee-icon {
        width: 60rpx;
        height: 60rpx;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-right: 16rpx;
      }
      
      .guarantee-text {
        font-size: 26rpx;
        color: #333;
      }
    }
  }
}

// 底部加载更多
.load-more {
  padding: 20rpx 0;
}
</style>