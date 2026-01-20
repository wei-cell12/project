<template>
  <view class="container">
    <u-navbar title="健康档案" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="profile-content">
      <view class="profile-header">
        <image class="profile-avatar" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80" mode="aspectFill"></image>
        <view class="profile-info">
          <view class="profile-name">{{ userInfo.name }}</view>
          <view class="profile-detail">
            <text class="detail-item">{{ userInfo.age }}岁</text>
            <text class="detail-divider">|</text>
            <text class="detail-item">{{ userInfo.gender }}</text>
            <text class="detail-divider">|</text>
            <text class="detail-item">血型{{ userInfo.bloodType }}</text>
          </view>
        </view>
        <view class="profile-action">
          <u-button size="mini" type="primary" @click="editProfile" :custom-style="editButtonStyle">
            编辑
          </u-button>
        </view>
      </view>
      
      <view class="profile-sections">
        <view class="section-card">
          <view class="section-header">
            <view class="section-title">
              <u-icon name="account" color="#4A90E2" size="40"></u-icon>
              <text>基本信息</text>
            </view>
            <text class="section-action" @click="editBasicInfo">编辑</text>
          </view>
          
          <view class="info-grid">
            <view class="info-item">
              <text class="info-label">身份证号</text>
              <text class="info-value">{{ userInfo.idCard }}</text>
            </view>
            <view class="info-item">
              <text class="info-label">联系电话</text>
              <text class="info-value">{{ userInfo.phone }}</text>
            </view>
            <view class="info-item">
              <text class="info-label">家庭住址</text>
              <text class="info-value">{{ userInfo.address }}</text>
            </view>
            <view class="info-item">
              <text class="info-label">紧急联系人</text>
              <text class="info-value">{{ userInfo.emergencyContact }}</text>
            </view>
          </view>
        </view>
        
        <view class="section-card">
          <view class="section-header">
            <view class="section-title">
              <u-icon name="heart-fill" color="#FF3B30" size="40"></u-icon>
              <text>病史信息</text>
            </view>
            <text class="section-action" @click="editMedicalHistory">编辑</text>
          </view>
          
          <view class="medical-tags">
            <view 
              v-for="(disease, index) in medicalHistory.diseases" 
              :key="index" 
              class="disease-tag"
            >
              {{ disease }}
            </view>
          </view>
          
          <view class="medical-info">
            <view class="info-row">
              <text class="info-label">过敏史</text>
              <text class="info-value">{{ medicalHistory.allergies }}</text>
            </view>
            <view class="info-row">
              <text class="info-label">手术史</text>
              <text class="info-value">{{ medicalHistory.surgeries }}</text>
            </view>
            <view class="info-row">
              <text class="info-label">家族病史</text>
              <text class="info-value">{{ medicalHistory.familyHistory }}</text>
            </view>
          </view>
        </view>
        
        <view class="section-card">
          <view class="section-header">
            <view class="section-title">
              <u-icon name="bookmark" color="#4CD964" size="40"></u-icon>
              <text>体检报告</text>
            </view>
            <text class="section-action" @click="uploadReport">上传</text>
          </view>
          
          <view class="report-list">
            <view 
              v-for="(report, index) in medicalReports" 
              :key="index" 
              class="report-item"
              @click="viewReport(index)"
            >
              <view class="report-icon">
                <u-icon name="file-text" color="#4A90E2" size="40"></u-icon>
              </view>
              <view class="report-info">
                <view class="report-title">{{ report.title }}</view>
                <view class="report-date">{{ report.date }}</view>
                <view class="report-hospital">{{ report.hospital }}</view>
              </view>
              <view class="report-arrow">
                <u-icon name="arrow-right" color="#c0c4cc" size="32"></u-icon>
              </view>
            </view>
          </view>
          
          <view class="no-more" v-if="medicalReports.length === 0">
            <text>暂无体检报告</text>
          </view>
        </view>
        
        <view class="section-card">
          <view class="section-header">
            <view class="section-title">
              <u-icon name="clock" color="#FF9500" size="40"></u-icon>
              <text>用药记录</text>
            </view>
            <text class="section-action" @click="viewMedicationHistory">查看全部</text>
          </view>
          
          <view class="medication-list">
            <view 
              v-for="(medication, index) in medicationHistory" 
              :key="index" 
              class="medication-item"
            >
              <view class="medication-name">{{ medication.name }}</view>
              <view class="medication-detail">{{ medication.dosage }} · {{ medication.frequency }}</view>
              <view class="medication-period">{{ medication.startDate }} 至 {{ medication.endDate }}</view>
            </view>
          </view>
          
          <view class="no-more" v-if="medicationHistory.length === 0">
            <text>暂无用药记录</text>
          </view>
        </view>
      </view>
      
      <view class="bottom-actions">
        <u-button 
          type="default" 
          @click="shareProfile" 
          :custom-style="secondaryButtonStyle"
        >
          分享档案
        </u-button>
        <u-button 
          type="primary" 
          @click="exportProfile" 
          :custom-style="primaryButtonStyle"
        >
          导出档案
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
      editButtonStyle: {
        borderRadius: '30rpx',
        fontSize: '24rpx'
      },
      secondaryButtonStyle: {
        borderRadius: '50rpx',
        height: '90rpx',
        fontSize: '32rpx'
      },
      primaryButtonStyle: {
        background: 'linear-gradient(to right, #4A90E2, #7B68EE)',
        borderRadius: '50rpx',
        height: '90rpx',
        fontSize: '32rpx'
      },
      userInfo: {
        name: '张三',
        age: 68,
        gender: '男',
        bloodType: 'A',
        idCard: '110101195601011234',
        phone: '138****8888',
        address: '北京市朝阳区建国路88号',
        emergencyContact: '李四 (138****9999)'
      },
      medicalHistory: {
        diseases: ['高血压', '2型糖尿病', '高血脂'],
        allergies: '青霉素过敏',
        surgeries: '2018年胆囊切除术',
        familyHistory: '父亲有高血压病史'
      },
      medicalReports: [
        {
          title: '年度体检报告',
          date: '2023-12-15',
          hospital: '北京协和医院'
        },
        {
          title: '心电图检查',
          date: '2023-11-20',
          hospital: '北京朝阳医院'
        },
        {
          title: '血常规检查',
          date: '2023-10-08',
          hospital: '北京协和医院'
        }
      ],
      medicationHistory: [
        {
          name: '二甲双胍片',
          dosage: '0.5g/次',
          frequency: '每日2次',
          startDate: '2020-05-01',
          endDate: '持续服用'
        },
        {
          name: '氨氯地平片',
          dosage: '5mg/次',
          frequency: '每日1次',
          startDate: '2019-03-15',
          endDate: '持续服用'
        },
        {
          name: '阿司匹林肠溶片',
          dosage: '100mg/次',
          frequency: '每日1次',
          startDate: '2018-11-20',
          endDate: '持续服用'
        }
      ]
    };
  },
  methods: {
    editProfile() {
      uni.navigateTo({
        url: '/pages/health/edit-profile'
      });
    },
    editBasicInfo() {
      uni.navigateTo({
        url: '/pages/health/edit-basic-info'
      });
    },
    editMedicalHistory() {
      uni.navigateTo({
        url: '/pages/health/edit-medical-history'
      });
    },
    uploadReport() {
      uni.chooseImage({
        count: 1,
        success: (res) => {
          uni.showLoading({
            title: '上传中'
          });
          
          setTimeout(() => {
            uni.hideLoading();
            uni.showToast({
              title: '上传成功',
              icon: 'success'
            });
            
            // 模拟添加报告
            this.medicalReports.unshift({
              title: '新上传的体检报告',
              date: this.formatDate(new Date()),
              hospital: '待填写'
            });
          }, 1500);
        }
      });
    },
    viewReport(index) {
      uni.showModal({
        title: this.medicalReports[index].title,
        content: `医院：${this.medicalReports[index].hospital}\n日期：${this.medicalReports[index].date}\n\n是否查看详细报告？`,
        success: (res) => {
          if (res.confirm) {
            uni.showToast({
              title: '功能开发中',
              icon: 'none'
            });
          }
        }
      });
    },
    viewMedicationHistory() {
      uni.navigateTo({
        url: '/pages/health/medication-history'
      });
    },
    shareProfile() {
      uni.showActionSheet({
        itemList: ['分享给家人', '分享给医生', '生成分享码'],
        success: (res) => {
          const options = ['家人', '医生', '分享码'];
          uni.showToast({
            title: `已分享给${options[res.tapIndex]}`,
            icon: 'success'
          });
        }
      });
    },
    exportProfile() {
      uni.showLoading({
        title: '导出中'
      });
      
      setTimeout(() => {
        uni.hideLoading();
        uni.showToast({
          title: '导出成功',
          icon: 'success'
        });
      }, 1500);
    },
    formatDate(date) {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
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
  padding: 40rpx 60rpx;
}

.profile-header {
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, #4A90E2, #7B68EE);
  border-radius: 20rpx;
  padding: 40rpx;
  margin-bottom: 40rpx;
  color: #fff;
}

.profile-avatar {
  width: 120rpx;
  height: 120rpx;
  border-radius: 60rpx;
  margin-right: 30rpx;
}

.profile-info {
  flex: 1;
}

.profile-name {
  font-size: 36rpx;
  font-weight: bold;
  margin-bottom: 16rpx;
}

.profile-detail {
  display: flex;
  align-items: center;
}

.detail-item {
  font-size: 28rpx;
  opacity: 0.9;
}

.detail-divider {
  font-size: 28rpx;
  margin: 0 16rpx;
  opacity: 0.6;
}

.profile-sections {
  display: flex;
  flex-direction: column;
  gap: 30rpx;
  margin-bottom: 40rpx;
}

.section-card {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 40rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 30rpx;
}

.section-title {
  display: flex;
  align-items: center;
  font-size: 32rpx;
  color: #333;
  font-weight: bold;
  
  .u-icon {
    margin-right: 16rpx;
  }
}

.section-action {
  font-size: 28rpx;
  color: #4A90E2;
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30rpx;
}

.info-item {
  display: flex;
  flex-direction: column;
}

.info-label {
  font-size: 26rpx;
  color: #999;
  margin-bottom: 10rpx;
}

.info-value {
  font-size: 30rpx;
  color: #333;
  font-weight: bold;
}

.medical-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 20rpx;
  margin-bottom: 30rpx;
}

.disease-tag {
  font-size: 26rpx;
  color: #FF3B30;
  background-color: #fff0f0;
  padding: 10rpx 20rpx;
  border-radius: 30rpx;
  border: 1rpx solid #ffb3b3;
}

.medical-info {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.info-row {
  display: flex;
  align-items: center;
}

.report-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.report-item {
  display: flex;
  align-items: center;
  padding: 30rpx;
  border-radius: 16rpx;
  background-color: #f8f8f8;
}

.report-icon {
  margin-right: 30rpx;
}

.report-info {
  flex: 1;
}

.report-title {
  font-size: 30rpx;
  color: #333;
  font-weight: bold;
  margin-bottom: 8rpx;
}

.report-date {
  font-size: 26rpx;
  color: #666;
  margin-bottom: 6rpx;
}

.report-hospital {
  font-size: 24rpx;
  color: #999;
}

.report-arrow {
  width: 32rpx;
  height: 32rpx;
}

.medication-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.medication-item {
  padding: 30rpx;
  border-radius: 16rpx;
  background-color: #f8f8f8;
}

.medication-name {
  font-size: 30rpx;
  color: #333;
  font-weight: bold;
  margin-bottom: 8rpx;
}

.medication-detail {
  font-size: 26rpx;
  color: #666;
  margin-bottom: 6rpx;
}

.medication-period {
  font-size: 24rpx;
  color: #999;
}

.no-more {
  text-align: center;
  padding: 40rpx 0;
  color: #999;
  font-size: 28rpx;
}

.bottom-actions {
  display: flex;
  gap: 30rpx;
}

.bottom-actions .u-button {
  flex: 1;
}
</style>