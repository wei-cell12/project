// 语音交互工具类 - 专为老年人设计
class VoiceHelper {
  constructor() {
    this.synthesis = uni.createInnerAudioContext ? null : window.speechSynthesis;
    this.recognition = null;
    this.isRecording = false;
    this.voiceConfig = {
      rate: 0.8,    // 语速，较慢，适合老年人
      pitch: 1.0,   // 音调
      volume: 1.0,  // 音量
      lang: 'zh-CN' // 语言
    };
    
    // 初始化语音识别
    this.initRecognition();
  }
  
  // 初始化语音识别
  initRecognition() {
    // #ifdef H5
    if (window.webkitSpeechRecognition || window.SpeechRecognition) {
      const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition;
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = false;
      this.recognition.interimResults = false;
      this.recognition.lang = 'zh-CN';
    }
    // #endif
    
    // #ifdef APP-PLUS
    // APP环境下使用uni的语音识别API
    // #endif
  }
  
  // 语音播报
  speak(text, options = {}) {
    const config = { ...this.voiceConfig, ...options };
    
    // #ifdef H5
    if (this.synthesis) {
      // 取消之前的播报
      this.synthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = config.rate;
      utterance.pitch = config.pitch;
      utterance.volume = config.volume;
      utterance.lang = config.lang;
      
      // 选择中文语音
      const voices = this.synthesis.getVoices();
      const chineseVoice = voices.find(voice => voice.lang.includes('zh'));
      if (chineseVoice) {
        utterance.voice = chineseVoice;
      }
      
      this.synthesis.speak(utterance);
      return Promise.resolve();
    }
    // #endif
    
    // #ifdef APP-PLUS
    // APP环境下使用uni的语音播报API
    return new Promise((resolve, reject) => {
      plus.device.beep(); // 播放提示音
      
      // 创建语音播报
      plus.speech.createSpeaker({}, (speaker) => {
        speaker.speak({
          content: text,
          volume: config.volume,
          pitch: config.pitch,
          speed: config.rate,
          lang: config.lang,
          success: () => {
            resolve();
          },
          fail: (error) => {
            console.error('语音播报失败:', error);
            reject(error);
          }
        });
      }, (error) => {
        console.error('创建语音播报失败:', error);
        reject(error);
      });
    });
    // #endif
    
    // #ifdef MP-WEIXIN
    // 小程序环境下使用微信的语音播报API
    return new Promise((resolve, reject) => {
      // 播放提示音
      uni.vibrateShort();
      
      // 使用云函数或其他方式实现语音播报
      console.log('语音播报:', text);
      resolve();
    });
    // #endif
    
    // 其他环境下的处理
    console.log('语音播报:', text);
    return Promise.resolve();
  }
  
  // 开始语音识别
  startRecognition() {
    return new Promise((resolve, reject) => {
      if (this.isRecording) {
        reject(new Error('正在录音中'));
        return;
      }
      
      // #ifdef H5
      if (this.recognition) {
        this.recognition.onresult = (event) => {
          const transcript = event.results[0][0].transcript;
          this.isRecording = false;
          resolve(transcript);
        };
        
        this.recognition.onerror = (event) => {
          this.isRecording = false;
          reject(new Error(`语音识别错误: ${event.error}`));
        };
        
        this.recognition.onend = () => {
          this.isRecording = false;
        };
        
        this.recognition.start();
        this.isRecording = true;
      } else {
        reject(new Error('浏览器不支持语音识别'));
      }
      // #endif
      
      // #ifdef APP-PLUS
      // APP环境下使用uni的语音识别API
      plus.speech.createRecognizer({}, (recognizer) => {
        recognizer.start({
          engine: 'baidu',
          lang: 'zh-cn',
          'user-interface': false,
          'nbest': 1,
          success: () => {
            this.isRecording = true;
          },
          fail: (error) => {
            reject(new Error(`启动语音识别失败: ${error.message}`));
          }
        });
        
        recognizer.onresult = (event, result) => {
          this.isRecording = false;
          recognizer.stop();
          resolve(result);
        };
        
        recognizer.onerror = (event, error) => {
          this.isRecording = false;
          recognizer.stop();
          reject(new Error(`语音识别错误: ${error.message}`));
        };
      }, (error) => {
        reject(new Error(`创建语音识别失败: ${error.message}`));
      });
      // #endif
      
      // #ifdef MP-WEIXIN
      // 小程序环境下使用微信的语音识别API
      uni.startRecord({
        success: () => {
          this.isRecording = true;
        },
        fail: (error) => {
          reject(new Error(`开始录音失败: ${error.errMsg}`));
        }
      });
      // #endif
    });
  }
  
  // 停止语音识别
  stopRecognition() {
    return new Promise((resolve, reject) => {
      if (!this.isRecording) {
        resolve();
        return;
      }
      
      // #ifdef H5
      if (this.recognition) {
        this.recognition.stop();
        this.isRecording = false;
        resolve();
      } else {
        reject(new Error('语音识别未初始化'));
      }
      // #endif
      
      // #ifdef APP-PLUS
      // APP环境下停止语音识别
      plus.speech.createRecognizer({}, (recognizer) => {
        recognizer.stop({
          success: () => {
            this.isRecording = false;
            resolve();
          },
          fail: (error) => {
            reject(new Error(`停止语音识别失败: ${error.message}`));
          }
        });
      }, (error) => {
        reject(new Error(`创建语音识别失败: ${error.message}`));
      });
      // #endif
      
      // #ifdef MP-WEIXIN
      // 小程序环境下停止录音
      uni.stopRecord({
        success: (res) => {
          this.isRecording = false;
          // 这里可以上传录音文件进行识别
          resolve(res.tempFilePath);
        },
        fail: (error) => {
          reject(new Error(`停止录音失败: ${error.errMsg}`));
        }
      });
      // #endif
    });
  }
  
  // 检查语音识别是否可用
  isRecognitionAvailable() {
    // #ifdef H5
    return !!(this.recognition);
    // #endif
    
    // #ifdef APP-PLUS
    return !!plus.speech;
    // #endif
    
    // #ifdef MP-WEIXIN
    return true; // 小程序环境默认支持
    // #endif
    
    return false;
  }
  
  // 检查语音播报是否可用
  isSpeakAvailable() {
    // #ifdef H5
    return !!(this.synthesis);
    // #endif
    
    // #ifdef APP-PLUS
    return !!plus.speech;
    // #endif
    
    // #ifdef MP-WEIXIN
    return true; // 小程序环境默认支持
    // #endif
    
    return false;
  }
  
  // 播报数字（特殊处理，确保老年人能听清）
  speakNumber(number, options = {}) {
    const text = this.formatNumberForSpeak(number);
    return this.speak(text, options);
  }
  
  // 格式化数字为语音播报格式
  formatNumberForSpeak(number) {
    if (typeof number !== 'number') {
      return number.toString();
    }
    
    // 处理整数
    if (Number.isInteger(number)) {
      return this.convertIntegerToChinese(number);
    }
    
    // 处理小数
    const integerPart = Math.floor(number);
    const decimalPart = Math.round((number - integerPart) * 100);
    
    let result = this.convertIntegerToChinese(integerPart);
    if (decimalPart > 0) {
      result += '点' + this.convertIntegerToChinese(decimalPart);
    }
    
    return result;
  }
  
  // 将整数转换为中文
  convertIntegerToChinese(num) {
    if (num === 0) return '零';
    
    const digits = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
    const units = ['', '十', '百', '千', '万', '十', '百', '千', '亿'];
    
    const numStr = num.toString();
    let result = '';
    
    for (let i = 0; i < numStr.length; i++) {
      const digit = parseInt(numStr[i]);
      const unit = units[numStr.length - i - 1];
      
      if (digit === 0) {
        // 处理连续的零
        if (i < numStr.length - 1 && parseInt(numStr[i + 1]) !== 0) {
          result += digits[digit];
        }
      } else {
        result += digits[digit] + unit;
      }
    }
    
    // 特殊处理：10-19
    if (num >= 10 && num < 20 && result.startsWith('一十')) {
      result = result.substring(1);
    }
    
    return result;
  }
  
  // 播报时间
  speakTime(date, options = {}) {
    if (!(date instanceof Date)) {
      date = new Date(date);
    }
    
    const hours = date.getHours();
    const minutes = date.getMinutes();
    
    let timeText = '';
    
    if (hours === 0) {
      timeText = '零点';
    } else if (hours < 12) {
      timeText = this.convertIntegerToChinese(hours) + '点';
    } else if (hours === 12) {
      timeText = '十二点';
    } else {
      timeText = this.convertIntegerToChinese(hours - 12) + '点';
    }
    
    if (minutes > 0) {
      timeText += this.convertIntegerToChinese(minutes) + '分';
    }
    
    return this.speak(timeText, options);
  }
  
  // 播报日期
  speakDate(date, options = {}) {
    if (!(date instanceof Date)) {
      date = new Date(date);
    }
    
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const weekDay = date.getDay();
    
    const weekDays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
    
    let dateText = `${year}年${month}月${day}日，${weekDays[weekDay]}`;
    
    return this.speak(dateText, options);
  }
  
  // 播报金额
  speakMoney(amount, options = {}) {
    if (typeof amount !== 'number') {
      amount = parseFloat(amount);
    }
    
    if (isNaN(amount)) {
      return this.speak('无效金额', options);
    }
    
    const yuan = Math.floor(amount);
    const jiao = Math.floor((amount - yuan) * 10);
    const fen = Math.round((amount - yuan - jiao / 10) * 100);
    
    let moneyText = '';
    
    if (yuan > 0) {
      moneyText += this.convertIntegerToChinese(yuan) + '元';
    }
    
    if (jiao > 0) {
      moneyText += this.convertIntegerToChinese(jiao) + '角';
    }
    
    if (fen > 0) {
      moneyText += this.convertIntegerToChinese(fen) + '分';
    }
    
    if (moneyText === '') {
      moneyText = '零元';
    }
    
    return this.speak(moneyText, options);
  }
}

// 创建单例
const voiceHelper = new VoiceHelper();

// 导出
export default voiceHelper;