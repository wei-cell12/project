<template>
  <view class="container">
    <!-- 页面标题 -->
    <view class="page-header">
      <view class="header-title">法律咨询服务</view>
      <view class="header-desc">专业法律咨询，维护您的合法权益</view>
    </view>
    
    <!-- 咨询类型 -->
    <view class="section-title">
      <u-icon name="grid" color="#FF6B6B" size="20"></u-icon>
      <text class="title-text">咨询类型</text>
    </view>
    
    <view class="consultation-types">
      <view 
        class="type-card" 
        v-for="(type, index) in consultationTypes" 
        :key="index"
        :class="{ 'active': selectedType === type.id }"
        @click="selectConsultationType(type)"
      >
        <view class="type-icon">
          <u-icon :name="type.icon" :color="type.color" size="32"></u-icon>
        </view>
        <view class="type-name">{{ type.name }}</view>
        <view class="type-desc">{{ type.desc }}</view>
      </view>
    </view>
    
    <!-- 专业律师 -->
    <view class="section-title">
      <u-icon name="account" color="#FF6B6B" size="20"></u-icon>
      <text class="title-text">专业律师</text>
    </view>
    
    <view class="lawyer-list">
      <view 
        class="lawyer-card" 
        v-for="(lawyer, index) in filteredLawyers" 
        :key="index"
        @click="viewLawyerDetail(lawyer)"
      >
        <view class="lawyer-avatar">
          <image :src="lawyer.avatar" mode="aspectFill"></image>
          <view class="lawyer-status" :class="lawyer.statusClass">{{ lawyer.statusText }}</view>
        </view>
        <view class="lawyer-info">
          <view class="lawyer-name">{{ lawyer.name }}</view>
          <view class="lawyer-title">{{ lawyer.title }}</view>
          <view class="lawyer-tags">
            <text 
              class="tag" 
              v-for="(tag, tagIndex) in lawyer.tags" 
              :key="tagIndex"
            >{{ tag }}</text>
          </view>
          <view class="lawyer-desc">{{ lawyer.desc }}</view>
          <view class="lawyer-stats">
            <view class="stat-item">
              <u-icon name="star" color="#FFD700" size="16"></u-icon>
              <text>{{ lawyer.rating }}</text>
            </view>
            <view class="stat-item">
              <u-icon name="account" color="#999" size="16"></u-icon>
              <text>{{ lawyer.consultations }}次咨询</text>
            </view>
            <view class="stat-item">
              <u-icon name="clock" color="#999" size="16"></u-icon>
              <text>{{ lawyer.experience }}年经验</text>
            </view>
          </view>
        </view>
        <view class="lawyer-price">
          <text v-if="lawyer.price === 0" class="free">免费</text>
          <text v-else class="price">¥{{ lawyer.price }}</text>
          <text class="unit">/小时</text>
        </view>
      </view>
    </view>
    
    <!-- 咨询方式 -->
    <view class="section-title">
      <u-icon name="phone" color="#FF6B6B" size="20"></u-icon>
      <text class="title-text">咨询方式</text>
    </view>
    
    <view class="consultation-methods">
      <view 
        class="method-card" 
        v-for="(method, index) in consultationMethods" 
        :key="index"
        @click="selectConsultationMethod(method)"
      >
        <view class="method-icon">
          <u-icon :name="method.icon" :color="method.color" size="32"></u-icon>
        </view>
        <view class="method-name">{{ method.name }}</view>
        <view class="method-desc">{{ method.desc }}</view>
        <view class="method-time">{{ method.time }}</view>
      </view>
    </view>
    
    <!-- 咨询预约表单 -->
    <view class="booking-section" v-if="showBookingForm">
      <view class="section-title">
        <u-icon name="calendar" color="#FF6B6B" size="20"></u-icon>
        <text class="title-text">预约咨询</text>
      </view>
      
      <view class="booking-form">
        <!-- 律师选择 -->
        <view class="form-item">
          <view class="form-label">选择律师</view>
          <view class="selected-lawyer" @click="showLawyerSelector = true">
            <image v-if="selectedLawyer" :src="selectedLawyer.avatar" mode="aspectFill"></image>
            <text>{{ selectedLawyer ? selectedLawyer.name : '请选择律师' }}</text>
            <u-icon name="arrow-down" color="#999" size="16"></u-icon>
          </view>
        </view>
        
        <!-- 咨询类型 -->
        <view class="form-item">
          <view class="form-label">咨询类型</view>
          <u-picker 
            v-model="bookingForm.typeIndex" 
            :range="consultationTypes" 
            range-key="name"
            @change="onTypeChange"
          >
            <view class="picker-content">
              {{ bookingForm.typeName || '请选择咨询类型' }}
              <u-icon name="arrow-down" color="#999" size="16"></u-icon>
            </view>
          </u-picker>
        </view>
        
        <!-- 咨询方式 -->
        <view class="form-item">
          <view class="form-label">咨询方式</view>
          <u-picker 
            v-model="bookingForm.methodIndex" 
            :range="consultationMethods" 
            range-key="name"
            @change="onMethodChange"
          >
            <view class="picker-content">
              {{ bookingForm.methodName || '请选择咨询方式' }}
              <u-icon name="arrow-down" color="#999" size="16"></u-icon>
            </view>
          </u-picker>
        </view>
        
        <!-- 咨询日期 -->
        <view class="form-item">
          <view class="form-label">咨询日期</view>
          <u-picker 
            mode="date" 
            v-model="bookingForm.date" 
            @change="onDateChange"
          >
            <view class="picker-content">
              {{ bookingForm.date || '请选择日期' }}
              <u-icon name="calendar" color="#999" size="16"></u-icon>
            </view>
          </u-picker>
        </view>
        
        <!-- 咨询时间 -->
        <view class="form-item">
          <view class="form-label">咨询时间</view>
          <u-picker 
            mode="time" 
            v-model="bookingForm.time" 
            @change="onTimeChange"
          >
            <view class="picker-content">
              {{ bookingForm.time || '请选择时间' }}
              <u-icon name="clock" color="#999" size="16"></u-icon>
            </view>
          </u-picker>
        </view>
        
        <!-- 咨询时长 -->
        <view class="form-item">
          <view class="form-label">咨询时长</view>
          <u-radio-group v-model="bookingForm.duration" direction="row">
            <u-radio 
              v-for="(item, index) in durationOptions" 
              :key="index"
              :name="item.value"
              :label="item.label"
              active-color="#FF6B6B"
            ></u-radio>
          </u-radio-group>
        </view>
        
        <!-- 问题描述 -->
        <view class="form-item">
          <view class="form-label">问题描述</view>
          <u-textarea 
            v-model="bookingForm.description" 
            placeholder="请详细描述您需要咨询的法律问题"
            :custom-style="textareaStyle"
          ></u-textarea>
        </view>
        
        <!-- 相关材料 -->
        <view class="form-item">
          <view class="form-label">相关材料</view>
          <view class="upload-section">
            <view class="upload-btn" @click="uploadFile">
              <u-icon name="plus" color="#999" size="24"></u-icon>
              <text>上传材料</text>
            </view>
            <view class="uploaded-files">
              <view 
                class="file-item" 
                v-for="(file, index) in uploadedFiles" 
                :key="index"
              >
                <u-icon name="file-text" color="#FF6B6B" size="20"></u-icon>
                <text>{{ file.name }}</text>
                <u-icon name="close" color="#999" size="16" @click="removeFile(index)"></u-icon>
              </view>
            </view>
          </view>
        </view>
        
        <!-- 联系方式 -->
        <view class="form-item">
          <view class="form-label">联系方式</view>
          <u-input 
            v-model="bookingForm.contact" 
            placeholder="请输入您的联系电话"
          ></u-input>
        </view>
        
        <!-- 提交按钮 -->
        <view class="form-submit">
          <u-button type="primary" size="large" @click="submitBooking">
            <u-icon name="checkmark" color="#fff" size="20"></u-icon>
            提交预约
          </u-button>
        </view>
      </view>
    </view>
    
    <!-- 律师选择器 -->
    <u-popup v-model="showLawyerSelector" mode="bottom" height="70%">
      <view class="lawyer-selector">
        <view class="selector-header">
          <text>选择律师</text>
          <u-icon name="close" @click="showLawyerSelector = false"></u-icon>
        </view>
        <scroll-view scroll-y="true" class="selector-content">
          <view 
            class="selector-item" 
            v-for="(lawyer, index) in filteredLawyers" 
            :key="index"
            @click="selectLawyer(lawyer)"
          >
            <image :src="lawyer.avatar" mode="aspectFill"></image>
            <view class="selector-info">
              <view class="selector-name">{{ lawyer.name }}</view>
              <view class="selector-title">{{ lawyer.title }}</view>
              <view class="selector-tags">
                <text 
                  class="tag" 
                  v-for="(tag, tagIndex) in lawyer.tags" 
                  :key="tagIndex"
                >{{ tag }}</text>
              </view>
              <view class="selector-price">
                <text v-if="lawyer.price === 0" class="free">免费</text>
                <text v-else class="price">¥{{ lawyer.price }}/小时</text>
              </view>
            </view>
          </view>
        </scroll-view>
      </view>
    </u-popup>
    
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
        <text>{{ isRecording ? '正在录音...' : '语音咨询' }}</text>
      </view>
    </view>
  </view>
</template>

<script>
var vk = uni.vk;
export default {
  data() {
    return {
      selectedType: 'inheritance',
      showBookingForm: false,
      showLawyerSelector: false,
      selectedLawyer: null,
      isRecording: false,
      consultationTypes: [
        {
          id: 'inheritance',
          name: '财产继承',
          desc: '遗嘱、遗产分配、继承纠纷',
          icon: 'gift',
          color: '#FF6B6B'
        },
        {
          id: 'support',
          name: '赡养纠纷',
          desc: '赡养义务、赡养费、赡养方式',
          icon: 'heart',
          color: '#4CAF50'
        },
        {
          id: 'consumer',
          name: '消费维权',
          desc: '商品质量、服务纠纷、虚假宣传',
          icon: 'shopping-cart',
          color: '#2196F3'
        },
        {
          id: 'contract',
          name: '合同纠纷',
          desc: '购房合同、服务合同、租赁合同',
          icon: 'file-text',
          color: '#9C27B0'
        }
      ],
      lawyers: [
        {
          id: 1,
          name: '王律师',
          title: '资深律师',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
          tags: ['财产继承', '遗嘱', '家庭法'],
          desc: '专注家庭法律事务20年，处理过大量继承纠纷案件',
          rating: 4.9,
          consultations: 526,
          experience: 20,
          price: 200,
          types: ['inheritance'],
          status: 'online',
          statusText: '在线',
          statusClass: 'online'
        },
        {
          id: 2,
          name: '李律师',
          title: '高级律师',
          avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150',
          tags: ['赡养纠纷', '家庭法', '民事调解'],
          desc: '擅长处理赡养纠纷，注重调解，保护老年人权益',
          rating: 4.8,
          consultations: 385,
          experience: 15,
          price: 150,
          types: ['support'],
          status: 'online',
          statusText: '在线',
          statusClass: 'online'
        },
        {
          id: 3,
          name: '张律师',
          title: '专业律师',
          avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
          tags: ['消费维权', '产品质量', '服务纠纷'],
          desc: '专注消费者权益保护，成功处理多起大型消费维权案件',
          rating: 4.7,
          consultations: 412,
          experience: 12,
          price: 100,
          types: ['consumer'],
          status: 'busy',
          statusText: '忙碌',
          statusClass: 'busy'
        },
        {
          id: 4,
          name: '刘律师',
          title: '高级律师',
          avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150',
          tags: ['合同纠纷', '购房合同', '租赁合同'],
          desc: '专业处理各类合同纠纷，尤其擅长房产相关法律事务',
          rating: 4.9,
          consultations: 298,
          experience: 18,
          price: 180,
          types: ['contract'],
          status: 'offline',
          statusText: '离线',
          statusClass: 'offline'
        },
        {
          id: 5,
          name: '陈律师',
          title: '免费法律援助',
          avatar: 'https://images.unsplash.com/photo-1557862921-37829c790f19?w=150',
          tags: ['综合法律', '法律援助', '公益服务'],
          desc: '提供免费法律咨询服务，致力于帮助经济困难的老年人',
          rating: 4.8,
          consultations: 632,
          experience: 10,
          price: 0,
          types: ['inheritance', 'support', 'consumer', 'contract'],
          status: 'online',
          statusText: '在线',
          statusClass: 'online'
        }
      ],
      consultationMethods: [
        {
          id: 'online',
          name: '在线咨询',
          desc: '通过视频或文字进行远程咨询',
          icon: 'phone',
          color: '#FF6B6B',
          time: '全天候可预约'
        },
        {
          id: 'phone',
          name: '电话咨询',
          desc: '通过电话进行语音咨询',
          icon: 'telephone',
          color: '#4CAF50',
          time: '工作日 9:00-18:00'
        },
        {
          id: 'offline',
          name: '线下咨询',
          desc: '到律师事务所面对面咨询',
          icon: 'map-marker',
          color: '#2196F3',
          time: '需提前预约'
        }
      ],
      bookingForm: {
        typeIndex: null,
        typeName: '',
        methodIndex: null,
        methodName: '',
        date: '',
        time: '',
        duration: 1,
        description: '',
        contact: ''
      },
      durationOptions: [
        { value: 1, label: '1小时' },
        { value: 2, label: '2小时' }
      ],
      uploadedFiles: [],
      textareaStyle: {
        height: '120rpx'
      }
    }
  },
  computed: {
    filteredLawyers() {
      if (this.selectedType === 'all') {
        return this.lawyers;
      }
      return this.lawyers.filter(lawyer => 
        lawyer.types.includes(this.selectedType)
      );
    }
  },
  methods: {
    // 选择咨询类型
    selectConsultationType(type) {
      this.selectedType = type.id;
      this.bookingForm.typeIndex = this.consultationTypes.findIndex(t => t.id === type.id);
      this.bookingForm.typeName = type.name;
    },
    
    // 查看律师详情
    viewLawyerDetail(lawyer) {
      vk.navigateTo('/pages/legal/lawyer-detail?id=' + lawyer.id);
    },
    
    // 选择律师
    selectLawyer(lawyer) {
      this.selectedLawyer = lawyer;
      this.showLawyerSelector = false;
    },
    
    // 选择咨询方式
    selectConsultationMethod(method) {
      this.bookingForm.methodIndex = this.consultationMethods.findIndex(m => m.id === method.id);
      this.bookingForm.methodName = method.name;
      this.showBookingForm = true;
    },
    
    // 类型变更
    onTypeChange(e) {
      const index = e.detail.value;
      this.bookingForm.typeName = this.consultationTypes[index].name;
    },
    
    // 方式变更
    onMethodChange(e) {
      const index = e.detail.value;
      this.bookingForm.methodName = this.consultationMethods[index].name;
    },
    
    // 日期变更
    onDateChange(e) {
      this.bookingForm.date = e.detail.value;
    },
    
    // 时间变更
    onTimeChange(e) {
      this.bookingForm.time = e.detail.value;
    },
    
    // 上传文件
    uploadFile() {
      uni.chooseFile({
        count: 5,
        extension: ['.png', '.jpg', '.jpeg', '.pdf', '.doc', '.docx'],
        success: (res) => {
          for (let i = 0; i < res.tempFiles.length; i++) {
            this.uploadedFiles.push({
              name: res.tempFiles[i].name,
              path: res.tempFiles[i].path
            });
          }
          vk.toast('文件上传成功');
        }
      });
    },
    
    // 删除文件
    removeFile(index) {
      this.uploadedFiles.splice(index, 1);
    },
    
    // 提交预约
    submitBooking() {
      // 表单验证
      if (!this.selectedLawyer) {
        return vk.toast('请选择律师');
      }
      
      if (!this.bookingForm.typeName) {
        return vk.toast('请选择咨询类型');
      }
      
      if (!this.bookingForm.methodName) {
        return vk.toast('请选择咨询方式');
      }
      
      if (!this.bookingForm.date) {
        return vk.toast('请选择咨询日期');
      }
      
      if (!this.bookingForm.time) {
        return vk.toast('请选择咨询时间');
      }
      
      if (!this.bookingForm.description) {
        return vk.toast('请填写问题描述');
      }
      
      if (!this.bookingForm.contact) {
        return vk.toast('请填写联系方式');
      }
      
      // 提交预约请求
      vk.showLoading('提交中...');
      
      // 模拟API请求
      setTimeout(() => {
        vk.hideLoading();
        
        // 预约成功
        vk.showModal({
          title: '预约成功',
          content: `您已成功预约${this.selectedLawyer.name}的法律咨询服务，咨询时间：${this.bookingForm.date} ${this.bookingForm.time}`,
          showCancel: false,
          success: () => {
            // 跳转到预约成功页面
            vk.navigateTo('/pages/legal/booking-success');
          }
        });
      }, 1500);
    },
    
    // 语音助手
    toggleVoiceAssistant() {
      if (this.isRecording) {
        // 停止录音，进行语音识别
        this.isRecording = false;
        
        vk.showLoading('识别中...');
        
        // 模拟语音识别结果
        setTimeout(() => {
          vk.hideLoading();
          
          // 模拟识别结果："我想咨询财产继承问题"
          const recognizedText = '我想咨询财产继承问题';
          
          // 处理语音识别结果
          this.processVoiceCommand(recognizedText);
        }, 1500);
      } else {
        // 开始录音
        this.isRecording = true;
        
        // 模拟开始语音识别
        vk.toast('开始录音，请说出您的法律问题');
      }
    },
    
    // 处理语音命令
    processVoiceCommand(text) {
      // 简单的语音命令处理逻辑
      if (text.includes('继承') || text.includes('遗产')) {
        this.selectedType = 'inheritance';
        this.bookingForm.typeIndex = 0;
        this.bookingForm.typeName = '财产继承';
        this.showBookingForm = true;
        vk.toast('已为您选择财产继承咨询');
      } else if (text.includes('赡养')) {
        this.selectedType = 'support';
        this.bookingForm.typeIndex = 1;
        this.bookingForm.typeName = '赡养纠纷';
        this.showBookingForm = true;
        vk.toast('已为您选择赡养纠纷咨询');
      } else if (text.includes('消费') || text.includes('维权')) {
        this.selectedType = 'consumer';
        this.bookingForm.typeIndex = 2;
        this.bookingForm.typeName = '消费维权';
        this.showBookingForm = true;
        vk.toast('已为您选择消费维权咨询');
      } else if (text.includes('合同')) {
        this.selectedType = 'contract';
        this.bookingForm.typeIndex = 3;
        this.bookingForm.typeName = '合同纠纷';
        this.showBookingForm = true;
        vk.toast('已为您选择合同纠纷咨询');
      } else {
        vk.toast('抱歉，未能识别您的需求，请重试');
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.container {
  padding: 30rpx;
  background-color: #f8f8f8;
  min-height: 100vh;
}

.page-header {
  background: linear-gradient(135deg, #FF6B6B, #FF8E8E);
  border-radius: 20rpx;
  padding: 40rpx 30rpx;
  margin-bottom: 30rpx;
  color: white;
  
  .header-title {
    font-size: 40rpx;
    font-weight: bold;
    margin-bottom: 10rpx;
  }
  
  .header-desc {
    font-size: 28rpx;
    opacity: 0.9;
  }
}

.section-title {
  display: flex;
  align-items: center;
  margin: 40rpx 0 20rpx;
  
  .title-text {
    font-size: 34rpx;
    font-weight: bold;
    color: #333;
    margin-left: 10rpx;
  }
}

.consultation-types {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  margin-bottom: 30rpx;
  
  .type-card {
    width: 48%;
    background: white;
    border-radius: 20rpx;
    padding: 30rpx 20rpx;
    margin-bottom: 20rpx;
    text-align: center;
    box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
    transition: all 0.3s ease;
    
    &.active {
      background: #FFF5F5;
      border: 2rpx solid #FF6B6B;
      transform: translateY(-5rpx);
    }
    
    .type-icon {
      margin-bottom: 15rpx;
    }
    
    .type-name {
      font-size: 30rpx;
      font-weight: bold;
      color: #333;
      margin-bottom: 8rpx;
    }
    
    .type-desc {
      font-size: 24rpx;
      color: #666;
      line-height: 1.4;
    }
  }
}

.lawyer-list {
  margin-bottom: 30rpx;
  
  .lawyer-card {
    background: white;
    border-radius: 20rpx;
    padding: 30rpx;
    margin-bottom: 20rpx;
    display: flex;
    box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
    
    .lawyer-avatar {
      position: relative;
      width: 120rpx;
      height: 120rpx;
      border-radius: 60rpx;
      overflow: hidden;
      margin-right: 20rpx;
      flex-shrink: 0;
      
      image {
        width: 100%;
        height: 100%;
      }
      
      .lawyer-status {
        position: absolute;
        bottom: 0;
        right: 0;
        width: 36rpx;
        height: 36rpx;
        border-radius: 18rpx;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 18rpx;
        color: white;
        
        &.online {
          background: #4CAF50;
        }
        
        &.busy {
          background: #FF9800;
        }
        
        &.offline {
          background: #999;
        }
      }
    }
    
    .lawyer-info {
      flex: 1;
      
      .lawyer-name {
        font-size: 32rpx;
        font-weight: bold;
        color: #333;
        margin-bottom: 5rpx;
      }
      
      .lawyer-title {
        font-size: 26rpx;
        color: #666;
        margin-bottom: 10rpx;
      }
      
      .lawyer-tags {
        display: flex;
        flex-wrap: wrap;
        margin-bottom: 10rpx;
        
        .tag {
          background: #FFF5F5;
          color: #FF6B6B;
          font-size: 22rpx;
          padding: 4rpx 12rpx;
          border-radius: 20rpx;
          margin-right: 10rpx;
          margin-bottom: 8rpx;
        }
      }
      
      .lawyer-desc {
        font-size: 26rpx;
        color: #666;
        margin-bottom: 15rpx;
        line-height: 1.4;
      }
      
      .lawyer-stats {
        display: flex;
        
        .stat-item {
          display: flex;
          align-items: center;
          font-size: 24rpx;
          color: #999;
          margin-right: 20rpx;
          
          text {
            margin-left: 5rpx;
          }
        }
      }
    }
    
    .lawyer-price {
      display: flex;
      align-items: baseline;
      justify-content: center;
      flex-direction: column;
      
      .free {
        font-size: 36rpx;
        font-weight: bold;
        color: #4CAF50;
      }
      
      .price {
        font-size: 36rpx;
        font-weight: bold;
        color: #FF6B6B;
      }
      
      .unit {
        font-size: 24rpx;
        color: #999;
      }
    }
  }
}

.consultation-methods {
  display: flex;
  justify-content: space-between;
  margin-bottom: 30rpx;
  
  .method-card {
    flex: 1;
    background: white;
    border-radius: 20rpx;
    padding: 30rpx 20rpx;
    margin: 0 10rpx;
    text-align: center;
    box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
    transition: all 0.3s ease;
    
    &:first-child {
      margin-left: 0;
    }
    
    &:last-child {
      margin-right: 0;
    }
    
    &:active {
      transform: translateY(-5rpx);
    }
    
    .method-icon {
      margin-bottom: 15rpx;
    }
    
    .method-name {
      font-size: 30rpx;
      font-weight: bold;
      color: #333;
      margin-bottom: 10rpx;
    }
    
    .method-desc {
      font-size: 24rpx;
      color: #666;
      margin-bottom: 8rpx;
    }
    
    .method-time {
      font-size: 22rpx;
      color: #999;
    }
  }
}

.booking-section {
  background: white;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.booking-form {
  .form-item {
    margin-bottom: 30rpx;
    
    .form-label {
      font-size: 30rpx;
      color: #333;
      margin-bottom: 15rpx;
      font-weight: bold;
    }
    
    .selected-lawyer {
      display: flex;
      align-items: center;
      background: #f8f8f8;
      padding: 20rpx;
      border-radius: 15rpx;
      
      image {
        width: 60rpx;
        height: 60rpx;
        border-radius: 30rpx;
        margin-right: 15rpx;
      }
      
      text {
        flex: 1;
        font-size: 28rpx;
        color: #333;
      }
    }
    
    .picker-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: #f8f8f8;
      padding: 20rpx;
      border-radius: 15rpx;
      font-size: 28rpx;
      color: #333;
    }
    
    .upload-section {
      .upload-btn {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        background: #f8f8f8;
        padding: 40rpx;
        border-radius: 15rpx;
        border: 2rpx dashed #ddd;
        
        text {
          font-size: 26rpx;
          color: #999;
          margin-top: 10rpx;
        }
      }
      
      .uploaded-files {
        margin-top: 20rpx;
        
        .file-item {
          display: flex;
          align-items: center;
          background: #f8f8f8;
          padding: 15rpx;
          border-radius: 10rpx;
          margin-bottom: 10rpx;
          
          text {
            flex: 1;
            font-size: 26rpx;
            color: #333;
            margin: 0 10rpx;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }
        }
      }
    }
  }
  
  .form-submit {
    margin-top: 40rpx;
  }
}

.lawyer-selector {
  .selector-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 30rpx;
    border-bottom: 1rpx solid #eee;
    
    text {
      font-size: 32rpx;
      font-weight: bold;
      color: #333;
    }
  }
  
  .selector-content {
    height: calc(100% - 100rpx);
    
    .selector-item {
      display: flex;
      align-items: center;
      padding: 30rpx;
      border-bottom: 1rpx solid #f5f5f5;
      
      image {
        width: 80rpx;
        height: 80rpx;
        border-radius: 40rpx;
        margin-right: 20rpx;
      }
      
      .selector-info {
        flex: 1;
        
        .selector-name {
          font-size: 30rpx;
          font-weight: bold;
          color: #333;
          margin-bottom: 5rpx;
        }
        
        .selector-title {
          font-size: 24rpx;
          color: #666;
          margin-bottom: 8rpx;
        }
        
        .selector-tags {
          display: flex;
          flex-wrap: wrap;
          margin-bottom: 8rpx;
          
          .tag {
            background: #FFF5F5;
            color: #FF6B6B;
            font-size: 22rpx;
            padding: 4rpx 12rpx;
            border-radius: 20rpx;
            margin-right: 10rpx;
            margin-bottom: 8rpx;
          }
        }
        
        .selector-price {
          .free {
            font-size: 28rpx;
            font-weight: bold;
            color: #4CAF50;
          }
          
          .price {
            font-size: 28rpx;
            font-weight: bold;
            color: #FF6B6B;
          }
        }
      }
    }
  }
}

.voice-assistant {
  position: fixed;
  right: 30rpx;
  bottom: 150rpx;
  z-index: 100;
  
  .voice-btn {
    width: 120rpx;
    height: 120rpx;
    border-radius: 60rpx;
    background: white;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    box-shadow: 0 8rpx 20rpx rgba(255, 107, 107, 0.3);
    
    &.recording {
      background: #FF6B6B;
      animation: pulse 1.5s infinite;
    }
    
    text {
      font-size: 22rpx;
      margin-top: 8rpx;
      color: #FF6B6B;
      
      .recording & {
        color: white;
      }
    }
  }
}

@keyframes pulse {
  0% {
    box-shadow: 0 0 0 0 rgba(255, 107, 107, 0.7);
  }
  70% {
    box-shadow: 0 0 0 20rpx rgba(255, 107, 107, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(255, 107, 107, 0);
  }
}
</style>