<template>
  <view class="container">
    <u-navbar title="客服中心" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="service-content">
      <view class="quick-contact">
        <view class="contact-title">快速联系</view>
        <view class="contact-options">
          <view class="contact-option" @click="makePhoneCall('4008888888')">
            <view class="option-icon phone">
              <u-icon name="phone" color="#fff" size="40"></u-icon>
            </view>
            <text class="option-text">电话客服</text>
            <text class="option-desc">7×24小时</text>
          </view>
          
          <view class="contact-option" @click="openChat">
            <view class="option-icon chat">
              <u-icon name="chat" color="#fff" size="40"></u-icon>
            </view>
            <text class="option-text">在线客服</text>
            <text class="option-desc">即时回复</text>
          </view>
          
          <view class="contact-option" @click="openWechat">
            <view class="option-icon wechat">
              <u-icon name="weixin" color="#fff" size="40"></u-icon>
            </view>
            <text class="option-text">微信客服</text>
            <text class="option-desc">huozheme</text>
          </view>
        </view>
      </view>
      
      <view class="service-types">
        <view class="types-title">服务类型</view>
        <view class="types-list">
          <view class="type-item" @click="selectServiceType('consultation')">
            <view class="type-icon">
              <u-icon name="question-circle" color="#007AFF" size="36"></u-icon>
            </view>
            <view class="type-info">
              <text class="type-name">咨询服务</text>
              <text class="type-desc">产品使用、功能介绍等</text>
            </view>
          </view>
          
          <view class="type-item" @click="selectServiceType('technical')">
            <view class="type-icon">
              <u-icon name="setting" color="#4CAF50" size="36"></u-icon>
            </view>
            <view class="type-info">
              <text class="type-name">技术支持</text>
              <text class="type-desc">故障处理、系统问题等</text>
            </view>
          </view>
          
          <view class="type-item" @click="selectServiceType('complaint')">
            <view class="type-icon">
              <u-icon name="warning" color="#FF9500" size="36"></u-icon>
            </view>
            <view class="type-info">
              <text class="type-name">投诉建议</text>
              <text class="type-desc">服务投诉、改进建议等</text>
            </view>
          </view>
          
          <view class="type-item" @click="selectServiceType('business')">
            <view class="type-icon">
              <u-icon name="bag" color="#9C27B0" size="36"></u-icon>
            </view>
            <view class="type-info">
              <text class="type-name">商务合作</text>
              <text class="type-desc">合作洽谈、商家入驻等</text>
            </view>
          </view>
        </view>
      </view>
      
      <view class="common-questions">
        <view class="questions-title">常见问题</view>
        <u-collapse>
          <u-collapse-item title="如何下单服务？" :open="true">
            <view class="question-content">
              您可以通过首页的服务入口或生活服务页面选择您需要的服务类型，然后填写相关信息并提交订单。您也可以直接拨打客服热线，由客服人员为您下单。
            </view>
          </u-collapse-item>
          
          <u-collapse-item title="如何支付费用？">
            <view class="question-content">
              目前支持微信支付、支付宝支付等多种支付方式。您也可以选择子女代付功能，由您的子女为您支付服务费用。
            </view>
          </u-collapse-item>
          
          <u-collapse-item title="服务不满意怎么办？">
            <view class="question-content">
              如果您对服务不满意，可以在订单完成后进行评价，或直接联系客服进行投诉。我们会根据您的反馈进行处理，并尽力解决问题。
            </view>
          </u-collapse-item>
          
          <u-collapse-item title="如何取消订单？">
            <view class="question-content">
              在服务开始前，您可以在订单页面取消订单。如果服务已经开始，建议您先与服务人员沟通，或联系客服协助处理。
            </view>
          </u-collapse-item>
        </u-collapse>
      </view>
      
      <view class="service-time">
        <view class="time-title">服务时间</view>
        <view class="time-content">
          <view class="time-item">
            <u-icon name="clock" color="#007AFF" size="32"></u-icon>
            <text class="time-text">电话客服：7×24小时</text>
          </view>
          <view class="time-item">
            <u-icon name="clock" color="#007AFF" size="32"></u-icon>
            <text class="time-text">在线客服：8:00-22:00</text>
          </view>
          <view class="time-item">
            <u-icon name="clock" color="#007AFF" size="32"></u-icon>
            <text class="time-text">上门服务：8:00-20:00</text>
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
      navbarStyle: {
        background: 'linear-gradient(to right, #4A90E2, #7B68EE)'
      }
    };
  },
  methods: {
    makePhoneCall(phoneNumber) {
      uni.makePhoneCall({
        phoneNumber: phoneNumber
      });
    },
    openChat() {
      uni.navigateTo({
        url: '/pages/user/online-chat'
      });
    },
    openWechat() {
      // 复制微信号
      uni.setClipboardData({
        data: 'huozheme',
        success: () => {
          uni.showToast({
            title: '微信号已复制',
            icon: 'success'
          });
        }
      });
    },
    selectServiceType(type) {
      uni.navigateTo({
        url: `/pages/user/service-form?type=${type}`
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

.service-content {
  padding: 20rpx;
}

.quick-contact {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.contact-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 30rpx;
}

.contact-options {
  display: flex;
  justify-content: space-between;
}

.contact-option {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 30%;
}

.option-icon {
  width: 100rpx;
  height: 100rpx;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 16rpx;
  
  &.phone {
    background-color: #007AFF;
  }
  
  &.chat {
    background-color: #4CAF50;
  }
  
  &.wechat {
    background-color: #09BB07;
  }
}

.option-text {
  font-size: 28rpx;
  color: #333;
  margin-bottom: 8rpx;
}

.option-desc {
  font-size: 24rpx;
  color: #999;
}

.service-types {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.types-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 30rpx;
}

.types-list {
  .type-item {
    display: flex;
    align-items: center;
    padding: 20rpx 0;
    border-bottom: 1px solid #f0f0f0;
    
    &:last-child {
      border-bottom: none;
    }
  }
}

.type-icon {
  margin-right: 20rpx;
}

.type-info {
  flex: 1;
}

.type-name {
  font-size: 30rpx;
  color: #333;
  display: block;
  margin-bottom: 8rpx;
}

.type-desc {
  font-size: 26rpx;
  color: #999;
}

.common-questions {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.questions-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 30rpx;
}

.question-content {
  font-size: 28rpx;
  color: #666;
  line-height: 1.6;
  padding: 10rpx 0;
}

.service-time {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
}

.time-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 30rpx;
}

.time-content {
  .time-item {
    display: flex;
    align-items: center;
    margin-bottom: 16rpx;
    
    &:last-child {
      margin-bottom: 0;
    }
  }
}

.time-text {
  margin-left: 16rpx;
  font-size: 28rpx;
  color: #333;
}
</style>