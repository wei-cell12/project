<template>
  <view class="container">
    <!-- 顶部欢迎区域 -->
    <view class="welcome-section">
      <view class="weather-info">
        <view class="weather">
          <u-icon name="warning" color="#FFD700" size="36"></u-icon>
          <text class="temperature">26°C</text>
          <text class="weather-desc">晴朗</text>
        </view>
        <view class="date">{{ currentDate }}</view>
      </view>
      <view class="greeting">
        <view class="greeting-text">{{ greetingText }}</view>
        <view class="user-name">{{ userName }}</view>
      </view>
      <view class="voice-btn" @click="startVoiceInteraction">
        <u-icon name="mic" color="#fff" size="24"></u-icon>
      </view>
    </view>

    <!-- 每日打卡按钮 -->
    <view class="checkin-section">
      <view class="checkin-btn" @click="dailyCheckIn">
        <view class="pulse-ring"></view>
        <view class="checkin-icon">
          <u-icon name="checkmark" color="#fff" size="48"></u-icon>
        </view>
        <view class="checkin-text">每日打卡</view>
        <view class="checkin-time" v-if="lastCheckInTime">上次打卡: {{ lastCheckInTime }}</view>
      </view>
    </view>

    <!-- 快捷功能入口 -->
    <view class="quick-functions">
      <view class="function-item" v-for="(item, index) in quickFunctions" :key="index" @click="navigateTo(item.path)">
        <view class="function-icon" :style="{ backgroundColor: item.bgColor }">
          <u-icon :name="item.icon" :color="item.color" size="36"></u-icon>
        </view>
        <view class="function-name">{{ item.name }}</view>
      </view>
    </view>

    <!-- 健康数据概览 -->
    <view class="health-overview">
      <view class="section-header">
        <view class="section-title">健康数据</view>
        <view class="section-more" @click="navigateTo('/pages/health/health')">
          <text>查看详情</text>
          <u-icon name="arrow-right" color="#999" size="16"></u-icon>
        </view>
      </view>
      <view class="health-cards">
        <view class="health-card" v-for="(item, index) in healthData" :key="index" @click="navigateToHealthDetail(item)">
          <view class="card-header">
            <view class="card-icon" :style="{ backgroundColor: item.bgColor }">
              <u-icon :name="item.icon" :color="item.color" size="28"></u-icon>
            </view>
            <text class="card-title">{{ item.title }}</text>
            <view class="card-trend" :class="item.trend">
              <u-icon :name="item.trendIcon" :color="item.trendColor" size="16"></u-icon>
              <text>{{ item.trendText }}</text>
            </view>
          </view>
          <view class="card-value" :style="{ color: item.color }">{{ item.value }}</view>
          <view class="card-status" :class="item.status">{{ item.statusText }}</view>
          <view class="card-time">{{ item.time }}</view>
          <view class="card-progress">
            <view class="progress-bar" :style="{ width: item.progress + '%', backgroundColor: item.color }"></view>
          </view>
        </view>
      </view>
    </view>

    <!-- 今日提醒 -->
    <view class="today-reminders">
      <view class="section-header">
        <view class="section-title">今日提醒</view>
        <view class="section-more" @click="navigateTo('/pages/health/medication')">
          <text>全部</text>
          <u-icon name="arrow-right" color="#999" size="16"></u-icon>
        </view>
      </view>
      <view class="reminder-list">
        <view class="reminder-item" v-for="(item, index) in reminders" :key="index" @click="handleReminder(item)">
          <view class="reminder-icon" :style="{ backgroundColor: item.bgColor }">
            <u-icon :name="item.icon" :color="item.color" size="20"></u-icon>
          </view>
          <view class="reminder-content">
            <view class="reminder-title">{{ item.title }}</view>
            <view class="reminder-time">{{ item.time }}</view>
          </view>
          <view class="reminder-status" :class="item.status">
            {{ item.statusText }}
          </view>
        </view>
      </view>
    </view>

    <!-- 服务推荐 -->
    <view class="service-recommendation">
      <view class="section-header">
        <view class="section-title">服务推荐</view>
        <view class="section-more" @click="navigateTo('/pages/service/service')">
          <text>更多服务</text>
          <u-icon name="arrow-right" color="#999" size="16"></u-icon>
        </view>
      </view>
      <scroll-view scroll-x="true" class="service-scroll">
        <view class="service-list">
          <view class="service-card" v-for="(item, index) in recommendedServices" :key="index" @click="navigateTo(item.path)">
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
      </scroll-view>
    </view>

    <!-- 活动资讯 -->
    <view class="activity-news">
      <view class="section-header">
        <view class="section-title">活动资讯</view>
        <view class="section-more" @click="navigateTo('/pages/activity/activity')">
          <text>更多活动</text>
          <u-icon name="arrow-right" color="#999" size="16"></u-icon>
        </view>
      </view>
      <view class="news-list">
        <view class="news-item" v-for="(item, index) in activityNews" :key="index" @click="handleActivityJump(item)">
          <image class="news-image" :src="item.image" mode="aspectFill"></image>
          <view class="news-content">
            <view class="news-title">{{ item.title }}</view>
            <view class="news-desc">{{ item.desc }}</view>
            <view class="news-info">
              <view class="news-date">{{ item.date }}</view>
              <view class="news-views">
                <u-icon name="eye" color="#999" size="14"></u-icon>
                <text>{{ item.views }}</text>
              </view>
            </view>
          </view>
        </view>
      </view>
    </view>

    <!-- 语音交互弹窗 -->
    <u-popup v-model="showVoiceModal" mode="center" width="80%" border-radius="20">
      <view class="voice-modal">
        <view class="voice-modal-header">
          <text>语音助手</text>
          <u-icon name="close" @click="showVoiceModal = false"></u-icon>
        </view>
        <view class="voice-modal-content">
          <view class="voice-animation" :class="{ 'recording': isRecording }">
            <view class="voice-wave" v-for="(item, index) in 5" :key="index"></view>
          </view>
          <view class="voice-text">{{ voiceText }}</view>
        </view>
        <view class="voice-modal-footer">
          <view class="voice-btn-cancel" @click="cancelVoice">取消</view>
          <view class="voice-btn-confirm" @click="confirmVoice">确定</view>
        </view>
      </view>
    </u-popup>
  </view>
</template>

<script>
var vk = uni.vk;
export default {
  data() {
    return {
      currentDate: '',
      greetingText: '',
      userName: '张大爷',
      showVoiceModal: false,
      isRecording: false,
      voiceText: '点击开始说话...',
      lastCheckInTime: '',
      checkInDays: 0,
      
      // 快捷功能
      quickFunctions: [
        { name: '健康监测', icon: 'heart', color: '#FF6B6B', bgColor: '#FFE8E8', path: '/pages/health/health' },
        { name: '用药提醒', icon: 'calendar', color: '#4CAF50', bgColor: '#E8F5E9', path: '/pages/health/medication' },
        { name: '生活服务', icon: 'home', color: '#2196F3', bgColor: '#E3F2FD', path: '/pages/service/service' },
       { name: '日常帮助', icon: 'question', color: '#FF9800', bgColor: '#FFF3E0', path: '/pages/dailyhelp/dailyhelp' },
        { name: '活动报名', icon: 'star', color: '#FF6B6B', bgColor: '#FFE8E8', path: '/pages/activity/activity' },
        { name: '情感陪伴', icon: 'heart-fill', color: '#9C27B0', bgColor: '#F3E5F5', path: '/pages/companion/companion' }
      ],
      
      // 健康数据
      healthData: [
        { 
          title: '血压', 
          icon: 'heart', 
          color: '#FF6B6B', 
          bgColor: '#FFE8E8',
          value: '120/80', 
          status: 'normal', 
          statusText: '正常', 
          time: '今天 08:30',
          trend: 'stable',
          trendIcon: 'minus',
          trendColor: '#4CAF50',
          trendText: '稳定',
          progress: 75,
          detailPath: '/pages/health/blood-pressure'
        },
        { 
          title: '血糖', 
          icon: 'heart-fill', 
          color: '#4CAF50', 
          bgColor: '#E8F5E9',
          value: '5.6', 
          status: 'normal', 
          statusText: '正常', 
          time: '今天 07:00',
          trend: 'down',
          trendIcon: 'arrow-down',
          trendColor: '#4CAF50',
          trendText: '下降',
          progress: 60,
          detailPath: '/pages/health/blood-sugar'
        },
        { 
          title: '心率', 
          icon: 'heart', 
          color: '#2196F3', 
          bgColor: '#E3F2FD',
          value: '72', 
          status: 'normal', 
          statusText: '正常', 
          time: '今天 09:15',
          trend: 'up',
          trendIcon: 'arrow-up',
          trendColor: '#FF9800',
          trendText: '上升',
          progress: 80,
          detailPath: '/pages/health/heart-rate'
        },
        { 
          title: '步数', 
          icon: 'map', 
          color: '#FF9800', 
          bgColor: '#FFF3E0',
          value: '3,256', 
          status: 'low', 
          statusText: '偏低', 
          time: '今天 10:00',
          trend: 'down',
          trendIcon: 'arrow-down',
          trendColor: '#F44336',
          trendText: '偏低',
          progress: 30,
          detailPath: '/pages/health/steps'
        }
      ],
      
      // 今日提醒
      reminders: [
        { title: '服用降压药', time: '08:00', icon: 'heart', color: '#FF6B6B', bgColor: '#FFE8E8', status: 'completed', statusText: '已完成' },
        { title: '测量血糖', time: '12:00', icon: 'heart-fill', color: '#4CAF50', bgColor: '#E8F5E9', status: 'pending', statusText: '待完成' },
        { title: '社区健康讲座', time: '14:30', icon: 'calendar', color: '#2196F3', bgColor: '#E3F2FD', status: 'pending', statusText: '待参加' },
        { title: '服用降糖药', time: '18:00', icon: 'heart', color: '#FF6B6B', bgColor: '#FFE8E8', status: 'pending', statusText: '待完成' }
      ],
      
      // 推荐服务
      recommendedServices: [
        { title: '家政清洁', desc: '专业家政服务，让家更整洁', price: '80', unit: '/次', image: '/static/housecleaning.jpg', path: '/pages/service/housekeeping' },
        { title: '营养配餐', desc: '科学搭配，健康饮食', price: '25', unit: '/份', image: 'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60', path: '/pages/service/meal' },
        { title: '健康体检', desc: '免费体检，关爱健康', price: null, unit: null, image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60', path: '/pages/health/health' },
        { title: '理发服务', desc: '上门理发，方便快捷', price: '30', unit: '/次', image: '/static/hair-cutting.jpg', path: '/pages/service/bath' }
      ],
      
      // 活动资讯
      activityNews: [
        { 
          title: '社区老年书法班开课啦', 
          desc: '专业书法老师授课，丰富老年文化生活', 
          date: '2024-01-15', 
          views: 128,
          image: '/static/old-writing.jpg',
          url: 'http://www.szlnxh.com/showinfo-4-41569-0.html'
        },
        { 
          title: '老年人健康知识讲座', 
          desc: '邀请三甲医院专家讲解老年人常见病预防', 
          date: '2024-01-14', 
          views: 256,
          image: '/static/old-teaching.webp',
          url: 'https://www.sohu.com/a/910222712_121118846'
        },
        {
          title: '春季老年旅游团报名', 
          desc: '组织春季赏花旅游，名额有限，先报先得', 
          date: '2024-01-13', 
          views: 189,
          image: '/static/traveling.png',
          url: 'https://www.crtsbj.com/tours/domestic/'
        }
      ]
    };
  },
  onLoad() {
    this.initPage();
  },
  onShow() {
    this.updateDateTime();
  },
  methods: {
	   navigateTo(url) {
	      uni.navigateTo({
	        url: url
	      });
	    },
		
    // 初始化页面
    initPage() {
      this.updateDateTime();
      this.setGreetingText();
      this.loadCheckInData();
      this.checkScheduledNotifications();
    },
    
    // 更新日期时间
    updateDateTime() {
      const now = new Date();
      const year = now.getFullYear();
      const month = now.getMonth() + 1;
      const day = now.getDate();
      const weekDays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
      const weekDay = weekDays[now.getDay()];
      
      this.currentDate = `${year}年${month}月${day}日 ${weekDay}`;
    },
    
    // 检查计划中的通知
    checkScheduledNotifications() {
      try {
        const nextNotificationTime = uni.getStorageSync('nextNotificationTime');
        if (!nextNotificationTime) return;
        
        const now = new Date().getTime();
        if (now >= nextNotificationTime) {
          // 时间已到，发送通知
          this.sendNotificationToRelatives();
          // 清除已触发的通知时间
          uni.removeStorageSync('nextNotificationTime');
        }
      } catch (e) {
        console.error('检查计划通知失败', e);
      }
    },
    
    // 设置问候语
    setGreetingText() {
      const hour = new Date().getHours();
      
      if (hour < 6) {
        this.greetingText = '夜深了，注意休息';
      } else if (hour < 9) {
        this.greetingText = '早上好';
      } else if (hour < 12) {
        this.greetingText = '上午好';
      } else if (hour < 14) {
        this.greetingText = '中午好';
      } else if (hour < 17) {
        this.greetingText = '下午好';
      } else if (hour < 19) {
        this.greetingText = '傍晚好';
      } else if (hour < 22) {
        this.greetingText = '晚上好';
      } else {
        this.greetingText = '夜深了，早点休息';
      }
    },
    
    // 开始语音交互
    startVoiceInteraction() {
      this.showVoiceModal = true;
      this.voiceText = '点击开始说话...';
      this.isRecording = false;
    },
    
    // 取消语音
    cancelVoice() {
      this.showVoiceModal = false;
      this.isRecording = false;
    },
    
    // 确认语音
    confirmVoice() {
      if (this.isRecording) {
        // 停止录音
        this.isRecording = false;
        this.voiceText = '识别中...';
        
        // 模拟语音识别
        setTimeout(() => {
          this.voiceText = '已识别：我想查看健康数据';
          setTimeout(() => {
            this.showVoiceModal = false;
            this.navigateTo('/pages/health/health');
          }, 1500);
        }, 2000);
      } else {
        // 开始录音
        this.isRecording = true;
        this.voiceText = '正在录音...';
      }
    },
    
    // 紧急呼叫
    callEmergency() {
      uni.showModal({
        title: '紧急呼叫',
        content: '是否立即拨打紧急联系人电话？',
        confirmText: '立即拨打',
        success: (res) => {
          if (res.confirm) {
            uni.makePhoneCall({
              phoneNumber: '13800138000',
              success: () => {
                this.$u.toast('已拨打紧急联系人电话');
              },
              fail: () => {
                this.$u.toast('拨打失败，请重试');
              }
            });
          }
        }
      });
    },
    
    // 加载打卡数据
    loadCheckInData() {
      try {
        const checkInData = uni.getStorageSync('checkInData') || {};
        const today = new Date().toDateString();
        
        if (checkInData.lastCheckInDate === today) {
          this.lastCheckInTime = checkInData.lastCheckInTime || '';
          this.checkInDays = checkInData.checkInDays || 0;
        } else {
          this.lastCheckInTime = checkInData.lastCheckInTime || '';
          this.checkInDays = checkInData.checkInDays || 0;
          
          // 检查是否超过24小时未打卡
          if (checkInData.lastCheckInDate && checkInData.lastCheckInTime) {
            const lastCheckInDate = new Date(checkInData.lastCheckInDate);
            const lastCheckInDateTime = new Date(`${checkInData.lastCheckInDate} ${checkInData.lastCheckInTime}`);
            const now = new Date();
            const diffHours = (now - lastCheckInDateTime) / (1000 * 60 * 60);
            
            if (diffHours > 24) {
              this.checkNotificationSettings();
            }
          }
        }
      } catch (e) {
        console.error('加载打卡数据失败', e);
      }
    },
    
    // 每日打卡
    dailyCheckIn() {
      const today = new Date().toDateString();
      const now = new Date();
      const timeString = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
      
      try {
        const checkInData = uni.getStorageSync('checkInData') || {};
        
        if (checkInData.lastCheckInDate === today) {
          this.$u.toast('今日已打卡');
          return;
        }
        
        // 更新打卡数据
        const newCheckInData = {
          lastCheckInDate: today,
          lastCheckInTime: timeString,
          checkInDays: (checkInData.checkInDays || 0) + 1
        };
        
        uni.setStorageSync('checkInData', newCheckInData);
        
        this.lastCheckInTime = timeString;
        this.checkInDays = newCheckInData.checkInDays;
        
        this.$u.toast('打卡成功！');
        
        // 打卡成功后，清除已安排的通知
        uni.removeStorageSync('nextNotificationTime');
        
      } catch (e) {
        console.error('打卡失败', e);
        this.$u.toast('打卡失败，请重试');
      }
    },
    
    // 检查通知设置
    checkNotificationSettings() {
      try {
        const notificationSettings = uni.getStorageSync('notificationSettings') || {};
        const hasNotificationConfig = notificationSettings.email || notificationSettings.sms || notificationSettings.wechat;
        
        if (!hasNotificationConfig) {
          // 如果没有配置通知方式，跳转到通知配置页面
          uni.showModal({
            title: '通知配置',
            content: '检测到您已超过24小时未打卡，请先配置亲属通知方式',
            confirmText: '去配置',
            success: (res) => {
              if (res.confirm) {
                uni.navigateTo({
                  url: '/pages/user/notification-settings'
                });
              }
            }
          });
        } else {
          // 已配置通知方式，发送通知
          this.sendNotificationToRelatives();
        }
      } catch (e) {
        console.error('检查通知设置失败', e);
      }
    },
    
    // 发送亲属通知
    sendNotificationToRelatives() {
      try {
        const notificationSettings = uni.getStorageSync('notificationSettings') || {};
        const checkInData = uni.getStorageSync('checkInData') || {};
        const userInfo = uni.getStorageSync('userInfo') || {};
        
        // 获取通知时间设置
        const hours = notificationSettings.timing?.hours || 24;
        const frequency = notificationSettings.timing?.frequency || 'once';
        
        // 构建通知内容
        const notificationContent = {
          userName: userInfo.name || this.userName,
          lastCheckInTime: checkInData.lastCheckInTime || '未知',
          hoursSinceLastCheckIn: this.getHoursSinceLastCheckIn(),
          timestamp: new Date().toISOString(),
          message: `【紧急通知】您的亲人${userInfo.name || this.userName}已超过${hours}小时未打卡，最后打卡时间：${checkInData.lastCheckInTime || '未知'}。请及时确认其安全状况。`
        };
        
        // 记录通知发送历史
        this.recordNotificationHistory(notificationContent);
        
        // 发送邮件通知
        if (notificationSettings.email?.enabled && notificationSettings.email.recipient) {
          this.sendEmailNotification(notificationSettings.email, notificationContent);
        }
        
        // 发送短信通知
        if (notificationSettings.sms?.enabled && notificationSettings.sms.phone) {
          this.sendSMSNotification(notificationSettings.sms, notificationContent);
        }
        
        // 发送公众号通知
        if (notificationSettings.wechat?.enabled && notificationSettings.wechat.wechatId) {
          this.sendWeChatNotification(notificationSettings.wechat, notificationContent);
        }
        
        // 根据频率设置下次提醒
        this.scheduleNextNotification(frequency);
        
        this.$u.toast('已通知亲属');
      } catch (e) {
        console.error('发送亲属通知失败', e);
      }
    },
    
    // 记录通知发送历史
    recordNotificationHistory(content) {
      try {
        let history = uni.getStorageSync('notificationHistory') || [];
        history.unshift({
          ...content,
          id: Date.now(),
          read: false
        });
        
        // 只保留最近30条记录
        if (history.length > 30) {
          history = history.slice(0, 30);
        }
        
        uni.setStorageSync('notificationHistory', history);
      } catch (e) {
        console.error('记录通知历史失败', e);
      }
    },
    
    // 安排下次通知
    scheduleNextNotification(frequency) {
      try {
        let nextNotificationTime;
        const now = new Date();
        
        switch (frequency) {
          case '6h':
            nextNotificationTime = now.getTime() + 6 * 60 * 60 * 1000;
            break;
          case '12h':
            nextNotificationTime = now.getTime() + 12 * 60 * 60 * 1000;
            break;
          case 'daily':
            // 每天同一时间
            const tomorrow = new Date(now);
            tomorrow.setDate(tomorrow.getDate() + 1);
            nextNotificationTime = tomorrow.getTime();
            break;
          default:
            // 仅一次，不安排下次通知
            return;
        }
        
        uni.setStorageSync('nextNotificationTime', nextNotificationTime);
      } catch (e) {
        console.error('安排下次通知失败', e);
      }
    },
    
    // 计算距离上次打卡的小时数
    getHoursSinceLastCheckIn() {
      try {
        const checkInData = uni.getStorageSync('checkInData') || {};
        if (!checkInData.lastCheckInDate || !checkInData.lastCheckInTime) return '未知';
        
        const lastCheckInDateTime = new Date(`${checkInData.lastCheckInDate} ${checkInData.lastCheckInTime}`);
        const now = new Date();
        const diffHours = Math.floor((now - lastCheckInDateTime) / (1000 * 60 * 60));
        
        return `${diffHours}小时`;
      } catch (e) {
        console.error('计算时间差失败', e);
        return '未知';
      }
    },
    
    // 发送邮件通知（模拟）
    sendEmailNotification(emailConfig, content) {
      console.log('发送邮件通知:', emailConfig.recipient, content);
      
      // 构建邮件内容
      const emailContent = {
        to: emailConfig.recipient,
        subject: `【银发守护者】安全提醒 - ${content.userName}长时间未打卡`,
        body: `
尊敬的${emailConfig.relation || '亲属'}：

${content.message}

请及时联系您的亲人确认安全状况。

此邮件由"银发守护者"老人关怀平台自动发送，请勿回复。
如有疑问，请联系平台客服。
        `,
        timestamp: content.timestamp
      };
      
      // 实际应用中，这里应该调用后端API发送邮件
      // 这里只是模拟
      setTimeout(() => {
        console.log('邮件通知已发送:', emailContent);
        uni.showToast({
          title: `已向${emailConfig.relation || '亲属'}发送邮件通知`,
          icon: 'none',
          duration: 2000
        });
      }, 1000);
    },
    
    // 发送短信通知（模拟）
    sendSMSNotification(smsConfig, content) {
      console.log('发送短信通知:', smsConfig.phone, content);
      
      // 构建短信内容
      const smsContent = {
        phone: smsConfig.phone,
        message: content.message,
        timestamp: content.timestamp
      };
      
      // 实际应用中，这里应该调用后端API发送短信
      // 这里只是模拟
      setTimeout(() => {
        console.log('短信通知已发送:', smsContent);
        uni.showToast({
          title: `已向${smsConfig.relation || '亲属'}发送短信通知`,
          icon: 'none',
          duration: 2000
        });
      }, 1000);
    },
    
    // 发送公众号通知（模拟）
    sendWeChatNotification(wechatConfig, content) {
      console.log('发送公众号通知:', wechatConfig.wechatId, content);
      
      // 构建公众号消息内容
      const wechatContent = {
        openid: wechatConfig.wechatId,
        templateId: 'safety_reminder',
        data: {
          first: {
            value: '安全提醒',
            color: '#FF0000'
          },
          keyword1: {
            value: content.userName,
            color: '#173177'
          },
          keyword2: {
            value: content.hoursSinceLastCheckIn,
            color: '#173177'
          },
          keyword3: {
            value: content.lastCheckInTime,
            color: '#173177'
          },
          remark: {
            value: '请及时联系您的亲人确认安全状况。',
            color: '#173177'
          }
        },
        timestamp: content.timestamp
      };
      
      // 实际应用中，这里应该调用后端API发送公众号消息
      // 这里只是模拟
      setTimeout(() => {
        console.log('公众号通知已发送:', wechatContent);
        uni.showToast({
          title: `已向${wechatConfig.relation || '亲属'}发送公众号通知`,
          icon: 'none',
          duration: 2000
        });
      }, 1000);
    },
    
    // 处理提醒
    handleReminder(item) {
      if (item.status === 'completed') {
        this.$u.toast('该提醒已完成');
        return;
      }
      
      uni.showModal({
        title: item.title,
        content: `确认已完成"${item.title}"？`,
        confirmText: '已完成',
        success: (res) => {
          if (res.confirm) {
            // 更新提醒状态
            item.status = 'completed';
            item.statusText = '已完成';
            this.$u.toast('已标记为完成');
          }
        }
      });
    },
    
    // 页面导航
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
    
    // 导航到健康详情
    navigateToHealthDetail(item) {
      if (item.detailPath) {
        this.navigateTo(item.detailPath);
      } else {
        this.navigateTo('/pages/health/health');
      }
    },
    
    // 处理活动跳转
    handleActivityJump(item) {
      // 判断当前条目是 外链(url) 还是 内部页面(path)
      if(item.url) { // 有url=外部网页，走webview跳转
        this.navigateTo(`/pages/webview/webview?link=${encodeURIComponent(item.url)}`)
      } else if(item.path) { // 有path=内部页面，走原有的跳转逻辑
        this.navigateTo(item.path)
      } else { // 兜底防错
        uni.showToast({ title: '暂无相关链接', icon: 'none' })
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

// 欢迎区域
.welcome-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: linear-gradient(135deg, #FF6B6B, #FF8E8E);
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  color: white;
  
  .weather-info {
    .weather {
      display: flex;
      align-items: center;
      margin-bottom: 10rpx;
      
      .temperature {
        font-size: 32rpx;
        font-weight: bold;
        margin-left: 10rpx;
      }
      
      .weather-desc {
        font-size: 24rpx;
        margin-left: 10rpx;
        opacity: 0.9;
      }
    }
    
    .date {
      font-size: 24rpx;
      opacity: 0.9;
    }
  }
  
  .greeting {
    text-align: center;
    
    .greeting-text {
      font-size: 28rpx;
      margin-bottom: 8rpx;
    }
    
    .user-name {
      font-size: 36rpx;
      font-weight: bold;
    }
  }
  
  .voice-btn {
    width: 80rpx;
    height: 80rpx;
    background-color: rgba(255, 255, 255, 0.2);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}

// 签到区域
.checkin-section {
  display: flex;
  justify-content: center;
  margin-bottom: 30rpx;
  
  .checkin-btn {
    position: relative;
    width: 220rpx;
    height: 220rpx;
    background: linear-gradient(135deg, #4A90E2, #5BA0F2);
    border-radius: 50%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    color: white;
    box-shadow: 0 8rpx 30rpx rgba(74, 144, 226, 0.4);
    transition: all 0.3s ease;
    
    &:active {
      transform: scale(0.95);
    }
    
    .pulse-ring {
      position: absolute;
      top: -10rpx;
      left: -10rpx;
      width: calc(100% + 20rpx);
      height: calc(100% + 20rpx);
      border: 6rpx solid rgba(74, 144, 226, 0.5);
      border-radius: 50%;
      animation: pulse 2s infinite;
    }
    
    .checkin-icon {
      margin-bottom: 12rpx;
      z-index: 1;
    }
    
    .checkin-text {
      font-size: 36rpx;
      font-weight: bold;
      margin-bottom: 8rpx;
      z-index: 1;
    }
    
    .checkin-time {
      font-size: 24rpx;
      opacity: 0.9;
      z-index: 1;
      text-align: center;
      max-width: 180rpx;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }
}

// 紧急呼叫区域
.emergency-section {
  display: flex;
  justify-content: center;
  margin-bottom: 30rpx;
  
  .emergency-btn {
    position: relative;
    width: 200rpx;
    height: 200rpx;
    background-color: #FF5252;
    border-radius: 50%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    color: white;
    box-shadow: 0 8rpx 20rpx rgba(255, 82, 82, 0.3);
    
    .pulse-ring {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      border: 4rpx solid #FF5252;
      border-radius: 50%;
      animation: pulse 2s infinite;
    }
    
    .emergency-icon {
      margin-bottom: 10rpx;
    }
    
    .emergency-text {
      font-size: 32rpx;
      font-weight: bold;
    }
  }
}

// 快捷功能
.quick-functions {
  display: flex;
  justify-content: space-between;
  margin-bottom: 30rpx;
  
  .function-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 22%;
    
    .function-icon {
      width: 100rpx;
      height: 100rpx;
      border-radius: 20rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 16rpx;
    }
    
    .function-name {
      font-size: 26rpx;
      color: #333;
      text-align: center;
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

// 健康数据概览
.health-overview {
  background-color: white;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  
  .health-cards {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    
    .health-card {
      width: 48%;
      background-color: #f8f8f8;
      border-radius: 16rpx;
      padding: 24rpx;
      margin-bottom: 20rpx;
      position: relative;
      overflow: hidden;
      transition: all 0.3s ease;
      
      &:active {
        transform: scale(0.98);
        background-color: #f0f0f0;
      }
      
      .card-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 16rpx;
        
        .card-icon {
          width: 48rpx;
          height: 48rpx;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .card-title {
          font-size: 30rpx;
          color: #333;
          font-weight: 500;
          flex: 1;
          margin-left: 12rpx;
        }
        
        .card-trend {
          display: flex;
          align-items: center;
          font-size: 22rpx;
          
          &.up {
            color: #F44336;
          }
          
          &.down {
            color: #4CAF50;
          }
          
          &.stable {
            color: #4CAF50;
          }
          
          text {
            margin-left: 4rpx;
          }
        }
      }
      
      .card-value {
        font-size: 44rpx;
        font-weight: bold;
        margin-bottom: 12rpx;
      }
      
      .card-status {
        font-size: 26rpx;
        margin-bottom: 10rpx;
        font-weight: 500;
        
        &.normal {
          color: #4CAF50;
        }
        
        &.low {
          color: #FF9800;
        }
        
        &.high {
          color: #F44336;
        }
      }
      
      .card-time {
        font-size: 22rpx;
        color: #999;
        margin-bottom: 16rpx;
      }
      
      .card-progress {
        height: 6rpx;
        background-color: #eee;
        border-radius: 3rpx;
        overflow: hidden;
        
        .progress-bar {
          height: 100%;
          border-radius: 3rpx;
          transition: width 0.5s ease;
        }
      }
    }
  }
}

// 今日提醒
.today-reminders {
  background-color: white;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  
  .reminder-list {
    .reminder-item {
      display: flex;
      align-items: center;
      padding: 20rpx 0;
      border-bottom: 1rpx solid #f0f0f0;
      
      &:last-child {
        border-bottom: none;
      }
      
      .reminder-icon {
        width: 60rpx;
        height: 60rpx;
        border-radius: 12rpx;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-right: 20rpx;
      }
      
      .reminder-content {
        flex: 1;
        
        .reminder-title {
          font-size: 28rpx;
          color: #333;
          margin-bottom: 6rpx;
        }
        
        .reminder-time {
          font-size: 24rpx;
          color: #999;
        }
      }
      
      .reminder-status {
        padding: 6rpx 16rpx;
        border-radius: 20rpx;
        font-size: 24rpx;
        
        &.completed {
          background-color: #E8F5E9;
          color: #4CAF50;
        }
        
        &.pending {
          background-color: #FFF3E0;
          color: #FF9800;
        }
      }
    }
  }
}

// 服务推荐
.service-recommendation {
  background-color: white;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  
  .service-scroll {
    width: 100%;
    white-space: nowrap;
    
    .service-list {
      display: inline-flex;
      
      .service-card {
        width: 280rpx;
        margin-right: 20rpx;
        border-radius: 12rpx;
        overflow: hidden;
        background-color: #f8f8f8;
        
        .service-image {
          width: 100%;
          height: 160rpx;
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
          }
          
          .service-price {
            display: flex;
            align-items: baseline;
            
            .price-symbol {
              font-size: 24rpx;
              color: #FF6B6B;
            }
            
            .price-value {
              font-size: 32rpx;
              font-weight: bold;
              color: #FF6B6B;
              margin: 0 4rpx;
            }
            
            .price-unit {
              font-size: 22rpx;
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
}

// 活动资讯
.activity-news {
  background-color: white;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  
  .news-list {
    .news-item {
      display: flex;
      margin-bottom: 20rpx;
      
      &:last-child {
        margin-bottom: 0;
      }
      
      .news-image {
        width: 200rpx;
        height: 140rpx;
        border-radius: 12rpx;
        margin-right: 20rpx;
        flex-shrink: 0;
      }
      
      .news-content {
        flex: 1;
        
        .news-title {
          font-size: 28rpx;
          font-weight: bold;
          color: #333;
          margin-bottom: 8rpx;
          line-height: 1.4;
        }
        
        .news-desc {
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
        
        .news-info {
          display: flex;
          justify-content: space-between;
          align-items: center;
          
          .news-date {
            font-size: 22rpx;
            color: #999;
          }
          
          .news-views {
            display: flex;
            align-items: center;
            font-size: 22rpx;
            color: #999;
            
            text {
              margin-left: 4rpx;
            }
          }
        }
      }
    }
  }
}

// 语音交互弹窗
.voice-modal {
  padding: 30rpx;
  
  .voice-modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30rpx;
    
    text {
      font-size: 32rpx;
      font-weight: bold;
      color: #333;
    }
  }
  
  .voice-modal-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 40rpx;
    
    .voice-animation {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 100rpx;
      margin-bottom: 30rpx;
      
      .voice-wave {
        width: 8rpx;
        height: 40rpx;
        background-color: #FF6B6B;
        margin: 0 6rpx;
        border-radius: 4rpx;
        animation: wave 1.2s infinite ease-in-out;
        
        &:nth-child(1) { animation-delay: -1.2s; }
        &:nth-child(2) { animation-delay: -1.0s; }
        &:nth-child(3) { animation-delay: -0.8s; }
        &:nth-child(4) { animation-delay: -0.6s; }
        &:nth-child(5) { animation-delay: -0.4s; }
        
        .recording & {
          animation: wave 0.5s infinite ease-in-out;
          
          &:nth-child(1) { animation-delay: -0.5s; }
          &:nth-child(2) { animation-delay: -0.4s; }
          &:nth-child(3) { animation-delay: -0.3s; }
          &:nth-child(4) { animation-delay: -0.2s; }
          &:nth-child(5) { animation-delay: -0.1s; }
        }
      }
    }
    
    .voice-text {
      font-size: 28rpx;
      color: #666;
      text-align: center;
    }
  }
  
  .voice-modal-footer {
    display: flex;
    
    view {
      flex: 1;
      height: 80rpx;
      line-height: 80rpx;
      text-align: center;
      border-radius: 40rpx;
      font-size: 28rpx;
    }
    
    .voice-btn-cancel {
      background-color: #f5f5f5;
      color: #666;
      margin-right: 20rpx;
    }
    
    .voice-btn-confirm {
      background-color: #FF6B6B;
      color: white;
    }
  }
}

// 动画效果
@keyframes pulse {
  0% {
    transform: scale(0.95);
    opacity: 1;
  }
  70% {
    transform: scale(1.1);
    opacity: 0;
  }
  100% {
    transform: scale(0.95);
    opacity: 0;
  }
}

@keyframes wave {
  0%, 40%, 100% {
    transform: scaleY(0.6);
  }
  20% {
    transform: scaleY(1);
  }
}
</style>