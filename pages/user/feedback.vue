<template>
  <view class="container">
    <u-navbar title="意见反馈" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="feedback-content">
      <view class="feedback-type">
        <view class="type-title">反馈类型</view>
        <u-radio-group v-model="feedbackType" direction="row" wrap>
          <u-radio 
            v-for="(item, index) in typeOptions" 
            :key="index" 
            :name="item.value"
            active-color="#007AFF"
            :custom-style="{marginRight: '20rpx', marginBottom: '20rpx'}"
          >
            {{ item.label }}
          </u-radio>
        </u-radio-group>
      </view>
      
      <view class="feedback-form">
        <view class="form-item">
          <view class="form-label">反馈内容</view>
          <u-input 
            v-model="content" 
            type="textarea" 
            placeholder="请详细描述您遇到的问题或建议，我们会尽快处理"
            :auto-height="true"
            :maxlength="500"
          />
          <view class="char-count">{{ content.length }}/500</view>
        </view>
        
        <view class="form-item">
          <view class="form-label">相关截图（可选）</view>
          <u-upload 
            :file-list="fileList" 
            @afterRead="afterRead"
            @delete="deletePic"
            name="1"
            multiple
            :maxCount="4"
            :maxSize="5 * 1024 * 1024"
            previewFullImage
            :deletable="true"
          ></u-upload>
        </view>
        
        <view class="form-item">
          <view class="form-label">联系方式（选填）</view>
          <u-input 
            v-model="contact" 
            placeholder="请输入您的手机号或邮箱，方便我们联系您"
          />
        </view>
      </view>
      
      <view class="feedback-history">
        <view class="history-title" @click="viewHistory">
          <text>历史反馈</text>
          <u-icon name="arrow-right" color="#999" size="28"></u-icon>
        </view>
      </view>
      
      <view class="submit-btn">
        <u-button 
          type="primary" 
          @click="submitFeedback" 
          :disabled="!canSubmit"
          :custom-style="buttonStyle"
        >
          提交反馈
        </u-button>
      </view>
      
      <view class="tips-section">
        <view class="tips-title">
          <u-icon name="info-circle" color="#007AFF" size="32"></u-icon>
          <text>温馨提示</text>
        </view>
        <view class="tips-content">
          <text>1. 我们会在收到反馈后尽快处理，并通过应用内消息或您提供的联系方式回复您。</text>
          <text>2. 对于紧急问题，建议您直接拨打客服热线：400-888-8888</text>
          <text>3. 您的反馈对我们非常重要，感谢您的支持！</text>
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
      },
      buttonStyle: {
        background: 'linear-gradient(to right, #4A90E2, #7B68EE)',
        borderRadius: '50rpx',
        height: '88rpx',
        fontSize: '32rpx'
      },
      feedbackType: 'bug',
      typeOptions: [
        { label: '功能异常', value: 'bug' },
        { label: '功能建议', value: 'suggestion' },
        { label: '界面问题', value: 'ui' },
        { label: '服务投诉', value: 'complaint' },
        { label: '其他', value: 'other' }
      ],
      content: '',
      fileList: [],
      contact: ''
    };
  },
  computed: {
    canSubmit() {
      return this.content.trim().length > 0;
    }
  },
  methods: {
    afterRead(event) {
      const { file } = event;
      this.fileList.push({
        url: file.path,
        status: 'uploading',
        message: '上传中'
      });
      
      // 模拟上传
      setTimeout(() => {
        const index = this.fileList.findIndex(item => item.url === file.path);
        if (index !== -1) {
          this.fileList[index].status = 'success';
          this.fileList[index].message = '';
        }
      }, 1000);
    },
    deletePic(event) {
      this.fileList.splice(event.index, 1);
    },
    submitFeedback() {
      if (!this.canSubmit) return;
      
      uni.showLoading({
        title: '提交中...'
      });
      
      // 模拟提交
      setTimeout(() => {
        uni.hideLoading();
        uni.showToast({
          title: '提交成功',
          icon: 'success'
        });
        
        // 重置表单
        this.content = '';
        this.fileList = [];
        this.contact = '';
        
        // 返回上一页
        setTimeout(() => {
          uni.navigateBack();
        }, 1500);
      }, 1500);
    },
    viewHistory() {
      uni.navigateTo({
        url: '/pages/user/feedback-history'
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

.feedback-content {
  padding: 20rpx;
}

.feedback-type {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.type-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 20rpx;
}

.feedback-form {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.form-item {
  margin-bottom: 30rpx;
  
  &:last-child {
    margin-bottom: 0;
  }
}

.form-label {
  font-size: 30rpx;
  color: #333;
  margin-bottom: 16rpx;
}

.char-count {
  text-align: right;
  font-size: 24rpx;
  color: #999;
  margin-top: 8rpx;
}

.feedback-history {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.history-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 30rpx;
  color: #333;
}

.submit-btn {
  margin-bottom: 20rpx;
}

.tips-section {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
}

.tips-title {
  display: flex;
  align-items: center;
  margin-bottom: 20rpx;
  
  text {
    margin-left: 10rpx;
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
  }
}

.tips-content {
  text {
    display: block;
    font-size: 28rpx;
    color: #666;
    line-height: 1.6;
    margin-bottom: 10rpx;
    
    &:last-child {
      margin-bottom: 0;
    }
  }
}
</style>