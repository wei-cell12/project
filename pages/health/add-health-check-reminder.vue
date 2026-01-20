<template>
  <view class="container">
    <u-navbar title="添加体检提醒" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="add-health-check">
      <u-form :model="form" ref="uForm" :rules="rules" :label-style="labelStyle">
        <!-- 体检基本信息 -->
        <view class="form-section">
          <view class="section-title">体检信息</view>
          
          <u-form-item label="体检类型" prop="checkType" required>
            <u-picker 
              mode="selector" 
              v-model="checkTypeIndex" 
              :range="checkTypes"
              range-key="name"
              @change="onCheckTypeChange"
            ></u-picker>
          </u-form-item>
          
          <u-form-item label="体检机构" prop="hospital">
            <u-input 
              v-model="form.hospital" 
              placeholder="请输入体检机构名称"
              :custom-style="inputStyle"
            />
          </u-form-item>
          
          <u-form-item label="体检科室" prop="department">
            <u-picker 
              mode="selector" 
              v-model="departmentIndex" 
              :range="departments"
              range-key="name"
              @change="onDepartmentChange"
            ></u-picker>
          </u-form-item>
          
          <u-form-item label="体检医生" prop="doctor">
            <u-input 
              v-model="form.doctor" 
              placeholder="请输入医生姓名"
              :custom-style="inputStyle"
            />
          </u-form-item>
        </view>
        
        <!-- 体检时间安排 -->
        <view class="form-section">
          <view class="section-title">时间安排</view>
          
          <u-form-item label="体检日期" prop="checkDate" required>
            <u-picker 
              mode="date" 
              v-model="form.checkDate"
              @change="onCheckDateChange"
            ></u-picker>
          </u-form-item>
          
          <u-form-item label="体检时间" prop="checkTime" required>
            <u-picker 
              mode="time" 
              v-model="form.checkTime"
              @change="onCheckTimeChange"
            ></u-picker>
          </u-form-item>
          
          <u-form-item label="提醒时间" prop="reminderTime" required>
            <view class="reminder-setting">
              <text class="reminder-label">提前</text>
              <u-picker 
                mode="selector" 
                v-model="reminderAdvanceIndex" 
                :range="reminderAdvances"
                range-key="name"
                @change="onReminderAdvanceChange"
              ></u-picker>
              <text class="reminder-label">提醒</text>
            </view>
          </u-form-item>
          
          <u-form-item label="重复提醒" prop="repeatType">
            <u-picker 
              mode="selector" 
              v-model="repeatTypeIndex" 
              :range="repeatTypes"
              range-key="name"
              @change="onRepeatTypeChange"
            ></u-picker>
          </u-form-item>
          
          <u-form-item label="结束日期" prop="endDate" v-if="form.repeatType !== 'once'">
            <u-picker 
              mode="date" 
              v-model="form.endDate"
              @change="onEndDateChange"
            ></u-picker>
          </u-form-item>
        </view>
        
        <!-- 体检项目 -->
        <view class="form-section">
          <view class="section-title">体检项目</view>
          
          <view class="check-items">
            <view 
              v-for="(item, index) in checkItems" 
              :key="index" 
              class="check-item"
              :class="{ active: form.checkItems.includes(item.value) }"
              @click="toggleCheckItem(item.value)"
            >
              <view class="item-icon">
                <u-icon :name="item.icon" size="40"></u-icon>
              </view>
              <text class="item-name">{{ item.name }}</text>
            </view>
          </view>
          
          <u-form-item label="自定义项目" prop="customItems">
            <u-input 
              v-model="form.customItems" 
              type="textarea"
              placeholder="请输入其他体检项目，用逗号分隔"
              :custom-style="inputStyle"
            />
          </u-form-item>
        </view>
        
        <!-- 注意事项 -->
        <view class="form-section">
          <view class="section-title">注意事项</view>
          
          <u-form-item label="体检前准备" prop="preparation">
            <u-input 
              v-model="form.preparation" 
              type="textarea"
              placeholder="请输入体检前需要注意的事项"
              :custom-style="inputStyle"
            />
          </u-form-item>
          
          <u-form-item label="携带物品" prop="itemsToBring">
            <u-input 
              v-model="form.itemsToBring" 
              type="textarea"
              placeholder="请输入需要携带的物品"
              :custom-style="inputStyle"
            />
          </u-form-item>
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
                :class="{ active: form.reminderMethods.includes(method.value) }"
                @click="toggleReminderMethod(method.value)"
              >
                <u-icon :name="method.icon" size="36"></u-icon>
                <text>{{ method.name }}</text>
              </view>
            </view>
          </u-form-item>
          
          <u-form-item label="提醒音量" prop="reminderVolume" v-if="form.reminderMethods.includes('voice')">
            <u-slider 
              v-model="form.reminderVolume"
              min="0"
              max="100"
              step="10"
              active-color="#4A90E2"
              :show-value="true"
            ></u-slider>
          </u-form-item>
          
          <u-form-item label="家属通知" prop="notifyFamily">
            <u-switch 
              v-model="form.notifyFamily"
              active-color="#4A90E2"
              inactive-color="#c0c4cc"
            ></u-switch>
          </u-form-item>
          
          <u-form-item label="家属电话" prop="familyPhone" v-if="form.notifyFamily">
            <u-input 
              v-model="form.familyPhone" 
              placeholder="请输入家属联系电话"
              :custom-style="inputStyle"
            />
          </u-form-item>
        </view>
        
        <!-- 备注信息 -->
        <view class="form-section">
          <view class="section-title">备注信息</view>
          
          <u-form-item label="备注" prop="notes">
            <u-input 
              v-model="form.notes" 
              type="textarea"
              placeholder="请输入备注信息"
              :custom-style="inputStyle"
            />
          </u-form-item>
        </view>
      </u-form>
      
      <!-- 操作按钮 -->
      <view class="action-buttons">
        <u-button 
          type="default" 
          @click="resetForm"
          :custom-style="resetButtonStyle"
        >
          重置
        </u-button>
        <u-button 
          type="primary" 
          @click="saveReminder"
          :custom-style="saveButtonStyle"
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
      form: {
        checkType: '',
        hospital: '',
        department: '',
        doctor: '',
        checkDate: '',
        checkTime: '',
        reminderTime: '',
        repeatType: 'once',
        endDate: '',
        checkItems: [],
        customItems: '',
        preparation: '',
        itemsToBring: '',
        reminderMethods: ['notification'],
        reminderVolume: 70,
        notifyFamily: false,
        familyPhone: '',
        notes: ''
      },
      checkTypes: [
        { value: 'routine', name: '常规体检' },
        { value: 'special', name: '专项体检' },
        { value: 'preoperative', name: '术前体检' },
        { value: 'postoperative', name: '术后复查' },
        { value: 'chronic', name: '慢性病复查' },
        { value: 'cancer', name: '癌症筛查' },
        { value: 'other', name: '其他' }
      ],
      departments: [
        { value: 'internal', name: '内科' },
        { value: 'surgery', name: '外科' },
        { value: 'gynecology', name: '妇科' },
        { value: 'pediatrics', name: '儿科' },
        { value: 'ent', name: '耳鼻喉科' },
        { value: 'ophthalmology', name: '眼科' },
        { value: 'dermatology', name: '皮肤科' },
        { value: 'traditional', name: '中医科' },
        { value: 'rehabilitation', name: '康复科' },
        { value: 'other', name: '其他' }
      ],
      reminderAdvances: [
        { value: 15, name: '15分钟' },
        { value: 30, name: '30分钟' },
        { value: 60, name: '1小时' },
        { value: 120, name: '2小时' },
        { value: 1440, name: '1天' },
        { value: 2880, name: '2天' },
        { value: 10080, name: '1周' }
      ],
      repeatTypes: [
        { value: 'once', name: '单次提醒' },
        { value: 'daily', name: '每天' },
        { value: 'weekly', name: '每周' },
        { value: 'monthly', name: '每月' },
        { value: 'quarterly', name: '每季度' },
        { value: 'yearly', name: '每年' }
      ],
      checkItems: [
        { value: 'blood', name: '血常规', icon: 'bookmark' },
        { value: 'urine', name: '尿常规', icon: 'bookmark' },
        { value: 'liver', name: '肝功能', icon: 'bookmark' },
        { value: 'kidney', name: '肾功能', icon: 'bookmark' },
        { value: 'blood_sugar', name: '血糖', icon: 'bookmark' },
        { value: 'blood_lipid', name: '血脂', icon: 'bookmark' },
        { value: 'ecg', name: '心电图', icon: 'bookmark' },
        { value: 'chest_xray', name: '胸片', icon: 'bookmark' },
        { value: 'ultrasound', name: 'B超', icon: 'bookmark' },
        { value: 'ct', name: 'CT', icon: 'bookmark' },
        { value: 'mri', name: 'MRI', icon: 'bookmark' },
        { value: 'bone_density', name: '骨密度', icon: 'bookmark' }
      ],
      reminderMethods: [
        { value: 'notification', name: '通知', icon: 'bell' },
        { value: 'voice', name: '语音', icon: 'volume' },
        { value: 'vibration', name: '震动', icon: 'phone' },
        { value: 'sms', name: '短信', icon: 'chat' }
      ],
      checkTypeIndex: 0,
      departmentIndex: 0,
      reminderAdvanceIndex: 1,
      repeatTypeIndex: 0,
      rules: {
        checkType: [
          { required: true, message: '请选择体检类型', trigger: 'change' }
        ],
        checkDate: [
          { required: true, message: '请选择体检日期', trigger: 'change' }
        ],
        checkTime: [
          { required: true, message: '请选择体检时间', trigger: 'change' }
        ],
        reminderTime: [
          { required: true, message: '请设置提醒时间', trigger: 'change' }
        ]
      },
      navbarStyle: {
        background: 'linear-gradient(to right, #4A90E2, #5BA0F2)'
      },
      labelStyle: {
        fontSize: '32rpx',
        fontWeight: 'bold'
      },
      inputStyle: {
        fontSize: '30rpx'
      },
      resetButtonStyle: {
        fontSize: '32rpx',
        height: '88rpx'
      },
      saveButtonStyle: {
        fontSize: '32rpx',
        height: '88rpx',
        background: 'linear-gradient(to right, #4A90E2, #5BA0F2)'
      }
    };
  },
  onLoad() {
    // 设置默认值
    this.form.checkType = this.checkTypes[0].value;
    this.form.department = this.departments[0].value;
    this.form.reminderTime = this.reminderAdvances[1].value;
    this.form.repeatType = this.repeatTypes[0].value;
    
    // 设置默认体检日期为明天
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    this.form.checkDate = this.formatDate(tomorrow);
    
    // 设置默认体检时间为上午9点
    this.form.checkTime = '09:00';
  },
  methods: {
    formatDate(date) {
      const year = date.getFullYear();
      const month = (date.getMonth() + 1).toString().padStart(2, '0');
      const day = date.getDate().toString().padStart(2, '0');
      return `${year}-${month}-${day}`;
    },
    onCheckTypeChange(e) {
      const index = e.detail.value;
      this.form.checkType = this.checkTypes[index].value;
    },
    onDepartmentChange(e) {
      const index = e.detail.value;
      this.form.department = this.departments[index].value;
    },
    onCheckDateChange(e) {
      this.form.checkDate = e.detail.value;
    },
    onCheckTimeChange(e) {
      this.form.checkTime = e.detail.value;
    },
    onReminderAdvanceChange(e) {
      const index = e.detail.value;
      this.form.reminderTime = this.reminderAdvances[index].value;
    },
    onRepeatTypeChange(e) {
      const index = e.detail.value;
      this.form.repeatType = this.repeatTypes[index].value;
      
      // 如果不是单次提醒，设置默认结束日期
      if (this.form.repeatType !== 'once') {
        const endDate = new Date(this.form.checkDate);
        endDate.setFullYear(endDate.getFullYear() + 1);
        this.form.endDate = this.formatDate(endDate);
      } else {
        this.form.endDate = '';
      }
    },
    onEndDateChange(e) {
      this.form.endDate = e.detail.value;
    },
    toggleCheckItem(item) {
      const index = this.form.checkItems.indexOf(item);
      if (index > -1) {
        this.form.checkItems.splice(index, 1);
      } else {
        this.form.checkItems.push(item);
      }
    },
    toggleReminderMethod(method) {
      const index = this.form.reminderMethods.indexOf(method);
      if (index > -1) {
        this.form.reminderMethods.splice(index, 1);
      } else {
        this.form.reminderMethods.push(method);
      }
    },
    resetForm() {
      this.$refs.uForm.resetFields();
      
      // 重置为默认值
      this.form.checkType = this.checkTypes[0].value;
      this.form.department = this.departments[0].value;
      this.form.reminderTime = this.reminderAdvances[1].value;
      this.form.repeatType = this.repeatTypes[0].value;
      this.form.checkItems = [];
      this.form.reminderMethods = ['notification'];
      this.form.notifyFamily = false;
      this.form.familyPhone = '';
      
      // 重置选择器索引
      this.checkTypeIndex = 0;
      this.departmentIndex = 0;
      this.reminderAdvanceIndex = 1;
      this.repeatTypeIndex = 0;
      
      // 重置日期
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      this.form.checkDate = this.formatDate(tomorrow);
      this.form.checkTime = '09:00';
      this.form.endDate = '';
    },
    saveReminder() {
      this.$refs.uForm.validate(valid => {
        if (valid) {
          // 验证家属通知设置
          if (this.form.notifyFamily && !this.form.familyPhone) {
            uni.showToast({
              title: '请输入家属电话',
              icon: 'none'
            });
            return;
          }
          
          // 验证体检项目
          if (this.form.checkItems.length === 0 && !this.form.customItems) {
            uni.showToast({
              title: '请选择至少一项体检项目',
              icon: 'none'
            });
            return;
          }
          
          uni.showLoading({
            title: '保存中...'
          });
          
          // 模拟保存到服务器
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
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.container {
  min-height: 100vh;
  background-color: #f5f7fa;
}

.add-health-check {
  padding: 20rpx;
}

.form-section {
  background-color: #ffffff;
  border-radius: 16rpx;
  margin-bottom: 20rpx;
  overflow: hidden;
}

.section-title {
  font-size: 34rpx;
  font-weight: bold;
  color: #303133;
  padding: 30rpx 30rpx 20rpx;
  border-bottom: 1px solid #ebeef5;
}

.reminder-setting {
  display: flex;
  align-items: center;
}

.reminder-label {
  margin: 0 20rpx;
  font-size: 30rpx;
  color: #606266;
}

.check-items {
  display: flex;
  flex-wrap: wrap;
  padding: 20rpx;
}

.check-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 160rpx;
  height: 120rpx;
  margin-right: 20rpx;
  margin-bottom: 20rpx;
  border: 2rpx solid #e4e7ed;
  border-radius: 8rpx;
  background-color: #f5f7fa;
}

.check-item.active {
  border-color: #4A90E2;
  background-color: rgba(74, 144, 226, 0.1);
}

.item-icon {
  margin-bottom: 10rpx;
}

.item-name {
  font-size: 24rpx;
  color: #606266;
}

.check-item.active .item-name {
  color: #4A90E2;
}

.reminder-methods {
  display: flex;
  flex-wrap: wrap;
}

.method-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 160rpx;
  height: 120rpx;
  margin-right: 20rpx;
  margin-bottom: 20rpx;
  border: 2rpx solid #e4e7ed;
  border-radius: 8rpx;
  background-color: #f5f7fa;
}

.method-item.active {
  border-color: #4A90E2;
  background-color: rgba(74, 144, 226, 0.1);
}

.method-item text {
  font-size: 24rpx;
  color: #606266;
  margin-top: 10rpx;
}

.method-item.active text {
  color: #4A90E2;
}

.action-buttons {
  display: flex;
  justify-content: space-between;
  margin-top: 40rpx;
  padding: 0 20rpx;
}

.action-buttons .u-button {
  width: 48%;
}
</style>