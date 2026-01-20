<template>
  <view class="container">
    <u-navbar title="紧急联系人" :border="false" :background="navbarStyle"></u-navbar>
    
    <view class="contacts-content">
      <view class="add-contact-btn">
        <u-button type="primary" @click="addContact" icon="plus" :custom-style="buttonStyle">添加紧急联系人</u-button>
      </view>
      
      <view class="contacts-list">
        <view v-for="(contact, index) in contacts" :key="index" class="contact-card">
          <view class="contact-info">
            <view class="contact-avatar">
              <image :src="contact.avatar" mode="aspectFill"></image>
            </view>
            <view class="contact-details">
              <view class="contact-name">{{ contact.name }}</view>
              <view class="contact-relation">{{ contact.relation }}</view>
              <view class="contact-phone">{{ contact.phone }}</view>
            </view>
          </view>
          <view class="contact-actions">
            <u-button size="mini" type="primary" @click="callContact(contact)">呼叫</u-button>
            <u-button size="mini" type="warning" @click="editContact(contact)">编辑</u-button>
            <u-button size="mini" type="error" @click="deleteContact(index)">删除</u-button>
          </view>
        </view>
      </view>
      
      <view class="tips-section">
        <view class="tips-title">
          <u-icon name="info-circle" color="#007AFF" size="32"></u-icon>
          <text>温馨提示</text>
        </view>
        <view class="tips-content">
          <text>紧急联系人是在您遇到紧急情况时，系统会自动通知的人员。请确保您添加的联系人是您信任的人，并保持电话畅通。</text>
        </view>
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
      contacts: [
        {
          id: 1,
          name: '张三',
          relation: '儿子',
          phone: '13800138001',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80'
        },
        {
          id: 2,
          name: '李四',
          relation: '女儿',
          phone: '13800138002',
          avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80'
        },
        {
          id: 3,
          name: '王医生',
          relation: '家庭医生',
          phone: '13800138003',
          avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80'
        }
      ]
    };
  },
  methods: {
    addContact() {
      uni.navigateTo({
        url: '/pages/user/contact-form'
      });
    },
    callContact(contact) {
      uni.makePhoneCall({
        phoneNumber: contact.phone
      });
    },
    editContact(contact) {
      uni.navigateTo({
        url: `/pages/user/contact-form?id=${contact.id}`
      });
    },
    deleteContact(index) {
      uni.showModal({
        title: '确认删除',
        content: '确定要删除这个紧急联系人吗？',
        success: (res) => {
          if (res.confirm) {
            this.contacts.splice(index, 1);
            uni.showToast({
              title: '删除成功',
              icon: 'success'
            });
          }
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

.contacts-content {
  padding: 20rpx;
}

.add-contact-btn {
  margin-bottom: 30rpx;
}

.contacts-list {
  margin-bottom: 30rpx;
}

.contact-card {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
}

.contact-info {
  display: flex;
  align-items: center;
  margin-bottom: 20rpx;
}

.contact-avatar {
  width: 100rpx;
  height: 100rpx;
  border-radius: 50%;
  overflow: hidden;
  margin-right: 20rpx;
  
  image {
    width: 100%;
    height: 100%;
  }
}

.contact-details {
  flex: 1;
}

.contact-name {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 8rpx;
}

.contact-relation {
  font-size: 28rpx;
  color: #666;
  margin-bottom: 8rpx;
}

.contact-phone {
  font-size: 28rpx;
  color: #007AFF;
}

.contact-actions {
  display: flex;
  justify-content: flex-end;
  
  .u-button {
    margin-left: 20rpx;
  }
}

.tips-section {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
}

.tips-title {
  display: flex;
  align-items: center;
  margin-bottom: 20rpx;
  
  text {
    margin-left: 10rpx;
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
  }
}

.tips-content {
  font-size: 28rpx;
  color: #666;
  line-height: 1.6;
}
</style>