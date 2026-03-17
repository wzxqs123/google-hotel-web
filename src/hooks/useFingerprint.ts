import FingerprintJS from '@fingerprintjs/fingerprintjs';
export async function useFingerprint() {
// 初始化 FingerprintJS
const fp = await FingerprintJS.load();

// 获取访客信息
const result = await fp.get();

// 输出唯一访客 ID
// console.log('Visitor ID:', result.visitorId);

return {
    visitorId: result.visitorId
}
}