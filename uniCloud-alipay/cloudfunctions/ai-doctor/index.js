'use strict';

const fetch = require('node-fetch');

exports.main = async (event, context) => {
  const { question, symptoms, history = [] } = event;
  
  // 这里使用的是豆包API的示例，实际使用时需要替换为真实的API地址和密钥
  // 开源大模型可以考虑使用：
  // 1. 豆包API（需要注册获取密钥）
  // 2. OpenAI API（需要注册获取密钥）
  // 3. 开源本地模型（如LLaMA、ChatGLM等）
  
  try {
    // 构建API请求参数
    const requestBody = {
      model: "doubao-pro",
      messages: [
        {
          "role": "system",
          "content": "你是一位专业的医生，擅长诊断和治疗各种疾病。请根据患者的症状和病史，提供专业、准确的医疗建议。请注意，你的回答仅供参考，不能替代实际医生的诊断。"
        },
        // 添加历史对话
        ...history,
        {
          "role": "user",
          "content": `${symptoms}\n${question}`
        }
      ],
      temperature: 0.7,
      max_tokens: 1024
    };
    
    // 发送请求到豆包API
    // 注意：这只是示例代码，实际使用时需要替换为真实的API地址和密钥
    /*
    const response = await fetch('https://api.doubao.com/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer YOUR_API_KEY'
      },
      body: JSON.stringify(requestBody)
    });
    
    const result = await response.json();
    const answer = result.choices[0].message.content;
    */
    
    // 模拟AI回答，实际使用时请替换为真实API调用
    const answer = await mockAIAnswer(question, symptoms, history);
    
    return {
      code: 0,
      msg: 'success',
      data: {
        answer: answer
      }
    };
  } catch (error) {
    console.error('AI医生调用失败:', error);
    return {
      code: -1,
      msg: 'AI医生调用失败',
      data: {
        error: error.message
      }
    };
  }
};

// 模拟AI回答函数，实际使用时请替换为真实API调用
async function mockAIAnswer(question, symptoms, history) {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  // 根据症状和问题生成模拟回答
  const answers = [
    "根据您的症状描述，我建议您尽快到医院做心电图检查，以排除心脏方面的问题。同时，要注意监测血压，保持情绪稳定，避免剧烈运动。",
    "您的症状可能与高血压有关，建议您定期测量血压，确保血压控制在正常范围内。如果症状持续加重，请及时就医。",
    "考虑到您有高血压病史，胸闷气短可能是心血管问题的表现，建议您到医院心内科就诊，进行详细检查。",
    "建议您调整饮食，减少盐的摄入，保持规律的作息时间，避免过度劳累和情绪激动。如果症状持续不缓解，应及时就医。",
    "根据您的描述，我认为您需要进一步检查心脏功能，建议您做心电图、心脏超声等检查，以明确诊断。"
  ];
  
  // 随机选择一个回答
  return answers[Math.floor(Math.random() * answers.length)];
}