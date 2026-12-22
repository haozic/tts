import worker from './worker.js';

export async function onRequest(context) {
  // 将 Pages 的 context 转交给原 Workers 的 fetch 方法
  return worker.fetch(context.request, context.env);
}
