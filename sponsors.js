// Centralized sponsor & affiliate slots (zero-build, AdBlock-friendly).
// Add your real Cloud TPU / GPU affiliate URL when ready.
window.ATLAS_PARTNERS = {
  featured: [
    {
      id: 'utter',
      badge: { zh: '作者自研', en: 'Maker' },
      title: { zh: 'Utter', en: 'Utter' },
      copy: {
        zh: 'Mac 本机离线语音输入与 AI 润色 · 0.44s 出字，隐私不出端',
        en: 'On-device Mac dictation & AI polish · 0.44s local latency, 100% offline'
      },
      cta: { zh: '了解 Utter ↗', en: 'Try Utter ↗' },
      url: 'https://utter.cassieliang.com/?utm_source=tpu-hardware&utm_medium=partner-bar'
    }
  ],
  estimatorCloud: null,
  advertise: {
    label: { zh: '投放赞助 ↗', en: 'Sponsor ↗' },
    url: 'mailto:cassie@cassieliang.com?subject=Sponsor%20TPU-Hardware%20%2F%20NVIDIA-Hardware'
  },
  dismissLabel: { zh: '关闭赞助条', en: 'Dismiss partner bar' },
  estimatorNote: {
    zh: '由 Utter 赞助维护 · 欢迎云算力 / AI Infra 工具投放赞助',
    en: 'Supported by Utter · Cloud compute & AI Infra sponsorships open'
  }
};
