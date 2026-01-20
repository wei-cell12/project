'use strict';

// 自定义路由系统
class CustomRouter {
  constructor(baseDir) {
    this.baseDir = baseDir;
    this.middlewares = require('./middleware/index');
    this.CustomDB = require('./common/custom-db');
  }

  // 解析URL并找到对应的服务函数
  async resolveService(url) {
    try {
      // 将URL转换为文件路径，例如 user/pub/login -> service/user/pub/login.js
      const servicePath = `${this.baseDir}/service/${url.replace(/\//g, '/')}.js`;
      const service = require(servicePath);
      return service;
    } catch (error) {
      console.error(`Service not found for URL: ${url}`, error);
      throw new Error(`Service not found: ${url}`);
    }
  }

  // 执行中间件（请求前）
  async executeBeforeMiddlewares(event, url) {
    const filterResponse = { code: 0, msg: 'ok' };
    for (const middleware of this.middlewares) {
      if (middleware.enable && middleware.mode === 'onActionExecuting') {
        if (this.matchUrl(middleware.regExp, url)) {
          const result = await middleware.main({ ...event, filterResponse, url });
          if (result.code !== 0) {
            return result;
          }
          Object.assign(filterResponse, result);
        }
      }
    }
    return filterResponse;
  }

  // 执行中间件（请求后）
  async executeAfterMiddlewares(event, url, serviceRes) {
    for (const middleware of this.middlewares) {
      if (middleware.enable && middleware.mode === 'onActionExecuted') {
        if (this.matchUrl(middleware.regExp, url)) {
          const result = await middleware.main({ ...event, url }, serviceRes);
          if (result.code !== 0) {
            return result;
          }
          Object.assign(serviceRes, result);
        }
      }
    }
    return serviceRes;
  }

  // 执行中间件（错误处理）
  async executeErrorMiddlewares(event, url, error) {
    for (const middleware of this.middlewares) {
      if (middleware.enable && middleware.mode === 'onActionError') {
        if (this.matchUrl(middleware.regExp, url)) {
          await middleware.main({ ...event, url }, { error, requestId: 'custom-request-id' });
        }
      }
    }
  }

  // 匹配URL和正则表达式
  matchUrl(regExp, url) {
    if (typeof regExp === 'string') {
      return new RegExp(regExp).test(url);
    } else if (Array.isArray(regExp)) {
      return regExp.some(pattern => new RegExp(pattern).test(url));
    }
    return false;
  }

  // 处理请求
  async handleRequest(event, context) {
    const { $url, data, uniIdToken } = event;
    const url = $url;

    try {
      // 执行请求前中间件
      const filterResponse = await this.executeBeforeMiddlewares(event, url);
      if (filterResponse.code !== 0) {
        return filterResponse;
      }

      // 解析并执行服务函数
      const service = await this.resolveService(url);
      const db = uniCloud.database();
      const serviceRes = await service.main({
        data,
        uniIdToken,
        util: {
          uniID: require('uni-id'),
          config: require('uni-config-center')({ pluginId: 'uni-id' }).config(),
          db: db,
          _: db.command,
          vk: {
            // 提供一些常用的工具函数
            baseDao: new this.CustomDB(db),
            pubfn: {
            isNull: (val) => val === undefined || val === null,
            isNotNull: (val) => val !== undefined && val !== null,
            isNullAll: (...vals) => vals.every(v => v === undefined || v === null),
            isNotNullAll: (...vals) => vals.every(v => v !== undefined && v !== null),
            getListItem: (list, key, value) => list.find(item => item[key] === value)
          },
          // 添加require方法，用于加载服务模块
          require: (path) => {
            try {
              // 将path转换为绝对路径，例如 service/user/util/loginLog -> /service/user/util/loginLog.js
              const servicePath = `${this.baseDir}/${path.replace(/\//g, '/')}.js`;
              return require(servicePath);
            } catch (error) {
              console.error(`Failed to require path: ${path}`, error);
              throw error;
            }
          }
          }
        },
        filterResponse,
        originalParam: { event, context }
      });

      // 执行请求后中间件
      const finalRes = await this.executeAfterMiddlewares(event, url, serviceRes);
      return finalRes;
    } catch (error) {
      // 执行错误处理中间件
      await this.executeErrorMiddlewares(event, url, error);
      return {
        code: -1,
        msg: error.message || '请求失败'
      };
    }
  }
}

module.exports = CustomRouter;