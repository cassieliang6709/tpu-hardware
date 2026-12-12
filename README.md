# TPU-Hardware

[中文](#中文) | [English](#english)

---

## 中文

交互式 Google Cloud TPU 硬件图鉴（支持中英双语切换，与 [nvidia-hardware](https://github.com/cassieliang6709/nvidia-hardware) 共享同一套零构建视觉引擎）。纯静态 HTML、CSS、JavaScript 与内联 SVG，覆盖 TPU v4、v5e、v5p、v6e（Trillium）与 v7（Ironwood）五代芯片与 Pod。

### 在线体验

- Vercel：`https://tpu-hardware.vercel.app`（[中文](https://tpu-hardware.vercel.app/?lang=zh) · [English](https://tpu-hardware.vercel.app/?lang=en)）
- GitHub Pages：`https://cassieliang6709.github.io/tpu-hardware/`（[中文](https://cassieliang6709.github.io/tpu-hardware/?lang=zh) · [English](https://cassieliang6709.github.io/tpu-hardware/?lang=en)）
- 姐妹站（NVIDIA GPU 图鉴）：[nvidia-hardware.vercel.app](https://nvidia-hardware.vercel.app/?lang=zh) · [GitHub](https://github.com/cassieliang6709/nvidia-hardware)

### 本地运行

```bash
python3 -m http.server 8766
```

访问 `http://127.0.0.1:8766`（支持 `?lang=zh` / `?lang=en` 与 `?m=&chip=&core=&topic=&focus=` 直链分享）。

### 四层联动视图

| 视图 | 展示内容 |
| --- | --- |
| Pod 拓扑 | 2D / 3D Torus 环面互联、OCS 光电路交换机动态拓扑重构与故障绕行、Host VM 数量、DCN Multi-Slice 跨切片互联 |
| 主机与切片 | x86 Host VM 与本地 4 芯 / 8 芯 PCIe 挂载、绕过 Host CPU 的 ICI 片间直连集合通信 |
| TPU 芯片 | v4 / v5e / v5p / v6e Trillium / v7 Ironwood 的 HBM 容量与带宽、单/双 TensorCore、128×128 vs 256×256 MXU、SparseCore 与 BF16/FP8 算力 |
| TensorCore 微架构 | 核内结构图（HBM ↔ 显式 DMA ↔ 无硬件 Cache 的 VMEM ↔ VPU ↔ MXU）、数据通路、无 Cache 存储设计、计算与精度（含显存与瓶颈估算条）、NVIDIA 对照、昇腾对照六种视角 |

---

## English

Interactive Google Cloud TPU Hardware Atlas (bilingual ZH / EN), sharing the same zero-build HTML/CSS/JS/SVG architecture as [nvidia-hardware](https://github.com/cassieliang6709/nvidia-hardware). Covers five generations: TPU v4, v5e, v5p, v6e (Trillium), and v7 (Ironwood).

### Live Demo

- Vercel: `https://tpu-hardware.vercel.app` ([English](https://tpu-hardware.vercel.app/?lang=en) · [中文](https://tpu-hardware.vercel.app/?lang=zh))
- GitHub Pages: `https://cassieliang6709.github.io/tpu-hardware/` ([English](https://cassieliang6709.github.io/tpu-hardware/?lang=en) · [中文](https://cassieliang6709.github.io/tpu-hardware/?lang=zh))
- Sister Atlas (NVIDIA GPUs): [nvidia-hardware.vercel.app](https://nvidia-hardware.vercel.app/?lang=en) · [GitHub](https://github.com/cassieliang6709/nvidia-hardware)

### Run Locally

```bash
python3 -m http.server 8766
```

Visit `http://127.0.0.1:8766/?lang=en` (supports `?lang=en|zh` and `?m=&chip=&core=&topic=&focus=` deep links).

### Four-Layer Linked Views

| Layer | Coverage |
| --- | --- |
| Pod Topology | 2D / 3D Torus mesh & cube interconnects, Optical Circuit Switches (OCS) for dynamic reconfiguration & fault bypass, Host VM counts, and DCN Multi-Slice scale-out |
| Host & Slice | x86 Host VMs driving 4 or 8 local TPU chips over PCIe, plus direct chip-to-chip ICI collectives bypassing the Host CPU |
| TPU Chip | Verified specs for v4 / v5e / v5p / v6e Trillium / v7 Ironwood: HBM capacity & BW, Single/Dual TensorCore, 128×128 vs. 256×256 MXUs, SparseCores, and BF16/FP8 TFLOPS |
| TensorCore Arch | Six views: Block Diagram (HBM ↔ Explicit DMA ↔ Cacheless VMEM ↔ VPU ↔ MXU), Data Paths, Cacheless SRAM, Compute & Precision (with live Estimator), TPU ↔ NVIDIA, and TPU ↔ Ascend |
