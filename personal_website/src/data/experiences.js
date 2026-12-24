const experiences = [
  {
    category: 'Work',
    items: [
      {
        title: 'Software Engineer Intern',
        company: 'Zocdoc',
        period: 'June 2026 – Aug 2026',
        description: 'Shipped a React payment-recovery feature that replaced a manual flow behind ~20% of billing support tickets, helping 96 providers update their payment methods and recover nearly $400K in its first month. Built a C# payment endpoint that charges outstanding balances on demand, cutting balance resolution from 24h to ~5 min, with locking to prevent double charges. Extended a C# endpoint to show why a payment failed and when it would be retried, and set up Datadog metrics to track how many people clicked the payment-recovery banner.',
        tags: ['React', 'TypeScript', 'C#', 'Datadog', 'Payments']
      },
      {
        title: 'Software Engineer',
        company: 'Ursaworks Robotics',
        period: 'Aug 2025 – Present',
        description: 'Sole frontend maintainer of a React platform supporting 100+ active members. Used Claude Code to add 112 automated tests and automatic deployment, reviewing its output before release, and cut page load time by 40% on high-traffic pages. Also led the computer vision work for our competition robots: a YOLO-based detection pipeline running live on NVIDIA Jetson hardware, from data labeling to deployment, contributing to a top-8 of 24 finish at RoboMaster Nationals.',
        tags: ['React', 'TypeScript', 'Claude Code', 'YOLO', 'Computer Vision', 'DeepStream', 'NVIDIA Jetson']
      },
      {
        title: 'Software Engineer Intern',
        company: 'NISC',
        period: 'May 2025 – Sept 2025',
        description: 'Re-architected legacy billing hooks into modular Spring Boot services with structured Java DAO/BO layers, delivering a 40% runtime speedup on 100M+ statement batches. Established a repeatable PL/SQL-to-Java modernization pipeline and migration playbook across 100+ legacy billing hooks.',
        tags: ['Java', 'Spring Boot', 'SQL', 'Backend', 'Performance']
      }
    ]
  },
  {
    category: 'GPU & Systems Work',
    items: [
      {
        title: 'CUDA Parallel Computing Kernels',
        description: 'GPU kernel implementations exploring hardware-software co-optimization: matrix multiplication, stencil computation, reductions, histogram privatization. Profiled with Nsight Compute and Nsight Systems.',
        tags: ['CUDA', 'C++', 'GPU', 'Performance Profiling']
      },
      {
        title: 'FP8 Matrix Multiplication Research',
        description: 'Investigating low-precision quantization (FP8) in GEMM kernels and comparing accuracy/performance tradeoffs against FP16 on Ada GPUs.',
        tags: ['CUDA', 'Quantization', 'GPU', 'Research']
      },
      {
        title: 'Secure Socket Encryption System',
        description: 'Client-server communication system implementing authenticated encryption with AES-256-GCM and HMAC-SHA1 via OpenSSL EVP.',
        tags: ['C', 'OpenSSL', 'Cryptography', 'Systems']
      }
    ]
  },
  {
    category: 'Leadership & Teaching',
    items: [
      {
        title: 'Head Coach',
        company: 'WashU Badminton',
        period: 'Current',
        description: 'Leading collegiate team development with emphasis on performance metrics, strategic play, and athlete growth.',
        tags: ['Coaching', 'Leadership', 'Team Development']
      },
      {
        title: 'Assistant Coach',
        company: 'Hellobirdie Badminton',
        period: 'Current',
        description: 'Coaching competitive badminton athletes at elite levels.',
        tags: ['Coaching', 'Competition', 'Athletics']
      },
      {
        title: 'Teaching Assistant',
        company: 'Washington University in St. Louis',
        period: 'Current',
        description: 'Supporting Computer Science curriculum and student development.',
        tags: ['CS Education', 'Mentorship']
      }
    ]
  }
]

export default experiences
