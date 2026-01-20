<template>
  <view class="container">
    <u-navbar title="编辑体检提醒" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="edit-health-check-reminder">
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
          @click="deleteReminder"
          :custom-style="deleteButtonStyle"
        >
          删除提醒
        </u-button>
        <u-button 
          type="primary" 
          @click="saveReminder"
          :custom-style="saveButtonStyle"
        >
          保存修改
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
      deleteButtonStyle: {
        fontSize: '32rpx',
        height: '88rpx',
        backgroundColor: '#FF3B30'
      },
      saveButtonStyle: {
        fontSize: '32rpx',
        height: '88rpx',
        background: 'linear-gradient(to right, #4A90E2, #5BA0F2)'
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
      // 模拟从服务器获取数据
      const reminderData = {
        id: this.reminderId,
        checkType: 'routine',
        hospital: '北京协和医院体检中心',
        department: 'internal',
        doctor: '张医生',
        checkDate: '2023-12-15',
        checkTime: '09:00',
        reminderTime: 60,
        repeatType: 'once',
        endDate: '',
        checkItems: ['blood', 'urine', 'liver', 'kidney', 'blood_sugar', 'blood_lipid', 'ecg'],
        customItems: '肿瘤标志物检查',
        preparation: '体检前一天晚上8点后禁食，保持充足睡眠',
        itemsToBring: '身份证、医保卡、既往病历资料',
        reminderMethods: ['notification', 'voice'],
        reminderVolume: 80,
        notifyFamily: true,
        familyPhone: '13800138000',
        notes: '每年例行体检'
      };
      
      // 设置表单数据
      this.form = { ...reminderData };
      
      // 设置选择器索引
      this.checkTypeIndex = this.checkTypes.findIndex(item => item.value === this.form.checkType);
      this.departmentIndex = this.departments.findIndex(item => item.value === this.form.department);
      this.reminderAdvanceIndex = this.reminderAdvances.findIndex(item => item.value === this.form.reminderTime);
      this.repeatTypeIndex = this.repeatTypes.findIndex(item => item.value === this.form.repeatType);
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
    formatDate(date) {
      const year = date.getFullYear();
      const month = (date.getMonth() + 1).toString().padStart(2, '0');
      const day = date.getDate().toString().padStart(2, '0');
      return `${year}-${month}-${day}`;
    },
    deleteReminder() {
      uni.showModal({
        title: '确认删除',
        content: '确定要删除这个体检提醒吗？',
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
          
          // 验证结束日期
          if (this.form.endDate && this.form.endDate < this.form.checkDate) {
            uni.showToast({
              title: '结束日期不能早于体检日期',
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
  background-color: #f5f7fa;
  min-height: 100vh;
}

.edit-health-check-reminder {
  padding: 20rpx;
}

.form-section {
  background-color: #ffffff;
  border-radius: 20rpx;
  margin-bottom: 30rpx;
  padding: 30rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.section-title {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 30rpx;
  position: relative;
  padding-left: 20rpx;
  
  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 8rpx;
    height: 36rpx;
    width: 8rpx;
    background: linear-gradient(to bottom, #4A90E2, #5BA0F2);
    border-radius: 4rpx;
  }
}

.reminder-setting {
  display: flex;
  align-items: center;
  
  .reminder-label {
    font-size: 30rpx;
    color: #333;
    margin: 0 10rpx;
  }
  
  .u-picker {
    flex: 1;
  }
}

.check-items {
  display: flex;
  flex-wrap: wrap;
  margin-bottom: 30rpx;
  
  .check-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 160rpx;
    height: 140rpx;
    margin-right: 20rpx;
    margin-bottom: 20rpx;
    border-radius: 10rpx;
    border: 2rpx solid #e5e5e5;
    
    &.active {
      border-color: #4A90E2;
      background-color: rgba(74, 144, 226, 0.1);
    }
    
    .item-icon {
      margin-bottom: 10rpx;
    }
    
    .item-name {
      font-size: 24rpx;
      color: #666;
      text-align: center;
    }
  }
}

.reminder-methods {
  display: flex;
  flex-wrap: wrap;
  
  .method-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 160rpx;
    height: 120rpx;
    margin-right: 20rpx;
    margin-bottom: 20rpx;
    border-radius: 10rpx;
    border: 2rpx solid #e5e5e5;
    
    &.active {
      border-color: #4A90E2;
      background-color: rgba(74, 144, 226, 0.1);
    }
    
    .u-icon {
      margin-bottom: 10rpx;
    }
    
    text {
      font-size: 24rpx;
      color: #666;
    }
  }
}

.action-buttons {
  display: flex;
  margin-top: 40rpx;
  margin-bottom: 40rpx;
  
  .u-button {
    flex: 1;
    margin: 0 10rpx;
  }
}
</style>