<template>
  <view class="container">
    <!-- 搜索栏 -->
    <view class="search-section">
      <u-search
        v-model="searchKeyword"
        placeholder="搜索活动"
        bg-color="#f5f5f5"
        :show-action="false"
        @search="handleSearch"
      ></u-search>
    </view>

    <!-- 活动分类 -->
    <view class="activity-categories">
      <scroll-view scroll-x="true" class="category-scroll">
        <view class="category-list">
          <view 
            class="category-item" 
            :class="{ active: currentCategory === item.id }"
            v-for="(item, index) in categories" 
            :key="index"
            @click="selectCategory(item.id)"
          >
            <text>{{ item.name }}</text>
          </view>
        </view>
      </scroll-view>
    </view>

    <!-- 筛选栏 -->
    <view class="filter-bar">
      <view class="filter-item" @click="showFilterPopup = true">
        <text>筛选</text>
        <u-icon name="arrow-down" color="#999" size="14"></u-icon>
      </view>
      <view class="filter-item" @click="sortByTime">
        <text>时间</text>
        <u-icon name="arrow-down" color="#999" size="14"></u-icon>
      </view>
      <view class="filter-item" @click="sortByDistance">
        <text>距离</text>
        <u-icon name="arrow-down" color="#999" size="14"></u-icon>
      </view>
    </view>

    <!-- 活动列表 -->
    <view class="activity-list">
      <view class="activity-item" v-for="(item, index) in filteredActivities" :key="index" @click="viewActivityDetail(item)">
        <view class="activity-image">
          <image :src="item.image" mode="aspectFill"></image>
          <view class="activity-status" :class="item.status">
            {{ getStatusText(item.status) }}
          </view>
        </view>
        <view class="activity-content">
          <view class="activity-title">{{ item.title }}</view>
          <view class="activity-info">
            <view class="info-item">
              <u-icon name="clock" color="#999" size="14"></u-icon>
              <text>{{ item.time }}</text>
            </view>
            <view class="info-item">
              <u-icon name="map" color="#999" size="14"></u-icon>
              <text>{{ item.location }}</text>
            </view>
          </view>
          <view class="activity-tags">
            <view class="tag" v-for="(tag, tagIndex) in item.tags" :key="tagIndex">
              {{ tag }}
            </view>
          </view>
          <view class="activity-footer">
            <view class="participants">
              <image 
                v-for="(participant, pIndex) in item.participants.slice(0, 3)" 
                :key="pIndex"
                :src="participant.avatar" 
                class="participant-avatar"
              ></image>
              <view class="more-participants" v-if="item.participants.length > 3">
                +{{ item.participants.length - 3 }}
              </view>
            </view>
            <view class="activity-price">
              <text v-if="item.price === 0">免费</text>
              <text v-else>¥{{ item.price }}</text>
            </view>
          </view>
        </view>
      </view>
    </view>

    <!-- 空状态 -->
    <view class="empty-state" v-if="filteredActivities.length === 0">
      <image src="https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60" class="empty-image"></image>
      <view class="empty-text">暂无相关活动</view>
      <view class="empty-desc">试试其他筛选条件</view>
    </view>

    <!-- 筛选弹窗 -->
    <u-popup v-model="showFilterPopup" mode="bottom" border-radius="20">
      <view class="filter-popup">
        <view class="popup-header">
          <text>筛选条件</text>
          <view class="popup-close" @click="showFilterPopup = false">
            <u-icon name="close" color="#999" size="20"></u-icon>
          </view>
        </view>
        
        <view class="filter-section">
          <view class="filter-title">活动类型</view>
          <view class="filter-options">
            <view 
              class="filter-option" 
              :class="{ active: selectedType === item.id }"
              v-for="(item, index) in typeOptions" 
              :key="index"
              @click="selectedType = item.id"
            >
              {{ item.name }}
            </view>
          </view>
        </view>
        
        <view class="filter-section">
          <view class="filter-title">费用</view>
          <view class="filter-options">
            <view 
              class="filter-option" 
              :class="{ active: selectedPrice === item.id }"
              v-for="(item, index) in priceOptions" 
              :key="index"
              @click="selectedPrice = item.id"
            >
              {{ item.name }}
            </view>
          </view>
        </view>
        
        <view class="filter-actions">
          <view class="reset-btn" @click="resetFilter">重置</view>
          <view class="confirm-btn" @click="applyFilter">确定</view>
        </view>
      </view>
    </u-popup>

    <!-- 活动详情弹窗 -->
    <u-popup v-model="showDetailPopup" mode="center" width="90%" border-radius="12">
      <view class="detail-popup" v-if="selectedActivity">
        <view class="detail-header">
          <view class="detail-title">{{ selectedActivity.title }}</view>
          <view class="detail-close" @click="showDetailPopup = false">
            <u-icon name="close" color="#999" size="20"></u-icon>
          </view>
        </view>
        
        <scroll-view scroll-y="true" class="detail-content">
          <view class="detail-image">
            <image :src="selectedActivity.image" mode="aspectFill"></image>
          </view>
          
          <view class="detail-info">
            <view class="info-row">
              <u-icon name="clock" color="#666" size="16"></u-icon>
              <text>{{ selectedActivity.time }}</text>
            </view>
            <view class="info-row">
              <u-icon name="map" color="#666" size="16"></u-icon>
              <text>{{ selectedActivity.location }}</text>
            </view>
            <view class="info-row">
              <u-icon name="account" color="#666" size="16"></u-icon>
              <text>已报名 {{ selectedActivity.participants.length }}/{{ selectedActivity.maxParticipants }} 人</text>
            </view>
            <view class="info-row">
              <u-icon name="rmb" color="#666" size="16"></u-icon>
              <text v-if="selectedActivity.price === 0">免费</text>
              <text v-else>¥{{ selectedActivity.price }}</text>
            </view>
          </view>
          
          <view class="detail-desc">
            <view class="desc-title">活动详情</view>
            <view class="desc-content">{{ selectedActivity.description }}</view>
          </view>
          
          <view class="detail-organizer">
            <view class="organizer-title">组织者</view>
            <view class="organizer-info">
              <image :src="selectedActivity.organizer.avatar" class="organizer-avatar"></image>
              <view class="organizer-detail">
                <view class="organizer-name">{{ selectedActivity.organizer.name }}</view>
                <view class="organizer-desc">{{ selectedActivity.organizer.description }}</view>
              </view>
            </view>
          </view>
          
          <view class="detail-participants">
            <view class="participants-title">参与者</view>
            <view class="participants-list">
              <view 
                class="participant-item" 
                v-for="(participant, index) in selectedActivity.participants" 
                :key="index"
              >
                <image :src="participant.avatar" class="participant-avatar"></image>
                <view class="participant-name">{{ participant.name }}</view>
              </view>
            </view>
          </view>
        </scroll-view>
        
        <view class="detail-actions">
          <view class="contact-btn" @click="contactOrganizer">
            <u-icon name="chat" color="#007AFF" size="18"></u-icon>
            <text>联系组织者</text>
          </view>
          <view class="join-btn" @click="joinActivity">
            <text>报名参加</text>
          </view>
        </view>
      </view>
    </u-popup>

    <!-- 底部导航 -->
    <view class="tabbar">
      <view class="tabbar-item" @click="navigateTo('/pages/index/index')">
        <u-icon name="home" color="#999" size="24"></u-icon>
        <text class="tabbar-text">首页</text>
      </view>
      <view class="tabbar-item" @click="navigateTo('/pages/service/service')">
        <u-icon name="grid" color="#999" size="24"></u-icon>
        <text class="tabbar-text">服务</text>
      </view>
      <view class="tabbar-item active" @click="navigateTo('/pages/activity/activity')">
        <u-icon name="calendar" color="#007AFF" size="24"></u-icon>
        <text class="tabbar-text active">活动</text>
      </view>
      <view class="tabbar-item" @click="navigateTo('/pages/care/care')">
        <u-icon name="heart" color="#999" size="24"></u-icon>
        <text class="tabbar-text">关怀</text>
      </view>
      <view class="tabbar-item" @click="navigateTo('/pages/user/user')">
        <u-icon name="account" color="#999" size="24"></u-icon>
        <text class="tabbar-text">我的</text>
      </view>
    </view>
  </view>
</template>

<script>
var vk = uni.vk;

export default {
  data() {
    return {
      searchKeyword: '',
      currentCategory: 0,
      showFilterPopup: false,
      showDetailPopup: false,
      selectedActivity: null,
      selectedType: 0,
      selectedPrice: 0,
      timeSort: 'desc', // desc: 最新, asc: 最早
      distanceSort: 'asc', // asc: 最近, desc: 最远
      categories: [
        { id: 0, name: '全部' },
        { id: 1, name: '文体活动' },
        { id: 2, name: '健康讲座' },
        { id: 3, name: '兴趣课程' },
        { id: 4, name: '社交聚会' },
        { id: 5, name: '志愿服务' }
      ],
      typeOptions: [
        { id: 0, name: '全部' },
        { id: 1, name: '户外活动' },
        { id: 2, name: '室内活动' },
        { id: 3, name: '线上活动' },
        { id: 4, name: '公益活动' }
      ],
      priceOptions: [
        { id: 0, name: '全部' },
        { id: 1, name: '免费' },
        { id: 2, name: '1-20元' },
        { id: 3, name: '21-50元' },
        { id: 4, name: '50元以上' }
      ],
      activities: [
        {
          id: 1,
          title: '老年人太极拳晨练活动',
          image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          categoryId: 1,
          typeId: 2,
          price: 0,
          status: 'recruiting', // recruiting: 招募中, full: 已满员, started: 已开始, ended: 已结束
          time: '2023-10-15 07:00-09:00',
          location: '中心公园广场',
          description: '太极拳是中国传统武术，具有悠久的历史和深厚的文化底蕴。本活动邀请专业太极拳教练，教授老年人24式简化太极拳，帮助老年人增强体质、提高平衡能力、缓解压力。活动每周一次，为期三个月，适合所有健康水平的老年人参与。',
          maxParticipants: 30,
          participants: [
            { id: 1, name: '张大爷', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60' },
            { id: 2, name: '李阿姨', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b332c1ca?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60' },
            { id: 3, name: '王大爷', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60' },
            { id: 4, name: '赵阿姨', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60' }
          ],
          tags: ['健身', '户外', '免费'],
          organizer: {
            id: 1,
            name: '社区文体中心',
            description: '提供专业文体活动组织服务',
            avatar: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
          }
        },
        {
          id: 2,
          title: '老年人智能手机使用培训班',
          image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          categoryId: 3,
          typeId: 2,
          price: 10,
          status: 'recruiting',
          time: '2023-10-18 14:00-16:00',
          location: '社区活动中心201室',
          description: '随着科技发展，智能手机已成为日常生活不可或缺的工具。本培训班专门为老年人设计，从最基础的操作开始，教授如何使用微信、拍照、上网、购物等功能。课程采用小班教学，手把手指导，确保每位学员都能掌握。课程共4次，每周一次。',
          maxParticipants: 15,
          participants: [
            { id: 1, name: '刘大爷', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60' },
            { id: 2, name: '陈阿姨', avatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60' }
          ],
          tags: ['学习', '实用技能', '小班教学'],
          organizer: {
            id: 2,
            name: '夕阳红科技助老服务队',
            description: '帮助老年人跨越数字鸿沟',
            avatar: 'https://images.unsplash.com/photo-1557862921-37829c790f19?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
          }
        },
        {
          id: 3,
          title: '老年人健康饮食讲座',
          image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          categoryId: 2,
          typeId: 2,
          price: 0,
          status: 'recruiting',
          time: '2023-10-20 10:00-11:30',
          location: '社区健康服务中心',
          description: '合理的饮食是健康长寿的基础。本次讲座邀请三甲医院营养科专家，为老年人讲解如何根据自身健康状况制定合理的饮食方案。内容包括：老年人营养需求、常见慢性病饮食调理、四季养生饮食、食品安全知识等。讲座后设有答疑环节，欢迎参加。',
          maxParticipants: 50,
          participants: [
            { id: 1, name: '周大爷', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60' },
            { id: 2, name: '吴阿姨', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60' },
            { id: 3, name: '郑大爷', avatar: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60' }
          ],
          tags: ['健康', '讲座', '免费'],
          organizer: {
            id: 3,
            name: '社区健康服务中心',
            description: '专业健康服务与健康教育',
            avatar: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
          }
        },
        {
          id: 4,
          title: '老年人书法兴趣班',
          image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          categoryId: 3,
          typeId: 2,
          price: 20,
          status: 'recruiting',
          time: '2023-10-22 14:00-16:00',
          location: '社区文化活动室',
          description: '书法是中国传统艺术瑰宝，练习书法可以陶冶情操、修身养性。本兴趣班邀请市书法家协会会员授课，从基本笔画开始，教授楷书、行书等字体。提供纸笔墨等工具，无需自备。课程共8次，每周一次，适合零基础的老年人参加。',
          maxParticipants: 20,
          participants: [
            { id: 1, name: '孙大爷', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60' },
            { id: 2, name: '钱阿姨', avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60' }
          ],
          tags: ['艺术', '传统文化', '兴趣班'],
          organizer: {
            id: 4,
            name: '墨香书画社',
            description: '传承传统文化，丰富老年人精神生活',
            avatar: 'https://images.unsplash.com/photo-1515705576963-95cad62945b6?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
          }
        },
        {
          id: 5,
          title: '老年人秋季郊游活动',
          image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          categoryId: 1,
          typeId: 1,
          price: 50,
          status: 'full',
          time: '2023-10-25 08:00-17:00',
          location: '西山风景区',
          description: '金秋时节，丹桂飘香，正是出游的好时光。本次活动组织老年人前往西山风景区观赏秋景，欣赏红叶。活动包含往返大巴接送、景区门票、午餐和保险。景区内有平坦步道，适合老年人散步。请穿着舒适的鞋子和衣物，可根据需要携带登山杖。',
          maxParticipants: 40,
          participants: [
            { id: 1, name: '杨大爷', avatar: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60' },
            { id: 2, name: '黄阿姨', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60' },
            { id: 3, name: '林大爷', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60' },
            { id: 4, name: '徐阿姨', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b332c1ca?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60' },
            { id: 5, name: '马大爷', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60' }
          ],
          tags: ['户外', '旅游', '赏秋'],
          organizer: {
            id: 5,
            name: '乐游老年旅游俱乐部',
            description: '专为老年人设计的旅游服务',
            avatar: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
          }
        },
        {
          id: 6,
          title: '老年人志愿服务培训',
          image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          categoryId: 5,
          typeId: 4,
          price: 0,
          status: 'recruiting',
          time: '2023-10-28 09:00-12:00',
          location: '社区志愿者服务中心',
          description: '发挥余热，服务社会，实现自我价值。本次培训面向有兴趣参与志愿服务的老年人，内容包括：志愿服务理念、服务技巧、安全注意事项、应急处理等。培训合格后，可根据个人兴趣和时间安排参与社区各类志愿服务活动，如图书馆管理、环境监督、青少年辅导等。',
          maxParticipants: 25,
          participants: [
            { id: 1, name: '何大爷', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60' },
            { id: 2, name: '高阿姨', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60' }
          ],
          tags: ['志愿服务', '培训', '公益'],
          organizer: {
            id: 6,
            name: '社区志愿者协会',
            description: '组织和管理社区志愿服务活动',
            avatar: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
          }
        }
      ]
    };
  },
  computed: {
    filteredActivities() {
      let result = this.activities;
      
      // 按分类筛选
      if (this.currentCategory !== 0) {
        result = result.filter(item => item.categoryId === this.currentCategory);
      }
      
      // 按关键词搜索
      if (this.searchKeyword) {
        const keyword = this.searchKeyword.toLowerCase();
        result = result.filter(item => 
          item.title.toLowerCase().includes(keyword) || 
          item.description.toLowerCase().includes(keyword) ||
          item.location.toLowerCase().includes(keyword) ||
          item.tags.some(tag => tag.toLowerCase().includes(keyword))
        );
      }
      
      // 应用筛选条件
      if (this.selectedType !== 0) {
        result = result.filter(item => item.typeId === this.selectedType);
      }
      
      if (this.selectedPrice !== 0) {
        result = result.filter(item => {
          switch (this.selectedPrice) {
            case 1: // 免费
              return item.price === 0;
            case 2: // 1-20元
              return item.price > 0 && item.price <= 20;
            case 3: // 21-50元
              return item.price > 20 && item.price <= 50;
            case 4: // 50元以上
              return item.price > 50;
            default:
              return true;
          }
        });
      }
      
      // 时间排序
      result.sort((a, b) => {
        const timeA = new Date(a.time.split(' ')[0]);
        const timeB = new Date(b.time.split(' ')[0]);
        return this.timeSort === 'desc' ? timeB - timeA : timeA - timeB;
      });
      
      // 距离排序（这里简化为按地点名称排序）
      if (this.distanceSort !== 'none') {
        result.sort((a, b) => {
          return this.distanceSort === 'asc' 
            ? a.location.localeCompare(b.location)
            : b.location.localeCompare(a.location);
        });
      }
      
      return result;
    }
  },
  methods: {
    handleSearch() {
      // 搜索逻辑已在计算属性中处理
    },
    selectCategory(id) {
      this.currentCategory = id;
    },
    sortByTime() {
      this.timeSort = this.timeSort === 'desc' ? 'asc' : 'desc';
      this.distanceSort = 'none';
    },
    sortByDistance() {
      this.distanceSort = this.distanceSort === 'asc' ? 'desc' : 'asc';
      this.timeSort = 'none';
    },
    viewActivityDetail(activity) {
      this.selectedActivity = activity;
      this.showDetailPopup = true;
    },
    getStatusText(status) {
      switch (status) {
        case 'recruiting':
          return '招募中';
        case 'full':
          return '已满员';
        case 'started':
          return '已开始';
        case 'ended':
          return '已结束';
        default:
          return '';
      }
    },
    resetFilter() {
      this.selectedType = 0;
      this.selectedPrice = 0;
    },
    applyFilter() {
      this.showFilterPopup = false;
    },
    contactOrganizer() {
      if (this.selectedActivity && this.selectedActivity.organizer) {
        uni.makePhoneCall({
          phoneNumber: '12345678901' // 这里应该是组织者的电话
        });
      }
    },
    joinActivity() {
      if (this.selectedActivity) {
        if (this.selectedActivity.status === 'full') {
          uni.showToast({
            title: '活动已满员',
            icon: 'none'
          });
          return;
        }
        
        if (this.selectedActivity.status === 'started' || this.selectedActivity.status === 'ended') {
          uni.showToast({
            title: '活动已' + (this.selectedActivity.status === 'started' ? '开始' : '结束'),
            icon: 'none'
          });
          return;
        }
        
        uni.showModal({
          title: '确认报名',
          content: `确定要报名参加"${this.selectedActivity.title}"吗？`,
          success: (res) => {
            if (res.confirm) {
              // 这里应该调用报名接口
              uni.showToast({
                title: '报名成功',
                icon: 'success'
              });
              
              // 更新活动状态
              this.selectedActivity.participants.push({
                id: 999,
                name: '我',
                avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
              });
              
              if (this.selectedActivity.participants.length >= this.selectedActivity.maxParticipants) {
                this.selectedActivity.status = 'full';
              }
              
              this.showDetailPopup = false;
            }
          }
        });
      }
    },
    navigateTo(url) {
      // 定义所有tabBar页面
      const tabBarPages = [
        '/pages/index/index',
        '/pages/safety/safety',
        '/pages/service/service',
        '/pages/care/care',
        '/pages/user/user'
      ];
      
      // 检查是否为tabBar页面
      if (tabBarPages.includes(url)) {
        uni.switchTab({
          url: url
        });
      } else {
        uni.navigateTo({
          url: url
        });
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.container {
  min-height: 100vh;
  background-color: #f5f7fa;
  padding-bottom: 50px;
}

.search-section {
  padding: 15px;
  background-color: #fff;
}

.activity-categories {
  background-color: #fff;
  padding: 0 15px;
  border-bottom: 1px solid #f0f0f0;
  
  .category-scroll {
    white-space: nowrap;
  }
  
  .category-list {
    display: flex;
    
    .category-item {
      flex-shrink: 0;
      padding: 15px 10px;
      margin-right: 15px;
      font-size: 16px;
      color: #666;
      position: relative;
      
      &.active {
        color: #007AFF;
        font-weight: bold;
        
        &::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 20px;
          height: 3px;
          background-color: #007AFF;
          border-radius: 3px;
        }
      }
    }
  }
}

.filter-bar {
  display: flex;
  background-color: #fff;
  padding: 10px 15px;
  border-bottom: 1px solid #f0f0f0;
  
  .filter-item {
    display: flex;
    align-items: center;
    margin-right: 20px;
    font-size: 14px;
    color: #666;
  }
}

.activity-list {
  padding: 10px 15px;
  
  .activity-item {
    background-color: #fff;
    border-radius: 12px;
    margin-bottom: 15px;
    overflow: hidden;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
    
    .activity-image {
      position: relative;
      height: 180px;
      
      image {
        width: 100%;
        height: 100%;
      }
      
      .activity-status {
        position: absolute;
        top: 10px;
        right: 10px;
        padding: 4px 8px;
        border-radius: 4px;
        font-size: 12px;
        color: #fff;
        
        &.recruiting {
          background-color: #34C759;
        }
        
        &.full {
          background-color: #FF9500;
        }
        
        &.started {
          background-color: #007AFF;
        }
        
        &.ended {
          background-color: #8E8E93;
        }
      }
    }
    
    .activity-content {
      padding: 15px;
      
      .activity-title {
        font-size: 18px;
        font-weight: bold;
        color: #333;
        margin-bottom: 8px;
      }
      
      .activity-info {
        display: flex;
        flex-wrap: wrap;
        margin-bottom: 10px;
        
        .info-item {
          display: flex;
          align-items: center;
          margin-right: 15px;
          margin-bottom: 5px;
          font-size: 14px;
          color: #666;
          
          text {
            margin-left: 4px;
          }
        }
      }
      
      .activity-tags {
        display: flex;
        flex-wrap: wrap;
        margin-bottom: 12px;
        
        .tag {
          padding: 4px 8px;
          background-color: #f0f8ff;
          color: #007AFF;
          border-radius: 4px;
          font-size: 12px;
          margin-right: 8px;
          margin-bottom: 5px;
        }
      }
      
      .activity-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        
        .participants {
          display: flex;
          align-items: center;
          
          .participant-avatar {
            width: 24px;
            height: 24px;
            border-radius: 50%;
            margin-right: -8px;
            border: 1px solid #fff;
          }
          
          .more-participants {
            width: 24px;
            height: 24px;
            border-radius: 50%;
            background-color: #f0f0f0;
            color: #666;
            font-size: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-left: 4px;
          }
        }
        
        .activity-price {
          font-size: 16px;
          font-weight: bold;
          color: #FF6B6B;
        }
      }
    }
  }
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  
  .empty-image {
    width: 120px;
    height: 120px;
    border-radius: 60px;
    margin-bottom: 20px;
  }
  
  .empty-text {
    font-size: 18px;
    color: #333;
    margin-bottom: 10px;
  }
  
  .empty-desc {
    font-size: 14px;
    color: #999;
  }
}

.filter-popup {
  padding: 20px;
  
  .popup-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    
    text {
      font-size: 18px;
      font-weight: bold;
    }
  }
  
  .filter-section {
    margin-bottom: 25px;
    
    .filter-title {
      font-size: 16px;
      font-weight: bold;
      margin-bottom: 15px;
    }
    
    .filter-options {
      display: flex;
      flex-wrap: wrap;
      
      .filter-option {
        padding: 8px 15px;
        border: 1px solid #e0e0e0;
        border-radius: 20px;
        margin-right: 10px;
        margin-bottom: 10px;
        font-size: 14px;
        
        &.active {
          background-color: #007AFF;
          color: #fff;
          border-color: #007AFF;
        }
      }
    }
  }
  
  .filter-actions {
    display: flex;
    
    .reset-btn, .confirm-btn {
      flex: 1;
      height: 44px;
      line-height: 44px;
      text-align: center;
      border-radius: 22px;
      font-size: 16px;
    }
    
    .reset-btn {
      background-color: #f5f5f5;
      color: #666;
      margin-right: 10px;
    }
    
    .confirm-btn {
      background-color: #007AFF;
      color: #fff;
    }
  }
}

.detail-popup {
  max-height: 80vh;
  display: flex;
  flex-direction: column;
  
  .detail-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px;
    border-bottom: 1px solid #f0f0f0;
    
    .detail-title {
      font-size: 18px;
      font-weight: bold;
      flex: 1;
    }
  }
  
  .detail-content {
    flex: 1;
    padding: 0 15px;
    
    .detail-image {
      height: 200px;
      margin: 15px 0;
      
      image {
        width: 100%;
        height: 100%;
        border-radius: 8px;
      }
    }
    
    .detail-info {
      margin-bottom: 20px;
      
      .info-row {
        display: flex;
        align-items: center;
        margin-bottom: 10px;
        
        text {
          margin-left: 8px;
          font-size: 14px;
          color: #333;
        }
      }
    }
    
    .detail-desc {
      margin-bottom: 20px;
      
      .desc-title {
        font-size: 16px;
        font-weight: bold;
        margin-bottom: 10px;
      }
      
      .desc-content {
        font-size: 14px;
        color: #666;
        line-height: 1.6;
      }
    }
    
    .detail-organizer {
      margin-bottom: 20px;
      
      .organizer-title {
        font-size: 16px;
        font-weight: bold;
        margin-bottom: 10px;
      }
      
      .organizer-info {
        display: flex;
        
        .organizer-avatar {
          width: 40px;
          height: 40px;
          border-radius: 20px;
          margin-right: 10px;
        }
        
        .organizer-detail {
          flex: 1;
          
          .organizer-name {
            font-size: 15px;
            font-weight: bold;
            margin-bottom: 4px;
          }
          
          .organizer-desc {
            font-size: 13px;
            color: #666;
          }
        }
      }
    }
    
    .detail-participants {
      margin-bottom: 20px;
      
      .participants-title {
        font-size: 16px;
        font-weight: bold;
        margin-bottom: 10px;
      }
      
      .participants-list {
        display: flex;
        flex-wrap: wrap;
        
        .participant-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin-right: 15px;
          margin-bottom: 10px;
          
          .participant-avatar {
            width: 36px;
            height: 36px;
            border-radius: 18px;
            margin-bottom: 4px;
          }
          
          .participant-name {
            font-size: 12px;
            color: #666;
          }
        }
      }
    }
  }
  
  .detail-actions {
    display: flex;
    padding: 15px;
    border-top: 1px solid #f0f0f0;
    
    .contact-btn, .join-btn {
      flex: 1;
      height: 44px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 22px;
      font-size: 16px;
    }
    
    .contact-btn {
      background-color: #f0f8ff;
      color: #007AFF;
      margin-right: 10px;
      
      text {
        margin-left: 6px;
      }
    }
    
    .join-btn {
      background-color: #007AFF;
      color: #fff;
    }
  }
}

.tabbar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 50px;
  background-color: #fff;
  display: flex;
  border-top: 1px solid #f0f0f0;
  
  .tabbar-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    
    .tabbar-text {
      font-size: 12px;
      color: #999;
      margin-top: 2px;
      
      &.active {
        color: #007AFF;
      }
    }
    
    &.active .tabbar-text {
      color: #007AFF;
    }
  }
}
</style>