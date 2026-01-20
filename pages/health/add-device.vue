<template>
  <view class="container">
    <u-navbar title="添加设备" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="add-device">
      <view class="device-types">
        <view class="section-title">选择设备类型</view>
        <view class="type-grid">
          <view 
            v-for="(type, index) in deviceTypes" 
            :key="index" 
            class="type-item"
            :class="{ active: selectedType === index }"
            @click="selectType(index)"
          >
            <view class="type-icon">
              <u-icon :name="type.icon" :color="selectedType === index ? '#4A90E2' : '#666'" size="60"></u-icon>
            </view>
            <text class="type-name">{{ type.name }}</text>
          </view>
        </view>
      </view>
      
      <view class="device-info" v-if="selectedType !== null">
        <view class="section-title">设备信息</view>
        <u-form :model="deviceForm" ref="deviceForm" :rules="rules" :label-style="labelStyle">
          <u-form-item label="设备名称" prop="name" required>
            <u-input 
              v-model="deviceForm.name" 
              :placeholder="deviceTypes[selectedType].placeholder"
              :custom-style="inputStyle"
            ></u-input>
          </u-form-item>
          
          <u-form-item label="设备型号" prop="model">
            <u-input 
              v-model="deviceForm.model" 
              placeholder="请输入设备型号"
              :custom-style="inputStyle"
            ></u-input>
          </u-form-item>
          
          <u-form-item label="连接方式" prop="connectionType" required>
            <u-radio-group v-model="deviceForm.connectionType" @change="radioGroupChange">
              <u-radio 
                v-for="(item, index) in connectionOptions" 
                :key="index" 
                :name="item.value"
                :custom-style="radioStyle"
              >
                {{ item.label }}
              </u-radio>
            </u-radio-group>
          </u-form-item>
          
          <u-form-item label="使用说明" prop="instructions" v-if="deviceTypes[selectedType].instructions">
            <view class="instructions-content">
              <text>{{ deviceTypes[selectedType].instructions }}</text>
            </view>
          </u-form-item>
        </u-form>
      </view>
      
      <view class="connection-steps" v-if="selectedType !== null && deviceForm.connectionType">
        <view class="section-title">连接步骤</view>
        <view class="steps-container">
          <view 
            v-for="(step, index) in connectionSteps" 
            :key="index" 
            class="step-item"
            :class="{ active: currentStep >= index, completed: currentStep > index }"
          >
            <view class="step-number">{{ index + 1 }}</view>
            <view class="step-content">
              <text class="step-text">{{ step.text }}</text>
              <text class="step-desc" v-if="step.desc">{{ step.desc }}</text>
            </view>
            <view class="step-status">
              <u-icon 
                v-if="currentStep > index" 
                name="checkmark-circle-fill" 
                color="#4CD964" 
                size="40"
              ></u-icon>
              <u-icon 
                v-else-if="currentStep === index" 
                name="clock" 
                color="#FF9500" 
                size="40"
              ></u-icon>
            </view>
          </view>
        </view>
        
        <view class="step-actions">
          <u-button 
            v-if="currentStep > 0" 
            type="default" 
            @click="prevStep" 
            :custom-style="stepButtonStyle"
          >
            上一步
          </u-button>
          <u-button 
            v-if="currentStep < connectionSteps.length - 1" 
            type="primary" 
            @click="nextStep" 
            :custom-style="stepButtonStyle"
          >
            下一步
          </u-button>
          <u-button 
            v-if="currentStep === connectionSteps.length - 1" 
            type="primary" 
            @click="completeConnection" 
            :custom-style="stepButtonStyle"
          >
            完成连接
          </u-button>
        </view>
      </view>
      
      <view class="form-actions" v-if="selectedType !== null">
        <u-button 
          type="default" 
          @click="cancel" 
          :custom-style="cancelButtonStyle"
        >
          取消
        </u-button>
        <u-button 
          type="primary" 
          @click="saveDevice" 
          :custom-style="submitButtonStyle"
          :disabled="!isFormValid"
        >
          保存设备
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
      deviceTypes: [
        {
          name: '血压计',
          icon: 'heart',
          placeholder: '如：家用智能血压计',
          instructions: '请确保血压计已充电并处于待机状态，连接时请保持手机与设备距离在1米以内。'
        },
        {
          name: '血糖仪',
          icon: 'bookmark',
          placeholder: '如：智能血糖监测仪',
          instructions: '请确保血糖仪已安装试纸并处于开机状态，连接时请按照设备说明书操作。'
        },
        {
          name: '心率监测仪',
          icon: 'heart-fill',
          placeholder: '如：智能手环',
          instructions: '请确保心率监测仪已充电并佩戴正确，连接时请打开设备蓝牙功能。'
        },
        {
          name: '体重秤',
          icon: 'calendar',
          placeholder: '如：智能体重秤',
          instructions: '请确保体重秤放置在平坦地面上并处于开机状态，连接时请站在秤上保持稳定。'
        },
        {
          name: '睡眠监测仪',
          icon: 'moon',
          placeholder: '如：智能睡眠监测器',
          instructions: '请确保睡眠监测仪已充电并放置在床头适当位置，连接时请按照设备说明书操作。'
        },
        {
          name: '跌倒检测器',
          icon: 'warning',
          placeholder: '如：智能跌倒检测器',
          instructions: '请确保跌倒检测器已充电并安装在适当位置，连接时请按照设备说明书操作。'
        }
      ],
      selectedType: null,
      deviceForm: {
        name: '',
        model: '',
        connectionType: ''
      },
      connectionOptions: [
        { label: '蓝牙连接', value: 'bluetooth' },
        { label: 'WiFi连接', value: 'wifi' }
      ],
      rules: {
        name: [
          { required: true, message: '请输入设备名称', trigger: 'blur' }
        ],
        connectionType: [
          { required: true, message: '请选择连接方式', trigger: 'change' }
        ]
      },
      labelStyle: {
        fontSize: '32rpx',
        fontWeight: 'bold'
      },
      inputStyle: {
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
      },
      stepButtonStyle: {
        fontSize: '30rpx',
        height: '80rpx',
        width: '200rpx'
      },
      currentStep: 0,
      connectionSteps: []
    };
  },
  computed: {
    isFormValid() {
      return this.deviceForm.name && this.deviceForm.connectionType && this.currentStep === this.connectionSteps.length;
    }
  },
  methods: {
    selectType(index) {
      this.selectedType = index;
      this.deviceForm.name = this.deviceTypes[index].placeholder;
      this.currentStep = 0;
      this.updateConnectionSteps();
    },
    radioGroupChange(e) {
      this.deviceForm.connectionType = e;
      this.currentStep = 0;
      this.updateConnectionSteps();
    },
    updateConnectionSteps() {
      if (this.deviceForm.connectionType === 'bluetooth') {
        this.connectionSteps = [
          { text: '打开手机蓝牙', desc: '请在手机设置中打开蓝牙功能' },
          { text: '搜索设备', desc: '系统将自动搜索附近的设备' },
          { text: '配对设备', desc: '请在列表中选择要连接的设备' },
          { text: '完成连接', desc: '设备连接成功，数据将自动同步' }
        ];
      } else if (this.deviceForm.connectionType === 'wifi') {
        this.connectionSteps = [
          { text: '连接WiFi', desc: '请确保手机已连接到WiFi网络' },
          { text: '配置设备', desc: '请按照设备说明书配置网络' },
          { text: '添加设备', desc: '在应用中添加设备信息' },
          { text: '完成连接', desc: '设备连接成功，数据将自动同步' }
        ];
      }
    },
    prevStep() {
      if (this.currentStep > 0) {
        this.currentStep--;
      }
    },
    nextStep() {
      if (this.currentStep < this.connectionSteps.length - 1) {
        // 模拟执行当前步骤
        uni.showLoading({
          title: '执行中...'
        });
        
        setTimeout(() => {
          uni.hideLoading();
          this.currentStep++;
          
          if (this.currentStep === this.connectionSteps.length - 1) {
            // 最后一步，显示连接成功
            uni.showToast({
              title: '连接成功',
              icon: 'success'
            });
          }
        }, 1500);
      }
    },
    completeConnection() {
      uni.showToast({
        title: '设备连接成功',
        icon: 'success'
      });
    },
    saveDevice() {
      if (!this.isFormValid) {
        uni.showToast({
          title: '请完成所有步骤',
          icon: 'none'
        });
        return;
      }
      
      // 保存设备信息
      uni.showLoading({
        title: '保存中...'
      });
      
      setTimeout(() => {
        uni.hideLoading();
        uni.showToast({
          title: '添加成功',
          icon: 'success'
        });
        
        // 返回健康监测页面
        setTimeout(() => {
          uni.navigateBack();
        }, 1500);
      }, 1500);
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

.add-device {
  padding: 20rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 20rpx;
}

.device-types {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.type-grid {
  display: flex;
  flex-wrap: wrap;
}

.type-item {
  width: 33.33%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20rpx 0;
  border-radius: 15rpx;
  
  &.active {
    background-color: rgba(74, 144, 226, 0.1);
  }
}

.type-icon {
  margin-bottom: 15rpx;
}

.type-name {
  font-size: 26rpx;
  color: #333;
}

.device-info {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.instructions-content {
  background-color: #f5f5f5;
  padding: 20rpx;
  border-radius: 15rpx;
  font-size: 26rpx;
  color: #666;
  line-height: 1.5;
}

.connection-steps {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.steps-container {
  margin-bottom: 30rpx;
}

.step-item {
  display: flex;
  align-items: flex-start;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
  
  &:last-child {
    border-bottom: none;
  }
  
  &.active {
    background-color: rgba(74, 144, 226, 0.05);
    margin: 0 -30rpx;
    padding-left: 30rpx;
    padding-right: 30rpx;
  }
}

.step-number {
  width: 60rpx;
  height: 60rpx;
  border-radius: 50%;
  background-color: #f0f0f0;
  color: #999;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28rpx;
  font-weight: bold;
  margin-right: 20rpx;
  
  .active & {
    background-color: #4A90E2;
    color: #ffffff;
  }
  
  .completed & {
    background-color: #4CD964;
    color: #ffffff;
  }
}

.step-content {
  flex: 1;
}

.step-text {
  display: block;
  font-size: 30rpx;
  color: #333;
  margin-bottom: 5rpx;
}

.step-desc {
  display: block;
  font-size: 26rpx;
  color: #666;
}

.step-status {
  margin-left: 20rpx;
}

.step-actions {
  display: flex;
  justify-content: space-between;
}

.form-actions {
  display: flex;
  justify-content: space-between;
}
</style>