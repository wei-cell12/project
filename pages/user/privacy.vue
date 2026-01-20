<template>
  <view class="container">
    <u-navbar title="隐私政策" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="privacy-content">
      <view class="update-time">更新时间：2024年1月1日</view>
      
      <view class="privacy-section">
        <view class="section-title">1. 引言</view>
        <view class="section-content">
          <text>活着么（以下简称"我们"）非常重视用户的隐私保护。本隐私政策将详细说明我们如何收集、使用、存储和保护您的个人信息。使用我们的应用即表示您同意本政策中描述的做法。</text>
        </view>
      </view>
      
      <view class="privacy-section">
        <view class="section-title">2. 信息收集</view>
        <view class="section-content">
          <text>我们可能收集以下类型的信息：</text>
          <text class="sub-title">2.1 个人身份信息</text>
          <text>包括但不限于您的姓名、性别、年龄、身份证号码、联系电话、家庭住址等。</text>
          <text class="sub-title">2.2 健康信息</text>
          <text>包括您的健康状况、用药记录、体检报告、健康监测数据等。</text>
          <text class="sub-title">2.3 使用信息</text>
          <text>包括您使用我们应用的行为数据、设备信息、位置信息等。</text>
        </view>
      </view>
      
      <view class="privacy-section">
        <view class="section-title">3. 信息使用</view>
        <view class="section-content">
          <text>我们使用您的个人信息主要用于：</text>
          <text class="sub-title">3.1 提供服务</text>
          <text>为您提供健康管理、生活服务、安全保障等核心功能。</text>
          <text class="sub-title">3.2 个性化体验</text>
          <text>根据您的需求提供个性化的服务推荐和内容展示。</text>
          <text class="sub-title">3.3 安全保障</text>
          <text>保障您的账户安全，防止欺诈行为，确保服务质量。</text>
          <text class="sub-title">3.4 法律合规</text>
          <text>遵守相关法律法规，履行法定义务。</text>
        </view>
      </view>
      
      <view class="privacy-section">
        <view class="section-title">4. 信息共享</view>
        <view class="section-content">
          <text>我们不会向第三方出售、交易或转让您的个人信息，除非：</text>
          <text class="sub-title">4.1 获得您的明确同意</text>
          <text>在获得您明确同意的情况下，我们可能与第三方共享您的信息。</text>
          <text class="sub-title">4.2 服务提供商</text>
          <text>我们可能与提供技术支持、客户服务等服务的第三方服务提供商共享必要的信息。</text>
          <text class="sub-title">4.3 法律要求</text>
          <text>根据法律法规、政府要求或司法机关的合法要求，我们可能需要披露您的信息。</text>
        </view>
      </view>
      
      <view class="privacy-section">
        <view class="section-title">5. 信息安全</view>
        <view class="section-content">
          <text>我们采取合理的技术和组织措施来保护您的个人信息安全：</text>
          <text class="sub-title">5.1 数据加密</text>
          <text>对敏感信息进行加密存储和传输。</text>
          <text class="sub-title">5.2 访问控制</text>
          <text>严格限制对个人信息的访问权限。</text>
          <text class="sub-title">5.3 安全审计</text>
          <text>定期进行安全审计和风险评估。</text>
        </view>
      </view>
      
      <view class="privacy-section">
        <view class="section-title">6. 您的权利</view>
        <view class="section-content">
          <text>您对自己的个人信息享有以下权利：</text>
          <text class="sub-title">6.1 访问权</text>
          <text>您有权访问您的个人信息。</text>
          <text class="sub-title">6.2 更正权</text>
          <text>您有权更正不准确的个人信息。</text>
          <text class="sub-title">6.3 删除权</text>
          <text>在特定情况下，您有权要求删除您的个人信息。</text>
          <text class="sub-title">6.4 撤回同意</text>
          <text>您有权随时撤回对个人信息处理的同意。</text>
        </view>
      </view>
      
      <view class="privacy-section">
        <view class="section-title">7. 联系我们</view>
        <view class="section-content">
          <text>如果您对本隐私政策有任何疑问或建议，请通过以下方式联系我们：</text>
          <text>邮箱：privacy@huozheme.com</text>
          <text>电话：400-888-8888</text>
          <text>地址：北京市朝阳区某某大厦</text>
        </view>
      </view>
      
      <view class="privacy-section">
        <view class="section-title">8. 政策更新</view>
        <view class="section-content">
          <text>我们可能会不时更新本隐私政策。更新后的政策将在应用内公布，并自公布之日起生效。建议您定期查看本政策以了解最新信息。</text>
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
  }
};
</script>

<style lang="scss" scoped>
.container {
  background-color: #f5f5f5;
  min-height: 100vh;
}

.privacy-content {
  padding: 20rpx;
}

.update-time {
  font-size: 26rpx;
  color: #999;
  text-align: center;
  margin-bottom: 20rpx;
}

.privacy-section {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 20rpx;
}

.section-content {
  text {
    display: block;
    font-size: 28rpx;
    color: #666;
    line-height: 1.6;
    margin-bottom: 16rpx;
    
    &:last-child {
      margin-bottom: 0;
    }
  }
}

.sub-title {
  font-weight: bold;
  color: #333 !important;
  margin-top: 20rpx;
  margin-bottom: 10rpx !important;
}
</style>