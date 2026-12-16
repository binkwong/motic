/* Motic 软件下载中心 · 数据文件
   由 admin.html 生成。部署时请与 index.html 一起上传。
   提示：网盘链接填写在 files[].url，提取码填写在 files[].code。
*/

const SITE = {
  "demoNotice": false,
  "loginEnabled": true,
  "mainTitle": "Motic 技术支持中心",
  "topNote": "Motic技术支持中心,守护清晰显微视界",
  "footerText": "© 2026 Motic 技术支持中心"
};

const CATALOG = [
  {
    "id": "interactive",
    "name": "互动软件",
    "children": [
      {
        "id": "interactive-windows",
        "name": "Windows 版本",
        "desc": "MoticNet4.0是一款专业的显微镜实验教学应用软件，通过软件实现师生多媒体教学互动。MoticNet 4.0软件包括教师端，学生端, 其主要功能为教学示范、网络用户数字实验实时互动教学。",
        "folder": "",
        "versions": [
          {
            "version": "v4.0.2.155",
            "date": "2026-10-29",
            "notes": [
              "1、修复微观图像通道偶发的闪退问题",
              "2、优化软件关闭速度"
            ],
            "files": [
              {
                "label": "Windows 安装包（网盘下载）",
                "url": "https://www.kdocs.cn/l/ckAdDm6WrpW0",
                "code": ""
              }
            ]
          }
        ]
      },
      {
        "id": "interactive-linux",
        "name": "Linux 版本",
        "desc": "MoticNet4.0是一款专业的显微镜实验教学应用软件，通过软件实现师生多媒体教学互动。MoticNet 4.0软件包括教师端，学生端, 其主要功能为教学示范、网络用户数字实验实时互动教学。",
        "folder": "",
        "versions": [
          {
            "version": "v4.0.0.007",
            "date": "2025-10-29",
            "notes": [
              "Motic互动软件首次适配Linxu，支持UOS,银河麒麟等国产操作系统"
            ],
            "files": [
              {
                "label": "Linux 安装包（网盘下载）",
                "url": "https://www.kdocs.cn/l/cmMVZffciA3p",
                "code": ""
              }
            ]
          }
        ]
      }
    ],
    "desc": "MoticNet4.0是一款专业的显微镜实验教学应用软件，通过软件实现师生多媒体教学互动。MoticNet 4.0软件包括教师端，学生端, 其主要功能为教学示范、网络用户数字实验实时互动教学。"
  },
  {
    "id": "analysis",
    "name": "Analysis 系列软件",
    "children": [
      {
        "id": "analysis-bio",
        "name": "Analysis BIO",
        "desc": "Analysis BIO 软件下载与更新记录。",
        "folder": "",
        "versions": [
          {
            "version": "v3.1.1.183",
            "date": "2026-07-07",
            "notes": [
              "(1)修改软件拍照流程，符合用户操作设备习惯，将常用功能直接放在主界面方便操作。",
              "(2)拍照分简单拍照(右上方拍照按钮)与多维度组合拍照(拍照模式中的\"开始运行“）",
              "(3)根据实际可选择配置的多通道，去除不必要的多余通道。",
              "(4)增加多点，多区域拼接拍照，可与多通道，EDF，时间序列等进行组合进行多维度拍照",
              "(5)多区域拼接增加按方阵(MxN视野数）,范围(mxn实际样品尺寸)，起点/终点坐标等3中模式添加区域",
              "(6)增加动态调节灰度直方图方便用户可视化调整图像的背景与亮度。",
              "(7)连接电动PX，软件界面增加观察模式，方便直接操作设备定位样品",
              "(8)荧光光源只在必要时打开（拍照瞬间或强制Live观察)。以保护荧光样品",
              "(9)载物台高级模式，增加模型点，增加数值切片拼接等功能。",
              "(10)优化拼接过程，自动消除光照不均对拼接的影响。"
            ],
            "files": [
              {
                "label": "Analysis BIO 安装包（网盘下载）",
                "url": "https://www.kdocs.cn/l/coyDYOwpoAXB",
                "code": ""
              }
            ]
          }
        ]
      },
      {
        "id": "analysis-pro",
        "name": "Analysis Pro",
        "desc": "Analysis Pro 软件下载与更新记录。",
        "folder": "",
        "versions": [
          {
            "version": "v3.1.1.185",
            "date": "2026-10-16",
            "notes": [
              "1）拼接算法升级:采用更新的 2D 拼接算法(注:3D 拼接与 Maex 仍沿用旧算法)。",
              "2）拼接质量优化:修复部分小区域拼接错误的问题,提升拼接准确率。",
              "3）拼接区域超限提示:当拼接区域过大时,给出明确提示,避免误操作。",
              "4）常用颜色快捷选择:提供一组常用颜色块供直接点选。",
              "5）十六进制颜色值支持:可查看、复制并手动修改 16 进制颜色值,便于精细化配色。",
              "6）自动休眠熄灯:软件静置一段时间(可通过配置项 / 平台偏好设置启用)后自动关闭灯光;当鼠标移动、键盘或 PAD 有输入时自动恢复灯光。(注:PAD 仅照明开关按钮可唤醒，仅 EasyZoom 5P 支持)",
              "7）手动操作唤醒休眠:在手动物镜、手动变倍体操作时可唤醒休眠状态。(仅 EasyZoom 5P 支持)",
              "8）触发容错机制:硬件触发出错时,自动切换为软触发模式并重试,提升采集稳定性。",
              "9）存图流程优化:优化\"选择保存路径\"的拍照存图过程,避免选取网络共享文件夹时造成界面卡顿。",
              "10）显示流畅度优化:自动曝光过程中暂停界面曝光值实时刷新,减少对显示流畅度的影响。"
            ],
            "files": [
              {
                "label": "Analysis Pro 安装包（网盘下载）",
                "url": "https://www.kdocs.cn/l/cbiYTiZlgDH2",
                "code": ""
              }
            ]
          },
          {
            "version": "v3.1.1.183",
            "date": "2026-02-12",
            "notes": [
              "1）支持EasyZoom6新的电动物镜",
              "2）增加2点圆直径/半径测量",
              "3）测量类型名称改为实际测量项名称，以便区分",
              "4）标签页，增加关闭按钮，双击重命名，右键增加保存，另存为",
              "5）增加多图标签，多图测量导出(需要平台偏好中开启标签页）",
              "6）关闭标签页，保存测量内容到图片（第一次需要平台偏好中配置选择）",
              "7）平台偏好中配置增加是否启用标签页以兼容旧模式(默认开启）",
              "8）辅助线，增加中心线",
              "9）拼接过程显示大概的剩余时间",
              "10）增加3D体积/面积测量增加深度测量，并可导出报告",
              "11）3D剖线默认1:1显示",
              "12）增加体积/面积下剖线两点高测量",
              "13）体积/面积的2D图像去除掩模",
              "14）粗糙度测量截图中显示Ra/Rz的测量结果",
              "15）3D增加圆形截取",
              "16）3D坐标轴线宽，字体，颜色可调",
              "17）3D对比功能",
              "18）导出定制医院报告（菜单-->导出-->导出到Word)",
              "19）校准表增加密码0000",
              "20）键盘增加拍照快捷键“SHIFT+空格”",
              "21）图库右键可增加文件夹，增加右键刷新",
              "22）EZ6电动变倍默认改为5档",
              "23）增加最小化按钮",
              "24）增加不插软件狗时手动基础款",
              "25）透射光源可通过配置不同物镜最大亮度（Analyisis.ini--->[TransLight]定义，需要硬件固件支持)",
              "26）一键合成的层数，配置可进行修改"
            ],
            "files": [
              {
                "label": "Analysis Pro 安装包（网盘下载）",
                "url": "https://www.kdocs.cn/l/cnuz3CZpxG07",
                "code": ""
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "general",
    "name": "通用软件",
    "children": [
      {
        "id": "plus-31",
        "name": "Plus 3.1",
        "desc": "Motic Images Plus 3.1是麦克奥迪自主研发的跨平台、多语言高级图像处理软件，支持Windows、MacOS、Linux 等操作系统。除包含基本的捕捉和测量功能外，还包括准确的自动计数及统计导出功能，省力的区域处理能力与强大的打印报告功能等。",
        "folder": "",
        "versions": [
          {
            "version": "v3.1.1.153",
            "date": "2026-09-27",
            "notes": [
              "无"
            ],
            "files": [
              {
                "label": "Plus 3.1 安装包（网盘下载）",
                "url": "https://www.kdocs.cn/l/cloKPMSibSlx",
                "code": ""
              }
            ]
          }
        ]
      },
      {
        "id": "plus-20",
        "name": "Plus 2.0",
        "desc": "Motic Images Plus 2.0是麦克奥迪自主研发的多语言高级图像处理软件，除包含基本的捕捉和测量功能外，还包括准确的自动计数及统计导出功能，省力的区域处理能力与强大的打印报告功能等。",
        "folder": "",
        "versions": [
          {
            "version": "v2.0",
            "date": "2025-11-30",
            "notes": [
              "最终版Plus2.0，本软件已停止更新"
            ],
            "files": [
              {
                "label": "Plus 2.0 安装包（网盘下载）",
                "url": "https://www.kdocs.cn/l/cr2nih4tGCI6",
                "code": ""
              }
            ]
          }
        ]
      }
    ],
    "desc": "本页面罗列Motic通用的图像处理软件。"
  },
  {
    "id": "digital",
    "name": "数字切片系列软件",
    "children": [
      {
        "id": "dse",
        "name": "DSE 软件",
        "desc": "数字切片网络浏览系统,，是基于Motic自主研发的数字切片扫描系统,把传统切片扫描成数字切片后，利用此系统,建立数字切片网络应用平台,采取B/S结构，学生或老师等，无需安装任何软件,通过校园网/Internet等，即可随时随地进行数字切片的浏览，方便教学、学习，培养学生的自我训练能力，提高教学效率和水平。",
        "folder": "",
        "versions": [
          {
            "version": "v1.0.5.2",
            "date": "2022-06-27",
            "notes": [
              "无"
            ],
            "files": [
              {
                "label": "DSE 安装包（网盘下载）",
                "url": "https://www.kdocs.cn/l/csZMQow9trFM",
                "code": ""
              }
            ]
          }
        ]
      },
      {
        "id": "dsa",
        "name": "DSA 软件",
        "desc": "麦克奥迪数字切片助理系统(以下简称Motic DSAssistant 1.0)是麦克奥迪自主研发的一个浏览分析数字切片的工具。",
        "folder": "",
        "versions": [
          {
            "version": "v1.0.8.18",
            "date": "2023-02-01",
            "notes": [
              "无"
            ],
            "files": [
              {
                "label": "网盘下载",
                "url": "https://www.kdocs.cn/l/cfVVFsGZYqRC",
                "code": ""
              }
            ]
          }
        ]
      }
    ],
    "desc": ""
  },
  {
    "id": "firmware",
    "name": "X 相机固件",
    "children": [
      {
        "id": "x5",
        "name": "X5 固件",
        "children": [
          {
            "id": "x5-general",
            "name": "通用版",
            "desc": "Motic X5 相机固件（通用版）下载与更新记录。\n请注意！！！\n下载的文件为zip格式，例如moticamx5.zip，需解压后才可以使用，解压后的文件是以tar.gz为后缀名的，例如：moticamx5_update_2024_08_29_H265.tar.gz",
            "folder": "",
            "versions": [
              {
                "version": "v4.0.0.1",
                "date": "2024-08-29",
                "notes": [
                  "1、更新编码格式为h265"
                ],
                "files": [
                  {
                    "label": "X5 通用版固件（网盘下载）",
                    "url": "https://www.kdocs.cn/l/cqPVianSIzex",
                    "code": ""
                  }
                ]
              }
            ]
          },
          {
            "id": "x5-interactive",
            "name": "互动版",
            "desc": "Motic X5 相机固件（互动版）下载与更新记录。\n请注意！！！\n下载的文件为zip格式，例如moticamx5.zip，需解压后才可以使用，解压后的文件是以tar.gz为后缀名的，例如：moticamx5_update_2024_08_29_H265.tar.gz",
            "folder": "",
            "versions": [
              {
                "version": "v4.0.0.1",
                "date": "2025-04-11",
                "notes": [
                  "1、优化相机连接稳定性；",
                  "2、修复帧率自动跳30帧的bug"
                ],
                "files": [
                  {
                    "label": "X5 互动版固件（网盘下载）",
                    "url": "https://www.kdocs.cn/l/ckHbXQkUMts3",
                    "code": ""
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "x6",
        "name": "X6 固件",
        "children": [
          {
            "id": "x6-general",
            "name": "通用版",
            "desc": "Motic X6 相机固件（通用版）下载与更新记录。\n请注意！！！\n下载的文件为zip格式，例如MoticamX6_4.0.1.6.zip，需解压后才可以使用，解压后的文件是以tar.gz为后缀名的，例如：MoticamX6_4.0.1.6_30FPS_2026_09_20.tar.gz",
            "folder": "",
            "versions": [
              {
                "version": "v4.0.1.6",
                "date": "2026-09-20",
                "notes": [
                  "Moticam X6",
                  "1.调节白平衡参数.适配双色温Z系列双色温机型",
                  "2.新增IOT相关功能参数传输（光源亮度、色温、休眠ECO）",
                  "3.增加识别不同的机型型号传输",
                  "4.网页设置增加固定密码：Motic456",
                  "5.增加SSE连接心跳包(配合APP修改，支持掉线重连接）",
                  "6.增加设备id识别,用于判断是否为IOT显微镜",
                  "7.增加复位功能，解决有时X6 SSID无法列出问题",
                  "8.修复时间同步，编号设置，短消息设置无效的问题"
                ],
                "files": [
                  {
                    "label": "X6 通用版固件（网盘下载）",
                    "url": "https://www.kdocs.cn/l/cfT00lnYouEf",
                    "code": ""
                  }
                ]
              }
            ]
          },
          {
            "id": "x6-interactive",
            "name": "互动版",
            "desc": "Motic X6 相机固件（互动版）下载与更新记录。",
            "folder": "",
            "versions": [
              {
                "version": "v4.0.1.5",
                "date": "2026-04-08",
                "notes": [
                  "1、修复偶发的复位问题；",
                  "2、强制锁定帧率10帧"
                ],
                "files": [
                  {
                    "label": "X6 互动版固件（网盘下载）",
                    "url": "https://www.kdocs.cn/l/cvdsoWme0t5P",
                    "code": ""
                  }
                ]
              }
            ]
          }
        ]
      }
    ],
    "desc": ""
  },
  {
    "id": "docs-mxikuyq3pdw8",
    "name": "常用工具说明文档",
    "type": "docs",
    "desc": "售后常用工具的说明文档。",
    "children": [
      {
        "id": "doc-mxikv81n4ufb",
        "name": "互动工具箱3.0 简易使用操作手册",
        "url": "doc/toolbox.html",
        "desc": "互动工具箱3.0支持网络互动的桌号班级设置，X系列相机的批量设置与修复，可以大大提高工程师在日常互动安装、维护过程中的效率。"
      },
      {
        "id": "doc-moticnet-40",
        "name": "MoticNet 4.0 简易使用操作手册",
        "url": "doc/moticnet-40.html",
        "desc": "网络数码互动实验系统操作指南，涵盖教师端课堂管控、师生互动、图像采集分析，以及学生端 App 的使用。"
      },
      {
        "id": "doc-images-plus-31",
        "name": "Motic Images Plus 3.1 简易使用操作手册",
        "url": "doc/images-plus-31.html",
        "desc": "合并 Images Plus 3.1 与动态成像模块两份手册，涵盖画质调节、拍照录像、图像处理、测量计数与校准标定。"
      },
      {
        "id": "doc-analysis-pro",
        "name": "Motic Analysis Pro 简易使用操作手册",
        "url": "doc/analysis-pro.html",
        "desc": "从图像采集、景深合成、图像拼接到 2D/3D 测量、自动计数与数据导出，按使用流程重新编排的完整说明书。"
      },
      {
        "id": "doc-analysis-bio",
        "name": "Motic Analysis BIO 简易使用操作手册",
        "url": "doc/analysis-bio.html",
        "desc": "图像采集、EDF 与拼接、校准测量、自动计数、显微镜控制及荧光拍图，按使用流程精简编排的操作指南。"
      },
      {
        "id": "doc-gateway-setup",
        "name": "网关初始化设置新手手册",
        "url": "doc/gateway-setup.html",
        "desc": "从网关出厂设置到可正常上网的完整图文指南，涵盖设备接线、登录改密、修改内网 IP 与 DHCP、刷新网卡、AP 上线与无线参数配置。"
      }
    ]
  }
];
