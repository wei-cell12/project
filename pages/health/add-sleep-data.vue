<template>
  <view class="container">
    <u-navbar title="添加睡眠数据" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="add-sleep">
      <u-form :model="sleepForm" ref="sleepForm" :rules="rules" label-width="200">
        <!-- 基本信息 -->
        <view class="form-section">
          <view class="section-title">基本信息</view>
          
          <u-form-item label="睡眠日期" prop="sleepDate" required>
            <u-picker 
              mode="date" 
              v-model="sleepForm.sleepDate"
              @change="onDateChange"
            >
              <view class="picker-content">
                {{ sleepForm.sleepDate || '选择睡眠日期' }}
                <u-icon name="calendar" size="28" color="#4A90E2"></u-icon>
              </view>
            </u-picker>
          </u-form-item>
        </view>
        
        <!-- 睡眠时间 -->
        <view class="form-section">
          <view class="section-title">睡眠时间</view>
          
          <u-form-item label="入睡时间" prop="bedtime" required>
            <u-picker 
              mode="time" 
              v-model="sleepForm.bedtime"
              :params="timeParams"
              @change="onBedtimeChange"
            >
              <view class="picker-content">
                {{ sleepForm.bedtime || '选择入睡时间' }}
                <u-icon name="moon" size="28" color="#4A90E2"></u-icon>
              </view>
            </u-picker>
          </u-form-item>
          
          <u-form-item label="起床时间" prop="wakeTime" required>
            <u-picker 
              mode="time" 
              v-model="sleepForm.wakeTime"
              :params="timeParams"
              @change="onWakeTimeChange"
            >
              <view class="picker-content">
                {{ sleepForm.wakeTime || '选择起床时间' }}
                <u-icon name="sunny" size="28" color="#4A90E2"></u-icon>
              </view>
            </u-picker>
          </u-form-item>
          
          <u-form-item label="总睡眠时长">
            <view class="duration-display">
              <text class="duration-value">{{ calculatedDuration }}</text>
              <text class="duration-unit">小时</text>
            </view>
          </u-form-item>
        </view>
        
        <!-- 睡眠阶段 -->
        <view class="form-section">
          <view class="section-title">睡眠阶段</view>
          
          <u-form-item label="深度睡眠" prop="deepSleep">
            <view class="stage-input">
              <u-input 
                v-model="sleepForm.deepSleepHours" 
                placeholder="小时"
                type="number"
                :custom-style="inputStyle"
              ></u-input>
              <text class="unit-text">小时</text>
              <u-input 
                v-model="sleepForm.deepSleepMinutes" 
                placeholder="分钟"
                type="number"
                :custom-style="inputStyle"
              ></u-input>
              <text class="unit-text">分钟</text>
            </view>
          </u-form-item>
          
          <u-form-item label="浅度睡眠" prop="lightSleep">
            <view class="stage-input">
              <u-input 
                v-model="sleepForm.lightSleepHours" 
                placeholder="小时"
                type="number"
                :custom-style="inputStyle"
              ></u-input>
              <text class="unit-text">小时</text>
              <u-input 
                v-model="sleepForm.lightSleepMinutes" 
                placeholder="分钟"
                type="number"
                :custom-style="inputStyle"
              ></u-input>
              <text class="unit-text">分钟</text>
            </view>
          </u-form-item>
          
          <u-form-item label="清醒时间" prop="awakeTime">
            <view class="stage-input">
              <u-input 
                v-model="sleepForm.awakeTimeHours" 
                placeholder="小时"
                type="number"
                :custom-style="inputStyle"
              ></u-input>
              <text class="unit-text">小时</text>
              <u-input 
                v-model="sleepForm.awakeTimeMinutes" 
                placeholder="分钟"
                type="number"
                :custom-style="inputStyle"
              ></u-input>
              <text class="unit-text">分钟</text>
            </view>
          </u-form-item>
        </view>
        
        <!-- 睡眠质量 -->
        <view class="form-section">
          <view class="section-title">睡眠质量</view>
          
          <u-form-item label="睡眠评分" prop="sleepScore">
            <view class="score-input">
              <u-slider 
                v-model="sleepForm.sleepScore" 
                :min="0" 
                :max="100"
                active-color="#4A90E2"
                @change="onScoreChange"
              ></u-slider>
              <text class="score-value">{{ sleepForm.sleepScore }}分</text>
            </view>
          </u-form-item>
          
          <u-form-item label="睡眠质量">
            <view class="quality-options">
              <view 
                v-for="(item, index) in qualityOptions" 
                :key="index"
                class="quality-option"
                :class="{ active: sleepForm.sleepQuality === item.value }"
                @click="selectQuality(item.value)"
              >
                <view class="quality-icon" :style="{ backgroundColor: item.color }">
                  <u-icon :name="item.icon" size="40" color="#ffffff"></u-icon>
                </view>
                <text class="quality-name">{{ item.name }}</text>
              </view>
            </view>
          </u-form-item>
        </view>
        
        <!-- 其他数据 -->
        <view class="form-section">
          <view class="section-title">其他数据</view>
          
          <u-form-item label="平均心率" prop="avgHeartRate">
            <view class="heart-rate-input">
              <u-input 
                v-model="sleepForm.avgHeartRate" 
                placeholder="请输入平均心率"
                type="number"
                :custom-style="inputStyle"
              ></u-input>
              <text class="unit-text">次/分</text>
            </view>
          </u-form-item>
          
          <u-form-item label="睡眠环境" prop="sleepEnvironment">
            <u-picker 
              mode="selector" 
              v-model="environmentIndex" 
              :range="environmentOptions"
              range-key="name"
              @change="onEnvironmentChange"
            >
              <view class="picker-content">
                {{ sleepForm.sleepEnvironment || '请选择睡眠环境' }}
                <u-icon name="arrow-down" size="28" color="#999999"></u-icon>
              </view>
            </u-picker>
          </u-form-item>
        </view>
        
        <!-- 备注 -->
        <view class="form-section">
          <view class="section-title">备注</view>
          
          <u-form-item label="睡眠备注" prop="notes">
            <u-textarea 
              v-model="sleepForm.notes" 
              placeholder="请输入睡眠相关的备注信息"
              :maxlength="200"
              :custom-style="textareaStyle"
            ></u-textarea>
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
          <u-icon name="refresh" size="36" color="#4A90E2"></u-icon>
          <text>重置</text>
        </u-button>
        
        <u-button 
          type="primary" 
          @click="saveSleepData"
          :custom-style="saveButtonStyle"
        >
          <u-icon name="checkmark" size="36" color="#ffffff"></u-icon>
          <text>保存</text>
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
      sleepForm: {
        sleepDate: '',
        bedtime: '',
        wakeTime: '',
        deepSleepHours: '',
        deepSleepMinutes: '',
        lightSleepHours: '',
        lightSleepMinutes: '',
        awakeTimeHours: '',
        awakeTimeMinutes: '',
        sleepScore: 80,
        sleepQuality: 'good',
        avgHeartRate: '',
        sleepEnvironment: '',
        notes: ''
      },
      environmentIndex: 0,
      timeParams: {
        year: false,
        month: false,
        day: false,
        hour: true,
        minute: true,
        second: false
      },
      environmentOptions: [
        { value: 'excellent', name: '非常好' },
        { value: 'good', name: '良好' },
        { value: 'fair', name: '一般' },
        { value: 'poor', name: '较差' }
      ],
      qualityOptions: [
        { value: 'excellent', name: '优秀', icon: 'star-fill', color: '#34C759' },
        { value: 'good', name: '良好', icon: 'checkmark-circle', color: '#4A90E2' },
        { value: 'fair', name: '一般', icon: 'alert-circle', color: '#FF9500' },
        { value: 'poor', name: '较差', icon: 'close-circle', color: '#FF3B30' }
      ],
      rules: {
        sleepDate: [
          { required: true, message: '请选择睡眠日期', trigger: 'change' }
        ],
        bedtime: [
          { required: true, message: '请选择入睡时间', trigger: 'change' }
        ],
        wakeTime: [
          { required: true, message: '请选择起床时间', trigger: 'change' }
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
      resetButtonStyle: {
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
  computed: {
    // 计算总睡眠时长
    calculatedDuration() {
      if (!this.sleepForm.bedtime || !this.sleepForm.wakeTime) {
        return '0';
      }
      
      // 解析时间
      const [bedHour, bedMin] = this.sleepForm.bedtime.split(':').map(Number);
      const [wakeHour, wakeMin] = this.sleepForm.wakeTime.split(':').map(Number);
      
      // 转换为分钟
      let bedMinutes = bedHour * 60 + bedMin;
      let wakeMinutes = wakeHour * 60 + wakeMin;
      
      // 处理跨天情况
      if (wakeMinutes < bedMinutes) {
        wakeMinutes += 24 * 60;
      }
      
      // 计算时长
      const durationMinutes = wakeMinutes - bedMinutes;
      const hours = Math.floor(durationMinutes / 60);
      const minutes = durationMinutes % 60;
      
      return `${hours}.${Math.round(minutes / 60 * 10)}`;
    }
  },
  onLoad() {
    // 设置默认日期为昨天
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const year = yesterday.getFullYear();
    const month = String(yesterday.getMonth() + 1).padStart(2, '0');
    const day = String(yesterday.getDate()).padStart(2, '0');
    this.sleepForm.sleepDate = `${year}-${month}-${day}`;
  },
  methods: {
    onDateChange(date) {
      this.sleepForm.sleepDate = date;
    },
    onBedtimeChange(time) {
      this.sleepForm.bedtime = time;
    },
    onWakeTimeChange(time) {
      this.sleepForm.wakeTime = time;
    },
    onScoreChange(value) {
      this.sleepForm.sleepScore = value;
      
      // 根据分数自动设置睡眠质量
      if (value >= 90) {
        this.sleepForm.sleepQuality = 'excellent';
      } else if (value >= 80) {
        this.sleepForm.sleepQuality = 'good';
      } else if (value >= 70) {
        this.sleepForm.sleepQuality = 'fair';
      } else {
        this.sleepForm.sleepQuality = 'poor';
      }
    },
    selectQuality(value) {
      this.sleepForm.sleepQuality = value;
      
      // 根据质量自动调整分数
      const scoreMap = {
        'excellent': 95,
        'good': 85,
        'fair': 75,
        'poor': 65
      };
      this.sleepForm.sleepScore = scoreMap[value];
    },
    onEnvironmentChange(e) {
      const index = e.detail.value;
      this.sleepForm.sleepEnvironment = this.environmentOptions[index].value;
    },
    resetForm() {
      uni.showModal({
        title: '重置确认',
        content: '确定要重置所有输入的内容吗？',
        success: (res) => {
          if (res.confirm) {
            this.$refs.sleepForm.resetFields();
            
            // 重置为默认值
            this.sleepForm.sleepScore = 80;
            this.sleepForm.sleepQuality = 'good';
            
            // 重新设置默认日期
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const year = yesterday.getFullYear();
            const month = String(yesterday.getMonth() + 1).padStart(2, '0');
            const day = String(yesterday.getDate()).padStart(2, '0');
            this.sleepForm.sleepDate = `${year}-${month}-${day}`;
          }
        }
      });
    },
    saveSleepData() {
      this.$refs.sleepForm.validate().then(valid => {
        if (valid) {
          // 验证睡眠时间是否合理
          if (!this.validateSleepTime()) {
            return;
          }
          
          // 验证睡眠阶段数据是否合理
          if (!this.validateSleepStages()) {
            return;
          }
          
          uni.showLoading({
            title: '保存中...'
          });
          
          // 构建保存数据
          const saveData = this.buildSaveData();
          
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
    validateSleepTime() {
      if (!this.sleepForm.bedtime || !this.sleepForm.wakeTime) {
        uni.showToast({
          title: '请设置入睡和起床时间',
          icon: 'none'
        });
        return false;
      }
      
      // 解析时间
      const [bedHour, bedMin] = this.sleepForm.bedtime.split(':').map(Number);
      const [wakeHour, wakeMin] = this.sleepForm.wakeTime.split(':').map(Number);
      
      // 转换为分钟
      let bedMinutes = bedHour * 60 + bedMin;
      let wakeMinutes = wakeHour * 60 + wakeMin;
      
      // 处理跨天情况
      if (wakeMinutes < bedMinutes) {
        wakeMinutes += 24 * 60;
      }
      
      // 计算时长
      const durationMinutes = wakeMinutes - bedMinutes;
      
      // 检查睡眠时长是否合理（至少3小时，最多16小时）
      if (durationMinutes < 180 || durationMinutes > 960) {
        uni.showToast({
          title: '睡眠时长不合理，请检查时间设置',
          icon: 'none'
        });
        return false;
      }
      
      return true;
    },
    validateSleepStages() {
      // 获取各阶段的分钟数
      const deepSleep = this.getMinutes(this.sleepForm.deepSleepHours, this.sleepForm.deepSleepMinutes);
      const lightSleep = this.getMinutes(this.sleepForm.lightSleepHours, this.sleepForm.lightSleepMinutes);
      const awakeTime = this.getMinutes(this.sleepForm.awakeTimeHours, this.sleepForm.awakeTimeMinutes);
      
      // 计算总睡眠时长（分钟）
      const [bedHour, bedMin] = this.sleepForm.bedtime.split(':').map(Number);
      const [wakeHour, wakeMin] = this.sleepForm.wakeTime.split(':').map(Number);
      
      let bedMinutes = bedHour * 60 + bedMin;
      let wakeMinutes = wakeHour * 60 + wakeMin;
      
      if (wakeMinutes < bedMinutes) {
        wakeMinutes += 24 * 60;
      }
      
      const totalMinutes = wakeMinutes - bedMinutes;
      
      // 检查各阶段总和是否等于总时长
      const stageTotal = deepSleep + lightSleep + awakeTime;
      
      if (stageTotal > 0 && Math.abs(stageTotal - totalMinutes) > 30) {
        uni.showToast({
          title: '睡眠阶段时长与总时长不符，请检查',
          icon: 'none'
        });
        return false;
      }
      
      return true;
    },
    getMinutes(hours, minutes) {
      const h = parseInt(hours) || 0;
      const m = parseInt(minutes) || 0;
      return h * 60 + m;
    },
    buildSaveData() {
      // 格式化睡眠阶段数据
      const deepSleep = this.formatDuration(this.sleepForm.deepSleepHours, this.sleepForm.deepSleepMinutes);
      const lightSleep = this.formatDuration(this.sleepForm.lightSleepHours, this.sleepForm.lightSleepMinutes);
      const awakeTime = this.formatDuration(this.sleepForm.awakeTimeHours, this.sleepForm.awakeTimeMinutes);
      
      // 计算总睡眠时长
      const [bedHour, bedMin] = this.sleepForm.bedtime.split(':').map(Number);
      const [wakeHour, wakeMin] = this.sleepForm.wakeTime.split(':').map(Number);
      
      let bedMinutes = bedHour * 60 + bedMin;
      let wakeMinutes = wakeHour * 60 + wakeMin;
      
      if (wakeMinutes < bedMinutes) {
        wakeMinutes += 24 * 60;
      }
      
      const durationMinutes = wakeMinutes - bedMinutes;
      const hours = Math.floor(durationMinutes / 60);
      const minutes = durationMinutes % 60;
      const duration = `${hours}小时${minutes > 0 ? minutes + '分' : ''}`;
      
      // 格式化日期
      const dateObj = new Date(this.sleepForm.sleepDate);
      const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
      const weekday = weekdays[dateObj.getDay()];
      const date = `${dateObj.getMonth() + 1}月${dateObj.getDate()}日`;
      
      return {
        sleepDate: this.sleepForm.sleepDate,
        date,
        weekday,
        bedtime: this.sleepForm.bedtime,
        wakeTime: this.sleepForm.wakeTime,
        duration,
        deepSleep: deepSleep || '2小时',
        lightSleep: lightSleep || '5小时',
        awakeTime: awakeTime || '15分钟',
        sleepScore: this.sleepForm.sleepScore,
        sleepQuality: this.sleepForm.sleepQuality,
        avgHeartRate: this.sleepForm.avgHeartRate,
        sleepEnvironment: this.sleepForm.sleepEnvironment,
        notes: this.sleepForm.notes
      };
    },
    formatDuration(hours, minutes) {
      const h = parseInt(hours) || 0;
      const m = parseInt(minutes) || 0;
      
      if (h === 0 && m === 0) {
        return '';
      }
      
      let result = '';
      if (h > 0) {
        result += `${h}小时`;
      }
      if (m > 0) {
        result += `${m}分`;
      }
      
      return result;
    }
  }
};
</script>

<style lang="scss" scoped>
.container {
  background-color: #f5f5f5;
  min-height: 100vh;
}

.add-sleep {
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

.duration-display {
  display: flex;
  align-items: baseline;
  
  .duration-value {
    font-size: 48rpx;
    font-weight: bold;
    color: #4A90E2;
  }
  
  .duration-unit {
    font-size: 28rpx;
    color: #666666;
    margin-left: 10rpx;
  }
}

.stage-input {
  display: flex;
  align-items: center;
  gap: 20rpx;
  
  .u-input {
    flex: 1;
  }
  
  .unit-text {
    font-size: 28rpx;
    color: #666666;
  }
}

.score-input {
  display: flex;
  align-items: center;
  gap: 20rpx;
  
  .u-slider {
    flex: 1;
  }
  
  .score-value {
    font-size: 32rpx;
    font-weight: bold;
    color: #4A90E2;
    min-width: 100rpx;
  }
}

.quality-options {
  display: flex;
  flex-wrap: wrap;
  gap: 20rpx;
  
  .quality-option {
    flex: 1;
    min-width: 160rpx;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10rpx;
    padding: 20rpx;
    border-radius: 10rpx;
    background-color: #f8f8f8;
    
    &.active {
      background-color: rgba(74, 144, 226, 0.1);
      border: 2rpx solid #4A90E2;
    }
    
    .quality-icon {
      width: 80rpx;
      height: 80rpx;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    .quality-name {
      font-size: 28rpx;
      color: #333333;
    }
  }
}

.heart-rate-input {
  display: flex;
  align-items: center;
  gap: 20rpx;
  
  .u-input {
    flex: 1;
  }
  
  .unit-text {
    font-size: 28rpx;
    color: #666666;
  }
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