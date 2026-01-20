<template>
  <view class="container">
    <u-navbar title="健康报告" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="health-report">
      <view class="report-summary">
        <view class="summary-header">
          <text class="summary-title">健康评估</text>
          <text class="summary-date">{{ reportDate }}</text>
        </view>
        
        <view class="health-score">
          <view class="score-circle">
            <view class="score-value">{{ healthScore }}</view>
            <view class="score-label">健康分</view>
          </view>
          <view class="score-level">
            <text class="level-text">{{ healthLevel }}</text>
            <text class="level-desc">{{ healthLevelDesc }}</text>
          </view>
        </view>
        
        <view class="score-tips">
          <text class="tips-title">健康建议</text>
          <text class="tips-content">{{ healthTips }}</text>
        </view>
      </view>
      
      <view class="report-tabs">
        <scroll-view scroll-x class="tab-scroll">
          <view class="tab-list">
            <text 
              v-for="(tab, index) in reportTabs" 
              :key="index"
              class="tab-item"
              :class="{ active: activeTab === index }"
              @click="switchTab(index)"
            >
              {{ tab }}
            </text>
          </view>
        </scroll-view>
      </view>
      
      <view class="report-content">
        <!-- 血压趋势 -->
        <view v-if="activeTab === 0" class="blood-pressure-trend">
          <view class="section-header">
            <text class="section-title">血压趋势</text>
            <text class="section-action" @click="viewBloodPressureDetail">查看详情</text>
          </view>
          
          <view class="chart-container">
            <image class="chart-image" src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" mode="aspectFill"></image>
          </view>
          
          <view class="data-summary">
            <view class="summary-item">
              <text class="summary-label">平均收缩压</text>
              <text class="summary-value">{{ bloodPressureData.avgSystolic }} mmHg</text>
            </view>
            <view class="summary-item">
              <text class="summary-label">平均舒张压</text>
              <text class="summary-value">{{ bloodPressureData.avgDiastolic }} mmHg</text>
            </view>
            <view class="summary-item">
              <text class="summary-label">测量次数</text>
              <text class="summary-value">{{ bloodPressureData.measureCount }} 次</text>
            </view>
          </view>
        </view>
        
        <!-- 血糖趋势 -->
        <view v-if="activeTab === 1" class="blood-sugar-trend">
          <view class="section-header">
            <text class="section-title">血糖趋势</text>
            <text class="section-action" @click="viewBloodSugarDetail">查看详情</text>
          </view>
          
          <view class="chart-container">
            <image class="chart-image" src="https://images.unsplash.com/photo-1554188248-9862bb1a84b0?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" mode="aspectFill"></image>
          </view>
          
          <view class="data-summary">
            <view class="summary-item">
              <text class="summary-label">空腹血糖</text>
              <text class="summary-value">{{ bloodSugarData.fasting }} mmol/L</text>
            </view>
            <view class="summary-item">
              <text class="summary-label">餐后血糖</text>
              <text class="summary-value">{{ bloodSugarData.postprandial }} mmol/L</text>
            </view>
            <view class="summary-item">
              <text class="summary-label">测量次数</text>
              <text class="summary-value">{{ bloodSugarData.measureCount }} 次</text>
            </view>
          </view>
        </view>
        
        <!-- 心率趋势 -->
        <view v-if="activeTab === 2" class="heart-rate-trend">
          <view class="section-header">
            <text class="section-title">心率趋势</text>
            <text class="section-action" @click="viewHeartRateDetail">查看详情</text>
          </view>
          
          <view class="chart-container">
            <image class="chart-image" src="https://images.unsplash.com/photo-1530549387789-4c1017266635?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" mode="aspectFill"></image>
          </view>
          
          <view class="data-summary">
            <view class="summary-item">
              <text class="summary-label">平均心率</text>
              <text class="summary-value">{{ heartRateData.average }} bpm</text>
            </view>
            <view class="summary-item">
              <text class="summary-label">最高心率</text>
              <text class="summary-value">{{ heartRateData.max }} bpm</text>
            </view>
            <view class="summary-item">
              <text class="summary-label">最低心率</text>
              <text class="summary-value">{{ heartRateData.min }} bpm</text>
            </view>
          </view>
        </view>
        
        <!-- 用药情况 -->
        <view v-if="activeTab === 3" class="medication-status">
          <view class="section-header">
            <text class="section-title">用药情况</text>
            <text class="section-action" @click="viewMedicationHistory">查看详情</text>
          </view>
          
          <view class="medication-chart">
            <view class="compliance-circle">
              <view class="compliance-value">{{ medicationData.complianceRate }}%</view>
              <view class="compliance-label">服药依从率</view>
            </view>
          </view>
          
          <view class="medication-summary">
            <view class="summary-item">
              <text class="summary-label">应服药次数</text>
              <text class="summary-value">{{ medicationData.totalDoses }} 次</text>
            </view>
            <view class="summary-item">
              <text class="summary-label">实际服药次数</text>
              <text class="summary-value">{{ medicationData.takenDoses }} 次</text>
            </view>
            <view class="summary-item">
              <text class="summary-label">漏服次数</text>
              <text class="summary-value">{{ medicationData.missedDoses }} 次</text>
            </view>
          </view>
        </view>
        
        <!-- 睡眠质量 -->
        <view v-if="activeTab === 4" class="sleep-quality">
          <view class="section-header">
            <text class="section-title">睡眠质量</text>
            <text class="section-action" @click="viewSleepDetail">查看详情</text>
          </view>
          
          <view class="sleep-chart">
            <view class="sleep-score">
              <view class="score-value">{{ sleepData.score }}</view>
              <view class="score-label">睡眠评分</view>
            </view>
          </view>
          
          <view class="sleep-summary">
            <view class="summary-item">
              <text class="summary-label">平均睡眠时长</text>
              <text class="summary-value">{{ sleepData.avgDuration }} 小时</text>
            </view>
            <view class="summary-item">
              <text class="summary-label">深度睡眠</text>
              <text class="summary-value">{{ sleepData.deepSleep }} 小时</text>
            </view>
            <view class="summary-item">
              <text class="summary-label">浅度睡眠</text>
              <text class="summary-value">{{ sleepData.lightSleep }} 小时</text>
            </view>
          </view>
        </view>
      </view>
      
      <view class="bottom-actions">
        <u-button 
          type="default" 
          @click="exportReport" 
          :custom-style="secondaryButtonStyle"
        >
          导出报告
        </u-button>
        <u-button 
          type="primary" 
          @click="shareReport" 
          :custom-style="primaryButtonStyle"
        >
          分享报告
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
      reportDate: '2024年1月',
      healthScore: 85,
      healthLevel: '良好',
      healthLevelDesc: '健康状况良好，继续保持',
      healthTips: '您的血压控制良好，建议继续保持规律服药和健康饮食。适当增加有氧运动，有助于改善心血管健康。',
      reportTabs: ['血压', '血糖', '心率', '用药', '睡眠'],
      activeTab: 0,
      bloodPressureData: {
        avgSystolic: 128,
        avgDiastolic: 82,
        measureCount: 28
      },
      bloodSugarData: {
        fasting: 5.8,
        postprandial: 7.2,
        measureCount: 56
      },
      heartRateData: {
        average: 72,
        max: 95,
        min: 58
      },
      medicationData: {
        complianceRate: 92,
        totalDoses: 120,
        takenDoses: 110,
        missedDoses: 10
      },
      sleepData: {
        score: 78,
        avgDuration: 6.8,
        deepSleep: 2.1,
        lightSleep: 4.7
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
    switchTab(index) {
      this.activeTab = index;
    },
    viewBloodPressureDetail() {
      uni.navigateTo({
        url: '/pages/health/blood-pressure-detail'
      });
    },
    viewBloodSugarDetail() {
      uni.navigateTo({
        url: '/pages/health/blood-sugar-detail'
      });
    },
    viewHeartRateDetail() {
      uni.navigateTo({
        url: '/pages/health/heart-rate-detail'
      });
    },
    viewMedicationHistory() {
      uni.navigateTo({
        url: '/pages/health/medication-history'
      });
    },
    viewSleepDetail() {
      uni.navigateTo({
        url: '/pages/health/sleep-detail'
      });
    },
    exportReport() {
      uni.showLoading({
        title: '导出中...'
      });
      
      // 模拟导出过程
      setTimeout(() => {
        uni.hideLoading();
        uni.showToast({
          title: '导出成功',
          icon: 'success'
        });
      }, 2000);
    },
    shareReport() {
      uni.showActionSheet({
        itemList: ['分享给家人', '分享给医生', '生成图片'],
        success: (res) => {
          if (res.tapIndex === 0) {
            // 分享给家人
            uni.showToast({
              title: '已分享给家人',
              icon: 'success'
            });
          } else if (res.tapIndex === 1) {
            // 分享给医生
            uni.showToast({
              title: '已分享给医生',
              icon: 'success'
            });
          } else if (res.tapIndex === 2) {
            // 生成图片
            this.generateImage();
          }
        }
      });
    },
    generateImage() {
      uni.showLoading({
        title: '生成中...'
      });
      
      setTimeout(() => {
        uni.hideLoading();
        uni.showToast({
          title: '图片已生成',
          icon: 'success'
        });
      }, 2000);
    }
  }
};
</script>

<style lang="scss" scoped>
.container {
  background-color: #f5f5f5;
  min-height: 100vh;
}

.health-report {
  padding: 20rpx;
}

.report-summary {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.summary-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30rpx;
}

.summary-title {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
}

.summary-date {
  font-size: 28rpx;
  color: #666;
}

.health-score {
  display: flex;
  align-items: center;
  margin-bottom: 30rpx;
}

.score-circle {
  width: 180rpx;
  height: 180rpx;
  border-radius: 50%;
  background: linear-gradient(to right, #4A90E2, #7B68EE);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-right: 30rpx;
}

.score-value {
  font-size: 60rpx;
  font-weight: bold;
  color: #ffffff;
}

.score-label {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.8);
}

.score-level {
  flex: 1;
}

.level-text {
  display: block;
  font-size: 32rpx;
  font-weight: bold;
  color: #4A90E2;
  margin-bottom: 10rpx;
}

.level-desc {
  display: block;
  font-size: 28rpx;
  color: #666;
}

.score-tips {
  background-color: rgba(74, 144, 226, 0.1);
  padding: 20rpx;
  border-radius: 15rpx;
}

.tips-title {
  display: block;
  font-size: 28rpx;
  font-weight: bold;
  color: #4A90E2;
  margin-bottom: 10rpx;
}

.tips-content {
  display: block;
  font-size: 26rpx;
  color: #333;
  line-height: 1.5;
}

.report-tabs {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 20rpx 0;
  margin-bottom: 20rpx;
}

.tab-scroll {
  white-space: nowrap;
}

.tab-list {
  display: flex;
  padding: 0 20rpx;
}

.tab-item {
  flex-shrink: 0;
  padding: 15rpx 30rpx;
  font-size: 28rpx;
  color: #666;
  margin-right: 20rpx;
  border-radius: 30rpx;
  background-color: #f5f5f5;
  
  &.active {
    background-color: #4A90E2;
    color: #ffffff;
  }
}

.report-content {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.section-action {
  font-size: 28rpx;
  color: #4A90E2;
}

.chart-container {
  margin-bottom: 30rpx;
}

.chart-image {
  width: 100%;
  height: 300rpx;
  border-radius: 15rpx;
}

.data-summary {
  display: flex;
  justify-content: space-between;
}

.summary-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
}

.summary-label {
  font-size: 24rpx;
  color: #666;
  margin-bottom: 10rpx;
}

.summary-value {
  font-size: 28rpx;
  font-weight: bold;
  color: #333;
}

.medication-chart, .sleep-chart {
  display: flex;
  justify-content: center;
  margin-bottom: 30rpx;
}

.compliance-circle, .sleep-score {
  width: 180rpx;
  height: 180rpx;
  border-radius: 50%;
  background: linear-gradient(to right, #4CD964, #5AC8FA);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.compliance-value, .score-value {
  font-size: 60rpx;
  font-weight: bold;
  color: #ffffff;
}

.compliance-label, .score-label {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.8);
}

.medication-summary, .sleep-summary {
  display: flex;
  justify-content: space-between;
}

.bottom-actions {
  display: flex;
  justify-content: space-between;
  margin-top: 30rpx;
  padding: 0 20rpx;
}
</style>