<template>
  <view class="container">
    <!-- 页面标题 -->
    <view class="page-header">
      <view class="header-title">政策解读服务</view>
      <view class="header-desc">权威解读养老政策，让您享受应有福利</view>
    </view>
    
    <!-- 搜索栏 -->
    <view class="search-section">
      <u-search 
        v-model="searchKeyword" 
        placeholder="搜索政策关键词" 
        bg-color="#f8f8f8"
        :show-action="false"
        @search="searchPolicy"
      ></u-search>
      <view class="voice-search" @click="voiceSearch">
        <u-icon name="mic" color="#FF6B6B" size="20"></u-icon>
      </view>
    </view>
    
    <!-- 政策分类 -->
    <view class="section-title">
      <u-icon name="grid" color="#FF6B6B" size="20"></u-icon>
      <text class="title-text">政策分类</text>
    </view>
    
    <view class="policy-categories">
      <view 
        class="category-card" 
        v-for="(category, index) in policyCategories" 
        :key="index"
        @click="selectCategory(category)"
      >
        <view class="category-icon">
          <u-icon :name="category.icon" :color="category.color" size="32"></u-icon>
        </view>
        <view class="category-name">{{ category.name }}</view>
        <view class="category-count">{{ category.count }}项</view>
      </view>
    </view>
    
    <!-- 热门政策 -->
    <view class="section-title">
      <u-icon name="fire" color="#FF6B6B" size="20"></u-icon>
      <text class="title-text">热门政策</text>
    </view>
    
    <view class="hot-policies">
      <view 
        class="policy-card" 
        v-for="(policy, index) in hotPolicies" 
        :key="index"
        @click="viewPolicyDetail(policy)"
      >
        <view class="policy-header">
          <view class="policy-tag" :style="{ backgroundColor: policy.tagColor }">{{ policy.tag }}</view>
          <view class="policy-date">{{ policy.date }}</view>
        </view>
        <view class="policy-title">{{ policy.title }}</view>
        <view class="policy-desc">{{ policy.desc }}</view>
        <view class="policy-benefits">
          <text class="benefit-tag" v-for="(benefit, benefitIndex) in policy.benefits" :key="benefitIndex">{{ benefit }}</text>
        </view>
        <view class="policy-footer">
          <view class="policy-views">
            <u-icon name="eye" color="#999" size="16"></u-icon>
            <text>{{ policy.views }}次查看</text>
          </view>
          <view class="policy-actions">
            <view class="action-btn" @click.stop="voiceInterpret(policy)">
              <u-icon name="volume" color="#FF6B6B" size="16"></u-icon>
              <text>语音解读</text>
            </view>
            <view class="action-btn" @click.stop="applyPolicy(policy)">
              <u-icon name="checkmark-circle-fill" color="#FF6B6B" size="16"></u-icon>
              <text>申请办理</text>
            </view>
          </view>
        </view>
      </view>
    </view>
    
    <!-- 政策列表 -->
    <view class="section-title">
      <u-icon name="list" color="#FF6B6B" size="20"></u-icon>
      <text class="title-text">全部政策</text>
    </view>
    
    <view class="policy-filter">
      <u-tabs 
        :list="filterTabs" 
        :current="currentFilterTab" 
        @change="filterChange"
        active-color="#FF6B6B"
      ></u-tabs>
    </view>
    
    <view class="policy-list">
      <view 
        class="policy-item" 
        v-for="(policy, index) in filteredPolicies" 
        :key="index"
        @click="viewPolicyDetail(policy)"
      >
        <view class="item-left">
          <view class="item-title">{{ policy.title }}</view>
          <view class="item-desc">{{ policy.desc }}</view>
          <view class="item-tags">
            <text 
              class="item-tag" 
              v-for="(tag, tagIndex) in policy.tags" 
              :key="tagIndex"
            >{{ tag }}</text>
          </view>
        </view>
        <view class="item-right">
          <view class="item-date">{{ policy.date }}</view>
          <view class="item-apply-btn" @click.stop="applyPolicy(policy)">
            <u-icon name="arrow-right" color="#FF6B6B" size="16"></u-icon>
          </view>
        </view>
      </view>
    </view>
    
    <!-- 政策详情弹窗 -->
    <u-popup v-model="showPolicyDetail" mode="center" width="90%" border-radius="20">
      <view class="policy-detail" v-if="currentPolicy">
        <view class="detail-header">
          <view class="detail-title">{{ currentPolicy.title }}</view>
          <u-icon name="close" @click="showPolicyDetail = false"></u-icon>
        </view>
        <scroll-view scroll-y="true" class="detail-content">
          <view class="detail-section">
            <view class="section-title">政策概述</view>
            <view class="section-content">{{ currentPolicy.overview }}</view>
          </view>
          
          <view class="detail-section">
            <view class="section-title">适用对象</view>
            <view class="section-content">{{ currentPolicy.applicable }}</view>
          </view>
          
          <view class="detail-section">
            <view class="section-title">福利内容</view>
            <view class="benefit-list">
              <view 
                class="benefit-item" 
                v-for="(benefit, index) in currentPolicy.benefitList" 
                :key="index"
              >
                <u-icon name="checkmark-circle-fill" color="#4CAF50" size="16"></u-icon>
                <text>{{ benefit }}</text>
              </view>
            </view>
          </view>
          
          <view class="detail-section">
            <view class="section-title">申请条件</view>
            <view class="condition-list">
              <view 
                class="condition-item" 
                v-for="(condition, index) in currentPolicy.conditions" 
                :key="index"
              >
                <view class="condition-number">{{ index + 1 }}</view>
                <text>{{ condition }}</text>
              </view>
            </view>
          </view>
          
          <view class="detail-section">
            <view class="section-title">申请材料</view>
            <view class="material-list">
              <view 
                class="material-item" 
                v-for="(material, index) in currentPolicy.materials" 
                :key="index"
              >
                <u-icon name="folder" color="#FF6B6B" size="16"></u-icon>
                <text>{{ material }}</text>
              </view>
            </view>
          </view>
          
          <view class="detail-section">
            <view class="section-title">办理流程</view>
            <view class="process-list">
              <view 
                class="process-item" 
                v-for="(process, index) in currentPolicy.process" 
                :key="index"
              >
                <view class="process-step">{{ index + 1 }}</view>
                <view class="process-content">
                  <view class="process-title">{{ process.title }}</view>
                  <view class="process-desc">{{ process.desc }}</view>
                </view>
              </view>
            </view>
          </view>
          
          <view class="detail-section">
            <view class="section-title">常见问题</view>
            <view class="faq-list">
              <view 
                class="faq-item" 
                v-for="(faq, index) in currentPolicy.faqs" 
                :key="index"
              >
                <view class="faq-question" @click="toggleFAQ(index)">
                  <text>{{ faq.question }}</text>
                  <u-icon 
                    :name="faq.expanded ? 'arrow-up' : 'arrow-down'" 
                    color="#999" 
                    size="16"
                  ></u-icon>
                </view>
                <view class="faq-answer" v-if="faq.expanded">{{ faq.answer }}</view>
              </view>
            </view>
          </view>
        </scroll-view>
        
        <view class="detail-actions">
          <view class="action-btn" @click="voiceInterpret(currentPolicy)">
            <u-icon name="volume" color="#FF6B6B" size="20"></u-icon>
            <text>语音解读</text>
          </view>
          <view class="action-btn primary" @click="applyPolicy(currentPolicy)">
            <u-icon name="checkmark-circle-fill" color="#fff" size="20"></u-icon>
            <text>申请办理</text>
          </view>
        </view>
      </view>
    </u-popup>
    
    <!-- 申请办理弹窗 -->
    <u-popup v-model="showApplicationForm" mode="center" width="90%" border-radius="20">
      <view class="application-form" v-if="currentPolicy">
        <view class="form-header">
          <view class="form-title">申请办理：{{ currentPolicy.title }}</view>
          <u-icon name="close" @click="showApplicationForm = false"></u-icon>
        </view>
        
        <scroll-view scroll-y="true" class="form-content">
          <!-- 个人信息 -->
          <view class="form-section">
            <view class="section-title">个人信息</view>
            <view class="form-item">
              <view class="form-label">姓名</view>
              <u-input v-model="applicationForm.name" placeholder="请输入您的姓名"></u-input>
            </view>
            <view class="form-item">
              <view class="form-label">身份证号</view>
              <u-input v-model="applicationForm.idCard" placeholder="请输入身份证号"></u-input>
            </view>
            <view class="form-item">
              <view class="form-label">联系电话</view>
              <u-input v-model="applicationForm.phone" placeholder="请输入联系电话"></u-input>
            </view>
            <view class="form-item">
              <view class="form-label">居住地址</view>
              <u-input v-model="applicationForm.address" placeholder="请输入居住地址"></u-input>
            </view>
          </view>
          
          <!-- 申请材料 -->
          <view class="form-section">
            <view class="section-title">申请材料</view>
            <view class="material-tips">
              <u-icon name="info-circle" color="#FF9800" size="16"></u-icon>
              <text>请根据政策要求上传相关材料</text>
            </view>
            <view class="upload-list">
              <view 
                class="upload-item" 
                v-for="(material, index) in currentPolicy.materials" 
                :key="index"
              >
                <view class="upload-label">{{ material }}</view>
                <view class="upload-btn" @click="uploadMaterial(index)">
                  <u-icon name="plus" color="#999" size="20"></u-icon>
                  <text>上传材料</text>
                </view>
                <view class="uploaded-file" v-if="applicationForm.materials[index]">
                  <u-icon name="checkmark-circle-fill" color="#4CAF50" size="16"></u-icon>
                  <text>{{ applicationForm.materials[index].name }}</text>
                  <u-icon name="close" color="#999" size="16" @click="removeMaterial(index)"></u-icon>
                </view>
              </view>
            </view>
          </view>
          
          <!-- 申请说明 -->
          <view class="form-section">
            <view class="section-title">申请说明</view>
            <u-textarea 
              v-model="applicationForm.description" 
              placeholder="请简要说明您的申请情况"
              :custom-style="textareaStyle"
            ></u-textarea>
          </view>
          
          <!-- 联系人信息 -->
          <view class="form-section">
            <view class="section-title">紧急联系人（可选）</view>
            <view class="form-item">
              <view class="form-label">联系人姓名</view>
              <u-input v-model="applicationForm.contactName" placeholder="请输入联系人姓名"></u-input>
            </view>
            <view class="form-item">
              <view class="form-label">联系人电话</view>
              <u-input v-model="applicationForm.contactPhone" placeholder="请输入联系人电话"></u-input>
            </view>
            <view class="form-item">
              <view class="form-label">与您的关系</view>
              <u-picker 
                v-model="applicationForm.relationIndex" 
                :range="relationOptions" 
                range-key="label"
                @change="onRelationChange"
              >
                <view class="picker-content">
                  {{ applicationForm.relationName || '请选择关系' }}
                  <u-icon name="arrow-down" color="#999" size="16"></u-icon>
                </view>
              </u-picker>
            </view>
          </view>
        </scroll-view>
        
        <view class="form-actions">
          <u-button type="default" size="large" @click="showApplicationForm = false">取消</u-button>
          <u-button type="primary" size="large" @click="submitApplication">提交申请</u-button>
        </view>
      </view>
    </u-popup>
    
    <!-- 语音助手按钮 -->
    <view class="voice-assistant">
      <view 
        class="voice-btn" 
        :class="{ 'recording': isRecording }"
        @click="toggleVoiceAssistant"
      >
        <u-icon 
          :name="isRecording ? 'mic' : 'volume'" 
          :color="isRecording ? '#fff' : '#FF6B6B'" 
          size="24"
        ></u-icon>
        <text>{{ isRecording ? '正在录音...' : '语音咨询' }}</text>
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
      currentFilterTab: 0,
      showPolicyDetail: false,
      showApplicationForm: false,
      currentPolicy: null,
      isRecording: false,
      
      // 政策分类
      policyCategories: [
        { id: 'subsidy', name: '养老补贴', icon: 'red-packet', color: '#FF6B6B', count: 15 },
        { id: 'medical', name: '医保报销', icon: 'heart', color: '#4CAF50', count: 12 },
        { id: 'allowance', name: '高龄津贴', icon: 'gift', color: '#FF9800', count: 8 },
        { id: 'pension', name: '养老金', icon: 'wallet', color: '#2196F3', count: 10 },
        { id: 'service', name: '养老服务', icon: 'home', color: '#9C27B0', count: 18 },
        { id: 'welfare', name: '社会福利', icon: 'star', color: '#795548', count: 7 }
      ],
      
      // 热门政策
      hotPolicies: [
        {
          id: 1,
          tag: '最新',
          tagColor: '#FF6B6B',
          title: '老年人居家适老化改造补贴政策',
          desc: '为老年人提供居家环境适老化改造补贴，最高补贴5000元',
          date: '2024-01-15',
          views: 2856,
          benefits: ['最高5000元补贴', '免费上门评估', '专业改造服务'],
          overview: '为改善老年人居家生活环境，提高生活质量和安全性，政府推出居家适老化改造补贴政策，为符合条件的老年人提供资金支持。',
          applicable: '本市户籍60周岁及以上老年人，居住环境需要进行适老化改造的家庭。',
          benefitList: [
            '卫生间改造：安装扶手、防滑垫、坐便器等',
            '卧室改造：安装床边扶手、夜灯、防滑地毯等',
            '厨房改造：降低操作台高度、安装拉篮等',
            '客厅改造：安装扶手、改善照明、调整家具布局等',
            '其他改造：安装紧急呼叫设备、门槛坡道等'
          ],
          conditions: [
            '具有本市户籍，年龄满60周岁及以上',
            '居住的房屋产权清晰或具有长期使用权',
            '家庭经济条件符合补贴标准',
            '居住环境确实需要进行适老化改造'
          ],
          materials: [
            '本人身份证原件及复印件',
            '户口本原件及复印件',
            '房产证明或房屋租赁合同',
            '家庭收入证明',
            '适老化改造需求评估表'
          ],
          process: [
            { title: '申请提交', desc: '通过线上平台或社区服务中心提交申请材料' },
            { title: '资格审核', desc: '相关部门对申请材料进行审核，确定是否符合条件' },
            { title: '上门评估', desc: '专业人员上门评估改造需求，制定改造方案' },
            { title: '改造实施', desc: '由专业施工队进行适老化改造施工' },
            { title: '验收补贴', desc: '改造完成后验收合格，发放补贴资金' }
          ],
          faqs: [
            { 
              question: '哪些改造项目可以申请补贴？', 
              answer: '卫生间、卧室、厨房、客厅等区域的适老化改造，包括安装扶手、防滑设施、照明改善等。具体项目可咨询社区服务中心。',
              expanded: false
            },
            { 
              question: '补贴资金如何发放？', 
              answer: '改造完成并通过验收后，补贴资金将直接发放到申请人指定的银行账户。',
              expanded: false
            },
            { 
              question: '可以多次申请补贴吗？', 
              answer: '同一房屋原则上只能申请一次适老化改造补贴。如因特殊情况需要再次改造，需重新申请并经审批。',
              expanded: false
            }
          ],
          tags: ['适老化改造', '居家养老', '补贴政策']
        },
        {
          id: 2,
          tag: '热门',
          tagColor: '#4CAF50',
          title: '高龄老人津贴发放标准调整',
          desc: '80岁以上老人津贴标准提高，最高每月可领800元',
          date: '2024-01-10',
          views: 3521,
          benefits: ['最高800元/月', '自动发放', '无需申请'],
          overview: '为进一步提高高龄老人生活质量，政府调整了高龄老人津贴发放标准，扩大了覆盖范围，提高了津贴金额。',
          applicable: '本市户籍80周岁及以上老年人。',
          benefitList: [
            '80-89周岁：每月300元',
            '90-99周岁：每月500元',
            '100周岁及以上：每月800元'
          ],
          conditions: [
            '具有本市户籍',
            '年满80周岁及以上',
            '未享受其他类似高龄津贴'
          ],
          materials: [
            '本人身份证原件及复印件',
            '户口本原件及复印件',
            '本人银行卡复印件'
          ],
          process: [
            { title: '信息核对', desc: '民政部门通过户籍系统自动筛查符合条件的老人' },
            { title: '资格确认', desc: '社区工作人员联系老人或其家属确认信息' },
            { title: '信息录入', desc: '将符合条件的老人信息录入津贴发放系统' },
            { title: '津贴发放', desc: '每月定期将津贴发放到老人指定的银行账户' }
          ],
          faqs: [
            { 
              question: '需要主动申请吗？', 
              answer: '高龄老人津贴实行"主动发现、无需申请"的原则，由民政部门通过数据比对自动识别符合条件的老人。',
              expanded: false
            },
            { 
              question: '津贴什么时候发放？', 
              answer: '津贴每月10日前发放到老人指定的银行账户，如遇节假日则提前发放。',
              expanded: false
            },
            { 
              question: '搬家到其他城市还能领取吗？', 
              answer: '高龄老人津贴与户籍挂钩，如户籍迁出本市，将停止发放。如迁入其他城市，可向当地民政部门咨询相关政策。',
              expanded: false
            }
          ],
          tags: ['高龄津贴', '养老福利', '自动发放']
        },
        {
          id: 3,
          tag: '重要',
          tagColor: '#FF9800',
          title: '老年人医保报销比例提高政策',
          desc: '60岁以上老人医保报销比例提高5%，门诊报销限额提高',
          date: '2024-01-05',
          views: 4128,
          benefits: ['报销比例+5%', '门诊限额提高', '大病保险起付线降低'],
          overview: '为减轻老年人医疗负担，政府提高了老年人医保报销比例，降低了大病保险起付线，增加了门诊报销限额。',
          applicable: '本市参加基本医疗保险的60周岁及以上老年人。',
          benefitList: [
            '住院报销比例提高5个百分点',
            '门诊报销限额提高2000元',
            '大病保险起付线降低50%',
            '慢性病用药报销范围扩大'
          ],
          conditions: [
            '参加本市基本医疗保险',
            '年满60周岁及以上',
            '正常缴纳医保费用'
          ],
          materials: [
            '本人医保卡',
            '身份证原件及复印件',
            '医疗费用发票',
            '相关医疗证明文件'
          ],
          process: [
            { title: '持卡就医', desc: '老年人持医保卡在定点医疗机构就医' },
            { title: '直接结算', desc: '医疗费用直接按提高后的比例报销' },
            { title: '补报处理', desc: '对于政策实施前发生的费用，可申请补报' },
            { title: '年度结算', desc: '每年对医保待遇进行年度总结算'
          }],
          faqs: [
            { 
              question: '需要办理什么手续吗？', 
              answer: '老年人医保报销政策调整后，符合条件的老人无需办理额外手续，就医时系统会自动按新政策执行报销。',
              expanded: false
            },
            { 
              question: '哪些医疗费用可以报销？', 
              answer: '符合医保目录规定的住院费用、门诊费用、慢性病用药费用等均可按新政策报销。具体可咨询医保部门。',
              expanded: false
            },
            { 
              question: '在外地就医能享受这个政策吗？', 
              answer: '办理异地就医备案手续后，在外地定点医疗机构就医也可享受提高后的报销比例。',
              expanded: false
            }
          ],
          tags: ['医保报销', '医疗福利', '老年人医疗']
        }
      ],
      
      // 筛选标签
      filterTabs: [
        { name: '全部' },
        { name: '最新政策' },
        { name: '热门政策' },
        { name: '即将到期' },
        { name: '已办理' }
      ],
      
      // 全部政策列表
      allPolicies: [
        {
          id: 4,
          title: '老年人免费体检政策',
          desc: '65岁以上老人每年可享受一次免费体检',
          date: '2023-12-20',
          tags: ['免费体检', '健康管理', '65岁以上']
        },
        {
          id: 5,
          title: '老年人公交优惠政策',
          desc: '65岁以上老人可免费乘坐市内公交车',
          date: '2023-12-15',
          tags: ['公交优惠', '出行便利', '免费乘车']
        },
        {
          id: 6,
          title: '老年人社区食堂补贴',
          desc: '60岁以上老人在社区食堂用餐可享受补贴',
          date: '2023-12-10',
          tags: ['社区食堂', '用餐补贴', '营养配餐']
        },
        {
          id: 7,
          title: '老年人法律援助政策',
          desc: '为老年人提供免费法律咨询服务',
          date: '2023-12-05',
          tags: ['法律援助', '权益保护', '免费咨询']
        },
        {
          id: 8,
          title: '老年人住房租赁补贴',
          desc: '符合条件的独居老人可申请住房租赁补贴',
          date: '2023-11-30',
          tags: ['住房补贴', '独居老人', '租赁优惠']
        }
      ],
      
      // 申请表单
      applicationForm: {
        name: '',
        idCard: '',
        phone: '',
        address: '',
        materials: [],
        description: '',
        contactName: '',
        contactPhone: '',
        relationIndex: -1,
        relationName: ''
      },
      
      // 关系选项
      relationOptions: [
        { label: '子女', value: 'child' },
        { label: '配偶', value: 'spouse' },
        { label: '兄弟姐妹', value: 'sibling' },
        { label: '朋友', value: 'friend' },
        { label: '其他', value: 'other' }
      ],
      
      // 文本域样式
      textareaStyle: {
        height: '120px',
        backgroundColor: '#f8f8f8',
        borderRadius: '8px',
        padding: '12px'
      }
    };
  },
  computed: {
    filteredPolicies() {
      if (this.currentFilterTab === 0) {
        return this.allPolicies;
      } else if (this.currentFilterTab === 1) {
        // 最新政策
        return this.allPolicies.filter(policy => {
          const policyDate = new Date(policy.date);
          const thirtyDaysAgo = new Date();
          thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
          return policyDate >= thirtyDaysAgo;
        });
      } else if (this.currentFilterTab === 2) {
        // 热门政策
        return this.allPolicies.filter(policy => policy.views > 2000);
      } else if (this.currentFilterTab === 3) {
        // 即将到期
        return this.allPolicies.filter(policy => {
          // 模拟即将到期的政策
          return policy.id === 4 || policy.id === 5;
        });
      } else if (this.currentFilterTab === 4) {
        // 已办理
        return this.allPolicies.filter(policy => {
          // 模拟已办理的政策
          return policy.id === 6;
        });
      }
      return this.allPolicies;
    }
  },
  onLoad() {
    this.initData();
  },
  methods: {
    // 初始化数据
    initData() {
      // 模拟获取政策数据
      this.allPolicies.forEach(policy => {
        policy.views = Math.floor(Math.random() * 5000) + 1000;
      });
    },
    
    // 搜索政策
    searchPolicy() {
      if (!this.searchKeyword.trim()) {
        this.$u.toast('请输入搜索关键词');
        return;
      }
      
      // 模拟搜索
      const searchResults = this.allPolicies.filter(policy => 
        policy.title.includes(this.searchKeyword) || 
        policy.desc.includes(this.searchKeyword) ||
        policy.tags.some(tag => tag.includes(this.searchKeyword))
      );
      
      if (searchResults.length === 0) {
        this.$u.toast('未找到相关政策');
      } else {
        this.$u.toast(`找到${searchResults.length}条相关政策`);
        // 这里可以更新显示搜索结果
      }
    },
    
    // 语音搜索
    voiceSearch() {
      this.$u.toast('语音搜索功能开发中');
    },
    
    // 选择政策分类
    selectCategory(category) {
      this.$u.toast(`选择了${category.name}分类`);
      // 这里可以根据分类筛选政策
    },
    
    // 查看政策详情
    viewPolicyDetail(policy) {
      this.currentPolicy = policy;
      this.showPolicyDetail = true;
    },
    
    // 语音解读
    voiceInterpret(policy) {
      this.$u.toast(`正在语音解读：${policy.title}`);
      // 这里可以调用语音合成API
    },
    
    // 申请办理
    applyPolicy(policy) {
      this.currentPolicy = policy;
      this.showApplicationForm = true;
      this.showPolicyDetail = false;
    },
    
    // 切换FAQ展开状态
    toggleFAQ(index) {
      if (this.currentPolicy && this.currentPolicy.faqs) {
        this.currentPolicy.faqs[index].expanded = !this.currentPolicy.faqs[index].expanded;
      }
    },
    
    // 筛选标签切换
    filterChange(index) {
      this.currentFilterTab = index;
    },
    
    // 上传材料
    uploadMaterial(index) {
      uni.chooseImage({
        count: 1,
        success: (res) => {
          const tempFilePath = res.tempFilePaths[0];
          const fileName = tempFilePath.split('/').pop();
          
          // 模拟上传成功
          setTimeout(() => {
            this.$set(this.applicationForm.materials, index, {
              name: fileName,
              path: tempFilePath
            });
            this.$u.toast('材料上传成功');
          }, 1000);
        }
      });
    },
    
    // 移除材料
    removeMaterial(index) {
      this.$set(this.applicationForm.materials, index, null);
    },
    
    // 关系选择变化
    onRelationChange(e) {
      const index = e.detail.value;
      this.applicationForm.relationIndex = index;
      this.applicationForm.relationName = this.relationOptions[index].label;
    },
    
    // 提交申请
    submitApplication() {
      // 验证表单
      if (!this.applicationForm.name) {
        this.$u.toast('请输入姓名');
        return;
      }
      
      if (!this.applicationForm.idCard) {
        this.$u.toast('请输入身份证号');
        return;
      }
      
      if (!this.applicationForm.phone) {
        this.$u.toast('请输入联系电话');
        return;
      }
      
      if (!this.applicationForm.address) {
        this.$u.toast('请输入居住地址');
        return;
      }
      
      // 检查材料是否上传完整
      const requiredMaterials = this.currentPolicy.materials.length;
      const uploadedMaterials = this.applicationForm.materials.filter(m => m !== null && m !== undefined).length;
      
      if (uploadedMaterials < requiredMaterials) {
        this.$u.toast('请上传所有必需的申请材料');
        return;
      }
      
      // 模拟提交申请
      this.$u.loading('正在提交申请...');
      
      setTimeout(() => {
        this.$u.hideLoading();
        this.$u.toast('申请提交成功，请等待审核');
        this.showApplicationForm = false;
        
        // 重置表单
        this.applicationForm = {
          name: '',
          idCard: '',
          phone: '',
          address: '',
          materials: [],
          description: '',
          contactName: '',
          contactPhone: '',
          relationIndex: -1,
          relationName: ''
        };
      }, 2000);
    },
    
    // 切换语音助手
    toggleVoiceAssistant() {
      this.isRecording = !this.isRecording;
      
      if (this.isRecording) {
        this.$u.toast('开始语音识别...');
        // 模拟语音识别
        setTimeout(() => {
          this.isRecording = false;
          this.$u.toast('识别完成：我想了解养老补贴政策');
          // 这里可以根据识别的内容执行相应操作
        }, 3000);
      } else {
        this.$u.toast('停止语音识别');
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.container {
  padding: 20rpx;
  background-color: #f5f5f5;
  min-height: 100vh;
}

.page-header {
  background: linear-gradient(135deg, #FF6B6B, #FF8E8E);
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  color: white;
  text-align: center;
  
  .header-title {
    font-size: 40rpx;
    font-weight: bold;
    margin-bottom: 10rpx;
  }
  
  .header-desc {
    font-size: 28rpx;
    opacity: 0.9;
  }
}

.search-section {
  display: flex;
  align-items: center;
  background-color: white;
  border-radius: 16rpx;
  padding: 20rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  
  .voice-search {
    margin-left: 20rpx;
    padding: 16rpx;
    background-color: #FFF5F5;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}

.section-title {
  display: flex;
  align-items: center;
  margin-bottom: 20rpx;
  
  .title-text {
    font-size: 32rpx;
    font-weight: bold;
    margin-left: 10rpx;
    color: #333;
  }
}

.policy-categories {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  margin-bottom: 30rpx;
  
  .category-card {
    width: 30%;
    background-color: white;
    border-radius: 16rpx;
    padding: 24rpx 16rpx;
    margin-bottom: 20rpx;
    text-align: center;
    box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
    
    .category-icon {
      margin-bottom: 16rpx;
    }
    
    .category-name {
      font-size: 28rpx;
      font-weight: bold;
      color: #333;
      margin-bottom: 8rpx;
    }
    
    .category-count {
      font-size: 24rpx;
      color: #999;
    }
  }
}

.hot-policies {
  margin-bottom: 30rpx;
  
  .policy-card {
    background-color: white;
    border-radius: 16rpx;
    padding: 24rpx;
    margin-bottom: 20rpx;
    box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
    
    .policy-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16rpx;
      
      .policy-tag {
        padding: 6rpx 12rpx;
        border-radius: 8rpx;
        font-size: 24rpx;
        color: white;
        font-weight: bold;
      }
      
      .policy-date {
        font-size: 24rpx;
        color: #999;
      }
    }
    
    .policy-title {
      font-size: 32rpx;
      font-weight: bold;
      color: #333;
      margin-bottom: 16rpx;
      line-height: 1.4;
    }
    
    .policy-desc {
      font-size: 28rpx;
      color: #666;
      margin-bottom: 16rpx;
      line-height: 1.4;
    }
    
    .policy-benefits {
      display: flex;
      flex-wrap: wrap;
      margin-bottom: 16rpx;
      
      .benefit-tag {
        padding: 6rpx 12rpx;
        background-color: #FFF5F5;
        color: #FF6B6B;
        border-radius: 8rpx;
        font-size: 24rpx;
        margin-right: 12rpx;
        margin-bottom: 8rpx;
      }
    }
    
    .policy-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      
      .policy-views {
        display: flex;
        align-items: center;
        font-size: 24rpx;
        color: #999;
        
        text {
          margin-left: 6rpx;
        }
      }
      
      .policy-actions {
        display: flex;
        
        .action-btn {
          display: flex;
          align-items: center;
          padding: 8rpx 16rpx;
          background-color: #FFF5F5;
          border-radius: 8rpx;
          margin-left: 12rpx;
          
          text {
            font-size: 24rpx;
            color: #FF6B6B;
            margin-left: 6rpx;
          }
        }
      }
    }
  }
}

.policy-filter {
  background-color: white;
  border-radius: 16rpx;
  padding: 10rpx 20rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.policy-list {
  background-color: white;
  border-radius: 16rpx;
  padding: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  
  .policy-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 24rpx 0;
    border-bottom: 1rpx solid #f0f0f0;
    
    &:last-child {
      border-bottom: none;
    }
    
    .item-left {
      flex: 1;
      
      .item-title {
        font-size: 30rpx;
        font-weight: bold;
        color: #333;
        margin-bottom: 10rpx;
        line-height: 1.4;
      }
      
      .item-desc {
        font-size: 26rpx;
        color: #666;
        margin-bottom: 12rpx;
        line-height: 1.4;
      }
      
      .item-tags {
        display: flex;
        flex-wrap: wrap;
        
        .item-tag {
          padding: 4rpx 10rpx;
          background-color: #f5f5f5;
          color: #666;
          border-radius: 6rpx;
          font-size: 22rpx;
          margin-right: 10rpx;
          margin-bottom: 6rpx;
        }
      }
    }
    
    .item-right {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      
      .item-date {
        font-size: 24rpx;
        color: #999;
        margin-bottom: 12rpx;
      }
      
      .item-apply-btn {
        width: 60rpx;
        height: 60rpx;
        background-color: #FFF5F5;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    }
  }
}

// 政策详情弹窗样式
.policy-detail {
  padding: 30rpx;
  max-height: 80vh;
  
  .detail-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20rpx;
    
    .detail-title {
      font-size: 36rpx;
      font-weight: bold;
      color: #333;
      flex: 1;
      margin-right: 20rpx;
    }
  }
  
  .detail-content {
    max-height: 60vh;
    
    .detail-section {
      margin-bottom: 30rpx;
      
      .section-title {
        font-size: 30rpx;
        font-weight: bold;
        color: #333;
        margin-bottom: 16rpx;
        display: flex;
        align-items: center;
        
        &::before {
          content: '';
          width: 8rpx;
          height: 30rpx;
          background-color: #FF6B6B;
          margin-right: 12rpx;
          border-radius: 4rpx;
        }
      }
      
      .section-content {
        font-size: 28rpx;
        color: #666;
        line-height: 1.6;
      }
      
      .benefit-list, .condition-list, .material-list, .process-list {
        .benefit-item, .condition-item, .material-item {
          display: flex;
          align-items: center;
          margin-bottom: 16rpx;
          font-size: 28rpx;
          color: #666;
          line-height: 1.5;
          
          text {
            margin-left: 12rpx;
          }
        }
        
        .condition-item {
          .condition-number {
            width: 40rpx;
            height: 40rpx;
            background-color: #FF6B6B;
            color: white;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 24rpx;
            margin-right: 12rpx;
          }
        }
        
        .process-item {
          display: flex;
          margin-bottom: 20rpx;
          
          .process-step {
            width: 50rpx;
            height: 50rpx;
            background-color: #FF6B6B;
            color: white;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 28rpx;
            font-weight: bold;
            margin-right: 20rpx;
            flex-shrink: 0;
          }
          
          .process-content {
            flex: 1;
            
            .process-title {
              font-size: 28rpx;
              font-weight: bold;
              color: #333;
              margin-bottom: 8rpx;
            }
            
            .process-desc {
              font-size: 26rpx;
              color: #666;
              line-height: 1.5;
            }
          }
        }
      }
      
      .faq-list {
        .faq-item {
          margin-bottom: 16rpx;
          border: 1rpx solid #f0f0f0;
          border-radius: 12rpx;
          overflow: hidden;
          
          .faq-question {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 20rpx;
            background-color: #f8f8f8;
            font-size: 28rpx;
            color: #333;
            font-weight: bold;
          }
          
          .faq-answer {
            padding: 20rpx;
            font-size: 26rpx;
            color: #666;
            line-height: 1.5;
            background-color: white;
          }
        }
      }
    }
  }
  
  .detail-actions {
    display: flex;
    margin-top: 30rpx;
    
    .action-btn {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20rpx;
      border-radius: 12rpx;
      margin: 0 10rpx;
      background-color: #f8f8f8;
      
      text {
        font-size: 28rpx;
        color: #333;
        margin-left: 10rpx;
      }
      
      &.primary {
        background-color: #FF6B6B;
        
        text {
          color: white;
        }
      }
    }
  }
}

// 申请表单弹窗样式
.application-form {
  padding: 30rpx;
  max-height: 80vh;
  
  .form-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20rpx;
    
    .form-title {
      font-size: 32rpx;
      font-weight: bold;
      color: #333;
      flex: 1;
      margin-right: 20rpx;
    }
  }
  
  .form-content {
    max-height: 60vh;
    
    .form-section {
      margin-bottom: 30rpx;
      
      .section-title {
        font-size: 30rpx;
        font-weight: bold;
        color: #333;
        margin-bottom: 16rpx;
        display: flex;
        align-items: center;
        
        &::before {
          content: '';
          width: 8rpx;
          height: 30rpx;
          background-color: #FF6B6B;
          margin-right: 12rpx;
          border-radius: 4rpx;
        }
      }
      
      .form-item {
        margin-bottom: 20rpx;
        
        .form-label {
          font-size: 28rpx;
          color: #333;
          margin-bottom: 12rpx;
        }
        
        .picker-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20rpx;
          background-color: #f8f8f8;
          border-radius: 8rpx;
          font-size: 28rpx;
          color: #333;
        }
      }
      
      .material-tips {
        display: flex;
        align-items: center;
        padding: 16rpx;
        background-color: #FFF8E1;
        border-radius: 8rpx;
        margin-bottom: 20rpx;
        
        text {
          font-size: 26rpx;
          color: #F57C00;
          margin-left: 10rpx;
        }
      }
      
      .upload-list {
        .upload-item {
          margin-bottom: 20rpx;
          
          .upload-label {
            font-size: 28rpx;
            color: #333;
            margin-bottom: 12rpx;
          }
          
          .upload-btn {
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 30rpx;
            border: 2rpx dashed #ddd;
            border-radius: 8rpx;
            background-color: #f8f8f8;
            
            text {
              font-size: 28rpx;
              color: #999;
              margin-left: 10rpx;
            }
          }
          
          .uploaded-file {
            display: flex;
            align-items: center;
            padding: 16rpx;
            background-color: #E8F5E9;
            border-radius: 8rpx;
            margin-top: 12rpx;
            
            text {
              flex: 1;
              font-size: 26rpx;
              color: #333;
              margin-left: 10rpx;
              margin-right: 10rpx;
            }
          }
        }
      }
    }
  }
  
  .form-actions {
    display: flex;
    margin-top: 30rpx;
    
    button {
      flex: 1;
      margin: 0 10rpx;
    }
  }
}

// 语音助手按钮样式
.voice-assistant {
  position: fixed;
  right: 30rpx;
  bottom: 200rpx;
  z-index: 999;
  
  .voice-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 120rpx;
    height: 120rpx;
    background-color: white;
    border-radius: 50%;
    box-shadow: 0 4rpx 20rpx rgba(255, 107, 107, 0.3);
    
    &.recording {
      background-color: #FF6B6B;
      animation: pulse 1.5s infinite;
    }
    
    text {
      font-size: 22rpx;
      color: #FF6B6B;
      margin-top: 8rpx;
      
      .recording & {
        color: white;
      }
    }
  }
}

@keyframes pulse {
  0% {
    box-shadow: 0 0 0 0 rgba(255, 107, 107, 0.4);
  }
  70% {
    box-shadow: 0 0 0 20rpx rgba(255, 107, 107, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(255, 107, 107, 0);
  }
}
</style>