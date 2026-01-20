<template>
  <view class="container">
    <u-navbar title="问诊详情" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="consultation-detail" v-if="consultation.id">
      <view class="consultation-status">
        <view class="status-header">
          <view class="status-icon">
            <u-icon :name="statusInfo.icon" :color="statusInfo.color" size="60"></u-icon>
          </view>
          <view class="status-info">
            <text class="status-title">{{ statusInfo.title }}</text>
            <text class="status-desc">{{ statusInfo.desc }}</text>
          </view>
        </view>
        <view class="status-time" v-if="consultation.status !== 'completed'">
          <text class="time-label">剩余时间：</text>
          <text class="time-value">{{ remainingTime }}</text>
        </view>
      </view>
      
      <view class="consultation-info">
        <view class="section-title">问诊信息</view>
        <view class="info-card">
          <view class="info-item">
            <text class="info-label">问诊类型</text>
            <text class="info-value">{{ consultation.typeName }}</text>
          </view>
          <view class="info-item">
            <text class="info-label">问诊医生</text>
            <text class="info-value">{{ consultation.doctorName }}</text>
          </view>
          <view class="info-item">
            <text class="info-label">问诊时间</text>
            <text class="info-value">{{ consultation.consultationTime }}</text>
          </view>
          <view class="info-item">
            <text class="info-label">问诊费用</text>
            <text class="info-value">¥{{ consultation.price }}</text>
          </view>
          <view class="info-item">
            <text class="info-label">患者姓名</text>
            <text class="info-value">{{ consultation.patientName }}</text>
          </view>
          <view class="info-item">
            <text class="info-label">症状描述</text>
            <text class="info-value">{{ consultation.symptoms }}</text>
          </view>
        </view>
      </view>
      
      <view class="doctor-info" v-if="consultation.doctorId">
        <view class="section-title">医生信息</view>
        <view class="doctor-card" @click="viewDoctorDetail">
          <image class="doctor-avatar" :src="doctor.avatar" mode="aspectFill"></image>
          <view class="doctor-details">
            <text class="doctor-name">{{ doctor.name }}</text>
            <text class="doctor-title">{{ doctor.title }}</text>
            <text class="doctor-hospital">{{ doctor.hospital }}</text>
            <text class="doctor-department">{{ doctor.department }}</text>
          </view>
          <view class="doctor-action">
            <u-icon name="arrow-right" color="#c0c4cc" size="32"></u-icon>
          </view>
        </view>
      </view>
      
      <view class="consultation-content" v-if="consultation.status === 'in_progress' || consultation.status === 'completed'">
        <view class="section-title">问诊记录</view>
        <view class="chat-container">
          <scroll-view 
            scroll-y 
            class="chat-messages" 
            :scroll-top="scrollTop"
            :scroll-into-view="lastMessageId"
          >
            <view 
              v-for="(message, index) in messages" 
              :key="index" 
              :id="`message-${index}`"
              class="message-item"
              :class="{ 'message-self': message.sender === 'patient' }"
            >
              <image 
                v-if="message.sender === 'doctor'" 
                class="message-avatar" 
                :src="doctor.avatar" 
                mode="aspectFill"
              ></image>
              <view class="message-content">
                <view class="message-info">
                  <text class="message-sender">{{ message.sender === 'doctor' ? doctor.name : consultation.patientName }}</text>
                  <text class="message-time">{{ message.time }}</text>
                </view>
                <view class="message-text" v-if="message.type === 'text'">
                  {{ message.content }}
                </view>
                <image 
                  v-else-if="message.type === 'image'" 
                  class="message-image" 
                  :src="message.content" 
                  mode="aspectFill"
                  @click="previewImage(message.content)"
                ></image>
                <view class="message-voice" v-else-if="message.type === 'voice'">
                  <u-icon name="volume" color="#4A90E2" size="32"></u-icon>
                  <text class="voice-duration">{{ message.duration }}''</text>
                </view>
              </view>
              <image 
                v-if="message.sender === 'patient'" 
                class="message-avatar" 
                :src="patientAvatar" 
                mode="aspectFill"
              ></image>
            </view>
          </scroll-view>
          
          <view class="input-area" v-if="consultation.status === 'in_progress'">
            <view class="input-tools">
              <view class="tool-item" @click="chooseImage">
                <u-icon name="photo" color="#666666" size="40"></u-icon>
              </view>
              <view class="tool-item" @click="recordVoice">
                <u-icon name="volume" color="#666666" size="40"></u-icon>
              </view>
            </view>
            <view class="input-box">
              <u-input 
                v-model="inputMessage" 
                placeholder="请输入消息..." 
                :custom-style="inputStyle"
                @confirm="sendMessage"
              ></u-input>
              <u-button 
                type="primary" 
                size="mini" 
                @click="sendMessage"
                :custom-style="sendButtonStyle"
              >
                发送
              </u-button>
            </view>
          </view>
        </view>
      </view>
      
      <view class="prescription" v-if="consultation.status === 'completed' && prescription">
        <view class="section-title">处方信息</view>
        <view class="prescription-card">
          <view class="prescription-header">
            <text class="prescription-title">电子处方</text>
            <text class="prescription-no">处方编号：{{ prescription.no }}</text>
          </view>
          <view class="prescription-content">
            <view class="prescription-patient">
              <text class="patient-label">患者信息：</text>
              <text class="patient-info">{{ prescription.patientInfo }}</text>
            </view>
            <view class="prescription-diagnosis">
              <text class="diagnosis-label">诊断结果：</text>
              <text class="diagnosis-info">{{ prescription.diagnosis }}</text>
            </view>
            <view class="prescription-medications">
              <text class="medications-label">用药指导：</text>
              <view 
                v-for="(med, index) in prescription.medications" 
                :key="index" 
                class="medication-item"
              >
                <text class="medication-name">{{ index + 1 }}. {{ med.name }}</text>
                <text class="medication-spec">{{ med.spec }}</text>
                <text class="medication-usage">{{ med.usage }}</text>
              </view>
            </view>
            <view class="prescription-advice">
              <text class="advice-label">医嘱：</text>
              <text class="advice-info">{{ prescription.advice }}</text>
            </view>
          </view>
          <view class="prescription-actions">
            <u-button 
              type="default" 
              @click="savePrescription" 
              :custom-style="actionButtonStyle"
            >
              保存处方
            </u-button>
            <u-button 
              type="primary" 
              @click="buyMedicines" 
              :custom-style="actionButtonStyle"
            >
              购买药品
            </u-button>
          </view>
        </view>
      </view>
      
      <view class="bottom-actions" v-if="consultation.status === 'pending'">
        <u-button 
          type="default" 
          @click="cancelConsultation" 
          :custom-style="cancelButtonStyle"
        >
          取消问诊
        </u-button>
        <u-button 
          type="primary" 
          @click="contactDoctor" 
          :custom-style="contactButtonStyle"
        >
          联系医生
        </u-button>
      </view>
      
      <view class="bottom-actions" v-if="consultation.status === 'completed'">
        <u-button 
          type="default" 
          @click="viewHistory" 
          :custom-style="actionButtonStyle"
        >
          查看历史
        </u-button>
        <u-button 
          type="primary" 
          @click="evaluateDoctor" 
          :custom-style="actionButtonStyle"
        >
          评价医生
        </u-button>
        <u-button 
          type="primary" 
          @click="rebookConsultation" 
          :custom-style="actionButtonStyle"
        >
          再次预约
        </u-button>
      </view>
    </view>
    
    <view class="loading" v-else>
      <u-loading mode="flower" size="40"></u-loading>
      <text class="loading-text">加载中...</text>
    </view>
  </view>
</template>

<script>
var vk = uni.vk;

export default {
  data() {
    return {
      navbarStyle: {
        background: 'linear-gradient(135deg, #4A90E2, #357ABD)'
      },
      consultationId: '',
      consultation: {
        id: '',
        type: '',
        typeName: '',
        doctorId: '',
        doctorName: '',
        consultationTime: '',
        price: 0,
        patientName: '',
        symptoms: '',
        status: ''
      },
      doctor: {
        id: '',
        name: '',
        title: '',
        hospital: '',
        department: '',
        avatar: ''
      },
      patientAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
      messages: [],
      inputMessage: '',
      scrollTop: 0,
      lastMessageId: '',
      prescription: null,
      remainingTime: '',
      countdownTimer: null,
      inputStyle: {
        flex: 1,
        height: '90rpx',
        backgroundColor: '#ffffff',
        borderRadius: '45rpx',
        padding: '0 40rpx',
        fontSize: '28rpx',
        color: '#2c3e50',
        boxShadow: '0 2rpx 8rpx rgba(0, 0, 0, 0.08)',
        border: '2rpx solid #e9ecef',
        transition: 'all 0.3s ease'
      },
      sendButtonStyle: {
        width: '130rpx',
        height: '70rpx',
        fontSize: '28rpx',
        marginLeft: '24rpx',
        borderRadius: '35rpx',
        fontWeight: '500',
        background: 'linear-gradient(135deg, #4A90E2, #357ABD)',
        boxShadow: '0 4rpx 12rpx rgba(74, 144, 226, 0.3)'
      },
      actionButtonStyle: {
        flex: 1,
        height: '90rpx',
        fontSize: '28rpx',
        borderRadius: '45rpx',
        fontWeight: '500',
        margin: '0 10rpx'
      },
      cancelButtonStyle: {
        flex: 1,
        height: '90rpx',
        fontSize: '28rpx',
        borderRadius: '45rpx',
        fontWeight: '500',
        margin: '0 10rpx'
      },
      contactButtonStyle: {
        flex: 1.8,
        height: '90rpx',
        fontSize: '28rpx',
        borderRadius: '45rpx',
        fontWeight: '500',
        margin: '0 10rpx',
        background: 'linear-gradient(135deg, #4A90E2, #357ABD)',
        boxShadow: '0 4rpx 12rpx rgba(74, 144, 226, 0.3)'
      }
    };
  },
  computed: {
    statusInfo() {
      switch (this.consultation.status) {
        case 'pending':
          return {
            icon: 'clock',
            color: '#FF9500',
            title: '等待医生接诊',
            desc: '医生将在10分钟内接诊，请耐心等待'
          };
        case 'in_progress':
          return {
            icon: 'chat',
            color: '#4A90E2',
            title: '问诊进行中',
            desc: '请详细描述您的症状，医生将为您提供专业建议'
          };
        case 'completed':
          return {
            icon: 'checkmark-circle-fill',
            color: '#4CD964',
            title: '问诊已完成',
            desc: '感谢您的使用，祝您身体健康'
          };
        case 'cancelled':
          return {
            icon: 'close-circle-fill',
            color: '#FF3B30',
            title: '问诊已取消',
            desc: '您已取消本次问诊'
          };
        default:
          return {
            icon: 'info-circle',
            color: '#8E8E93',
            title: '未知状态',
            desc: '请刷新页面重试'
          };
      }
    }
  },
  onLoad(options) {
    if (options.id) {
      this.consultationId = options.id;
      this.loadConsultationDetail();
    }
  },
  onUnload() {
    if (this.countdownTimer) {
      clearInterval(this.countdownTimer);
    }
  },
  methods: {
    loadConsultationDetail() {
      uni.showLoading({
        title: '加载中...'
      });
      
      // 模拟加载问诊详情
      setTimeout(() => {
        this.consultation = {
          id: this.consultationId,
          type: 'text',
          typeName: '图文问诊',
          doctorId: '1',
          doctorName: '张明华',
          consultationTime: '2023-10-20 14:30',
          price: 60,
          patientName: '李明',
          symptoms: '最近一周感到胸闷气短，有时伴有心悸，特别是上楼梯时更加明显。',
          status: 'in_progress'
        };
        
        this.doctor = {
          id: '1',
          name: '张明华',
          title: '主任医师',
          hospital: '北京协和医院',
          department: '内科',
          avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80'
        };
        
        // 模拟加载聊天记录
        this.messages = [
          {
            sender: 'doctor',
            type: 'text',
            content: '您好，我是张明华医生，请问有什么可以帮助您的？',
            time: '14:30'
          },
          {
            sender: 'patient',
            type: 'text',
            content: '医生您好，我最近一周感到胸闷气短，有时伴有心悸，特别是上楼梯时更加明显。',
            time: '14:32'
          },
          {
            sender: 'doctor',
            type: 'text',
            content: '请问您这种情况是持续性的还是间歇性的？有没有做过心电图检查？有没有高血压、糖尿病等慢性病史？',
            time: '14:33'
          },
          {
            sender: 'patient',
            type: 'text',
            content: '是间歇性的，活动后更明显。去年体检时做过心电图，当时正常。我有高血压病史5年，一直在服药控制。',
            time: '14:35'
          },
          {
            sender: 'doctor',
            type: 'text',
            content: '了解了。您目前服用的降压药是什么？血压控制情况如何？最近有没有感冒发烧？',
            time: '14:36'
          }
        ];
        
        // 如果问诊已完成，模拟处方信息
        if (this.consultation.status === 'completed') {
          this.prescription = {
            no: 'Y202310200001',
            patientInfo: '李明，男，65岁',
            diagnosis: '冠心病 不稳定型心绞痛',
            medications: [
              {
                name: '阿司匹林肠溶片',
                spec: '100mg',
                usage: '每日一次，每次一片，饭后服用'
              },
              {
                name: '单硝酸异山梨酯缓释片',
                spec: '40mg',
                usage: '每日一次，每次一片，早晨服用'
              },
              {
                name: '美托洛尔缓释片',
                spec: '47.5mg',
                usage: '每日一次，每次一片，早晨服用'
              }
            ],
            advice: '1. 低盐低脂饮食，避免剧烈运动\n2. 定期监测血压，保持情绪稳定\n3. 如症状加重，及时就医\n4. 1个月后复查心电图'
          };
        }
        
        // 设置倒计时
        if (this.consultation.status === 'pending') {
          this.startCountdown();
        }
        
        // 滚动到底部
        this.$nextTick(() => {
          this.scrollToBottom();
        });
        
        uni.hideLoading();
      }, 1500);
    },
    
    startCountdown() {
      let remainingSeconds = 600; // 10分钟
      
      this.countdownTimer = setInterval(() => {
        remainingSeconds--;
        
        if (remainingSeconds <= 0) {
          clearInterval(this.countdownTimer);
          this.remainingTime = '00:00';
          return;
        }
        
        const minutes = Math.floor(remainingSeconds / 60);
        const seconds = remainingSeconds % 60;
        this.remainingTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
      }, 1000);
    },
    
    scrollToBottom() {
      if (this.messages.length > 0) {
        this.lastMessageId = `message-${this.messages.length - 1}`;
        this.scrollTop = 999999;
      }
    },
    
    sendMessage() {
      if (!this.inputMessage.trim()) {
        uni.showToast({
          title: '请输入消息',
          icon: 'none'
        });
        return;
      }
      
      // 添加患者消息
      const now = new Date();
      const time = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
      
      this.messages.push({
        sender: 'patient',
        type: 'text',
        content: this.inputMessage,
        time: time
      });
      
      this.inputMessage = '';
      
      // 滚动到底部
      this.$nextTick(() => {
        this.scrollToBottom();
      });
      
      // 显示正在输入状态
      const typingMessage = {
        sender: 'doctor',
        type: 'text',
        content: '收到您的消息，我正在查看，请稍等...',
        time: time
      };
      this.messages.push(typingMessage);
      
      this.$nextTick(() => {
        this.scrollToBottom();
      });
      
      // 调用AI医生云函数
      this.callAIDoctor(this.inputMessage.trim(), time, typingMessage);
    },
    
    callAIDoctor(question, time, typingMessage) {
      // 构建历史对话
      const history = this.messages.slice(0, -1).map(msg => ({
        role: msg.sender === 'doctor' ? 'assistant' : 'user',
        content: msg.content
      }));
      
      // 调用云函数
      uniCloud.callFunction({
        name: 'ai-doctor',
        data: {
          question: question,
          symptoms: this.consultation.symptoms,
          history: history
        },
        success: (res) => {
          console.log('AI医生回复:', res);
          
          // 移除正在输入的消息
          const index = this.messages.indexOf(typingMessage);
          if (index !== -1) {
            this.messages.splice(index, 1);
          }
          
          // 添加AI医生的回复
          if (res.result.code === 0 && res.result.data.answer) {
            this.messages.push({
              sender: 'doctor',
              type: 'text',
              content: res.result.data.answer,
              time: time
            });
          } else {
            this.messages.push({
              sender: 'doctor',
              type: 'text',
              content: '很抱歉，我暂时无法为您提供准确的建议，请稍后再试。',
              time: time
            });
          }
          
          this.$nextTick(() => {
            this.scrollToBottom();
          });
        },
        fail: (err) => {
          console.error('调用AI医生失败:', err);
          
          // 移除正在输入的消息
          const index = this.messages.indexOf(typingMessage);
          if (index !== -1) {
            this.messages.splice(index, 1);
          }
          
          // 显示错误提示
          this.messages.push({
            sender: 'doctor',
            type: 'text',
            content: '很抱歉，系统暂时出现故障，请稍后再试。',
            time: time
          });
          
          this.$nextTick(() => {
            this.scrollToBottom();
          });
        }
      });
    },
    
    chooseImage() {
      uni.chooseImage({
        count: 1,
        sizeType: ['compressed'],
        sourceType: ['album', 'camera'],
        success: (res) => {
          const tempFilePaths = res.tempFilePaths;
          
          // 添加图片消息
          const now = new Date();
          const time = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
          
          this.messages.push({
            sender: 'patient',
            type: 'image',
            content: tempFilePaths[0],
            time: time
          });
          
          this.$nextTick(() => {
            this.scrollToBottom();
          });
        }
      });
    },
    
    recordVoice() {
      uni.showToast({
        title: '语音功能开发中',
        icon: 'none'
      });
    },
    
    previewImage(url) {
      uni.previewImage({
        urls: [url],
        current: url
      });
    },
    
    viewDoctorDetail() {
      uni.navigateTo({
        url: `/pages/health/doctor-detail?id=${this.doctor.id}`
      });
    },
    
    savePrescription() {
      uni.showToast({
        title: '处方已保存',
        icon: 'success'
      });
    },
    
    buyMedicines() {
      uni.navigateTo({
        url: '/pages/health/medicine-purchase'
      });
    },
    
    cancelConsultation() {
      uni.showModal({
        title: '确认取消',
        content: '取消后可能需要重新预约，确定要取消问诊吗？',
        success: (res) => {
          if (res.confirm) {
            // 更新状态
            this.consultation.status = 'cancelled';
            
            uni.showToast({
              title: '已取消问诊',
              icon: 'success'
            });
          }
        }
      });
    },
    
    contactDoctor() {
      uni.showToast({
        title: '正在联系医生...',
        icon: 'loading'
      });
      
      // 模拟联系医生
      setTimeout(() => {
        this.consultation.status = 'in_progress';
        
        // 添加医生消息
        const now = new Date();
        const time = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
        
        this.messages.push({
          sender: 'doctor',
          type: 'text',
          content: '您好，我是张明华医生，请问有什么可以帮助您的？',
          time: time
        });
        
        this.$nextTick(() => {
          this.scrollToBottom();
        });
        
        uni.showToast({
          title: '医生已接诊',
          icon: 'success'
        });
      }, 2000);
    },
    
    viewHistory() {
      uni.navigateTo({
        url: '/pages/health/consultation-history'
      });
    },
    
    evaluateDoctor() {
      uni.navigateTo({
        url: `/pages/health/doctor-evaluation?consultationId=${this.consultationId}&doctorId=${this.doctor.id}`
      });
    },
    
    rebookConsultation() {
      uni.navigateTo({
        url: `/pages/health/online-consultation?doctorId=${this.doctor.id}`
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.container {
  min-height: 100vh;
  background-color: #f8f9fa;
}

.consultation-detail {
  padding-bottom: 120rpx;
}

.consultation-status {
  background-color: #ffffff;
  padding: 40rpx 30rpx;
  margin: 20rpx 30rpx;
  border-radius: 20rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  
  &:hover {
    box-shadow: 0 6rpx 16rpx rgba(0, 0, 0, 0.1);
  }
  
  .status-header {
    display: flex;
    align-items: center;
    margin-bottom: 20rpx;
    
    .status-icon {
      margin-right: 20rpx;
    }
    
    .status-info {
      flex: 1;
      
      .status-title {
        font-size: 32rpx;
        font-weight: bold;
        color: #2c3e50;
        margin-bottom: 10rpx;
        display: block;
      }
      
      .status-desc {
        font-size: 26rpx;
        color: #7f8c8d;
        line-height: 1.6;
        display: block;
      }
    }
  }
  
  .status-time {
    display: flex;
    align-items: center;
    
    .time-label {
      font-size: 26rpx;
      color: #7f8c8d;
      margin-right: 10rpx;
    }
    
    .time-value {
      font-size: 28rpx;
      font-weight: bold;
      color: #e67e22;
    }
  }
}

.consultation-info,
.doctor-info,
.consultation-content,
.prescription {
  background-color: #ffffff;
  padding: 40rpx 30rpx;
  margin: 0 30rpx 30rpx 30rpx;
  border-radius: 20rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  
  &:hover {
    box-shadow: 0 6rpx 16rpx rgba(0, 0, 0, 0.1);
  }
  
  .section-title {
    font-size: 32rpx;
    font-weight: bold;
    color: #2c3e50;
    margin-bottom: 24rpx;
    display: block;
    position: relative;
    padding-bottom: 12rpx;
    
    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 60rpx;
      height: 4rpx;
      background-color: #4A90E2;
      border-radius: 2rpx;
    }
  }
}

.info-card {
  .info-item {
    display: flex;
    margin-bottom: 28rpx;
    padding: 20rpx;
    background-color: #f8f9fa;
    border-radius: 12rpx;
    
    &:last-child {
      margin-bottom: 0;
    }
    
    .info-label {
      width: 180rpx;
      font-size: 28rpx;
      color: #7f8c8d;
      font-weight: 500;
    }
    
    .info-value {
      flex: 1;
      font-size: 28rpx;
      color: #2c3e50;
      line-height: 1.6;
      font-weight: 500;
    }
  }
}

.doctor-card {
  display: flex;
  align-items: center;
  padding: 20rpx;
  background-color: #f8f9fa;
  border-radius: 16rpx;
  transition: all 0.3s ease;
  
  &:hover {
    box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.08);
  }
  
  .doctor-avatar {
    width: 110rpx;
    height: 110rpx;
    border-radius: 55rpx;
    margin-right: 28rpx;
    box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.12);
    background-color: #ffffff;
    padding: 6rpx;
  }
  
  .doctor-details {
    flex: 1;
    
    .doctor-name {
      font-size: 32rpx;
      font-weight: bold;
      color: #2c3e50;
      margin-bottom: 12rpx;
      display: block;
    }
    
    .doctor-title {
      font-size: 26rpx;
      color: #4A90E2;
      margin-bottom: 12rpx;
      display: block;
    }
    
    .doctor-hospital {
      font-size: 26rpx;
      color: #7f8c8d;
      margin-bottom: 12rpx;
      display: block;
    }
    
    .doctor-department {
      font-size: 26rpx;
      color: #7f8c8d;
      display: block;
    }
  }
  
  .doctor-action {
    margin-left: 30rpx;
    transform: scale(0.9);
  }
}

.chat-container {
  .chat-messages {
    height: 600rpx;
    margin-bottom: 20rpx;
    padding: 0 10rpx;
    
    .message-item {
      display: flex;
      margin-bottom: 30rpx;
      align-items: flex-start;
      
      &.message-self {
        flex-direction: row-reverse;
        
        .message-content {
          background: linear-gradient(135deg, #4A90E2 0%, #357ABD 100%);
          margin-left: 20rpx;
          margin-right: 0;
          border-bottom-right-radius: 8rpx;
          
          .message-sender {
            color: rgba(255, 255, 255, 0.9);
          }
          
          .message-text {
            color: #ffffff;
          }
          
          .message-time {
            color: rgba(255, 255, 255, 0.7);
          }
        }
      }
      
      .message-avatar {
        width: 64rpx;
        height: 64rpx;
        border-radius: 32rpx;
        margin: 10rpx 20rpx;
        box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
        background-color: #ffffff;
        padding: 4rpx;
      }
      
      .message-content {
        flex: 1;
        background-color: #ffffff;
        border-radius: 20rpx;
        border-bottom-left-radius: 8rpx;
        padding: 24rpx 30rpx;
        max-width: 75%;
        box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.08);
        transition: all 0.2s ease;
        
        &:hover {
          box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.12);
        }
        
        .message-info {
          display: flex;
          justify-content: space-between;
          margin-bottom: 10rpx;
          
          .message-sender {
            font-size: 24rpx;
            color: #7f8c8d;
            font-weight: 500;
          }
          
          .message-time {
            font-size: 22rpx;
            color: #bdc3c7;
          }
        }
        
        .message-text {
          font-size: 28rpx;
          color: #2c3e50;
          line-height: 1.6;
          white-space: pre-wrap;
        }
        
        .message-image {
          width: 240rpx;
          height: 240rpx;
          border-radius: 16rpx;
          cursor: pointer;
          transition: transform 0.3s ease;
          
          &:hover {
            transform: scale(1.02);
          }
        }
        
        .message-voice {
          display: flex;
          align-items: center;
          padding: 20rpx 0;
          
          .voice-duration {
            font-size: 26rpx;
            color: #7f8c8d;
            margin-left: 10rpx;
          }
        }
      }
    }
  }
  
  .input-area {
    border-top: 1rpx solid #e9ecef;
    padding-top: 20rpx;
    
    .input-tools {
      display: flex;
      margin-bottom: 20rpx;
      
      .tool-item {
        width: 70rpx;
        height: 70rpx;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-right: 30rpx;
        border-radius: 35rpx;
        transition: all 0.2s ease;
        
        &:hover {
          background-color: #f0f2f5;
        }
        
        &:active {
          background-color: #e0e3e6;
        }
      }
    }
    
    .input-box {
      display: flex;
      align-items: center;
      gap: 20rpx;
    }
  }
}

.prescription-card {
  .prescription-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30rpx;
    padding-bottom: 24rpx;
    border-bottom: 2rpx solid #f0f2f5;
    
    .prescription-title {
      font-size: 32rpx;
      font-weight: bold;
      color: #2c3e50;
    }
    
    .prescription-no {
      font-size: 24rpx;
      color: #7f8c8d;
    }
  }
  
  .prescription-content {
    .prescription-patient,
    .prescription-diagnosis,
    .prescription-advice {
      margin-bottom: 28rpx;
      padding: 20rpx;
      background-color: #f8f9fa;
      border-radius: 12rpx;
      
      .patient-label,
      .diagnosis-label,
      .advice-label {
        font-size: 28rpx;
        font-weight: bold;
        color: #2c3e50;
        margin-bottom: 12rpx;
        display: block;
      }
      
      .patient-info,
      .diagnosis-info,
      .advice-info {
        font-size: 28rpx;
        color: #5a6c7d;
        line-height: 1.6;
        display: block;
      }
    }
    
    .prescription-medications {
      margin-bottom: 28rpx;
      padding: 20rpx;
      background-color: #f8f9fa;
      border-radius: 12rpx;
      
      .medications-label {
        font-size: 28rpx;
        font-weight: bold;
        color: #2c3e50;
        margin-bottom: 16rpx;
        display: block;
      }
      
      .medication-item {
        margin-bottom: 24rpx;
        padding: 20rpx;
        background-color: #ffffff;
        border-radius: 10rpx;
        box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
        
        &:last-child {
          margin-bottom: 0;
        }
        
        .medication-name {
          font-size: 28rpx;
          color: #2c3e50;
          font-weight: bold;
          display: block;
          margin-bottom: 8rpx;
        }
        
        .medication-spec,
        .medication-usage {
          font-size: 26rpx;
          color: #7f8c8d;
          display: block;
          margin-bottom: 8rpx;
        }
      }
    }
  }
  
  .prescription-actions {
    display: flex;
    justify-content: space-between;
    margin-top: 36rpx;
    gap: 20rpx;
  }
}

.bottom-actions {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-between;
  padding: 24rpx 30rpx;
  background-color: #ffffff;
  box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.08);
  gap: 20rpx;
}

/* 统一按钮样式 */
.u-button {
  border-radius: 40rpx !important;
  font-weight: 500 !important;
  transition: all 0.3s ease !important;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1) !important;
  
  &:hover {
    box-shadow: 0 6rpx 16rpx rgba(0, 0, 0, 0.15) !important;
    transform: translateY(-2rpx) !important;
  }
  
  &:active {
    transform: translateY(0) !important;
  }
}

.u-button--primary {
  background: linear-gradient(135deg, #4A90E2 0%, #357ABD 100%) !important;
  border: none !important;
}

.u-button--default {
  background-color: #ffffff !important;
  border: 2rpx solid #e9ecef !important;
  color: #5a6c7d !important;
}

.loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 500rpx;
  opacity: 0;
  animation: fadeIn 0.5s ease forwards;
  
  .loading-text {
    font-size: 28rpx;
    color: #7f8c8d;
    margin-top: 30rpx;
    font-weight: 500;
  }
}

/* 页面元素过渡动画 */
.consultation-detail {
  opacity: 0;
  animation: fadeIn 0.5s ease forwards;
}

/* 消息进入动画 */
.message-item {
  opacity: 0;
  transform: translateY(20rpx);
  animation: messageSlideIn 0.3s ease forwards;
}

.message-item:nth-child(1) { animation-delay: 0.1s; }
.message-item:nth-child(2) { animation-delay: 0.2s; }
.message-item:nth-child(3) { animation-delay: 0.3s; }
.message-item:nth-child(4) { animation-delay: 0.4s; }
.message-item:nth-child(5) { animation-delay: 0.5s; }
.message-item:nth-child(6) { animation-delay: 0.6s; }
.message-item:nth-child(7) { animation-delay: 0.7s; }
.message-item:nth-child(8) { animation-delay: 0.8s; }
.message-item:nth-child(9) { animation-delay: 0.9s; }
.message-item:nth-child(10) { animation-delay: 1s; }

/* 动画定义 */
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes messageSlideIn {
  from {
    opacity: 0;
    transform: translateY(20rpx);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 滚动条样式优化 */
::-webkit-scrollbar {
  width: 8rpx;
  height: 8rpx;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 4rpx;
}

::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 4rpx;
}

::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}
</style>