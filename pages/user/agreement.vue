<template>
  <view class="container">
    <u-navbar title="用户协议" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="agreement-content">
      <view class="update-time">更新时间：2024年1月1日</view>
      
      <view class="agreement-section">
        <view class="section-title">1. 引言</view>
        <view class="section-content">
          <text>欢迎使用"活着么"老年人服务平台（以下简称"本平台"）。本用户协议（以下简称"本协议"）是您与本平台之间关于使用本平台服务的法律协议。请您仔细阅读本协议的全部内容，特别是免除或者限制责任的条款。</text>
        </view>
      </view>
      
      <view class="agreement-section">
        <view class="section-title">2. 服务说明</view>
        <view class="section-content">
          <text>2.1 本平台是一个专为老年人提供服务的综合性平台，包括健康管理、生活照料、安全保障、情感陪伴、权益保障等服务。</text>
          <text>2.2 本平台服务对象主要为50岁以上的老年人群体，同时也欢迎其家属使用相关功能。</text>
          <text>2.3 本平台提供的服务包括但不限于：</text>
          <text class="sub-item">• 健康管理：用药提醒、健康监测、健康档案、问诊服务等</text>
          <text class="sub-item">• 生活照料：家政服务、助餐服务、助浴助行、生活代办等</text>
          <text class="sub-item">• 安全保障：紧急救援、居家安全监测、防诈骗服务等</text>
          <text class="sub-item">• 情感陪伴：线上陪伴、老年大学、文体活动等</text>
          <text class="sub-item">• 权益保障：法律咨询、政策解读等</text>
        </view>
      </view>
      
      <view class="agreement-section">
        <view class="section-title">3. 用户注册与账户</view>
        <view class="section-content">
          <text>3.1 您在使用本平台服务前，需要注册一个账户。注册时，您应当提供真实、准确、完整的个人信息。</text>
          <text>3.2 您有责任维护账户和密码的保密性，并对您账户下的所有活动承担责任。</text>
          <text>3.3 如发现他人未经授权使用您的账户，您应立即通知本平台。</text>
          <text>3.4 本平台保留根据法律法规或本协议规定暂停或终止向您提供服务的权利。</text>
        </view>
      </view>
      
      <view class="agreement-section">
        <view class="section-title">4. 用户行为规范</view>
        <view class="section-content">
          <text>4.1 您同意不会利用本平台进行任何违法或不正当的活动。</text>
          <text>4.2 您不得干扰或破坏本平台的服务或与本平台连接的服务器和网络。</text>
          <text>4.3 您应尊重其他用户，不得发布任何侮辱、诽谤、歧视、威胁他人的内容。</text>
          <text>4.4 您不得利用本平台传播虚假信息、垃圾信息或有害信息。</text>
        </view>
      </view>
      
      <view class="agreement-section">
        <view class="section-title">5. 知识产权</view>
        <view class="section-content">
          <text>5.1 本平台的所有内容，包括但不限于文字、图片、音频、视频、软件、程序、版面设计等均为本平台或第三方所有。</text>
          <text>5.2 未经本平台事先书面同意，您不得以任何方式使用、复制、修改、传播上述内容。</text>
          <text>5.3 您在使用本平台服务时产生的内容，您仍拥有知识产权，但您同意授权本平台在全球范围内、免费、非独家、可转让地使用。</text>
        </view>
      </view>
      
      <view class="agreement-section">
        <view class="section-title">6. 免责声明</view>
        <view class="section-content">
          <text>6.1 本平台仅提供信息展示和中介服务，不直接提供具体服务。对于第三方提供的服务质量，本平台不承担责任。</text>
          <text>6.2 本平台不对服务内容的准确性、完整性、可靠性做任何明示或暗示的保证。</text>
          <text>6.3 因不可抗力、网络故障、系统维护等原因导致的服务中断或数据丢失，本平台不承担责任。</text>
          <text>6.4 您使用本平台服务所产生的任何直接或间接损失，本平台不承担责任，法律另有规定的除外。</text>
        </view>
      </view>
      
      <view class="agreement-section">
        <view class="section-title">7. 隐私保护</view>
        <view class="section-content">
          <text>7.1 本平台重视您的隐私保护，关于个人信息收集、使用、存储等详细内容，请参阅《隐私政策》。</text>
          <text>7.2 本平台将采取合理的安全措施保护您的个人信息，但无法保证绝对安全。</text>
          <text>7.3 在法律要求或为保护本平台及他人合法权益的情况下，本平台可能会披露您的个人信息。</text>
        </view>
      </view>
      
      <view class="agreement-section">
        <view class="section-title">8. 协议变更</view>
        <view class="section-content">
          <text>8.1 本平台有权根据需要修改本协议，修改后的协议将在平台上公布。</text>
          <text>8.2 如果您不同意修改后的协议，请停止使用本平台服务。继续使用即表示您接受修改后的协议。</text>
        </view>
      </view>
      
      <view class="agreement-section">
        <view class="section-title">9. 争议解决</view>
        <view class="section-content">
          <text>9.1 本协议的解释、效力及纠纷解决均适用中华人民共和国法律。</text>
          <text>9.2 因本协议引起的任何争议，双方应友好协商解决；协商不成的，任何一方均可向本平台所在地人民法院提起诉讼。</text>
        </view>
      </view>
      
      <view class="agreement-section">
        <view class="section-title">10. 其他</view>
        <view class="section-content">
          <text>10.1 本协议自您同意之日起生效。</text>
          <text>10.2 如本协议中的任何条款被认定为无效或不可执行，不影响其他条款的效力。</text>
          <text>10.3 本协议的标题仅为方便阅读而设，不影响本协议任何条款的解释。</text>
        </view>
      </view>
      
      <view class="contact-info">
        <view class="contact-title">联系我们</view>
        <text>客服电话：400-888-8888</text>
        <text>电子邮箱：service@huozheme.com</text>
        <text>公司地址：北京市朝阳区建国路88号</text>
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

.agreement-content {
  padding: 40rpx 60rpx;
}

.update-time {
  font-size: 26rpx;
  color: #999;
  text-align: right;
  margin-bottom: 40rpx;
}

.agreement-section {
  background-color: #fff;
  border-radius: 16rpx;
  padding: 40rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.section-title {
  font-size: 32rpx;
  color: #333;
  font-weight: bold;
  margin-bottom: 20rpx;
}

.section-content {
  text {
    display: block;
    font-size: 30rpx;
    color: #666;
    line-height: 1.8;
    margin-bottom: 16rpx;
  }
  
  .sub-item {
    display: block;
    font-size: 28rpx;
    color: #666;
    line-height: 1.8;
    margin-bottom: 12rpx;
    padding-left: 20rpx;
  }
}

.contact-info {
  background-color: #fff;
  border-radius: 16rpx;
  padding: 40rpx;
  margin-top: 30rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.contact-title {
  font-size: 32rpx;
  color: #333;
  font-weight: bold;
  margin-bottom: 20rpx;
}

.contact-info text {
  display: block;
  font-size: 28rpx;
  color: #666;
  line-height: 1.8;
  margin-bottom: 12rpx;
}
</style>