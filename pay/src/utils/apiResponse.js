// 从后端响应里取出业务数据；格式不对或 code≠200 时抛错
export function unwrapApiResponse(payload) {
  // 没有 body，或不是对象（例如网络异常返回了字符串）
  if (!payload || typeof payload !== 'object') {
    throw new Error('Invalid response');
  }
  // 测试服约定：200 表示成功，其它为业务失败
  if (payload.code !== 200) {
    // 优先用后端的 message，没有则用通用文案
    throw new Error(payload.message || 'Request failed');
  }
  // 成功时只返回 result，调用方不用每次写 payload.result
  return payload.result;
}
