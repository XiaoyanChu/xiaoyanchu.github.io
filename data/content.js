/* ============================================
   📝 网站内容单一数据源（中英文一次维护）
   ============================================
   使用规则：
   1. 中英文相同的字段（如年份、DOI、PDF路径、英文论文标题/作者/期刊、徽章）直接写字符串即可，无需写两遍。
   2. 需要中英文切换的字段，写成 { zh: "...", en: "..." }。
   3. 新增动态或论文：直接在数组最前面加一个对象，页面会自动渲染并统计折叠数量。
   ============================================ */

const SITE_DATA = {
    stats: {
        citations: 3637,
        hIndex: 10,
        totalPublications: 29,
        firstAuthorCount: 11,
        cnkiBadge: "Top 5%"
    },

    news: [
        {
            date: "2026.03",
            text: {
                zh: "获得浙江大学研究生毕业生奖学金<strong>（全院1名）</strong>",
                en: "Awarded the ZJU Graduate Scholarship upon Graduation"
            }
        },
        {
            date: "2025.07",
            text: {
                zh: "获得2025年浙江大学争创优秀博士学位论文项目资助<strong>（全院1名）</strong>",
                en: "Awarded the 2025 Zhejiang University Funding for Outstanding Doctoral Dissertation Initiative"
            }
        },
        {
            date: "2025.01",
            text: {
                zh: "入选浙江大学博士生“求是新星计划”培养项目<strong>（全院3名）</strong>",
                en: "Selected for Zhejiang University's doctoral development program for promising PhD students (Qiushi Xinxing)"
            }
        }
    ],

    publications: [
        {
            year: 2026,
            title: "Many hands make light work? Individual and collaborative interaction with a GenAI-powered multi-agent system: Effects on learning performance and critical thinking",
            url: "https://doi.org/10.1111/bjet.70089",
            authors: "<strong>Chu, X.</strong>, Dai, H., &amp; Zhai, X.*",
            venue: "<em>British Journal of Educational Technology</em>, 1–25.",
            badges: [
                { text: "SSCI", type: "ssci" }, { text: "JCR Q1", type: "q1" },
                { text: "IF 13", type: "if" },
                { text: "中科院一区TOP", type: "ranking" }
            ],
            pdf: "files/papers/SSCI_2026_BJET.pdf"
        },
        {
            year: 2026,
            title: "Unlocking critical thinking awareness via social presence and trust: A serial mediation and ordered network analysis of human-GenAI collaboration",
            url: "https://doi.org/10.1080/01443410.2026.2717335",
            authors: "<strong>Chu, X.</strong>, &amp; Dai, H.",
            venue: "<em>Educational Psychology</em>, 1&ndash;21.",
            badges: [
                { text: "SSCI", type: "ssci" }, { text: "JCR Q1", type: "q1" },
                { text: "中科院二区", type: "ranking" }
            ],
            pdf: "files/papers/SSCI_2026_EDUPSY.pdf"
        },
        {
            year: 2026,
            title: "From Motivation to AI Ethical Literacy in Elementary Science Education: The Roles of Critical Thinking and Cognitive Load",
            url: "https://doi.org/10.1007/s10956-026-10376-8",
            authors: "<strong>Chu, X.*</strong>",
            venue: "<em>Journal of Science Education and Technology</em>.",
            badges: [
                { text: "SSCI", type: "ssci" }, { text: "JCR Q1", type: "q1" },
                { text: "中科院二区", type: "ranking" }
            ],
            pdf: "files/papers/SSCI_2026_JOST.pdf"
        },
        {
            year: 2026,
            title: {
                zh: "多智能体支持有效人机协同学习的路径及循证研究——基于脑电分析及LDA文本挖掘的证据",
                en: "Pathways and evidence-based research on effective human-AI collaborative learning supported by multi-agent systems: Evidence from EEG analysis and LDA text mining"
            },
            authors: {
                zh: "<strong>楚肖燕</strong>, 李平, 李媛, 李世炜, 翟雪松.",
                en: "<strong>Chu, X.</strong>, Li, P., Li, Y., Li, S., &amp; Zhai, X."
            },
            venue: {
                zh: "<em>现代教育技术</em>, 36(8), 75–85.",
                en: "<em>Modern Educational Technology</em>, 36(8), 75–85."
            },
            badges: [{ text: "CSSCI", type: "cssci" }],
            pdf: "files/papers/CSSCI_2026_morden_educational_technology.pdf"
        },
        {
            year: 2025,
            title: "More ICT, More Creativity? A fsQCA study on configurational pathways to students' creative thinking in PISA 2022",
            url: "https://doi.org/10.1016/j.ijer.2025.102802",
            authors: "<strong>Chu, X.*</strong>",
            venue: "<em>International Journal of Educational Research</em>, 134, 102802.",
            badges: [
                { text: "SSCI", type: "ssci" }, { text: "JCR Q1", type: "q1" },
                { text: "新锐二区TOP", type: "ranking" }
            ],
            pdf: "files/papers/SSCI_2025_IJER.pdf"
        },
        {
            year: 2025,
            title: "Enhancing the flipped classroom model with generative AI and Metaverse technologies: Insights from lag sequential and epistemic network analysis",
            url: "https://doi.org/10.1007/s11423-025-10457-2",
            authors: "<strong>Chu, X.</strong>, Wang, M., Spector, J. M., Chen, N. S., Chai, C. S., Hwang, G. J., &amp; Zhai, X.*",
            venue: "<em>Educational Technology Research and Development</em>, 1–19.",
            badges: [
                { text: "SSCI", type: "ssci" }, { text: "JCR Q1", type: "q1" },
                { text: "新锐一区TOP", type: "ranking" }
            ],
            pdf: "files/papers/SSCI_2025_ETRD.pdf",
            note: {
                zh: "研究实践成果被《中国教育报》2025年2月刊报道",
                en: "Research practice featured in China Education Daily (Feb 2025)"
            }
        },
        {
            year: 2025,
            title: "Interacting with a humanized dual-LLM agent: An exploratory study of individual and collaborative modes in language proficiency and critical thinking awareness",
            url: "https://www.tandfonline.com/doi/abs/10.1080/10494820.2025.2601294",
            authors: "<strong>Chu, X.</strong>, &amp; Li, Y.",
            venue: "<em>Interactive Learning Environments</em>, 1–21.",
            badges: [
                { text: "SSCI", type: "ssci" }, { text: "JCR Q1", type: "q1" },
                { text: "新锐二区", type: "ranking" },
                { text: "Google Scholar EdTech Top3 Journal", type: "hot" }
            ],
            pdf: "files/papers/SSCI_2025_ILE.pdf"
        },
        {
            year: 2024,
            title: {
                zh: "世界一流高校探索生成式人工智能应用规范的经验及对我国的启示——基于LDA主题模型分析的文本挖掘",
                en: "Experience of world-class universities in exploring generative AI application norms and implications for China: A text mining based on LDA topic model analysis"
            },
            url: "files/papers/CSSCI_2024_modern_distance_education.pdf",
            authors: {
                zh: "<strong>楚肖燕</strong>, 沈书生, 王敏娟, 等.",
                en: "<strong>Chu, X.</strong>, Shen, S., Wang, M., et al."
            },
            venue: {
                zh: "<em>现代远距离教育</em>, (3), 38&ndash;47.",
                en: "<em>Modern Distance Education</em>, (3), 38&ndash;47."
            },
            badges: [
                { text: "CSSCI", type: "cssci" },
                { text: { zh: "知网学术精要高下载论文", en: "High-download paper on CNKI" }, type: "hot" },
                { text: { zh: "知网高影响力文章", en: "CNKI High-Impact Paper" }, type: "hot" }
            ],
            pdf: "files/papers/CSSCI_2024_modern_distance_education.pdf"
        },
        {
            year: 2025,
            extra: true,
            title: {
                zh: "技术加速时代新质人才培养的主体性危机诊断与纾解",
                en: "Diagnosing and resolving the subjectivity crisis in cultivating innovative talents in the era of technological acceleration"
            },
            authors: {
                zh: "<strong>楚肖燕</strong>.",
                en: "<strong>Chu, X.</strong>"
            },
            venue: {
                zh: "<em>教学与管理</em>, (5), 8&ndash;13.",
                en: "<em>Teaching and Management</em>, (5), 8&ndash;13."
            },
            badges: [{ text: { zh: "北大核心", en: "PKU Core Journal" }, type: "cn" }]
        },
        {
            year: 2024,
            extra: true,
            title: "A systematic review of Stimulated Recall (SR) in educational research from 2012 to 2022",
            url: "https://www.nature.com/articles/s41599-024-02987-6",
            authors: "Zhai, X., <strong>Chu, X.*</strong>, Wang, M., Tsai, C. C., Liang, J. C., &amp; Spector, J. M.",
            venue: "<em>Humanities &amp; Social Sciences Communications</em>, 11(1), 1&ndash;14.",
            badges: [
                { text: "Nature人文社科子刊", type: "hot" },
                { text: "A&amp;HCI", type: "cas" }, { text: "SSCI", type: "ssci" }, { text: "JCR Q1", type: "q1" },
                { text: "中科院一区", type: "ranking" }
            ],
            note: {
                zh: "共同第一作者，通讯作者",
                en: "Co-first author, Corresponding author"
            }
        },
        {
            year: 2023,
            extra: true,
            title: "Can Edu-Metaverse Reshape Virtual Teaching Community (VTC) to Promote Educational Equity? An Exploratory Study",
            url: "https://doi.org/10.1109/TLT.2023.3276876",
            authors: "Zhai, X., <strong>Chu, X.*</strong>, Chen, M., Shen, J., &amp; Lou, F.",
            venue: "<em>IEEE Transactions on Learning Technologies</em>, 16(6), 1130&ndash;1140.",
            badges: [
                { text: "SSCI", type: "ssci" }, { text: "JCR Q1", type: "q1" },
                { text: "新锐一区TOP", type: "ranking" }
            ],
            note: {
                zh: "共同第一作者，通讯作者 &middot; 获浙江大学人文社科优秀成果一等奖",
                en: "Co-first author, Corresponding author &middot; ZJU Humanities &amp; Social Sciences Award 1st Prize"
            }
        },
        {
            year: 2022,
            extra: true,
            title: "Exploring the effect of virtual reality with haptics on educational research: A meta-analysis from 2010 to 2020",
            url: "https://ieeexplore.ieee.org/abstract/document/9815893",
            authors: "Zhai, X., Sun, Y., Wang, M., Asmi, F., Cai, W., &amp; <strong>Chu, X.*</strong>",
            venue: "<em>Proceedings of 2022 8th iLRN Conference</em> (pp. 1&ndash;7). IEEE.",
            badges: [
                { text: "EI", type: "cas" },
                { text: { zh: "通讯作者", en: "Corresponding author" }, type: "cn" }
            ]
        },
        {
            year: 2022,
            extra: true,
            title: "The Effect of Multi-mode Stimuli of Feedforward and Eye Tracking on Metacognition",
            url: "https://www.jstor.org/stable/48647042",
            authors: "Zhai, X., <strong>Chu, X.</strong>, Meng, N., Wang, M., Spector, M., Tsai, C. C., &amp; Liu, H.",
            venue: "<em>Educational Technology &amp; Society</em>, 25(1), 213&ndash;227.",
            badges: [{ text: "SSCI", type: "ssci" }, { text: "JCR Q1", type: "q1" }]
        },
        {
            year: 2021,
            extra: true,
            title: "A Review of Artificial Intelligence (AI) in Education from 2010 to 2020",
            url: "https://www.hindawi.com/journals/complexity/2021/8812542/",
            authors: "Zhai, X., <strong>Chu, X.</strong>, Chai, C. S., Jong, M. S. Y., Istenic, A., Spector, M., &amp; Li, Y.",
            venue: "<em>Complexity</em>, 2021.",
            badges: [
                { text: "SCI", type: "cas" }, { text: "JCR Q2", type: "q2" },
                { text: { zh: "ESI全球前1%高被引", en: "ESI Highly Cited (Top 1%)" }, type: "esi" }
            ]
        }
    ],

    skills: [
        {
            title: { zh: "统计建模与实验分析", en: "Statistical Modeling &amp; Experimental Analysis" },
            desc: {
                zh: "准实验设计 · RM-ANOVA / ANCOVA · PLS-SEM · fsQCA · 元分析 · 系统性文献综述",
                en: "Quasi-experimental design · RM-ANOVA / ANCOVA · PLS-SEM · fsQCA · Meta-analysis · Systematic literature review"
            }
        },
        {
            title: { zh: "序列与网络分析", en: "Sequence &amp; Network Analysis" },
            desc: {
                zh: "滞后序列分析 (LSA) · 认知网络分析 (ENA) · 有序网络分析 (ONA) · 隐马尔可夫模型 (HMM)",
                en: "Lag Sequential Analysis (LSA) · Epistemic Network Analysis (ENA) · Ordered Network Analysis (ONA) · Hidden Markov Model (HMM)"
            }
        },
        {
            title: { zh: "多模态与智能分析", en: "Multimodal &amp; Intelligent Analysis" },
            desc: {
                zh: "基于 Python 的脑电分析 · 机器学习",
                en: "Python-based EEG analysis · Machine learning"
            }
        },
        {
            title: { zh: "编程与工具", en: "Programming &amp; Tools" },
            desc: "Python · C# · C · Unity 3D · SPSS · R · SmartPLS · NVivo · Origin"
        }
    ],

    honors: [
        {
            group: { zh: "国家级", en: "National" },
            items: [
                { date: "2023.05", text: { zh: "国家留学基金委公派留学奖学金", en: "China Scholarship Council Government Scholarship" } },
                { date: "2022.10", text: { zh: "研究生国家奖学金", en: "National Scholarship for Graduate Students" } },
                { date: "2019.10", text: { zh: "本科生国家奖学金", en: "National Scholarship for Undergraduates" } }
            ]
        },
        {
            group: { zh: "省级", en: "Provincial" },
            items: [
                { date: "2021.06", text: { zh: "江苏省优秀毕业生", en: "Outstanding Graduate of Jiangsu Province" } },
                { date: "2020.12", text: { zh: "江苏省师范生教学基本功大赛一等奖", en: "1st Prize, Jiangsu Provincial Teaching Skills Competition for Normal Students" } },
                { date: "2020.05", text: { zh: "江苏省三好学生", en: "Outstanding Student of Jiangsu Province" } },
                { date: "2018.06", text: { zh: "江苏高校学生境外学习政府奖学金", en: "Jiangsu Government Scholarship for Overseas Study" } }
            ]
        },
        {
            group: { zh: "校级", en: "University" },
            items: [
                { date: "2025.11", text: { zh: "浙江大学五好研究生 · 优秀研究生（4次）· 优秀研究生干部（2次）", en: "ZJU Five-Good Graduate Student · Outstanding Graduate Student (×4) · Outstanding Graduate Student Leader (×2)" } },
                { date: "2024.11", text: { zh: "曼彻斯特大学优秀毕业生（Distinction）", en: "Distinction, University of Manchester" } },
                { date: "2024.11", text: { zh: "曼彻斯特大学院长成就奖（Dean's Award for Achievement）", en: "Dean's Award for Achievement, University of Manchester" } },
                { date: "2024.06", text: { zh: "曼彻斯特大学海外交流奖学金", en: "University of Manchester Overseas Exchange Scholarship" } },
                { date: "2024.01", text: { zh: "浙江大学第九届学生人文社会科学研究优秀成果一等奖（<strong>全院1名</strong>）", en: "1st Prize, ZJU 9th Humanities &amp; Social Sciences Research Awards (<strong>1st in School</strong>)" } },
                { date: "2021.05", text: { zh: "南京师范大学大学生年度人物（<strong>全校Top 1‰</strong>）· 毕业生之星", en: "NNU Student of the Year (<strong>Top 1‰ campus-wide</strong>) · Outstanding Graduate" } },
                { date: "2020.11", text: { zh: "南京师范大学优秀学生奖学金一等奖（5次）", en: "NNU 1st-Class Outstanding Student Scholarship (×5)" } }
            ]
        }
    ],

    service: [
        {
            label: { zh: "编委", en: "Editorial Board" },
            content: "IEEE Transactions on Learning Technologies (Junior Associate Editor, Guest Editor)"
        },
        {
            label: { zh: "审稿人（10余本SSCI/SCI Q1期刊）", en: "Reviewer (10+ SSCI/SCI Q1 Journals)" },
            breakLine: true,
            content: {
                zh: "Artificial Intelligence Review · Humanities &amp; Social Sciences Communications · IEEE Transactions on Learning Technologies · Educational Technology &amp; Society · Teaching and Teacher Education · Interactive Learning Environments · Knowledge Management &amp; E-Learning · Complex &amp; Intelligent Systems · 等",
                en: "Artificial Intelligence Review · Humanities &amp; Social Sciences Communications · IEEE Transactions on Learning Technologies · Educational Technology &amp; Society · Teaching and Teacher Education · Interactive Learning Environments · Knowledge Management &amp; E-Learning · Complex &amp; Intelligent Systems · and others"
            }
        },
        {
            label: { zh: "会议", en: "Conference" },
            content: "IEEE iLRN 2023 PC Member · IEEE TALE 2021 Reviewer"
        }
    ],

    institutions: [
        {
            group: { zh: "当前机构", en: "Current" },
            isCurrent: true,
            items: [{ zh: "南京大学", en: "Nanjing University" }]
        },
        {
            group: { zh: "海外", en: "International" },
            items: [
                { zh: "剑桥大学", en: "University of Cambridge" },
                { zh: "曼彻斯特大学", en: "University of Manchester" },
                { zh: "伦敦大学学院", en: "University College London" },
                { zh: "佛罗里达湾岸大学", en: "Florida Gulf Coast University" }
            ]
        },
        {
            group: { zh: "国内与港澳", en: "Mainland China &amp; Hong Kong" },
            items: [
                { zh: "浙江大学", en: "Zhejiang University" },
                { zh: "香港中文大学", en: "The Chinese University of Hong Kong" },
                { zh: "香港教育大学", en: "The Education University of Hong Kong" },
                { zh: "北京大学", en: "Peking University" },
                { zh: "上海交通大学", en: "Shanghai Jiao Tong University" },
                { zh: "北京师范大学", en: "Beijing Normal University" },
                { zh: "南京师范大学", en: "Nanjing Normal University" }
            ]
        },
        {
            group: { zh: "机构与企业", en: "Organizations &amp; Industry" },
            items: [
                { zh: "联合国教科文高等教育创新中心", en: "UNESCO-ICHEI" },
                { zh: "科大讯飞", en: "iFLYTEK" }
            ]
        }
    ]
};
