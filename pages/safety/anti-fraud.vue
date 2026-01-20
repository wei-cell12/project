<template>
  <view class="container">
    <!-- 页面标题 -->
    <view class="page-header">
      <view class="header-title">防诈骗服务</view>
      <view class="header-desc">识别诈骗陷阱，守护您的财产安全</view>
    </view>
    
    <!-- 诈骗预警 -->
    <view class="alert-section">
      <view class="alert-header">
        <u-icon name="warning" color="#F44336" size="24"></u-icon>
        <text class="alert-title">诈骗预警</text>
      </view>
      <view class="alert-content">
        <text class="alert-text">{{ latestAlert.content }}</text>
        <text class="alert-time">{{ latestAlert.time }}</text>
      </view>
    </view>
    
    <!-- 诈骗类型 -->
    <view class="section-title">
      <u-icon name="grid" color="#FF6B6B" size="20"></u-icon>
      <text class="title-text">常见诈骗类型</text>
    </view>
    
    <view class="fraud-types">
      <view 
        class="type-card" 
        v-for="(type, index) in fraudTypes" 
        :key="index"
        @click="viewFraudType(type)"
      >
        <view class="type-icon">
          <u-icon :name="type.icon" :color="type.color" size="32"></u-icon>
        </view>
        <view class="type-name">{{ type.name }}</view>
      </view>
    </view>
    
    <!-- 诈骗案例 -->
    <view class="section-title">
      <u-icon name="file-text" color="#FF6B6B" size="20"></u-icon>
      <text class="title-text">诈骗案例</text>
    </view>
    
    <view class="case-list">
      <view 
        class="case-card" 
        v-for="(caseItem, index) in fraudCases" 
        :key="index"
        @click="viewCaseDetail(caseItem)"
      >
        <view class="case-header">
          <view class="case-type" :class="caseItem.typeClass">
            {{ caseItem.type }}
          </view>
          <view class="case-time">{{ caseItem.time }}</view>
        </view>
        <view class="case-title">{{ caseItem.title }}</view>
        <view class="case-summary">{{ caseItem.summary }}</view>
        <view class="case-footer">
          <view class="case-status" :class="caseItem.status">
            {{ caseItem.statusText }}
          </view>
          <view class="case-actions">
            <u-button type="primary" size="mini" @click.stop="shareCase(caseItem)">
              分享
            </u-button>
          </view>
        </view>
      </view>
    </view>
    
    <!-- 防诈骗知识 -->
    <view class="section-title">
      <u-icon name="book" color="#FF6B6B" size="20"></u-icon>
      <text class="title-text">防诈骗知识</text>
    </view>
    
    <view class="knowledge-list">
      <view 
        class="knowledge-card" 
        v-for="(knowledge, index) in antiFraudKnowledge" 
        :key="index"
        @click="viewKnowledge(knowledge)"
      >
        <view class="knowledge-icon">
          <u-icon :name="knowledge.icon" color="#FF6B6B" size="32"></u-icon>
        </view>
        <view class="knowledge-content">
          <view class="knowledge-title">{{ knowledge.title }}</view>
          <view class="knowledge-desc">{{ knowledge.desc }}</view>
        </view>
        <view class="knowledge-arrow">
          <u-icon name="arrow-right" color="#999" size="20"></u-icon>
        </view>
      </view>
    </view>
    
    <!-- 诈骗举报 -->
    <view class="report-section">
      <view class="section-title">
        <u-icon name="edit-pen" color="#FF6B6B" size="20"></u-icon>
        <text class="title-text">诈骗举报</text>
      </view>
      
      <view class="report-form">
        <!-- 诈骗类型 -->
        <view class="form-item">
          <view class="form-label">诈骗类型</view>
          <u-picker 
            v-model="reportForm.typeIndex" 
            :range="fraudTypes" 
            range-key="name"
            @change="onTypeChange"
          >
            <view class="picker-content">
              {{ reportForm.typeName || '请选择诈骗类型' }}
              <u-icon name="arrow-down" color="#999" size="16"></u-icon>
            </view>
          </u-picker>
        </view>
        
        <!-- 诈骗方式 -->
        <view class="form-item">
          <view class="form-label">诈骗方式</view>
          <u-radio-group v-model="reportForm.method" direction="row">
            <u-radio 
              v-for="(item, index) in fraudMethods" 
              :key="index"
              :name="item.value"
              :label="item.label"
              active-color="#FF6B6B"
            ></u-radio>
          </u-radio-group>
        </view>
        
        <!-- 详细描述 -->
        <view class="form-item">
          <view class="form-label">详细描述</view>
          <u-textarea 
            v-model="reportForm.description" 
            placeholder="请详细描述诈骗情况，包括时间、地点、方式等"
            :custom-style="textareaStyle"
          ></u-textarea>
        </view>
        
        <!-- 联系方式 -->
        <view class="form-item">
          <view class="form-label">联系方式（选填）</view>
          <u-input 
            v-model="reportForm.contact" 
            placeholder="请输入您的联系方式"
          ></u-input>
        </view>
        
        <!-- 提交按钮 -->
        <view class="form-submit">
          <u-button type="primary" size="large" @click="submitReport">
            <u-icon name="checkmark" color="#fff" size="20"></u-icon>
            提交举报
          </u-button>
        </view>
      </view>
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
        <text>{{ isRecording ? '正在录音...' : '语音举报' }}</text>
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
      latestAlert: {
        content: '近期发现有不法分子冒充社保局工作人员，以"社保卡异常"为由，诱导老年人转账。请勿轻信陌生来电，社保局不会通过电话要求转账。',
        time: '2023-10-20 10:30'
      },
      fraudTypes: [
        { id: 1, name: '冒充公检法', icon: 'account', color: '#F44336' },
        { id: 2, name: '保健品诈骗', icon: 'heart', color: '#FF9800' },
        { id: 3, name: '投资理财', icon: 'wallet', color: '#4CAF50' },
        { id: 4, name: '中奖诈骗', icon: 'gift', color: '#2196F3' },
        { id: 5, name: '冒充亲友', icon: 'people', color: '#9C27B0' },
        { id: 6, name: '电信诈骗', icon: 'phone', color: '#607D8B' }
      ],
      fraudCases: [
        {
          id: 1,
          type: '冒充公检法',
          typeClass: 'type-1',
          title: '冒充公安人员要求转账',
          summary: '不法分子冒充公安人员，谎称老人涉嫌洗钱，要求将资金转入"安全账户"',
          time: '2023-10-18',
          status: 'verified',
          statusText: '已核实'
        },
        {
          id: 2,
          type: '保健品诈骗',
          typeClass: 'type-2',
          title: '免费体检推销高价保健品',
          summary: '以免费体检为名，夸大老人健康状况，推销价格虚高的保健品',
          time: '2023-10-15',
          status: 'verified',
          statusText: '已核实'
        },
        {
          id: 3,
          type: '投资理财',
          typeClass: 'type-3',
          title: '高收益理财产品诈骗',
          summary: '承诺高额回报，诱导老人投资虚假理财产品，最终血本无归',
          time: '2023-10-12',
          status: 'verified',
          statusText: '已核实'
        },
        {
          id: 4,
          type: '中奖诈骗',
          typeClass: 'type-4',
          title: '中奖需先交手续费',
          summary: '谎称老人中奖，但需先缴纳手续费或税费才能领取奖品',
          time: '2023-10-10',
          status: 'verified',
          statusText: '已核实'
        }
      ],
      antiFraudKnowledge: [
        {
          id: 1,
          title: '如何识别诈骗电话',
          desc: '了解常见诈骗电话特征，提高警惕',
          icon: 'phone'
        },
        {
          id: 2,
          title: '防范保健品诈骗',
          desc: '理性对待保健品推销，不轻信夸大宣传',
          icon: 'heart'
        },
        {
          id: 3,
          title: '投资理财安全指南',
          desc: '学习投资理财知识，避免高收益陷阱',
          icon: 'wallet'
        },
        {
          id: 4,
          title: '个人信息保护',
          desc: '保护个人信息，防止泄露给不法分子',
          icon: 'lock'
        }
      ],
      reportForm: {
        typeIndex: 0,
        typeName: '',
        method: 'phone',
        description: '',
        contact: ''
      },
      fraudMethods: [
        { label: '电话', value: 'phone' },
        { label: '短信', value: 'sms' },
        { label: '网络', value: 'internet' },
        { label: '上门', value: 'visit' }
      ],
      textareaStyle: {
        fontSize: '32rpx',
        padding: '20rpx',
        borderRadius: '16rpx',
        backgroundColor: '#f8f8f8',
        minHeight: '120rpx'
      }
    };
  },
  onLoad() {
    // 语音播报页面标题
    voiceHelper.speak('防诈骗服务页面，帮助您识别和防范诈骗');
  },
  methods: {
    // 查看诈骗类型
    viewFraudType(type) {
      // 语音播报类型信息
      voiceHelper.speak(`${type.name}，点击查看详情`);
      
      // 跳转到类型详情页
      uni.navigateTo({
        url: `/pages/safety/fraud-type?id=${type.id}&name=${type.name}`
      });
    },
    
    // 查看案例详情
    viewCaseDetail(caseItem) {
      // 语音播报案例信息
      voiceHelper.speak(`${caseItem.title}，${caseItem.summary}`);
      
      // 跳转到案例详情页
      uni.navigateTo({
        url: `/pages/safety/fraud-case?id=${caseItem.id}`
      });
    },
    
    // 分享案例
    shareCase(caseItem) {
      uni.showActionSheet({
        itemList: ['分享给微信好友', '分享到朋友圈', '分享给子女'],
        success: (res) => {
          let shareTarget = '';
          switch(res.tapIndex) {
            case 0:
              shareTarget = '微信好友';
              break;
            case 1:
              shareTarget = '朋友圈';
              break;
            case 2:
              shareTarget = '子女';
              break;
          }
          
          uni.showToast({
            title: `已分享到${shareTarget}`,
            icon: 'success'
          });
          
          // 语音播报
          voiceHelper.speak(`案例已分享到${shareTarget}`);
        }
      });
    },
    
    // 查看防诈骗知识
    viewKnowledge(knowledge) {
      // 语音播报知识标题
      voiceHelper.speak(knowledge.title);
      
      // 跳转到知识详情页
      uni.navigateTo({
        url: `/pages/safety/anti-fraud-knowledge?id=${knowledge.id}`
      });
    },
    
    // 诈骗类型选择变化
    onTypeChange(e) {
      const index = e.detail.value;
      this.reportForm.typeIndex = index;
      this.reportForm.typeName = this.fraudTypes[index].name;
      
      // 语音播报选择的类型
      voiceHelper.speak(`已选择${this.reportForm.typeName}`);
    },
    
    // 提交举报
    submitReport() {
      // 表单验证
      if (!this.reportForm.typeName) {
        uni.showToast({
          title: '请选择诈骗类型',
          icon: 'none'
        });
        return;
      }
      
      if (!this.reportForm.description) {
        uni.showToast({
          title: '请输入详细描述',
          icon: 'none'
        });
        return;
      }
      
      // 显示加载
      uni.showLoading({
        title: '提交中...'
      });
      
      // 模拟提交过程
      setTimeout(() => {
        uni.hideLoading();
        
        // 显示成功提示
        uni.showToast({
          title: '举报成功',
          icon: 'success'
        });
        
        // 语音播报
        voiceHelper.speak('举报已提交，我们会尽快处理');
        
        // 重置表单
        this.resetReportForm();
      }, 2000);
    },
    
    // 重置举报表单
    resetReportForm() {
      this.reportForm = {
        typeIndex: 0,
        typeName: '',
        method: 'phone',
        description: '',
        contact: ''
      };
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
      if (text.includes('举报') || text.includes('诈骗')) {
        // 自动填充举报表单
        if (text.includes('电话')) {
          this.reportForm.method = 'phone';
          voiceHelper.speak('已选择电话诈骗举报');
        } else if (text.includes('短信')) {
          this.reportForm.method = 'sms';
          voiceHelper.speak('已选择短信诈骗举报');
        } else if (text.includes('网络')) {
          this.reportForm.method = 'internet';
          voiceHelper.speak('已选择网络诈骗举报');
        } else if (text.includes('上门')) {
          this.reportForm.method = 'visit';
          voiceHelper.speak('已选择上门诈骗举报');
        } else {
          voiceHelper.speak('请描述您遇到的诈骗情况');
        }
      } else if (text.includes('案例') || text.includes('新闻')) {
        voiceHelper.speak('近期诈骗案例：冒充公安人员要求转账，请勿轻信陌生来电');
      } else if (text.includes('防范') || text.includes('知识')) {
        voiceHelper.speak('防范诈骗要点：不轻信陌生来电，不透露个人信息，不转账给陌生人');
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

.alert-section {
  background-color: #FFEBEE;
  border-radius: 16rpx;
  padding: 20rpx;
  margin-bottom: 30rpx;
  border-left: 8rpx solid #F44336;
  
  .alert-header {
    display: flex;
    align-items: center;
    margin-bottom: 15rpx;
    
    .alert-title {
      font-size: 32rpx;
      font-weight: bold;
      color: #F44336;
      margin-left: 10rpx;
    }
  }
  
  .alert-content {
    .alert-text {
      font-size: 28rpx;
      color: #333;
      line-height: 1.5;
      margin-bottom: 10rpx;
    }
    
    .alert-time {
      font-size: 24rpx;
      color: #999;
      text-align: right;
    }
  }
}

.section-title {
  display: flex;
  align-items: center;
  margin-bottom: 20rpx;
  
  .title-text {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
    margin-left: 10rpx;
  }
}

.fraud-types {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  margin-bottom: 30rpx;
  
  .type-card {
    width: 30%;
    background-color: #fff;
    border-radius: 16rpx;
    padding: 20rpx 10rpx;
    margin-bottom: 15rpx;
    display: flex;
    flex-direction: column;
    align-items: center;
    box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
    
    .type-icon {
      margin-bottom: 10rpx;
    }
    
    .type-name {
      font-size: 24rpx;
      color: #333;
      text-align: center;
    }
  }
}

.case-list {
  margin-bottom: 30rpx;
  
  .case-card {
    background-color: #fff;
    border-radius: 16rpx;
    padding: 20rpx;
    margin-bottom: 15rpx;
    box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
    
    .case-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 15rpx;
      
      .case-type {
        font-size: 24rpx;
        padding: 6rpx 16rpx;
        border-radius: 20rpx;
        color: #fff;
        
        &.type-1 {
          background-color: #F44336;
        }
        
        &.type-2 {
          background-color: #FF9800;
        }
        
        &.type-3 {
          background-color: #4CAF50;
        }
        
        &.type-4 {
          background-color: #2196F3;
        }
      }
      
      .case-time {
        font-size: 24rpx;
        color: #999;
      }
    }
    
    .case-title {
      font-size: 32rpx;
      font-weight: bold;
      color: #333;
      margin-bottom: 10rpx;
    }
    
    .case-summary {
      font-size: 28rpx;
      color: #666;
      line-height: 1.4;
      margin-bottom: 15rpx;
    }
    
    .case-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      
      .case-status {
        font-size: 24rpx;
        padding: 6rpx 16rpx;
        border-radius: 20rpx;
        background-color: #E8F5E9;
        color: #4CAF50;
      }
    }
  }
}

.knowledge-list {
  margin-bottom: 30rpx;
  
  .knowledge-card {
    display: flex;
    align-items: center;
    background-color: #fff;
    border-radius: 16rpx;
    padding: 20rpx;
    margin-bottom: 15rpx;
    box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
    
    .knowledge-icon {
      margin-right: 20rpx;
    }
    
    .knowledge-content {
      flex: 1;
      
      .knowledge-title {
        font-size: 32rpx;
        font-weight: bold;
        color: #333;
        margin-bottom: 5rpx;
      }
      
      .knowledge-desc {
        font-size: 24rpx;
        color: #666;
      }
    }
  }
}

.report-section {
  background-color: #fff;
  border-radius: 16rpx;
  padding: 20rpx;
  margin-bottom: 120rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  
  .report-form {
    .form-item {
      margin-bottom: 30rpx;
      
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
    
    .form-submit {
      margin-top: 40rpx;
    }
  }
}

.voice-assistant {
  position: fixed;
  bottom: 30rpx;
  right: 30rpx;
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
    transform: scale(1);
    box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.15);
  }
  50% {
    transform: scale(1.05);
    box-shadow: 0 4rpx 16rpx rgba(255, 107, 107, 0.3);
  }
  100% {
    transform: scale(1);
    box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.15);
  }
}
</style>