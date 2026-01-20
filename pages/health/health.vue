<template>
  <view class="container">
    <!-- 健康数据概览 -->
    <view class="health-overview">
      <view class="section-title">
        <u-icon name="heart" color="#FF6B6B" size="24"></u-icon>
        <text class="title-text">健康数据</text>
        <text class="more-btn" @click="viewAllHealthData">查看全部 ></text>
      </view>
      
      <view class="health-cards">
        <view class="health-card" v-for="(item, index) in healthData" :key="index" @click="viewHealthDetail(item)">
          <view class="health-icon">
            <u-icon :name="item.icon" :color="item.color" size="28"></u-icon>
          </view>
          <view class="health-info">
            <view class="health-value">{{ item.value }}</view>
            <view class="health-label">{{ item.label }}</view>
            <view class="health-status" :class="item.status">{{ item.statusText }}</view>
          </view>
          <view class="health-trend" :class="item.trend">
            <u-icon :name="item.trend === 'up' ? 'arrow-up' : 'arrow-down'" :color="item.trendColor" size="16"></u-icon>
            <text>{{ item.trendValue }}</text>
          </view>
        </view>
      </view>
    </view>
    
    <!-- 用药提醒 -->
    <view class="medication-reminder">
      <view class="section-title">
        <u-icon name="calendar" color="#FF6B6B" size="24"></u-icon>
        <text class="title-text">用药提醒</text>
        <text class="more-btn" @click="manageMedication">管理 ></text>
      </view>
      
      <view class="medication-list">
        <view class="medication-item" v-for="(item, index) in medicationList" :key="index">
          <view class="medication-time">
            <view class="time-text">{{ item.time }}</view>
            <view class="time-status" :class="item.status">{{ item.statusText }}</view>
          </view>
          <view class="medication-info">
            <view class="medication-name">{{ item.name }}</view>
            <view class="medication-dosage">{{ item.dosage }}</view>
          </view>
          <view class="medication-action">
            <u-button v-if="item.status === 'pending'" type="primary" size="mini" @click="takeMedication(item)">
              已服用
            </u-button>
            <u-icon v-else name="checkmark-circle-fill" color="#4CAF50" size="24"></u-icon>
          </view>
        </view>
      </view>
      
      <view class="add-medication-btn">
        <u-button type="primary" size="large" @click="addMedication">
          <u-icon name="plus" color="#fff" size="20"></u-icon>
          添加用药提醒
        </u-button>
      </view>
    </view>
    
    <!-- 免费健康服务 -->
    <view class="free-health-service">
      <view class="section-title">
        <u-icon name="gift" color="#FF6B6B" size="24"></u-icon>
        <text class="title-text">免费健康服务</text>
        <text class="more-btn" @click="viewAllServices">查看全部 ></text>
      </view>
      
      <scroll-view scroll-x class="service-scroll">
        <view class="service-list">
          <view class="service-item" v-for="(item, index) in freeHealthServices" :key="index" @click="viewServiceDetail(item)">
            <u-image :src="item.image" width="100%" height="160" radius="8"></u-image>
            <view class="service-info">
              <view class="service-title">{{ item.title }}</view>
              <view class="service-desc">{{ item.desc }}</view>
              <view class="service-tag" :class="item.type">{{ item.typeText }}</view>
            </view>
          </view>
        </view>
      </scroll-view>
    </view>
    
    <!-- 健康档案 -->
    <view class="health-record">
      <view class="section-title">
        <u-icon name="folder" color="#FF6B6B" size="24"></u-icon>
        <text class="title-text">健康档案</text>
        <text class="more-btn" @click="viewHealthRecord">查看全部 ></text>
      </view>
      
      <view class="record-cards">
        <view class="record-card" v-for="(item, index) in healthRecords" :key="index" @click="viewRecordDetail(item)">
          <view class="record-icon">
            <u-icon :name="item.icon" :color="item.color" size="24"></u-icon>
          </view>
          <view class="record-info">
            <view class="record-title">{{ item.title }}</view>
            <view class="record-date">{{ item.date }}</view>
          </view>
          <view class="record-action">
            <u-icon name="arrow-right" color="#999" size="16"></u-icon>
          </view>
        </view>
      </view>
    </view>
    
    <!-- 在线问诊 -->
    <view class="online-consultation">
      <view class="section-title">
        <u-icon name="chat" color="#FF6B6B" size="24"></u-icon>
        <text class="title-text">在线问诊</text>
        <text class="more-btn" @click="viewAllDoctors">查看全部 ></text>
      </view>
      
      <view class="doctor-list">
        <view class="doctor-item" v-for="(item, index) in doctorList" :key="index" @click="consultDoctor(item)">
          <u-avatar :src="item.avatar" size="80"></u-avatar>
          <view class="doctor-info">
            <view class="doctor-name">{{ item.name }}</view>
            <view class="doctor-title">{{ item.title }}</view>
            <view class="doctor-hospital">{{ item.hospital }}</view>
            <view class="doctor-tags">
              <view class="tag" v-for="(tag, tagIndex) in item.tags" :key="tagIndex">{{ tag }}</view>
            </view>
          </view>
          <view class="doctor-action">
            <view class="consultation-price" v-if="item.price > 0">
              <text class="price-symbol">¥</text>
              <text class="price-value">{{ item.price }}</text>
            </view>
            <view class="consultation-free" v-else>免费</view>
            <u-button type="primary" size="mini" @click.stop="consultDoctor(item)">
              咨询
            </u-button>
          </view>
        </view>
      </view>
    </view>
    
    <!-- 健康资讯 -->
    <view class="health-news">
      <view class="section-title">
        <u-icon name="file-text" color="#FF6B6B" size="24"></u-icon>
        <text class="title-text">健康资讯</text>
        <text class="more-btn" @click="viewAllNews">查看全部 ></text>
      </view>
      
      <view class="news-list">
        <view class="news-item" v-for="(item, index) in healthNews" :key="index" @click="viewNewsDetail(item)">
          <u-image :src="item.image" width="160" height="120" radius="8"></u-image>
          <view class="news-info">
            <view class="news-title">{{ item.title }}</view>
            <view class="news-desc">{{ item.desc }}</view>
            <view class="news-meta">
              <text class="news-source">{{ item.source }}</text>
              <text class="news-date">{{ item.date }}</text>
            </view>
          </view>
        </view>
      </view>
    </view>
    
    <!-- 语音播报按钮 -->
    <view class="voice-btn-container">
      <view class="voice-btn" :class="{ recording: isRecording }" @click="toggleVoice">
        <u-icon :name="isRecording ? 'mic' : 'volume-up'" color="#fff" size="28"></u-icon>
      </view>
      <text class="voice-btn-text">{{ isRecording ? '正在录音' : '语音播报' }}</text>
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
      healthData: [
        {
          label: '血压',
          value: '120/80',
          status: 'normal',
          statusText: '正常',
          icon: 'heart',
          color: '#FF6B6B',
          trend: 'stable',
          trendValue: '稳定',
          trendColor: '#4CAF50'
        },
        {
          label: '血糖',
          value: '5.8',
          status: 'normal',
          statusText: '正常',
          icon: 'heart',
          color: '#FF6B6B',
          trend: 'down',
          trendValue: '0.2',
          trendColor: '#4CAF50'
        },
        {
          label: '心率',
          value: '72',
          status: 'normal',
          statusText: '正常',
          icon: 'heart',
          color: '#FF6B6B',
          trend: 'stable',
          trendValue: '稳定',
          trendColor: '#4CAF50'
        },
        {
          label: '睡眠',
          value: '7.5h',
          status: 'good',
          statusText: '良好',
          icon: 'moon',
          color: '#2196F3',
          trend: 'up',
          trendValue: '0.5h',
          trendColor: '#4CAF50'
        }
      ],
      medicationList: [
        {
          time: '08:00',
          name: '降压药',
          dosage: '1片',
          status: 'taken',
          statusText: '已服用'
        },
        {
          time: '12:00',
          name: '维生素D',
          dosage: '2粒',
          status: 'pending',
          statusText: '待服用'
        },
        {
          time: '20:00',
          name: '钙片',
          dosage: '1片',
          status: 'pending',
          statusText: '待服用'
        }
      ],
      freeHealthServices: [
        {
          title: '免费体检',
          desc: '基础血常规、尿常规、血脂、血压、心电图等',
          image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          type: 'examination',
          typeText: '体检',
          id: 'free_examination'
        },
        {
          title: '健康讲座',
          desc: '慢性病管理、合理膳食、冬季保暖等实用主题',
          image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          type: 'lecture',
          typeText: '讲座',
          id: 'health_lecture'
        },
        {
          title: '健康咨询',
          desc: '专业健康顾问解答日常健康疑问',
          image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          type: 'consultation',
          typeText: '咨询',
          id: 'health_consultation'
        }
      ],
      healthRecords: [
        {
          title: '体检报告',
          date: '2023-10-15',
          icon: 'file-text',
          color: '#2196F3',
          id: 'examination_report'
        },
        {
          title: '用药记录',
          date: '2023-11-20',
          icon: 'calendar',
          color: '#FF9800',
          id: 'medication_record'
        },
        {
          title: '过敏史',
          date: '2023-09-05',
          icon: 'warning',
          color: '#F44336',
          id: 'allergy_history'
        }
      ],
      doctorList: [
        {
          name: '李医生',
          title: '主任医师',
          hospital: '市人民医院',
          avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          tags: ['心血管', '老年病'],
          price: 0,
          id: 'doctor_li'
        },
        {
          name: '王医生',
          title: '副主任医师',
          hospital: '中心医院',
          avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ce2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          tags: ['内分泌', '糖尿病'],
          price: 20,
          id: 'doctor_wang'
        },
        {
          name: '张医生',
          title: '主治医师',
          hospital: '第一医院',
          avatar: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          tags: ['呼吸科', '高血压'],
          price: 0,
          id: 'doctor_zhang'
        }
      ],
      healthNews: [
        {
          title: '老年人冬季养生指南',
          desc: '冬季是老年人疾病高发季节，如何科学养生成为关键...',
          image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          source: '健康报',
          date: '2023-11-25',
          id: 'winter_health_guide'
        },
        {
          title: '高血压患者饮食注意事项',
          desc: '高血压是老年人常见疾病，合理饮食对控制血压至关重要...',
          image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          source: '医学科普',
          date: '2023-11-24',
          id: 'hypertension_diet'
        }
      ]
    };
  },
  onLoad() {
    this.initPage();
  },
  methods: {
    initPage() {
      // 页面初始化
      this.checkMedicationReminder();
    },
    
    // 检查用药提醒
    checkMedicationReminder() {
      const now = new Date();
      const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
      
      // 检查是否有需要提醒的用药
      this.medicationList.forEach(item => {
        if (item.status === 'pending' && item.time === currentTime) {
          this.showMedicationReminder(item);
        }
      });
    },
    
    // 显示用药提醒
    showMedicationReminder(medication) {
      // 语音播报提醒
      voiceHelper.speak(`用药提醒：现在该服用${medication.name}了，剂量是${medication.dosage}`);
      
      // 弹窗提醒
      uni.showModal({
        title: '用药提醒',
        content: `现在该服用${medication.name}了，剂量是${medication.dosage}`,
        confirmText: '已服用',
        cancelText: '稍后提醒',
        success: (res) => {
          if (res.confirm) {
            this.takeMedication(medication);
          } else {
            // 10分钟后再次提醒
            setTimeout(() => {
              this.showMedicationReminder(medication);
            }, 10 * 60 * 1000);
          }
        }
      });
    },
    
    // 标记已服用
    takeMedication(medication) {
      medication.status = 'taken';
      medication.statusText = '已服用';
      
      // 语音反馈
      voiceHelper.speak('已记录用药情况');
      
      // 显示提示
      uni.showToast({
        title: '已记录用药情况',
        icon: 'success'
      });
    },
    
    // 切换语音播报/录音
    toggleVoice() {
      if (this.isRecording) {
        // 停止录音
        voiceHelper.stopRecognition().then(transcript => {
          this.isRecording = false;
          this.processVoiceCommand(transcript);
        }).catch(error => {
          console.error('停止录音失败:', error);
          this.isRecording = false;
        });
      } else {
        // 开始语音播报
        this.speakHealthSummary();
      }
    },
    
    // 语音播报健康摘要
    speakHealthSummary() {
      const summary = `您的健康数据摘要：血压${this.healthData[0].value}，${this.healthData[0].statusText}；血糖${this.healthData[1].value}，${this.healthData[1].statusText}；心率${this.healthData[2].value}，${this.healthData[2].statusText}。今日待服用药物${this.medicationList.filter(item => item.status === 'pending').length}种。`;
      
      voiceHelper.speak(summary).then(() => {
        this.isRecording = false;
      }).catch(error => {
        console.error('语音播报失败:', error);
        this.isRecording = false;
      });
    },
    
    // 处理语音命令
    processVoiceCommand(transcript) {
      console.log('语音命令:', transcript);
      
      // 简单的语音命令处理
      if (transcript.includes('血压')) {
        this.viewHealthDetail(this.healthData[0]);
      } else if (transcript.includes('血糖')) {
        this.viewHealthDetail(this.healthData[1]);
      } else if (transcript.includes('用药') || transcript.includes('吃药')) {
        this.manageMedication();
      } else if (transcript.includes('医生') || transcript.includes('问诊')) {
        this.viewAllDoctors();
      } else {
        voiceHelper.speak('抱歉，我没有理解您的指令，请再说一遍');
      }
    },
    
    // 查看所有健康数据
    viewAllHealthData() {
      uni.navigateTo({
        url: '/pages/health/data'
      });
    },
    
    // 查看健康详情
    viewHealthDetail(item) {
      let url = '';
      if (item.label === '血压') {
        url = '/pages/health/blood-pressure-detail';
      } else if (item.label === '血糖') {
        url = '/pages/health/blood-sugar-detail';
      } else if (item.label === '心率') {
        url = '/pages/health/heart-rate-detail';
      } else if (item.label === '睡眠') {
        url = '/pages/health/sleep-detail';
      } else {
        url = '/pages/health/health';
      }
      
      uni.navigateTo({
        url: url
      });
    },
    
    // 管理用药
    manageMedication() {
      uni.navigateTo({
        url: '/pages/health/medication'
      });
    },
    
    // 添加用药提醒
    addMedication() {
      uni.navigateTo({
        url: '/pages/health/add-medication'
      });
    },
    
    // 查看所有服务
    viewAllServices() {
      uni.navigateTo({
        url: '/pages/health/services'
      });
    },
    
    // 查看服务详情
    viewServiceDetail(item) {
      uni.navigateTo({
        url: `/pages/health/service-detail?id=${item.id}`
      });
    },
    
    // 查看健康档案
    viewHealthRecord() {
      uni.navigateTo({
        url: '/pages/health/record'
      });
    },
    
    // 查看档案详情
    viewRecordDetail(item) {
      uni.navigateTo({
        url: `/pages/health/record-detail?id=${item.id}`
      });
    },
    
    // 查看所有医生
    viewAllDoctors() {
      uni.navigateTo({
        url: '/pages/health/doctors'
      });
    },
    
    // 咨询医生
    consultDoctor(doctor) {
      uni.navigateTo({
        url: `/pages/health/consultation?doctorId=${doctor.id}`
      });
    },
    
    // 查看所有资讯
    viewAllNews() {
      uni.navigateTo({
        url: '/pages/health/news'
      });
    },
    
    // 查看资讯详情
    viewNewsDetail(item) {
      uni.navigateTo({
        url: `/pages/health/news-detail?id=${item.id}`
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.container {
  padding: 30rpx;
  background-color: #F5F5F5;
  min-height: 100vh;
}

.section-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 30rpx;
  
  .title-text {
    font-size: 36rpx;
    font-weight: bold;
    color: #333333;
    margin-left: 10rpx;
  }
  
  .more-btn {
    font-size: 28rpx;
    color: #999999;
  }
}

// 健康数据卡片
.health-overview {
  margin-bottom: 40rpx;
}

.health-cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20rpx;
}

.health-card {
  background-color: #FFFFFF;
  border-radius: 20rpx;
  padding: 30rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  position: relative;
}

.health-icon {
  margin-bottom: 20rpx;
}

.health-value {
  font-size: 40rpx;
  font-weight: bold;
  color: #333333;
  margin-bottom: 10rpx;
}

.health-label {
  font-size: 28rpx;
  color: #666666;
  margin-bottom: 10rpx;
}

.health-status {
  font-size: 24rpx;
  padding: 4rpx 10rpx;
  border-radius: 20rpx;
  display: inline-block;
  
  &.normal {
    background-color: #E8F5E9;
    color: #4CAF50;
  }
  
  &.good {
    background-color: #E3F2FD;
    color: #2196F3;
  }
  
  &.warning {
    background-color: #FFF3E0;
    color: #FF9800;
  }
  
  &.danger {
    background-color: #FFEBEE;
    color: #F44336;
  }
}

.health-trend {
  position: absolute;
  top: 30rpx;
  right: 30rpx;
  display: flex;
  align-items: center;
  font-size: 24rpx;
  
  &.up {
    color: #4CAF50;
  }
  
  &.down {
    color: #F44336;
  }
  
  &.stable {
    color: #2196F3;
  }
  
  text {
    margin-left: 4rpx;
  }
}

// 用药提醒
.medication-reminder {
  background-color: #FFFFFF;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 40rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.1);
}

.medication-list {
  margin-bottom: 30rpx;
}

.medication-item {
  display: flex;
  align-items: center;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #EEEEEE;
  
  &:last-child {
    border-bottom: none;
  }
}

.medication-time {
  width: 120rpx;
  text-align: center;
  margin-right: 20rpx;
  
  .time-text {
    font-size: 32rpx;
    font-weight: bold;
    color: #333333;
  }
  
  .time-status {
    font-size: 24rpx;
    margin-top: 4rpx;
    
    &.taken {
      color: #4CAF50;
    }
    
    &.pending {
      color: #FF9800;
    }
  }
}

.medication-info {
  flex: 1;
  
  .medication-name {
    font-size: 32rpx;
    color: #333333;
    margin-bottom: 4rpx;
  }
  
  .medication-dosage {
    font-size: 28rpx;
    color: #666666;
  }
}

.add-medication-btn {
  margin-top: 20rpx;
}

// 免费健康服务
.free-health-service {
  margin-bottom: 40rpx;
}

.service-scroll {
  width: 100%;
  white-space: nowrap;
}

.service-list {
  display: flex;
  padding-bottom: 10rpx;
}

.service-item {
  width: 300rpx;
  background-color: #FFFFFF;
  border-radius: 20rpx;
  overflow: hidden;
  margin-right: 20rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.1);
  display: inline-block;
  
  &:last-child {
    margin-right: 0;
  }
}

.service-info {
  padding: 20rpx;
}

.service-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333333;
  margin-bottom: 10rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.service-desc {
  font-size: 24rpx;
  color: #666666;
  margin-bottom: 10rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.service-tag {
  font-size: 22rpx;
  padding: 4rpx 10rpx;
  border-radius: 20rpx;
  display: inline-block;
  
  &.examination {
    background-color: #E8F5E9;
    color: #4CAF50;
  }
  
  &.lecture {
    background-color: #E3F2FD;
    color: #2196F3;
  }
  
  &.consultation {
    background-color: #FFF3E0;
    color: #FF9800;
  }
}

// 健康档案
.health-record {
  background-color: #FFFFFF;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 40rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.1);
}

.record-cards {
  display: flex;
  flex-direction: column;
}

.record-card {
  display: flex;
  align-items: center;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #EEEEEE;
  
  &:last-child {
    border-bottom: none;
  }
}

.record-icon {
  width: 60rpx;
  height: 60rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #F5F5F5;
  border-radius: 30rpx;
  margin-right: 20rpx;
}

.record-info {
  flex: 1;
  
  .record-title {
    font-size: 32rpx;
    color: #333333;
    margin-bottom: 4rpx;
  }
  
  .record-date {
    font-size: 24rpx;
    color: #999999;
  }
}

// 在线问诊
.online-consultation {
  background-color: #FFFFFF;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 40rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.1);
}

.doctor-list {
  display: flex;
  flex-direction: column;
}

.doctor-item {
  display: flex;
  align-items: center;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #EEEEEE;
  
  &:last-child {
    border-bottom: none;
  }
}

.doctor-info {
  flex: 1;
  margin-left: 20rpx;
  margin-right: 20rpx;
  
  .doctor-name {
    font-size: 32rpx;
    font-weight: bold;
    color: #333333;
    margin-bottom: 4rpx;
  }
  
  .doctor-title {
    font-size: 28rpx;
    color: #666666;
    margin-bottom: 4rpx;
  }
  
  .doctor-hospital {
    font-size: 24rpx;
    color: #999999;
    margin-bottom: 10rpx;
  }
  
  .doctor-tags {
    display: flex;
    flex-wrap: wrap;
    
    .tag {
      font-size: 22rpx;
      padding: 4rpx 10rpx;
      background-color: #F5F5F5;
      color: #666666;
      border-radius: 20rpx;
      margin-right: 10rpx;
      margin-bottom: 6rpx;
    }
  }
}

.doctor-action {
  display: flex;
  flex-direction: column;
  align-items: center;
  
  .consultation-price {
    display: flex;
    align-items: baseline;
    margin-bottom: 10rpx;
    
    .price-symbol {
      font-size: 24rpx;
      color: #FF6B6B;
    }
    
    .price-value {
      font-size: 32rpx;
      font-weight: bold;
      color: #FF6B6B;
    }
  }
  
  .consultation-free {
    font-size: 28rpx;
    color: #4CAF50;
    font-weight: bold;
    margin-bottom: 10rpx;
  }
}

// 健康资讯
.health-news {
  background-color: #FFFFFF;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 40rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.1);
}

.news-list {
  display: flex;
  flex-direction: column;
}

.news-item {
  display: flex;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #EEEEEE;
  
  &:last-child {
    border-bottom: none;
  }
}

.news-info {
  flex: 1;
  margin-left: 20rpx;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.news-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333333;
  margin-bottom: 10rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.news-desc {
  font-size: 24rpx;
  color: #666666;
  margin-bottom: 10rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.news-meta {
  display: flex;
  justify-content: space-between;
  font-size: 22rpx;
  color: #999999;
}

// 语音按钮
.voice-btn-container {
  position: fixed;
  bottom: 150rpx;
  right: 30rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 100;
}

.voice-btn {
  width: 120rpx;
  height: 120rpx;
  border-radius: 60rpx;
  background-color: #2196F3;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4rpx 12rpx rgba(33, 150, 243, 0.3);
  margin-bottom: 10rpx;
  
  &.recording {
    background-color: #F44336;
    animation: voice-recording 1.5s infinite;
  }
}

.voice-btn-text {
  font-size: 24rpx;
  color: #666666;
}

@keyframes voice-recording {
  0% {
    box-shadow: 0 0 0 0 rgba(244, 67, 54, 0.7);
  }
  70% {
    box-shadow: 0 0 0 20rpx rgba(244, 67, 54, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(244, 67, 54, 0);
  }
}
</style>