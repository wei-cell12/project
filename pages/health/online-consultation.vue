<template>
  <view class="container">
    <u-navbar title="在线问诊" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="online-consultation">
      <view class="consultation-type">
        <view class="section-title">问诊方式</view>
        <view class="type-cards">
          <view 
            v-for="(type, index) in consultationTypes" 
            :key="index" 
            class="type-card"
            :class="{ active: selectedType === index }"
            @click="selectType(index)"
          >
            <view class="card-icon">
              <u-icon :name="type.icon" :color="selectedType === index ? '#ffffff' : type.color" size="60"></u-icon>
            </view>
            <view class="card-title">{{ type.title }}</view>
            <view class="card-desc">{{ type.description }}</view>
            <view class="card-price">
              <text class="price-symbol">¥</text>
              <text class="price-value">{{ type.price }}</text>
              <text class="price-unit">/次</text>
            </view>
          </view>
        </view>
      </view>
      
      <view class="department-selection" v-if="selectedType !== null">
        <view class="section-title">选择科室</view>
        <view class="department-grid">
          <view 
            v-for="(dept, index) in departments" 
            :key="index" 
            class="department-item"
            :class="{ active: selectedDepartment === index }"
            @click="selectDepartment(index)"
          >
            <view class="dept-icon">
              <u-icon :name="dept.icon" :color="selectedDepartment === index ? '#ffffff' : dept.color" size="48"></u-icon>
            </view>
            <text class="dept-name">{{ dept.name }}</text>
          </view>
        </view>
      </view>
      
      <view class="doctor-selection" v-if="selectedDepartment !== null">
        <view class="section-header">
          <text class="section-title">选择医生</text>
          <text class="section-action" @click="viewAllDoctors">查看全部</text>
        </view>
        
        <view class="doctor-list">
          <view 
            v-for="(doctor, index) in doctorList" 
            :key="index" 
            class="doctor-item"
            :class="{ selected: selectedDoctor === index }"
            @click="selectDoctor(index)"
          >
            <image class="doctor-avatar" :src="doctor.avatar" mode="aspectFill"></image>
            <view class="doctor-info">
              <view class="doctor-name">{{ doctor.name }}</view>
              <view class="doctor-title">{{ doctor.title }}</view>
              <view class="doctor-hospital">{{ doctor.hospital }}</view>
              <view class="doctor-tags">
                <text 
                  v-for="(tag, tagIndex) in doctor.tags" 
                  :key="tagIndex" 
                  class="doctor-tag"
                >
                  {{ tag }}
                </text>
              </view>
              <view class="doctor-stats">
                <text class="stat-item">问诊量 {{ doctor.consultations }}</text>
                <text class="stat-item">好评率 {{ doctor.rating }}%</text>
              </view>
            </view>
            <view class="doctor-price">
              <text class="price-value">¥{{ doctor.price }}</text>
              <text class="price-unit">/次</text>
            </view>
          </view>
        </view>
      </view>
      
      <view class="consultation-time" v-if="selectedDoctor !== null">
        <view class="section-title">选择时间</view>
        <view class="time-options">
          <view 
            v-for="(time, index) in timeOptions" 
            :key="index" 
            class="time-item"
            :class="{ active: selectedTime === index }"
            @click="selectTime(index)"
          >
            <text class="time-date">{{ time.date }}</text>
            <text class="time-period">{{ time.period }}</text>
            <text class="time-status" :class="time.status">{{ time.statusText }}</text>
          </view>
        </view>
      </view>
      
      <view class="patient-info" v-if="selectedTime !== null">
        <view class="section-title">患者信息</view>
        <u-form :model="patientForm" ref="patientForm" :rules="rules" :label-style="labelStyle">
          <u-form-item label="患者姓名" prop="name" required>
            <u-input 
              v-model="patientForm.name" 
              placeholder="请输入患者姓名"
              :custom-style="inputStyle"
            ></u-input>
          </u-form-item>
          
          <u-form-item label="性别" prop="gender" required>
            <u-radio-group v-model="patientForm.gender" @change="radioGroupChange">
              <u-radio 
                v-for="(item, index) in genderOptions" 
                :key="index" 
                :name="item.value"
                :custom-style="radioStyle"
              >
                {{ item.label }}
              </u-radio>
            </u-radio-group>
          </u-form-item>
          
          <u-form-item label="年龄" prop="age" required>
            <u-input 
              v-model="patientForm.age" 
              type="number"
              placeholder="请输入年龄"
              :custom-style="inputStyle"
            ></u-input>
          </u-form-item>
          
          <u-form-item label="症状描述" prop="symptoms">
            <u-input 
              v-model="patientForm.symptoms" 
              type="textarea"
              placeholder="请描述您的症状"
              :custom-style="textareaStyle"
            ></u-input>
          </u-form-item>
        </u-form>
      </view>
      
      <view class="bottom-actions" v-if="selectedTime !== null">
        <u-button 
          type="default" 
          @click="cancel" 
          :custom-style="cancelButtonStyle"
        >
          取消
        </u-button>
        <u-button 
          type="primary" 
          @click="submitConsultation" 
          :custom-style="submitButtonStyle"
          :disabled="!isFormValid"
        >
          确认预约
        </u-button>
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
      consultationTypes: [
        {
          title: '图文问诊',
          description: '通过文字和图片咨询医生',
          icon: 'chat',
          color: '#4A90E2',
          price: 30
        },
        {
          title: '语音问诊',
          description: '通过语音与医生交流',
          icon: 'volume',
          color: '#4CD964',
          price: 50
        },
        {
          title: '视频问诊',
          description: '面对面与医生沟通',
          icon: 'camera',
          color: '#FF9500',
          price: 80
        },
        {
          title: '专家问诊',
          description: '三甲医院专家一对一',
          icon: 'star',
          color: '#FF3B30',
          price: 150
        }
      ],
      selectedType: null,
      departments: [
        {
          name: '内科',
          icon: 'heart',
          color: '#FF3B30'
        },
        {
          name: '外科',
          icon: 'cut',
          color: '#4A90E2'
        },
        {
          name: '骨科',
          icon: 'account',
          color: '#4CD964'
        },
        {
          name: '妇科',
          icon: 'woman',
          color: '#FF9500'
        },
        {
          name: '儿科',
          icon: 'baby',
          color: '#5856D6'
        },
        {
          name: '眼科',
          icon: 'eye',
          color: '#007AFF'
        },
        {
          name: '耳鼻喉科',
          icon: 'volume',
          color: '#34C759'
        },
        {
          name: '皮肤科',
          icon: 'man',
          color: '#FF3B30'
        }
      ],
      selectedDepartment: null,
      doctorList: [
        {
          id: 1,
          name: '王医生',
          title: '主任医师',
          hospital: '北京协和医院',
          department: '内科',
          avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
          tags: ['糖尿病', '高血压', '心血管'],
          consultations: 1258,
          rating: 98,
          price: 50
        },
        {
          id: 2,
          name: '李医生',
          title: '副主任医师',
          hospital: '北京朝阳医院',
          department: '骨科',
          avatar: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
          tags: ['关节炎', '骨质疏松', '腰腿痛'],
          consultations: 892,
          rating: 96,
          price: 40
        },
        {
          id: 3,
          name: '张医生',
          title: '主治医师',
          hospital: '北京友谊医院',
          department: '眼科',
          avatar: 'https://images.unsplash.com/photo-1559839734-49b21256e1b9?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
          tags: ['白内障', '青光眼', '眼底病'],
          consultations: 657,
          rating: 95,
          price: 30
        }
      ],
      selectedDoctor: null,
      timeOptions: [
        {
          date: '今天',
          period: '09:00-10:00',
          status: 'available',
          statusText: '可预约'
        },
        {
          date: '今天',
          period: '10:00-11:00',
          status: 'available',
          statusText: '可预约'
        },
        {
          date: '今天',
          period: '14:00-15:00',
          status: 'busy',
          statusText: '已约满'
        },
        {
          date: '明天',
          period: '09:00-10:00',
          status: 'available',
          statusText: '可预约'
        },
        {
          date: '明天',
          period: '10:00-11:00',
          status: 'available',
          statusText: '可预约'
        },
        {
          date: '后天',
          period: '09:00-10:00',
          status: 'available',
          statusText: '可预约'
        }
      ],
      selectedTime: null,
      patientForm: {
        name: '',
        gender: '',
        age: '',
        symptoms: ''
      },
      genderOptions: [
        { label: '男', value: 'male' },
        { label: '女', value: 'female' }
      ],
      rules: {
        name: [
          { required: true, message: '请输入患者姓名', trigger: 'blur' }
        ],
        gender: [
          { required: true, message: '请选择性别', trigger: 'change' }
        ],
        age: [
          { required: true, message: '请输入年龄', trigger: 'blur' }
        ]
      },
      labelStyle: {
        fontSize: '32rpx',
        fontWeight: 'bold'
      },
      inputStyle: {
        fontSize: '30rpx'
      },
      textareaStyle: {
        fontSize: '30rpx',
        height: '120rpx'
      },
      radioStyle: {
        fontSize: '30rpx'
      },
      cancelButtonStyle: {
        fontSize: '32rpx',
        height: '88rpx',
        width: '300rpx'
      },
      submitButtonStyle: {
        fontSize: '32rpx',
        height: '88rpx',
        width: '300rpx'
      }
    };
  },
  computed: {
    isFormValid() {
      return this.patientForm.name && this.patientForm.gender && this.patientForm.age;
    }
  },
  methods: {
    selectType(index) {
      this.selectedType = index;
      this.selectedDepartment = null;
      this.selectedDoctor = null;
      this.selectedTime = null;
    },
    selectDepartment(index) {
      this.selectedDepartment = index;
      this.selectedDoctor = null;
      this.selectedTime = null;
      this.loadDoctors();
    },
    loadDoctors() {
      // 根据科室加载医生列表
      // 这里简化处理，实际应用中需要调用API
    },
    selectDoctor(index) {
      this.selectedDoctor = index;
      this.selectedTime = null;
    },
    selectTime(index) {
      if (this.timeOptions[index].status === 'busy') {
        uni.showToast({
          title: '该时段已约满',
          icon: 'none'
        });
        return;
      }
      this.selectedTime = index;
    },
    radioGroupChange(e) {
      this.patientForm.gender = e;
    },
    viewAllDoctors() {
      uni.navigateTo({
        url: '/pages/health/doctors'
      });
    },
    submitConsultation() {
      this.$refs.patientForm.validate(valid => {
        if (valid) {
          // 提交预约
          uni.showLoading({
            title: '预约中...'
          });
          
          setTimeout(() => {
            uni.hideLoading();
            uni.showToast({
              title: '预约成功',
              icon: 'success'
            });
            
            // 跳转到支付页面
            setTimeout(() => {
              uni.navigateTo({
                url: '/pages/health/consultation-payment'
              });
            }, 1500);
          }, 2000);
        } else {
          uni.showToast({
            title: '请填写完整信息',
            icon: 'none'
          });
        }
      });
    },
    cancel() {
      uni.navigateBack();
    }
  }
};
</script>

<style lang="scss" scoped>
.container {
  background-color: #f5f5f5;
  min-height: 100vh;
}

.online-consultation {
  padding: 20rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 20rpx;
}

.consultation-type {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.type-cards {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
}

.type-card {
  width: 48%;
  background-color: #f5f5f5;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  text-align: center;
  
  &.active {
    background: linear-gradient(to right, #4A90E2, #7B68EE);
    color: #ffffff;
  }
}

.card-icon {
  margin-bottom: 15rpx;
}

.card-title {
  font-size: 30rpx;
  font-weight: bold;
  margin-bottom: 10rpx;
}

.card-desc {
  font-size: 24rpx;
  margin-bottom: 15rpx;
}

.card-price {
  display: flex;
  align-items: baseline;
  justify-content: center;
}

.price-symbol {
  font-size: 24rpx;
}

.price-value {
  font-size: 36rpx;
  font-weight: bold;
}

.price-unit {
  font-size: 22rpx;
}

.department-selection {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.department-grid {
  display: flex;
  flex-wrap: wrap;
}

.department-item {
  width: 25%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20rpx 0;
  border-radius: 15rpx;
  
  &.active {
    background-color: rgba(74, 144, 226, 0.1);
  }
}

.dept-icon {
  margin-bottom: 15rpx;
}

.dept-name {
  font-size: 26rpx;
  color: #333;
}

.doctor-selection {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
}

.section-action {
  font-size: 28rpx;
  color: #4A90E2;
}

.doctor-list {
  
}

.doctor-item {
  display: flex;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
  
  &:last-child {
    border-bottom: none;
  }
  
  &.selected {
    background-color: rgba(74, 144, 226, 0.05);
    margin: 0 -30rpx;
    padding-left: 30rpx;
    padding-right: 30rpx;
  }
}

.doctor-avatar {
  width: 120rpx;
  height: 120rpx;
  border-radius: 60rpx;
  margin-right: 20rpx;
}

.doctor-info {
  flex: 1;
}

.doctor-name {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 5rpx;
}

.doctor-title {
  font-size: 26rpx;
  color: #666;
  margin-bottom: 5rpx;
}

.doctor-hospital {
  font-size: 24rpx;
  color: #999;
  margin-bottom: 10rpx;
}

.doctor-tags {
  display: flex;
  flex-wrap: wrap;
  margin-bottom: 10rpx;
}

.doctor-tag {
  font-size: 22rpx;
  padding: 5rpx 10rpx;
  border-radius: 8rpx;
  background-color: rgba(74, 144, 226, 0.1);
  color: #4A90E2;
  margin-right: 10rpx;
  margin-bottom: 8rpx;
}

.doctor-stats {
  display: flex;
}

.stat-item {
  font-size: 24rpx;
  color: #666;
  margin-right: 20rpx;
}

.doctor-price {
  display: flex;
  align-items: baseline;
  margin-left: 20rpx;
}

.price-value {
  font-size: 36rpx;
  font-weight: bold;
  color: #FF3B30;
}

.price-unit {
  font-size: 22rpx;
  color: #666;
  margin-left: 5rpx;
}

.consultation-time {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.time-options {
  
}

.time-item {
  display: flex;
  align-items: center;
  padding: 20rpx;
  border-radius: 15rpx;
  margin-bottom: 15rpx;
  background-color: #f5f5f5;
  
  &.active {
    background-color: rgba(74, 144, 226, 0.1);
  }
}

.time-date {
  font-size: 28rpx;
  font-weight: bold;
  color: #333;
  margin-right: 20rpx;
  width: 100rpx;
}

.time-period {
  font-size: 28rpx;
  color: #333;
  flex: 1;
}

.time-status {
  font-size: 26rpx;
  
  &.available {
    color: #4CD964;
  }
  
  &.busy {
    color: #FF3B30;
  }
}

.patient-info {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.bottom-actions {
  display: flex;
  justify-content: space-between;
}
</style>