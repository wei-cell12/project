<template>
  <view class="container">
    <u-navbar title="编辑用药提醒" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="edit-reminder">
      <u-form :model="reminderForm" ref="reminderForm" :rules="rules" label-width="200">
        <!-- 基本信息 -->
        <view class="form-section">
          <view class="section-title">基本信息</view>
          
          <u-form-item label="药品名称" prop="medicationName" required>
            <u-input 
              v-model="reminderForm.medicationName" 
              placeholder="请输入药品名称"
              :custom-style="inputStyle"
            ></u-input>
          </u-form-item>
          
          <u-form-item label="药品类型" prop="medicationType" required>
            <u-picker 
              mode="selector" 
              v-model="typeIndex" 
              :range="medicationTypes"
              range-key="name"
              @change="onTypeChange"
            >
              <view class="picker-content">
                {{ reminderForm.medicationType || '请选择药品类型' }}
                <u-icon name="arrow-down" size="28" color="#999999"></u-icon>
              </view>
            </u-picker>
          </u-form-item>
          
          <u-form-item label="用药剂量" prop="dosage" required>
            <view class="dosage-input">
              <u-input 
                v-model="reminderForm.dosage" 
                placeholder="请输入剂量"
                type="number"
                :custom-style="inputStyle"
              ></u-input>
              <u-picker 
                mode="selector" 
                v-model="unitIndex" 
                :range="dosageUnits"
                range-key="name"
                @change="onUnitChange"
              >
                <view class="unit-picker">
                  {{ reminderForm.unit || '单位' }}
                  <u-icon name="arrow-down" size="28" color="#999999"></u-icon>
                </view>
              </u-picker>
            </view>
          </u-form-item>
          
          <u-form-item label="用药频率" prop="frequency" required>
            <u-picker 
              mode="selector" 
              v-model="frequencyIndex" 
              :range="frequencies"
              range-key="name"
              @change="onFrequencyChange"
            >
              <view class="picker-content">
                {{ reminderForm.frequency || '请选择用药频率' }}
                <u-icon name="arrow-down" size="28" color="#999999"></u-icon>
              </view>
            </u-picker>
          </u-form-item>
        </view>
        
        <!-- 用药时间 -->
        <view class="form-section">
          <view class="section-title">用药时间</view>
          
          <view class="time-settings">
            <view class="time-item" v-for="(time, index) in reminderForm.times" :key="index">
              <view class="time-label">{{ getTimeLabel(index) }}</view>
              <u-picker 
                mode="time" 
                v-model="time.time" 
                :params="timeParams"
                @change="onTimeChange(index, $event)"
              >
                <view class="time-picker">
                  {{ time.time || '选择时间' }}
                  <u-icon name="clock" size="28" color="#4A90E2"></u-icon>
                </view>
              </u-picker>
              
              <u-button 
                v-if="reminderForm.times.length > 1"
                type="error" 
                size="mini" 
                @click="removeTime(index)"
                :custom-style="deleteButtonStyle"
              >
                删除
              </u-button>
            </view>
            
            <u-button 
              v-if="reminderForm.times.length < maxTimes"
              type="default" 
              size="mini" 
              @click="addTime"
              :custom-style="addButtonStyle"
            >
              <u-icon name="plus" size="28" color="#4A90E2"></u-icon>
              添加时间
            </u-button>
          </view>
        </view>
        
        <!-- 提醒设置 -->
        <view class="form-section">
          <view class="section-title">提醒设置</view>
          
          <u-form-item label="提醒方式" prop="reminderMethods">
            <view class="reminder-methods">
              <view 
                v-for="(method, index) in reminderMethods" 
                :key="index"
                class="method-item"
                @click="toggleMethod(method.value)"
              >
                <view class="method-icon" :class="{ active: reminderForm.reminderMethods.includes(method.value) }">
                  <u-icon :name="method.icon" size="40" :color="reminderForm.reminderMethods.includes(method.value) ? '#ffffff' : '#999999'"></u-icon>
                </view>
                <text class="method-name">{{ method.name }}</text>
              </view>
            </view>
          </u-form-item>
          
          <u-form-item label="提醒音量" prop="volume" v-if="reminderForm.reminderMethods.includes('sound')">
            <view class="volume-setting">
              <u-slider 
                v-model="reminderForm.volume" 
                :min="0" 
                :max="100"
                active-color="#4A90E2"
                @change="onVolumeChange"
              ></u-slider>
              <text class="volume-value">{{ reminderForm.volume }}%</text>
            </view>
          </u-form-item>
          
          <u-form-item label="提前提醒" prop="advanceMinutes">
            <u-picker 
              mode="selector" 
              v-model="advanceIndex" 
              :range="advanceOptions"
              range-key="name"
              @change="onAdvanceChange"
            >
              <view class="picker-content">
                {{ reminderForm.advanceMinutes ? `${reminderForm.advanceMinutes}分钟` : '不提前提醒' }}
                <u-icon name="arrow-down" size="28" color="#999999"></u-icon>
              </view>
            </u-picker>
          </u-form-item>
        </view>
        
        <!-- 用药周期 -->
        <view class="form-section">
          <view class="section-title">用药周期</view>
          
          <u-form-item label="开始日期" prop="startDate" required>
            <u-picker 
              mode="date" 
              v-model="reminderForm.startDate"
              @change="onStartDateChange"
            >
              <view class="picker-content">
                {{ reminderForm.startDate || '选择开始日期' }}
                <u-icon name="calendar" size="28" color="#4A90E2"></u-icon>
              </view>
            </u-picker>
          </u-form-item>
          
          <u-form-item label="结束日期" prop="endDate">
            <u-switch 
              v-model="hasEndDate" 
              @change="onEndDateToggle"
            ></u-switch>
            <view v-if="hasEndDate" class="end-date-picker">
              <u-picker 
                mode="date" 
                v-model="reminderForm.endDate"
                @change="onEndDateChange"
              >
                <view class="picker-content">
                  {{ reminderForm.endDate || '选择结束日期' }}
                  <u-icon name="calendar" size="28" color="#4A90E2"></u-icon>
                </view>
              </u-picker>
            </view>
          </u-form-item>
          
          <u-form-item label="重复周期" prop="repeatDays">
            <view class="repeat-days">
              <view 
                v-for="(day, index) in weekDays" 
                :key="index"
                class="day-item"
                :class="{ active: reminderForm.repeatDays.includes(index) }"
                @click="toggleDay(index)"
              >
                {{ day }}
              </view>
            </view>
          </u-form-item>
        </view>
        
        <!-- 备注 -->
        <view class="form-section">
          <view class="section-title">备注</view>
          
          <u-form-item label="用药说明" prop="notes">
            <u-textarea 
              v-model="reminderForm.notes" 
              placeholder="请输入用药说明（如饭前/饭后服用等）"
              :maxlength="200"
              :custom-style="textareaStyle"
            ></u-textarea>
          </u-form-item>
        </view>
      </u-form>
      
      <!-- 操作按钮 -->
      <view class="action-buttons">
        <u-button 
          type="error" 
          @click="deleteReminder"
          :custom-style="deleteButtonStyle"
        >
          <u-icon name="trash" size="36" color="#ffffff"></u-icon>
          <text>删除提醒</text>
        </u-button>
        
        <u-button 
          type="primary" 
          @click="saveReminder"
          :custom-style="saveButtonStyle"
        >
          <u-icon name="checkmark" size="36" color="#ffffff"></u-icon>
          <text>保存修改</text>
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
      reminderId: '',
      reminderForm: {
        medicationName: '',
        medicationType: '',
        dosage: '',
        unit: '',
        frequency: '',
        times: [
          { time: '' }
        ],
        reminderMethods: ['notification'],
        volume: 70,
        advanceMinutes: 0,
        startDate: '',
        endDate: '',
        repeatDays: [0, 1, 2, 3, 4, 5, 6], // 默认每天
        notes: ''
      },
      hasEndDate: false,
      typeIndex: 0,
      unitIndex: 0,
      frequencyIndex: 0,
      advanceIndex: 0,
      maxTimes: 6,
      timeParams: {
        year: false,
        month: false,
        day: false,
        hour: true,
        minute: true,
        second: false
      },
      medicationTypes: [
        { value: 'tablet', name: '药片' },
        { value: 'capsule', name: '胶囊' },
        { value: 'liquid', name: '液体' },
        { value: 'injection', name: '注射剂' },
        { value: 'topical', name: '外用药' },
        { value: 'inhaler', name: '吸入剂' },
        { value: 'other', name: '其他' }
      ],
      dosageUnits: [
        { value: 'mg', name: '毫克' },
        { value: 'g', name: '克' },
        { value: 'ml', name: '毫升' },
        { value: 'l', name: '升' },
        { value: 'piece', name: '片' },
        { value: 'capsule', name: '粒' },
        { value: 'drop', name: '滴' },
        { value: 'unit', name: '单位' }
      ],
      frequencies: [
        { value: 'once', name: '每日一次' },
        { value: 'twice', name: '每日两次' },
        { value: 'three', name: '每日三次' },
        { value: 'four', name: '每日四次' },
        { value: 'as_needed', name: '必要时服用' },
        { value: 'weekly', name: '每周一次' },
        { value: 'monthly', name: '每月一次' }
      ],
      reminderMethods: [
        { value: 'notification', name: '通知', icon: 'bell' },
        { value: 'sound', name: '声音', icon: 'volume-up' },
        { value: 'vibration', name: '震动', icon: 'phone' }
      ],
      advanceOptions: [
        { value: 0, name: '不提前提醒' },
        { value: 5, name: '提前5分钟' },
        { value: 10, name: '提前10分钟' },
        { value: 15, name: '提前15分钟' },
        { value: 30, name: '提前30分钟' },
        { value: 60, name: '提前1小时' }
      ],
      weekDays: ['日', '一', '二', '三', '四', '五', '六'],
      rules: {
        medicationName: [
          { required: true, message: '请输入药品名称', trigger: 'blur' }
        ],
        medicationType: [
          { required: true, message: '请选择药品类型', trigger: 'change' }
        ],
        dosage: [
          { required: true, message: '请输入用药剂量', trigger: 'blur' }
        ],
        frequency: [
          { required: true, message: '请选择用药频率', trigger: 'change' }
        ],
        startDate: [
          { required: true, message: '请选择开始日期', trigger: 'change' }
        ]
      },
      navbarStyle: {
        background: 'linear-gradient(to right, #4A90E2, #5BA0F2)'
      },
      inputStyle: {
        fontSize: '32rpx'
      },
      textareaStyle: {
        fontSize: '32rpx',
        height: '200rpx'
      },
      addButtonStyle: {
        fontSize: '28rpx',
        height: '60rpx',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10rpx'
      },
      deleteButtonStyle: {
        fontSize: '32rpx',
        height: '88rpx',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10rpx'
      },
      saveButtonStyle: {
        fontSize: '32rpx',
        height: '88rpx',
        background: 'linear-gradient(to right, #4A90E2, #5BA0F2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10rpx'
      }
    };
  },
  onLoad(options) {
    if (options.id) {
      this.reminderId = options.id;
      this.loadReminderData();
    }
  },
  methods: {
    loadReminderData() {
      // 模拟加载提醒数据
      const reminderData = {
        id: this.reminderId,
        medicationName: '阿司匹林',
        medicationType: 'tablet',
        dosage: '100',
        unit: 'mg',
        frequency: 'once',
        times: [
          { time: '08:00' }
        ],
        reminderMethods: ['notification', 'sound'],
        volume: 70,
        advanceMinutes: 10,
        startDate: '2023-12-01',
        endDate: '2023-12-31',
        repeatDays: [0, 1, 2, 3, 4, 5, 6],
        notes: '饭后服用，避免空腹'
      };
      
      this.reminderForm = { ...reminderData };
      
      // 设置相关索引
      this.typeIndex = this.medicationTypes.findIndex(item => item.value === reminderData.medicationType);
      this.unitIndex = this.dosageUnits.findIndex(item => item.value === reminderData.unit);
      this.frequencyIndex = this.frequencies.findIndex(item => item.value === reminderData.frequency);
      this.advanceIndex = this.advanceOptions.findIndex(item => item.value === reminderData.advanceMinutes);
      
      // 设置是否有结束日期
      this.hasEndDate = !!reminderData.endDate;
    },
    onTypeChange(e) {
      const index = e.detail.value;
      this.reminderForm.medicationType = this.medicationTypes[index].value;
    },
    onUnitChange(e) {
      const index = e.detail.value;
      this.reminderForm.unit = this.dosageUnits[index].value;
    },
    onFrequencyChange(e) {
      const index = e.detail.value;
      this.reminderForm.frequency = this.frequencies[index].value;
    },
    onTimeChange(index, time) {
      this.reminderForm.times[index].time = time;
    },
    addTime() {
      if (this.reminderForm.times.length < this.maxTimes) {
        this.reminderForm.times.push({ time: '' });
      }
    },
    removeTime(index) {
      if (this.reminderForm.times.length > 1) {
        this.reminderForm.times.splice(index, 1);
      }
    },
    getTimeLabel(index) {
      const labels = ['第一次', '第二次', '第三次', '第四次', '第五次', '第六次'];
      return labels[index] || `第${index + 1}次`;
    },
    toggleMethod(method) {
      const index = this.reminderForm.reminderMethods.indexOf(method);
      if (index > -1) {
        this.reminderForm.reminderMethods.splice(index, 1);
      } else {
        this.reminderForm.reminderMethods.push(method);
      }
    },
    onVolumeChange(value) {
      this.reminderForm.volume = value;
    },
    onAdvanceChange(e) {
      const index = e.detail.value;
      this.reminderForm.advanceMinutes = this.advanceOptions[index].value;
    },
    onStartDateChange(date) {
      this.reminderForm.startDate = date;
    },
    onEndDateToggle(value) {
      this.hasEndDate = value;
      if (!value) {
        this.reminderForm.endDate = '';
      }
    },
    onEndDateChange(date) {
      this.reminderForm.endDate = date;
    },
    toggleDay(index) {
      const dayIndex = this.reminderForm.repeatDays.indexOf(index);
      if (dayIndex > -1) {
        this.reminderForm.repeatDays.splice(dayIndex, 1);
      } else {
        this.reminderForm.repeatDays.push(index);
      }
    },
    saveReminder() {
      this.$refs.reminderForm.validate().then(valid => {
        if (valid) {
          // 验证时间是否都已设置
          const hasEmptyTime = this.reminderForm.times.some(time => !time.time);
          if (hasEmptyTime) {
            uni.showToast({
              title: '请设置所有用药时间',
              icon: 'none'
            });
            return;
          }
          
          // 验证结束日期是否在开始日期之后
          if (this.hasEndDate && this.reminderForm.endDate && this.reminderForm.startDate) {
            if (new Date(this.reminderForm.endDate) <= new Date(this.reminderForm.startDate)) {
              uni.showToast({
                title: '结束日期必须晚于开始日期',
                icon: 'none'
              });
              return;
            }
          }
          
          uni.showLoading({
            title: '保存中...'
          });
          
          // 模拟保存操作
          setTimeout(() => {
            uni.hideLoading();
            uni.showToast({
              title: '保存成功',
              icon: 'success'
            });
            
            setTimeout(() => {
              uni.navigateBack();
            }, 1500);
          }, 1500);
        }
      }).catch(() => {
        uni.showToast({
          title: '请完善必填信息',
          icon: 'none'
        });
      });
    },
    deleteReminder() {
      uni.showModal({
        title: '删除确认',
        content: '确定要删除这个用药提醒吗？删除后无法恢复。',
        confirmText: '删除',
        confirmColor: '#FF3B30',
        success: (res) => {
          if (res.confirm) {
            uni.showLoading({
              title: '删除中...'
            });
            
            // 模拟删除操作
            setTimeout(() => {
              uni.hideLoading();
              uni.showToast({
                title: '删除成功',
                icon: 'success'
              });
              
              setTimeout(() => {
                uni.navigateBack();
              }, 1500);
            }, 1500);
          }
        }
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

.edit-reminder {
  padding: 20rpx;
}

.form-section {
  background-color: #ffffff;
  border-radius: 20rpx;
  margin-bottom: 30rpx;
  overflow: hidden;
}

.section-title {
  padding: 30rpx;
  font-size: 36rpx;
  font-weight: bold;
  color: #333333;
  background-color: #f8f8f8;
  border-bottom: 1rpx solid #eeeeee;
}

.picker-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20rpx;
  font-size: 32rpx;
  color: #333333;
  background-color: #f8f8f8;
  border-radius: 10rpx;
}

.dosage-input {
  display: flex;
  align-items: center;
  gap: 20rpx;
  
  .u-input {
    flex: 1;
  }
  
  .unit-picker {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20rpx;
    font-size: 32rpx;
    color: #333333;
    background-color: #f8f8f8;
    border-radius: 10rpx;
    min-width: 160rpx;
  }
}

.time-settings {
  padding: 20rpx;
  
  .time-item {
    display: flex;
    align-items: center;
    margin-bottom: 30rpx;
    
    .time-label {
      width: 120rpx;
      font-size: 32rpx;
      color: #333333;
    }
    
    .time-picker {
      flex: 1;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20rpx;
      font-size: 32rpx;
      color: #333333;
      background-color: #f8f8f8;
      border-radius: 10rpx;
      margin-right: 20rpx;
    }
  }
}

.reminder-methods {
  display: flex;
  flex-wrap: wrap;
  gap: 30rpx;
  padding: 20rpx;
  
  .method-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10rpx;
    
    .method-icon {
      width: 100rpx;
      height: 100rpx;
      border-radius: 50%;
      background-color: #f0f0f0;
      display: flex;
      align-items: center;
      justify-content: center;
      
      &.active {
        background-color: #4A90E2;
      }
    }
    
    .method-name {
      font-size: 28rpx;
      color: #666666;
    }
  }
}

.volume-setting {
  display: flex;
  align-items: center;
  gap: 20rpx;
  
  .u-slider {
    flex: 1;
  }
  
  .volume-value {
    font-size: 32rpx;
    color: #333333;
    min-width: 80rpx;
  }
}

.repeat-days {
  display: flex;
  flex-wrap: wrap;
  gap: 20rpx;
  padding: 20rpx;
  
  .day-item {
    width: 80rpx;
    height: 80rpx;
    border-radius: 50%;
    background-color: #f0f0f0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 32rpx;
    color: #666666;
    
    &.active {
      background-color: #4A90E2;
      color: #ffffff;
    }
  }
}

.end-date-picker {
  margin-top: 20rpx;
}

.action-buttons {
  display: flex;
  gap: 30rpx;
  margin-top: 50rpx;
  margin-bottom: 50rpx;
  
  .u-button {
    flex: 1;
  }
}
</style>