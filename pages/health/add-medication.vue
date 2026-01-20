<template>
  <view class="container">
    <u-navbar title="添加药品" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="medication-form">
      <u-form :model="medicationForm" ref="medicationForm" :rules="rules" :label-style="labelStyle">
        <u-form-item label="药品名称" prop="name" required>
          <u-input 
            v-model="medicationForm.name" 
            placeholder="请输入药品名称"
            :custom-style="inputStyle"
          ></u-input>
        </u-form-item>
        
        <u-form-item label="药品规格" prop="specification">
          <u-input 
            v-model="medicationForm.specification" 
            placeholder="如：10mg/片"
            :custom-style="inputStyle"
          ></u-input>
        </u-form-item>
        
        <u-form-item label="用法用量" prop="dosage" required>
          <u-input 
            v-model="medicationForm.dosage" 
            placeholder="如：每次1片，每日2次"
            :custom-style="inputStyle"
          ></u-input>
        </u-form-item>
        
        <u-form-item label="服用时间" prop="times" required>
          <u-checkbox-group v-model="medicationForm.times" @change="checkboxGroupChange">
            <u-checkbox 
              v-for="(item, index) in timeOptions" 
              :key="index" 
              :name="item.value"
              :custom-style="checkboxStyle"
            >
              {{ item.label }}
            </u-checkbox>
          </u-checkbox-group>
        </u-form-item>
        
        <u-form-item label="开始日期" prop="startDate" required>
          <u-picker 
            mode="date" 
            v-model="medicationForm.startDate"
            @confirm="confirmStartDate"
          ></u-picker>
        </u-form-item>
        
        <u-form-item label="结束日期" prop="endDate">
          <u-picker 
            mode="date" 
            v-model="medicationForm.endDate"
            @confirm="confirmEndDate"
          ></u-picker>
        </u-form-item>
        
        <u-form-item label="用药目的" prop="purpose">
          <u-input 
            v-model="medicationForm.purpose" 
            placeholder="请输入用药目的"
            :custom-style="inputStyle"
          ></u-input>
        </u-form-item>
        
        <u-form-item label="备注" prop="notes">
          <u-input 
            v-model="medicationForm.notes" 
            type="textarea"
            placeholder="请输入备注信息"
            :custom-style="textareaStyle"
          ></u-input>
        </u-form-item>
        
        <u-form-item label="提醒方式" prop="reminderType">
          <u-radio-group v-model="medicationForm.reminderType" @change="radioGroupChange">
            <u-radio 
              v-for="(item, index) in reminderOptions" 
              :key="index" 
              :name="item.value"
              :custom-style="radioStyle"
            >
              {{ item.label }}
            </u-radio>
          </u-radio-group>
        </u-form-item>
      </u-form>
      
      <view class="form-actions">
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
          :custom-style="submitButtonStyle"
        >
          保存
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
      medicationForm: {
        name: '',
        specification: '',
        dosage: '',
        times: [],
        startDate: '',
        endDate: '',
        purpose: '',
        notes: '',
        reminderType: 'both'
      },
      timeOptions: [
        { label: '早餐前', value: 'breakfast' },
        { label: '午餐前', value: 'lunch' },
        { label: '晚餐前', value: 'dinner' },
        { label: '睡前', value: 'bedtime' }
      ],
      reminderOptions: [
        { label: '仅提醒', value: 'notification' },
        { label: '仅语音', value: 'voice' },
        { label: '提醒+语音', value: 'both' }
      ],
      rules: {
        name: [
          { required: true, message: '请输入药品名称', trigger: 'blur' }
        ],
        dosage: [
          { required: true, message: '请输入用法用量', trigger: 'blur' }
        ],
        times: [
          { required: true, message: '请选择服用时间', trigger: 'change' }
        ],
        startDate: [
          { required: true, message: '请选择开始日期', trigger: 'change' }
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
      checkboxStyle: {
        fontSize: '30rpx'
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
  methods: {
    checkboxGroupChange(e) {
      this.medicationForm.times = e;
    },
    radioGroupChange(e) {
      this.medicationForm.reminderType = e;
    },
    confirmStartDate(e) {
      this.medicationForm.startDate = e.year + '-' + (e.month < 10 ? '0' + e.month : e.month) + '-' + (e.day < 10 ? '0' + e.day : e.day);
    },
    confirmEndDate(e) {
      this.medicationForm.endDate = e.year + '-' + (e.month < 10 ? '0' + e.month : e.month) + '-' + (e.day < 10 ? '0' + e.day : e.day);
    },
    submit() {
      this.$refs.medicationForm.validate(valid => {
        if (valid) {
          // 保存药品信息
          uni.showToast({
            title: '添加成功',
            icon: 'success'
          });
          
          // 返回用药提醒页面
          setTimeout(() => {
            uni.navigateBack();
          }, 1500);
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

.medication-form {
  padding: 30rpx;
  background-color: #ffffff;
  margin: 20rpx;
  border-radius: 20rpx;
}

.form-actions {
  display: flex;
  justify-content: space-between;
  margin-top: 40rpx;
}
</style>