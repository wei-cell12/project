<template>
  <view class="container">
    <u-navbar title="添加用药提醒" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="add-reminder">
      <u-form :model="form" ref="uForm" :rules="rules" label-width="180rpx">
        <view class="form-section">
          <view class="section-title">药品信息</view>
          
          <u-form-item label="药品名称" prop="medicineName" required>
            <u-input 
              v-model="form.medicineName" 
              placeholder="请输入药品名称"
              :custom-style="inputStyle"
            ></u-input>
          </u-form-item>
          
          <u-form-item label="药品类型" prop="medicineType" required>
            <u-picker 
              mode="selector" 
              :range="medicineTypes" 
              v-model="form.medicineTypeIndex"
              @change="onMedicineTypeChange"
            ></u-picker>
          </u-form-item>
          
          <u-form-item label="药品规格" prop="specification">
            <u-input 
              v-model="form.specification" 
              placeholder="如：10mg/片"
              :custom-style="inputStyle"
            ></u-input>
          </u-form-item>
          
          <u-form-item label="用药剂量" prop="dosage" required>
            <view class="dosage-input">
              <u-input 
                v-model="form.dosage" 
                type="number"
                placeholder="请输入剂量"
                :custom-style="inputStyle"
              ></u-input>
              <u-picker 
                mode="selector" 
                :range="dosageUnits" 
                v-model="form.dosageUnitIndex"
                @change="onDosageUnitChange"
              ></u-picker>
            </view>
          </u-form-item>
          
          <u-form-item label="用药频率" prop="frequency" required>
            <u-picker 
              mode="selector" 
              :range="frequencies" 
              v-model="form.frequencyIndex"
              @change="onFrequencyChange"
            ></u-picker>
          </u-form-item>
        </view>
        
        <view class="form-section">
          <view class="section-title">提醒设置</view>
          
          <u-form-item label="开始日期" prop="startDate" required>
            <u-picker 
              mode="date" 
              v-model="form.startDate"
              @change="onStartDateChange"
            ></u-picker>
          </u-form-item>
          
          <u-form-item label="结束日期" prop="endDate">
            <u-picker 
              mode="date" 
              v-model="form.endDate"
              @change="onEndDateChange"
            ></u-picker>
          </u-form-item>
          
          <u-form-item label="提醒时间" prop="reminderTimes" required>
            <view class="reminder-times">
              <view 
                v-for="(time, index) in form.reminderTimes" 
                :key="index" 
                class="time-item"
              >
                <u-picker 
                  mode="time" 
                  v-model="time.value"
                  @change="onReminderTimeChange(index, $event)"
                ></u-picker>
                <view class="time-actions">
                  <u-icon 
                    name="minus-circle" 
                    color="#ff6b6b" 
                    size="40" 
                    @click="removeReminderTime(index)"
                    v-if="form.reminderTimes.length > 1"
                  ></u-icon>
                </view>
              </view>
              <view class="add-time" @click="addReminderTime">
                <u-icon name="plus-circle" color="#4A90E2" size="40"></u-icon>
                <text>添加提醒时间</text>
              </view>
            </view>
          </u-form-item>
          
          <u-form-item label="提醒方式" prop="reminderMethods">
            <view class="reminder-methods">
              <u-checkbox-group v-model="form.reminderMethods">
                <u-checkbox 
                  v-for="(method, index) in reminderMethods" 
                  :key="index" 
                  :name="method.value"
                  :label="method.label"
                ></u-checkbox>
              </u-checkbox-group>
            </view>
          </u-form-item>
          
          <u-form-item label="提前提醒" prop="advanceReminder">
            <u-switch v-model="form.advanceReminder"></u-switch>
          </u-form-item>
          
          <u-form-item label="提前时间" prop="advanceTime" v-if="form.advanceReminder">
            <view class="advance-time">
              <u-input 
                v-model="form.advanceTime" 
                type="number"
                placeholder="请输入提前时间"
                :custom-style="inputStyle"
              ></u-input>
              <text>分钟</text>
            </view>
          </u-form-item>
        </view>
        
        <view class="form-section">
          <view class="section-title">备注信息</view>
          
          <u-form-item label="用药目的" prop="purpose">
            <u-input 
              v-model="form.purpose" 
              placeholder="请输入用药目的"
              :custom-style="inputStyle"
            ></u-input>
          </u-form-item>
          
          <u-form-item label="注意事项" prop="notes">
            <u-textarea 
              v-model="form.notes" 
              placeholder="请输入注意事项"
              :custom-style="textareaStyle"
            ></u-textarea>
          </u-form-item>
          
          <u-form-item label="药品图片" prop="medicineImages">
            <view class="medicine-images">
              <view 
                v-for="(image, index) in form.medicineImages" 
                :key="index" 
                class="image-item"
              >
                <image class="image" :src="image" mode="aspectFill"></image>
                <view class="image-actions">
                  <u-icon 
                    name="close-circle" 
                    color="#ff6b6b" 
                    size="40" 
                    @click="removeImage(index)"
                  ></u-icon>
                </view>
              </view>
              <view class="add-image" @click="chooseImage" v-if="form.medicineImages.length < 3">
                <u-icon name="camera" color="#999999" size="60"></u-icon>
                <text>添加图片</text>
              </view>
            </view>
          </u-form-item>
        </view>
      </u-form>
      
      <view class="action-buttons">
        <u-button 
          type="default" 
          @click="cancel"
          :custom-style="cancelButtonStyle"
        >
          取消
        </u-button>
        <u-button 
          type="primary" 
          @click="submit"
          :loading="submitting"
          :custom-style="submitButtonStyle"
        >
          保存提醒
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
        background: 'linear-gradient(to right, #4A90E2, #357ABD)'
      },
      form: {
        medicineName: '',
        medicineType: '',
        medicineTypeIndex: 0,
        specification: '',
        dosage: '',
        dosageUnit: '',
        dosageUnitIndex: 0,
        frequency: '',
        frequencyIndex: 0,
        startDate: '',
        endDate: '',
        reminderTimes: [
          { value: '08:00' }
        ],
        reminderMethods: ['notification'],
        advanceReminder: false,
        advanceTime: '5',
        purpose: '',
        notes: '',
        medicineImages: []
      },
      medicineTypes: ['片剂', '胶囊', '颗粒剂', '口服液', '注射剂', '外用药', '其他'],
      dosageUnits: ['片', '粒', '袋', '瓶', '毫升', '滴', '其他'],
      frequencies: ['每日一次', '每日两次', '每日三次', '每日四次', '隔日一次', '每周一次', '每月一次', '按需服用'],
      reminderMethods: [
        { value: 'notification', label: '系统通知' },
        { value: 'voice', label: '语音提醒' },
        { value: 'vibration', label: '震动提醒' },
        { value: 'sms', label: '短信提醒' }
      ],
      rules: {
        medicineName: [
          { required: true, message: '请输入药品名称', trigger: 'blur' }
        ],
        medicineType: [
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
        ],
        reminderTimes: [
          { required: true, message: '请设置提醒时间', trigger: 'change' }
        ]
      },
      submitting: false,
      inputStyle: {
        fontSize: '32rpx',
        padding: '20rpx'
      },
      textareaStyle: {
        fontSize: '32rpx',
        padding: '20rpx',
        height: '200rpx'
      },
      cancelButtonStyle: {
        backgroundColor: '#ffffff',
        color: '#666666',
        border: '1px solid #dddddd',
        height: '90rpx',
        fontSize: '32rpx',
        borderRadius: '45rpx',
        flex: 1,
        marginRight: '20rpx'
      },
      submitButtonStyle: {
        backgroundColor: '#4A90E2',
        color: '#ffffff',
        height: '90rpx',
        fontSize: '32rpx',
        borderRadius: '45rpx',
        flex: 1
      }
    }
  },
  onLoad() {
    // 设置默认开始日期为今天
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    this.form.startDate = `${year}-${month}-${day}`;
  },
  methods: {
    onMedicineTypeChange(e) {
      this.form.medicineTypeIndex = e.detail.value;
      this.form.medicineType = this.medicineTypes[e.detail.value];
    },
    
    onDosageUnitChange(e) {
      this.form.dosageUnitIndex = e.detail.value;
      this.form.dosageUnit = this.dosageUnits[e.detail.value];
    },
    
    onFrequencyChange(e) {
      this.form.frequencyIndex = e.detail.value;
      this.form.frequency = this.frequencies[e.detail.value];
    },
    
    onStartDateChange(e) {
      this.form.startDate = e.detail.value;
    },
    
    onEndDateChange(e) {
      this.form.endDate = e.detail.value;
    },
    
    onReminderTimeChange(index, e) {
      this.form.reminderTimes[index].value = e.detail.value;
    },
    
    addReminderTime() {
      if (this.form.reminderTimes.length >= 5) {
        uni.showToast({
          title: '最多添加5个提醒时间',
          icon: 'none'
        });
        return;
      }
      
      this.form.reminderTimes.push({ value: '12:00' });
    },
    
    removeReminderTime(index) {
      if (this.form.reminderTimes.length > 1) {
        this.form.reminderTimes.splice(index, 1);
      }
    },
    
    chooseImage() {
      uni.chooseImage({
        count: 3 - this.form.medicineImages.length,
        sizeType: ['compressed'],
        sourceType: ['album', 'camera'],
        success: (res) => {
          this.form.medicineImages = [...this.form.medicineImages, ...res.tempFilePaths];
        }
      });
    },
    
    removeImage(index) {
      this.form.medicineImages.splice(index, 1);
    },
    
    cancel() {
      uni.navigateBack();
    },
    
    submit() {
      this.$refs.uForm.validate().then(valid => {
        if (valid) {
          this.submitting = true;
          
          // 模拟提交到服务器
          setTimeout(() => {
            this.submitting = false;
            
            uni.showToast({
              title: '添加成功',
              icon: 'success'
            });
            
            setTimeout(() => {
              uni.navigateBack();
            }, 1500);
          }, 1500);
        }
      });
    }
  }
}
</script>

<style lang="scss" scoped>
.container {
  background-color: #f5f5f5;
  min-height: 100vh;
  padding-bottom: 120rpx;
}

.add-reminder {
  padding: 20rpx;
}

.form-section {
  background-color: #ffffff;
  border-radius: 16rpx;
  padding: 20rpx;
  margin-bottom: 20rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333333;
  margin-bottom: 20rpx;
  padding-bottom: 10rpx;
  border-bottom: 1px solid #f0f0f0;
}

.dosage-input {
  display: flex;
  align-items: center;
  
  .u-input {
    flex: 1;
    margin-right: 20rpx;
  }
}

.reminder-times {
  .time-item {
    display: flex;
    align-items: center;
    margin-bottom: 15rpx;
    
    .u-picker {
      flex: 1;
      margin-right: 20rpx;
    }
    
    .time-actions {
      width: 40rpx;
      height: 40rpx;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }
  
  .add-time {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20rpx;
    border: 1px dashed #4A90E2;
    border-radius: 8rpx;
    color: #4A90E2;
    
    text {
      font-size: 28rpx;
      margin-left: 10rpx;
    }
  }
}

.reminder-methods {
  .u-checkbox-group {
    display: flex;
    flex-wrap: wrap;
    
    .u-checkbox {
      margin-right: 20rpx;
      margin-bottom: 10rpx;
    }
  }
}

.advance-time {
  display: flex;
  align-items: center;
  
  .u-input {
    flex: 1;
    margin-right: 10rpx;
  }
  
  text {
    font-size: 28rpx;
    color: #666666;
  }
}

.medicine-images {
  display: flex;
  flex-wrap: wrap;
  
  .image-item {
    position: relative;
    width: 160rpx;
    height: 160rpx;
    margin-right: 15rpx;
    margin-bottom: 15rpx;
    
    .image {
      width: 100%;
      height: 100%;
      border-radius: 8rpx;
    }
    
    .image-actions {
      position: absolute;
      top: -10rpx;
      right: -10rpx;
      width: 40rpx;
      height: 40rpx;
      background-color: #ffffff;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
    }
  }
  
  .add-image {
    width: 160rpx;
    height: 160rpx;
    border: 1px dashed #dddddd;
    border-radius: 8rpx;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    
    text {
      font-size: 24rpx;
      color: #999999;
      margin-top: 10rpx;
    }
  }
}

.action-buttons {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: #ffffff;
  padding: 20rpx;
  display: flex;
  box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.05);
}
</style>