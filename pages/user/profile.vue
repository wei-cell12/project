<template>
  <view class="container">
    <u-navbar title="个人资料" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="profile-content">
      <view class="avatar-section">
        <view class="avatar-wrapper">
          <image class="avatar" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80" mode="aspectFill"></image>
          <view class="edit-avatar">
            <u-icon name="camera" color="#fff" size="20"></u-icon>
          </view>
        </view>
      </view>
      
      <view class="form-section">
        <u-form :model="form" ref="uForm" :rules="rules">
          <u-form-item label="姓名" prop="name" :border-bottom="true">
            <u-input v-model="form.name" placeholder="请输入姓名" />
          </u-form-item>
          
          <u-form-item label="性别" prop="gender" :border-bottom="true">
            <u-radio-group v-model="form.gender" direction="row">
              <u-radio active-color="#007AFF" name="male">男</u-radio>
              <u-radio active-color="#007AFF" name="female">女</u-radio>
            </u-radio-group>
          </u-form-item>
          
          <u-form-item label="年龄" prop="age" :border-bottom="true">
            <u-input v-model="form.age" type="number" placeholder="请输入年龄" />
          </u-form-item>
          
          <u-form-item label="手机号" prop="phone" :border-bottom="true">
            <u-input v-model="form.phone" type="number" placeholder="请输入手机号" />
          </u-form-item>
          
          <u-form-item label="身份证号" prop="idCard" :border-bottom="true">
            <u-input v-model="form.idCard" placeholder="请输入身份证号" />
          </u-form-item>
          
          <u-form-item label="居住地址" prop="address" :border-bottom="true">
            <u-input v-model="form.address" placeholder="请输入居住地址" />
          </u-form-item>
          
          <u-form-item label="紧急联系人" prop="emergencyContact" :border-bottom="true">
            <u-input v-model="form.emergencyContact" placeholder="请输入紧急联系人姓名" />
          </u-form-item>
          
          <u-form-item label="联系人电话" prop="emergencyPhone" :border-bottom="true">
            <u-input v-model="form.emergencyPhone" type="number" placeholder="请输入紧急联系人电话" />
          </u-form-item>
        </u-form>
      </view>
      
      <view class="btn-section">
        <u-button type="primary" @click="saveProfile" size="large" :custom-style="buttonStyle">保存</u-button>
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
      buttonStyle: {
        background: 'linear-gradient(to right, #4A90E2, #7B68EE)',
        borderRadius: '50rpx',
        height: '88rpx',
        fontSize: '32rpx'
      },
      form: {
        name: '张三',
        gender: 'male',
        age: '68',
        phone: '13800138000',
        idCard: '110101194501011234',
        address: '北京市朝阳区某某街道某某小区',
        emergencyContact: '李四',
        emergencyPhone: '13900139000'
      },
      rules: {
        name: [
          { required: true, message: '请输入姓名', trigger: 'blur' }
        ],
        gender: [
          { required: true, message: '请选择性别', trigger: 'change' }
        ],
        age: [
          { required: true, message: '请输入年龄', trigger: 'blur' }
        ],
        phone: [
          { required: true, message: '请输入手机号', trigger: 'blur' },
          { pattern: /^1[3-9]\d{9}$/, message: '手机号格式不正确', trigger: 'blur' }
        ],
        idCard: [
          { required: true, message: '请输入身份证号', trigger: 'blur' },
          { pattern: /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/, message: '身份证号格式不正确', trigger: 'blur' }
        ],
        address: [
          { required: true, message: '请输入居住地址', trigger: 'blur' }
        ],
        emergencyContact: [
          { required: true, message: '请输入紧急联系人姓名', trigger: 'blur' }
        ],
        emergencyPhone: [
          { required: true, message: '请输入紧急联系人电话', trigger: 'blur' },
          { pattern: /^1[3-9]\d{9}$/, message: '手机号格式不正确', trigger: 'blur' }
        ]
      }
    };
  },
  methods: {
    saveProfile() {
      this.$refs.uForm.validate(valid => {
        if (valid) {
          uni.showToast({
            title: '保存成功',
            icon: 'success'
          });
          
          // 返回上一页
          setTimeout(() => {
            uni.navigateBack();
          }, 1500);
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

.profile-content {
  padding: 20rpx;
}

.avatar-section {
  display: flex;
  justify-content: center;
  padding: 40rpx 0;
  background-color: #fff;
  border-radius: 20rpx;
  margin-bottom: 20rpx;
}

.avatar-wrapper {
  position: relative;
}

.avatar {
  width: 150rpx;
  height: 150rpx;
  border-radius: 50%;
}

.edit-avatar {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 50rpx;
  height: 50rpx;
  background-color: #007AFF;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  border: 2px solid #fff;
}

.form-section {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 20rpx;
  margin-bottom: 20rpx;
}

.btn-section {
  padding: 40rpx 20rpx;
}
</style>