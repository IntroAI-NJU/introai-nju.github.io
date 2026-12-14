// 每周的 hw 和 project 对应原课表中该项首次出现的位置。作业从 1 编号，项目从 0 编号。
const semesters = {
  sp2026: {
    label: '2026 春季',
    day: '周一',
    time: '10:10–12:00',
    room: '馆3-103',
    weeks: [
      {
        date: '03.02',
        lectures: [[1, '绪论', 'Introduction']],
        book: 'AIMA 1.1–1.3',
        more: [
          ['图灵 · Computing Machinery and Intelligence', 'readings/turing.pdf'],
          ['自动定理证明兴衰纪', 'https://www.ituring.com.cn/book/tupubarticle/19224']
        ],
        project: 0
      },
      {
        date: '03.09',
        lectures: [[2, '无信息搜索', 'Uninformed Search']],
        book: 'AIMA 3.1–3.4',
        more: [['Tree of Thoughts', 'https://www.promptingguide.ai/techniques/tot']],
        hw: 1,
        project: 1
      },
      {
        date: '03.16',
        lectures: [[3, '启发式搜索', 'Informed Search']],
        book: 'AIMA 3.5–3.6',
        more: [
          ['搜索算法示例代码', 'slides/search_algorithms.ipynb.zip'],
          ['图搜索可视化演示', 'slides/graph_search_visualizer.html']
        ]
      },
      {
        date: '03.23',
        lectures: [[4, '局部搜索', 'Local Search'], [5, '对抗搜索（一）', 'Adversarial Search I']],
        book: 'AIMA 5.1–5.4',
        more: [
          ['ChinaTravel', 'https://www.lamda.nju.edu.cn/shaojj/ChinaTravel/index.html'],
          ['符号回归教程', 'https://symbolicregression2025.github.io/'],
          ['AlphaEvolve', 'https://deepmind.google/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/'],
          ['Alpha-Beta 剪枝演示', 'slides/alpha-beta/index.html'],
          ['局部搜索示例代码', 'slides/Local%20Search.ipynb.zip']
        ],
        project: 2
      },
      {
        date: '03.30',
        lectures: [[6, '对抗搜索（二）', 'Adversarial Search II']],
        more: [
          ['蒙特卡洛树搜索白板推导', 'https://www.bilibili.com/video/BV1fY4y1876L/'],
          ['如何做研究与写论文', 'readings/research.pdf']
        ]
      },
      { date: '04.06', break: '清明节假期' },
      {
        date: '04.13',
        lectures: [[7, '机器学习初步', 'Machine Learning Fundamentals'], [8, '统计机器学习', 'Statistical Machine Learning']],
        book: '《机器学习》对应章节',
        more: [
          ['scikit-learn', 'https://scikit-learn.org/stable/'],
          ['K-Means 图像压缩示例代码', 'slides/KMeans.ipynb.zip'],
          ['西瓜数据集分类示例代码', 'slides/Machine%20Learning.ipynb.zip']
        ],
        hw: 2
      },
      {
        date: '04.20',
        lectures: [[9, '神经网络与深度学习', 'Neural Networks and Deep Learning']],
        more: [
          ['《动手学深度学习》第 3–4 章', 'https://zh.d2l.ai/'],
          ['Geoffrey Hinton 的成功之路（需登录飞书）', 'https://waytoagi.feishu.cn/wiki/GlyYwqvTCiDAVIkr7X1c1z0Qn4b']
        ],
        project: 3
      },
      {
        date: '04.27',
        lectures: [[10, '卷积神经网络', 'Convolutional Neural Networks']],
        more: [
          ['《动手学深度学习》第 6–7 章', 'https://zh.d2l.ai/'],
          ['MNIST 手写数字识别示例代码', 'slides/MNIST-MLP.ipynb.zip']
        ]
      },
      { date: '05.04', break: '劳动节假期' },
      {
        date: '05.11',
        lectures: [[11, '强化学习（一）', 'Reinforcement Learning I']],
        more: [
          ['《动手学强化学习》简介', 'https://hrl.boyuai.com/chapter/intro'],
        ],
        hw: 3,
        project: 4
      },
      {
        date: '05.18',
        lectures: [[12, '强化学习（二）', 'Reinforcement Learning II']],
        more: [
          ['《动手学强化学习》DQN 算法', 'https://hrl.boyuai.com/chapter/2/dqn%E7%AE%97%E6%B3%95/'],
          ['LeCun 播客', 'https://www.bilibili.com/video/BV1o5LP6VEc8/']
        ]
      },
      {
        date: '05.25',
        lectures: [[13, '符号推理与规划', 'Reasoning and Planning in Symbolic AI']],
        more: [
          ['Z3 求解器教程', 'https://ericpony.github.io/z3py-tutorial/guide-examples.htm'],
          ['自动规划入门', 'https://fai.cs.uni-saarland.de/hoffmann/papers/ki11.pdf'],
          ['The Symbol Grounding Problem', 'https://arxiv.org/abs/cs/9906002']
        ],
        hw: 4,
        project: 5
      },
      {
        date: '06.01',
        lectures: [[14, '大模型时代的推理与规划', 'Reasoning and Planning with LLMs']],
        more: [['大语言模型推理综述', 'https://arxiv.org/pdf/2503.09567']]
      },
      {
        date: '06.08',
        lectures: [[15, '智能体', 'Agents']],
        more: [
          ['Agentic RL Survey', 'https://arxiv.org/abs/2509.02547'],
          ['Agentic Reasoning Survey', 'https://arxiv.org/abs/2601.12538'],
          ['Skill Survey', 'https://www.alphaxiv.org/abs/2605.07358']
        ]
      },
      {
        date: '06.15',
        lectures: [[16, '课程总结与答疑', 'Summary and Q&A']]
      }
    ],
    homework: [
      ['搜索与博弈', '04.26'],
      ['机器学习', '05.20'],
      ['强化学习', '06.10'],
      ['智能推理与规划', '06.30']
    ],
    projects: [
      ['Python 编程基础', '选做', '配置 Python 环境，练习数据结构、函数与类的基本用法。'],
      ['迷宫搜索', '04.06', '实现多种搜索算法，为吃豆人设计启发函数，找到收集食物的路径。'],
      ['技能五子棋 AI', '04.30', '搜索最佳落子位置，并决定何时使用每局仅有一次的“无中生有”技能。'],
      ['神经网络与图像分类', '05.15', '实现多层感知机，设计卷积神经网络，比较两者在 CIFAR-10 上的分类表现。'],
      ['马里奥与深度强化学习', '06.07', '实现深度 Q 网络（DQN），让智能体根据游戏画面学习如何行动。'],
      ['大语言模型与积木世界规划', '06.28', '让大模型直接规划积木移动步骤，再试着让它编写 PDDL 交给规划器求解。']
    ]
  },
  fall2025: {
    label: '2025 秋季',
    day: '周五',
    time: '09:00–12:00',
    room: '南雍楼西209',
    weeks: [
      {
        date: '08.29',
        lectures: [[1, '绪论', 'Introduction']],
        book: 'AIMA 1.1–1.3',
        more: [
          ['图灵 · Computing Machinery and Intelligence', 'readings/turing.pdf'],
          ['自动定理证明兴衰纪', 'https://www.ituring.com.cn/book/tupubarticle/19224']
        ],
        project: 0
      },
      {
        date: '09.05',
        lectures: [[2, '无信息搜索', 'Uninformed Search']],
        book: 'AIMA 3.1–3.4',
        hw: 1,
        project: 1
      },
      {
        date: '09.12',
        lectures: [[3, '启发式搜索', 'Informed Search']],
        book: 'AIMA 3.5–3.6',
        more: [
          ['Beyond A*', 'https://arxiv.org/abs/2402.14083'],
          ['Visual Planning', 'https://arxiv.org/abs/2505.11409']
        ]
      },
      {
        date: '09.19',
        lectures: [[4, '对抗搜索', 'Game Search']],
        book: 'AIMA 5.1–5.4',
        more: [
          ['AlphaGo · 深度神经网络与树搜索', 'readings/alphago.pdf'],
          ['AlphaGo Zero · 从零学习围棋', 'readings/alphazero.pdf']
        ],
        project: 2
      },
      {
        date: '09.26',
        lectures: [[5, '强化学习（一）', 'Reinforcement Learning I']],
        more: [['OpenAI Gym', 'https://pypi.org/project/gym/']],
        project: 3
      },
      { date: '10.03', break: '国庆节调休' },
      {
        date: '10.10',
        lectures: [[6, '强化学习（二）', 'Reinforcement Learning II']],
        more: [['《动手学强化学习》', 'https://hrl.boyuai.com/chapter/intro']]
      },
      {
        date: '10.17',
        lectures: [[7, '机器学习初步', 'Machine Learning Fundamentals']],
        book: 'AIMA 19.1–19.2、19.4',
        hw: 2,
        project: 4
      },
      {
        date: '10.24',
        lectures: [[8, '监督学习', 'Supervised Learning']],
        book: '《机器学习》对应章节'
      },
      {
        date: '10.31',
        lectures: [[9, '无监督学习与集成学习', 'Unsupervised and Ensemble Learning']],
        book: '《机器学习》对应章节',
        more: [['Boosting 25 年', 'https://www.bilibili.com/video/BV1Cs411c7Zt/']]
      },
      { date: '11.07', break: '运动会停课' },
      {
        date: '11.14',
        lectures: [[10, '神经网络与深度学习', 'Neural Networks and Deep Learning']],
        more: [
          ['《动手学深度学习》第 4 章', 'https://zh.d2l.ai/chapter_multilayer-perceptrons/mlp.html'],
          ['Neural Networks: Zero to Hero', 'https://karpathy.ai/zero-to-hero.html']
        ],
        hw: 3,
        project: 5
      },
      {
        date: '11.21',
        lectures: [[11, '计算机视觉、自然语言处理与大模型', 'CV, NLP and LLMs']],
        more: [['Happy-LLM', 'https://github.com/datawhalechina/happy-llm']]
      },
      {
        date: '11.28',
        lectures: [[12, '逻辑推理', 'Logical Reasoning']],
        book: 'AIMA 7.1',
        more: [['Z3 求解器教程', 'https://ericpony.github.io/z3py-tutorial/guide-examples.htm']],
        hw: 4,
        project: 6
      },
      {
        date: '12.05',
        lectures: [[13, '推理与规划', 'Reasoning and Planning']],
        book: 'AIMA 8、9、11',
        more: [
          ['自动规划入门', 'https://fai.cs.uni-saarland.de/hoffmann/papers/ki11.pdf'],
          ['语言模型时代的规划教程', 'https://planning-llm-era.github.io/'],
          ['SWI-Prolog', 'https://www.swi-prolog.org/'],
          ['PDDL 规划教程', 'https://tridu33.github.io/ZERO-Starting-AI-Planning-in-PDDL-Descripted-World/']
        ]
      },
      {
        date: '12.12',
        lectures: [[14, '神经符号人工智能', 'Neuro-Symbolic AI'], [15, '课程总结', 'Course Summary']],
        more: [['神经符号学习系统综述', 'https://pubmed.ncbi.nlm.nih.gov/37487409/']]
      }
    ],
    homework: [
      ['搜索与博弈', '10.12'],
      ['监督学习', '11.12'],
      ['神经网络与深度学习', '12.11'],
      ['推理与规划', '12.31']
    ],
    projects: [
      ['Python 编程基础', '选做', '配置 Python 环境，练习数据结构、函数与类的基本用法。'],
      ['迷宫搜索', '09.21', '实现多种搜索算法，为吃豆人设计启发函数，找到收集食物的路径。'],
      ['五子棋 AI', '10.09', '实现基于搜索的五子棋智能体，在给定的棋盘环境中与对手对弈。'],
      ['强化学习', '11.03', '在网格世界中测试价值迭代和 Q 学习，再让吃豆人学习行动策略。'],
      ['机器学习', '11.30', '用多层感知机识别手写数字，并搭建基于 k 近邻算法的分类系统。'],
      ['大语言模型与提示词工程', '12.14', '设计提示词，让通义千问根据迷宫状态决定吃豆人的下一步行动。'],
      ['逻辑与推理', '12.31', '用命题逻辑求解真假话谜题，再用 Prolog 推断 Wumpus 世界中的危险。']
    ]
  }
};

// 两学期共用的照片，文件名对应 images/team/ 中的 WebP 图片。
const portraits = {
  '郭兰哲': 'guolz', '陈旸': 'cheny', '尚子乔': 'shangzq', '叶晋': 'yej',
  '葛凌岳': 'gely', '朱睿': 'zhur', '吴伟铭': 'wuwm'
};

// 大型实验包由本仓库的 Release 托管，其他课程文件按学期存放。
const springDownload = 'https://github.com/IntroAI-NJU/introai-nju.github.io/releases/download/sp2026-data/';
Object.assign(semesters.sp2026, {
  art: 'spring',
  assistants: [
    {name: '陈旸', year: '博士一年级', email: 'chenyang@lamda.nju.edu.cn'},
    {name: '尚子乔', year: '博士一年级', email: 'shangzq@lamda.nju.edu.cn'},
    {name: '叶晋', year: '本科三年级', email: 'yej@smail.nju.edu.cn'}
  ],
  downloads: {
    'files/project-3.zip': springDownload + 'project-3.zip',
    'files/tworoom_student_data.zip': springDownload + 'tworoom_student_data.zip'
  },
  files: [[], ['lab1_stu.zip'], ['gomoku.zip'], ['project-3.zip'], ['Mario-RL.zip'],
    ['blockworld_student.zip', 'lewm_challenge.zip', 'tworoom_student_data.zip']],
  hwPrefix: 'HW',
  design: '个人完成',
  brief: '从候选方向中选择一项，也可以和老师商定其他题目。至少在一个数据集上运行一种算法，分析结果，提交英文技术报告与代码，并通过线上平台参与同学互评。',
  topics: [
    {
      title: '大模型数学推理增强',
      prompt: '先评测开源基座模型，再尝试提高数学推理能力，比较改进前后的结果。',
      links: [['GSM8K', 'https://huggingface.co/datasets/openai/gsm8k'], ['MATH-500', 'https://huggingface.co/datasets/HuggingFaceH4/MATH-500']]
    },
    {
      title: '大模型逻辑推理增强',
      prompt: '用 ProofWriter 评测基座模型，尝试引入符号求解器或检验推理链的一致性。',
      links: [['ProofWriter', 'https://arxiv.org/pdf/2012.13048'], ['Logic-LM', 'https://arxiv.org/abs/2305.12295'], ['Faithful Logical Reasoning', 'https://arxiv.org/pdf/2405.18357'], ['VeriCoT', 'https://arxiv.org/abs/2511.04662']]
    },
    {
      title: '基于大模型的旅行规划',
      prompt: '评估大模型制定的行程能否满足用户给出的预算、时间等约束。',
      links: [['TravelPlanner', 'https://osu-nlp-group.github.io/TravelPlanner/'], ['ChinaTravel', 'https://www.lamda.nju.edu.cn/shaojj/ChinaTravel/index.html'], ['旅行规划中的约束满足评测', 'https://openreview.net/pdf?id=SXKIaWTe4N']]
    },
    {
      title: '大模型智能体',
      prompt: '在购物或家务场景中，让智能体结合推理与行动完成任务。',
      links: [['WebShop', 'https://webshop-pnlp.github.io/'], ['ALFWorld', 'https://alfworld.github.io/'], ['ReAct', 'https://arxiv.org/abs/2210.03629']]
    },
    {
      title: '抽象视觉推理',
      prompt: '了解 ARC 的图形任务和评测方式，比较不同的解题方法。',
      links: [['ARC', 'https://arcprize.org/'], ['Neuro-symbolic ARC Challenge', 'https://arxiv.org/abs/2501.04424']]
    },
    {
      title: '开放词汇目标检测',
      prompt: '可从 Grounding DINO 或 GLIP 入手，评估并改进模型的泛化能力。',
      links: [['MS-COCO', 'https://cocodataset.org/#home'], ['LVIS', 'https://huggingface.co/datasets/Voxel51/LVIS']]
    },
    {
      title: '零样本提示分割',
      prompt: '尝试使用 SAM 等模型，比较中心点和边界框提示在模糊边界、遮挡等情形下的分割效果。',
      links: [['PASCAL VOC 2012', 'https://www.robots.ox.ac.uk/~vgg/projects/pascal/VOC/voc2012/index.html'], ['ADE20K', 'https://ade20k.csail.mit.edu/']]
    }
  ]
});
Object.assign(semesters.fall2025, {
  art: 'autumn',
  assistants: [
    {name: '葛凌岳', year: '研究生一年级', email: '211300025@smail.nju.edu.cn'},
    {name: '朱睿', year: '本科四年级', email: 'zhurui@smail.nju.edu.cn'},
    {name: '吴伟铭', year: '本科三年级', email: 'wuwm23@smail.nju.edu.cn'},
    {name: '叶晋', year: '本科三年级', email: '231880419@smail.nju.edu.cn'}
  ],
  slides: {6: 5},
  files: [[], ['lab1_stu.zip'], ['lab2-stu.zip'], ['lab3_stu.zip'], ['lab4.zip'],
    ['lab5_stu.zip'], ['knights.zip', 'wumpus.zip']],
  hwPrefix: 'hw',
  design: '组队完成',
  brief: '每组最多 5 人，结合兴趣从论文、产业报告或竞赛中选择人工智能实践题目，鼓励将成果用于大创项目或竞赛。团队需要明确分工，提交 PDF 报告，使用幻灯片答辩。如有演示视频，请一并提交。课程设计按创新性（30%）、完成度（30%）、答辩（20%）和项目报告（20%）评分。'
});
