'use strict';
// 自定义路由入口文件
const CustomRouter = require('./custom-router');
const router = new CustomRouter(__dirname);

exports.main = async (event, context) => {
	// 确保event包含$url字段
	if (!event.$url && event.url) {
		// 如果url在event.url中，将其移动到event.$url
		event.$url = event.url;
		delete event.url;
	}
	return await router.handleRequest(event, context);
};
