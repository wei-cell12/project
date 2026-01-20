<template>
  <view class="container">
    <u-navbar :title="pageTitle" :border="false" :background="navbarStyle" leftIconColor="#fff">
      <template #left>
        <view class="navbar-left" @click="navigateBack">
          <u-icon name="arrow-left" color="#fff" size="24"></u-icon>
        </view>
      </template>
    </u-navbar>
    
    <view class="web-view-container">
      <web-view :src="webUrl" @message="handleMessage" @load="onLoad" @error="onError"></web-view>
      <view class="loading-mask" v-if="isLoading">
        <u-loading text="加载中..." color="#FF6B6B"></u-loading>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      pageTitle: '',
      webUrl: '',
      isLoading: true,
      navbarStyle: {
        background: '#FF6B6B'
      }
    };
  },
  onLoad(options) {
    this.pageTitle = decodeURIComponent(options.title || '网页浏览');
    this.webUrl = decodeURIComponent(options.url || '');
    
    // 检查URL是否有效
    if (!this.webUrl || !this.isValidUrl(this.webUrl)) {
      this.isLoading = false;
      uni.showModal({
        title: '加载失败',
        content: '无效的网页链接',
        showCancel: false,
        confirmText: '确定',
        success: () => {
          uni.navigateBack();
        }
      });
    }
  },
  methods: {
    // 验证URL格式
    isValidUrl(url) {
      try {
        new URL(url);
        return true;
      } catch (e) {
        return false;
      }
    },
    // 返回上一页
    navigateBack() {
      uni.navigateBack();
    },
    
    // 处理网页加载完成
    onLoad() {
      this.isLoading = false;
    },
    
    // 处理网页加载错误
    onError() {
      this.isLoading = false;
      uni.showModal({
        title: '加载失败',
        content: '网页加载失败，请检查网络连接后重试',
        showCancel: false,
        confirmText: '确定',
        success: () => {
          uni.navigateBack();
        }
      });
    },
    
    // 处理来自网页的消息
    handleMessage(e) {
      console.log('收到网页消息:', e);
    }
  }
};
</script>

<style lang="scss">
.container {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.web-view-container {
  flex: 1;
  position: relative;
  overflow: hidden;
}

web-view {
  width: 100%;
  height: 100%;
}

.loading-mask {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(255, 255, 255, 0.9);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
}

.navbar-left {
  display: flex;
  align-items: center;
  padding-left: 20rpx;
}
</style>