window.TPU_GLOSSARY = [
  {
    match: /3D Torus|2D Torus|Torus/,
    term: '2D / 3D Torus（环面拓扑）',
    termEn: '2D / 3D Torus',
    zh: '把 TPU 芯片排成二维网格或三维立方体，首尾相连成环。每颗芯片直接连 4 个（2D）或 6 个（3D）邻居，不经过中间电交换机。',
    en: 'Chips arranged in a 2D mesh or 3D cube with wrap-around edges. Each chip connects directly to 4 (2D) or 6 (3D) neighbors without intermediate electrical switches.'
  },
  {
    match: /\bOCS\b/,
    term: 'OCS（光电路交换机）',
    termEn: 'OCS (Optical Circuit Switch)',
    zh: 'Google TPU v4/v5p/v7 独有的全光反射镜交换机，不把光信号转回电信号就能动态改接 3D Torus 的环面拓扑，也能在毫秒级绕过故障机架。',
    en: 'Optical Circuit Switch using MEMS mirrors to reconfigure 3D Torus slices dynamically and route around faulty racks in milliseconds without optical-electrical conversion.'
  },
  {
    match: /\bICI\b/,
    term: 'ICI（片间高速直连）',
    termEn: 'ICI (Inter-Chip Interconnect)',
    zh: 'TPU 芯片之间的专用高速直连链路。训练和推理时的 AllReduce、AllGather 全走 ICI，不经过 Host CPU 和以太网。',
    en: 'Dedicated chip-to-chip links connecting neighboring TPUs directly. Collectives such as AllReduce and AllGather run over ICI, bypassing the Host CPU and Ethernet.'
  },
  {
    match: /\bDCN\b/,
    term: 'DCN（数据中心网络）',
    termEn: 'DCN (Data Center Network)',
    zh: '连接不同 TPU Pod 切片或对接外部存储的常规以太网，用于 Multi-Slice 跨切片扩规模和加载数据集。',
    en: 'Standard datacenter Ethernet connecting separate TPU slices (Multi-Slice) and external storage.'
  },
  {
    match: /PCIe/,
    term: 'PCIe',
    zh: 'Host CPU 与本机 4 颗或 8 颗 TPU 芯片之间的控制与数据通道。TPU 间大流量通信不走 PCIe，而是走 ICI。',
    en: 'Control and host-data link between the x86 Host VM and its 4 or 8 local TPU chips. Inter-chip collectives stay on ICI instead.'
  },
  {
    match: /HBM/,
    term: 'HBM（高带宽显存）',
    termEn: 'HBM (High Bandwidth Memory)',
    zh: '垂直堆叠在芯片旁边的超宽总线显存。v5p 95 GiB，v6e 32 GiB，v7 Ironwood 升级到 192 GiB HBM3e（~7.38 TB/s）。',
    en: 'Vertically stacked high-bandwidth memory next to the die: 95 GiB on v5p, 32 GiB on v6e, and 192 GiB HBM3e (~7.38 TB/s) on v7 Ironwood.'
  },
  {
    match: /MXU/,
    term: 'MXU（矩阵乘脉动阵列）',
    termEn: 'MXU (Matrix Multiply Unit)',
    zh: 'TPU 的核心计算引擎，是一张巨大的脉动阵列网格（v4–v5p 为 128×128，v6e/v7 翻倍到 256×256）。数据按节拍在网格内接力相乘累加，极少反复读写寄存器。',
    en: 'TPU\'s core systolic array (128×128 on v4–v5p, doubled to 256×256 on v6e/v7). Data flows rhythmically across MAC cells, minimizing register traffic.'
  },
  {
    match: /\bVPU\b/,
    term: 'VPU（向量处理单元）',
    termEn: 'VPU (Vector Processing Unit)',
    zh: '专门算激活函数、LayerNorm、Softmax、量化缩放等非矩阵运算的宽向量流水线，对应 NVIDIA GPU 的 CUDA Core + SFU。',
    en: 'Wide SIMD vector unit handling activations, LayerNorm, Softmax, and scaling — analogous to CUDA Cores + SFU on NVIDIA GPUs.'
  },
  {
    match: /VMEM/,
    term: 'VMEM（显式向量片上内存）',
    termEn: 'VMEM (Vector Memory)',
    zh: 'TPU 没有硬件隐式 L1/L2 Cache，片上高速 SRAM 全部作为软件显式管理的 VMEM，由 XLA 编译器提前算好 DMA 搬运时机。',
    en: 'Software-managed on-chip SRAM scratchpad. TPUs omit implicit hardware L1/L2 caches so XLA statically schedules exact DMA transfers between HBM and VMEM.'
  },
  {
    match: /SMEM/,
    term: 'SMEM（标量内存）',
    termEn: 'SMEM (Scalar Memory)',
    zh: '供 Scalar Unit 存放循环计数、DMA 描述符和标量控制变量的小容量片上内存。',
    en: 'Small on-chip memory for the Scalar Unit holding loop indices, DMA descriptors, and control metadata.'
  },
  {
    match: /SparseCore/,
    term: 'SparseCore（稀疏加速核）',
    termEn: 'SparseCore',
    zh: 'TPU 芯片上独立的稀疏与 Embedding 查表加速核，专门处理推荐系统大表和 MoE 路由这类不规则访存负载。',
    en: 'Dedicated accelerator on TPU chips designed for irregular sparse memory access, huge embedding tables, and MoE routing.'
  },
  {
    match: /XLA|Pallas/,
    term: 'XLA / Pallas',
    zh: 'XLA 是 TPU 的静态图编译器，负责算子融合、VMEM 切块和 DMA 双缓冲排程；Pallas 是 JAX 里的底层自定义核语言（类比 Triton）。',
    en: 'XLA is TPU\'s ahead-of-time compiler handling fusion, VMEM tiling, and DMA double-buffering; Pallas is JAX\'s low-level kernel language (similar to Triton).'
  },
  {
    match: /BF16/,
    term: 'BF16（脑浮点）',
    termEn: 'BF16 (Brain Float 16)',
    zh: 'Google 为 TPU 推广的 16 位小数（1 符号 + 8 指数 + 7 尾数），保留 FP32 同宽指数范围，避免训练梯度溢出。',
    en: '16-bit float popularized by Google TPUs (1 sign + 8 exp + 7 mantissa), matching FP32\'s exponent range to prevent gradient overflow.'
  },
  {
    match: /FP8/,
    term: 'FP8（8 位浮点）',
    termEn: 'FP8 (8-bit Float)',
    zh: '每数 1 字节。TPU v7 Ironwood 新增原生 2 倍 FP8 算力硬件（4,614 TFLOPS/芯），较 BF16 吞吐翻倍且权重显存减半。',
    en: '1 byte per value. TPU v7 Ironwood adds native 2× FP8 compute (4,614 TFLOPS/chip), doubling throughput over BF16 while halving weight footprint.'
  },
  {
    match: /MegaCore|Chiplet/,
    term: 'MegaCore / Dual-Chiplet',
    zh: 'TPU v4/v5p 把 2 个 TensorCore 合并呈现为一个逻辑核心（MegaCore）；v7 Ironwood 采用双 Chiplet 封装整合 192 GiB HBM3e 与双 TensorCore。',
    en: 'TPU v4/v5p fuse 2 TensorCores into one logical MegaCore; v7 Ironwood pairs two chiplets with 192 GiB HBM3e and dual TensorCores.'
  }
];
