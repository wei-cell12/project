<template>
  <view class="container">
    <u-navbar title="健康提醒设置" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="alert-settings">
      <view class="reminder-types">
        <view class="section-title">提醒类型</view>
        <view class="type-list">
          <view 
            v-for="(type, index) in reminderTypes" 
            :key="index" 
            class="type-item"
            @click="toggleType(index)"
          >
            <view class="type-info">
              <view class="type-icon">
                <u-icon :name="type.icon" :color="type.enabled ? type.color : '#c0c4cc'" size="48"></u-icon>
              </view>
              <view class="type-details">
                <text class="type-name">{{ type.name }}</text>
                <text class="type-desc">{{ type.description }}</text>
              </view>
            </view>
            <view class="type-switch">
              <u-switch 
                v-model="type.enabled" 
                @change="switchChange(index)"
                :active-color="type.color"
              ></u-switch>
            </view>
          </view>
        </view>
      </view>
      
      <view class="medication-reminders" v-if="reminderTypes[0].enabled">
        <view class="section-header">
          <text class="section-title">用药提醒</text>
          <text class="section-action" @click="addMedicationReminder">添加提醒</text>
        </view>
        
        <view class="reminder-list">
          <view 
            v-for="(reminder, index) in medicationReminders" 
            :key="index" 
            class="reminder-item"
          >
            <view class="reminder-info">
              <view class="reminder-name">{{ reminder.medicationName }}</view>
              <view class="reminder-time">{{ reminder.time }}</view>
              <view class="reminder-frequency">{{ reminder.frequency }}</view>
            </view>
            <view class="reminder-actions">
              <u-button 
                size="mini" 
                type="default" 
                @click="editReminder(index)"
                :custom-style="actionButtonStyle"
              >
                编辑
              </u-button>
              <u-button 
                size="mini" 
                type="default" 
                @click="deleteReminder(index)"
                :custom-style="actionButtonStyle"
              >
                删除
              </u-button>
            </view>
          </view>
        </view>
        
        <view class="no-reminders" v-if="medicationReminders.length === 0">
          <text>暂无用药提醒</text>
        </view>
      </view>
      
      <view class="health-check-reminders" v-if="reminderTypes[1].enabled">
        <view class="section-header">
          <text class="section-title">健康检查提醒</text>
          <text class="section-action" @click="addHealthCheckReminder">添加提醒</text>
        </view>
        
        <view class="reminder-list">
          <view 
            v-for="(reminder, index) in healthCheckReminders" 
            :key="index" 
            class="reminder-item"
          >
            <view class="reminder-info">
              <view class="reminder-name">{{ reminder.checkName }}</view>
              <view class="reminder-time">{{ reminder.time }}</view>
              <view class="reminder-frequency">{{ reminder.frequency }}</view>
            </view>
            <view class="reminder-actions">
              <u-button 
                size="mini" 
                type="default" 
                @click="editHealthCheckReminder(index)"
                :custom-style="actionButtonStyle"
              >
                编辑
              </u-button>
              <u-button 
                size="mini" 
                type="default" 
                @click="deleteHealthCheckReminder(index)"
                :custom-style="actionButtonStyle"
              >
                删除
              </u-button>
            </view>
          </view>
        </view>
        
        <view class="no-reminders" v-if="healthCheckReminders.length === 0">
          <text>暂无健康检查提醒</text>
        </view>
      </view>
      
      <view class="notification-settings">
        <view class="section-title">通知设置</view>
        <u-form :model="notificationForm" :label-style="labelStyle">
          <u-form-item label="提醒方式">
            <u-checkbox-group v-model="notificationForm.methods" @change="checkboxGroupChange">
              <u-checkbox 
                v-for="(item, index) in notificationMethods" 
                :key="index" 
                :name="item.value"
                :custom-style="checkboxStyle"
              >
                {{ item.label }}
              </u-checkbox>
            </u-checkbox-group>
          </u-form-item>
          
          <u-form-item label="提前提醒">
            <u-picker 
              mode="selector" 
              :range="advanceOptions" 
              v-model="notificationForm.advanceIndex"
              @confirm="confirmAdvance"
            ></u-picker>
          </u-form-item>
          
          <u-form-item label="免打扰时段">
            <view class="do-not-disturb">
              <view class="time-range">
                <u-picker 
                  mode="time" 
                  v-model="notificationForm.startTime"
                  @confirm="confirmStartTime"
                  :params="timeParams"
                ></u-picker>
                <text class="time-separator">至</text>
                <u-picker 
                  mode="time" 
                  v-model="notificationForm.endTime"
                  @confirm="confirmEndTime"
                  :params="timeParams"
                ></u-picker>
              </view>
              <u-switch 
                v-model="notificationForm.doNotDisturbEnabled"
                @change="doNotDisturbChange"
              ></u-switch>
            </view>
          </u-form-item>
        </u-form>
      </view>
      
      <view class="bottom-actions">
        <u-button 
          type="default" 
          @click="resetSettings" 
          :custom-style="secondaryButtonStyle"
        >
          恢复默认
        </u-button>
        <u-button 
          type="primary" 
          @click="saveSettings" 
          :custom-style="primaryButtonStyle"
        >
          保存设置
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
      reminderTypes: [
        {
          name: '用药提醒',
          icon: 'clock',
          color: '#4A90E2',
          description: '按时服药，保障健康',
          enabled: true
        },
        {
          name: '健康检查提醒',
          icon: 'heart',
          color: '#FF3B30',
          description: '定期检查，预防疾病',
          enabled: true
        },
        {
          name: '运动提醒',
          icon: 'man',
          color: '#4CD964',
          description: '适量运动，增强体质',
          enabled: false
        },
        {
          name: '饮水提醒',
          icon: 'water',
          color: '#5AC8FA',
          description: '充足饮水，促进代谢',
          enabled: false
        },
        {
          name: '睡眠提醒',
          icon: 'moon',
          color: '#5856D6',
          description: '规律作息，保证睡眠',
          enabled: true
        }
      ],
      medicationReminders: [
        {
          id: 1,
          medicationName: '阿司匹林肠溶片',
          time: '07:30',
          frequency: '每日1次'
        },
        {
          id: 2,
          medicationName: '二甲双胍片',
          time: '08:00, 18:00',
          frequency: '每日2次'
        }
      ],
      healthCheckReminders: [
        {
          id: 1,
          checkName: '血压测量',
          time: '08:00',
          frequency: '每日1次'
        },
        {
          id: 2,
          checkName: '血糖测量',
          time: '07:00, 19:00',
          frequency: '每日2次'
        }
      ],
      notificationForm: {
        methods: ['notification', 'voice'],
        advanceIndex: 1,
        startTime: '22:00',
        endTime: '07:00',
        doNotDisturbEnabled: true
      },
      notificationMethods: [
        { label: '系统通知', value: 'notification' },
        { label: '语音提醒', value: 'voice' },
        { label: '震动提醒', value: 'vibration' }
      ],
      advanceOptions: ['准时', '提前5分钟', '提前10分钟', '提前15分钟', '提前30分钟'],
      timeParams: {
        hour: true,
        minute: true
      },
      labelStyle: {
        fontSize: '32rpx',
        fontWeight: 'bold'
      },
      checkboxStyle: {
        fontSize: '30rpx'
      },
      actionButtonStyle: {
        fontSize: '24rpx',
        height: '60rpx',
        margin: '0 5rpx'
      },
      secondaryButtonStyle: {
        fontSize: '32rpx',
        height: '88rpx'
      },
      primaryButtonStyle: {
        fontSize: '32rpx',
        height: '88rpx'
      }
    };
  },
  methods: {
    toggleType(index) {
      this.reminderTypes[index].enabled = !this.reminderTypes[index].enabled;
    },
    switchChange(index) {
      // 开关状态变化时的处理
    },
    addMedicationReminder() {
      uni.navigateTo({
        url: '/pages/health/add-medication-reminder'
      });
    },
    editReminder(index) {
      uni.navigateTo({
        url: `/pages/health/edit-medication-reminder?id=${this.medicationReminders[index].id}`
      });
    },
    deleteReminder(index) {
      uni.showModal({
        title: '确认删除',
        content: '确定要删除这个用药提醒吗？',
        success: (res) => {
          if (res.confirm) {
            this.medicationReminders.splice(index, 1);
            uni.showToast({
              title: '删除成功',
              icon: 'success'
            });
          }
        }
      });
    },
    addHealthCheckReminder() {
      uni.navigateTo({
        url: '/pages/health/add-health-check-reminder'
      });
    },
    editHealthCheckReminder(index) {
      uni.navigateTo({
        url: `/pages/health/edit-health-check-reminder?id=${this.healthCheckReminders[index].id}`
      });
    },
    deleteHealthCheckReminder(index) {
      uni.showModal({
        title: '确认删除',
        content: '确定要删除这个健康检查提醒吗？',
        success: (res) => {
          if (res.confirm) {
            this.healthCheckReminders.splice(index, 1);
            uni.showToast({
              title: '删除成功',
              icon: 'success'
            });
          }
        }
      });
    },
    checkboxGroupChange(e) {
      this.notificationForm.methods = e;
    },
    confirmAdvance(e) {
      this.notificationForm.advanceIndex = e[0];
    },
    confirmStartTime(e) {
      this.notificationForm.startTime = e.hour + ':' + e.minute;
    },
    confirmEndTime(e) {
      this.notificationForm.endTime = e.hour + ':' + e.minute;
    },
    doNotDisturbChange(e) {
      this.notificationForm.doNotDisturbEnabled = e;
    },
    resetSettings() {
      uni.showModal({
        title: '确认重置',
        content: '确定要恢复默认设置吗？',
        success: (res) => {
          if (res.confirm) {
            // 重置所有设置
            this.notificationForm = {
              methods: ['notification', 'voice'],
              advanceIndex: 1,
              startTime: '22:00',
              endTime: '07:00',
              doNotDisturbEnabled: true
            };
            
            uni.showToast({
              title: '已恢复默认设置',
              icon: 'success'
            });
          }
        }
      });
    },
    saveSettings() {
      uni.showLoading({
        title: '保存中...'
      });
      
      // 模拟保存过程
      setTimeout(() => {
        uni.hideLoading();
        uni.showToast({
          title: '保存成功',
          icon: 'success'
        });
        
        // 返回健康监测页面
        setTimeout(() => {
          uni.navigateBack();
        }, 1500);
      }, 1500);
    }
  }
};
</script>

<style lang="scss" scoped>
.container {
  background-color: #f5f5f5;
  min-height: 100vh;
}

.alert-settings {
  padding: 20rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 20rpx;
}

.reminder-types {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.type-list {
  
}

.type-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
  
  &:last-child {
    border-bottom: none;
  }
}

.type-info {
  display: flex;
  align-items: center;
  flex: 1;
}

.type-icon {
  margin-right: 20rpx;
}

.type-details {
  flex: 1;
}

.type-name {
  display: block;
  font-size: 30rpx;
  color: #333;
  margin-bottom: 5rpx;
}

.type-desc {
  display: block;
  font-size: 26rpx;
  color: #666;
}

.medication-reminders, .health-check-reminders {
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

.reminder-list {
  
}

.reminder-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
  
  &:last-child {
    border-bottom: none;
  }
}

.reminder-info {
  flex: 1;
}

.reminder-name {
  display: block;
  font-size: 30rpx;
  color: #333;
  margin-bottom: 5rpx;
}

.reminder-time {
  display: block;
  font-size: 26rpx;
  color: #666;
  margin-bottom: 5rpx;
}

.reminder-frequency {
  display: block;
  font-size: 24rpx;
  color: #999;
}

.reminder-actions {
  display: flex;
}

.no-reminders {
  text-align: center;
  padding: 40rpx 0;
  color: #999;
  font-size: 28rpx;
}

.notification-settings {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.do-not-disturb {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.time-range {
  display: flex;
  align-items: center;
}

.time-separator {
  margin: 0 20rpx;
  font-size: 28rpx;
  color: #333;
}

.bottom-actions {
  display: flex;
  justify-content: space-between;
  margin-top: 30rpx;
  padding: 0 20rpx;
}
</style>