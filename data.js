/* Motic 软件下载中心 · 数据文件
   由 admin.html 管理页生成/维护；部署时与 index.html 一起上传。
*/

/* ==========================================================================
   1. 站点设置
   ========================================================================== */
const SITE = {
  demoNotice: true   // 示例内容替换完成后，把这行改成 false 即可隐藏顶部提示
};

/* ==========================================================================
   2. 目录与下载数据（主要编辑区域）
      - children 表示下级目录；带 versions 的节点就是下载说明页
      - files[].url  填网盘链接；留空则按钮显示“链接待填写”
      - files[].code 填提取码；留空则不显示
      - versions 按新 → 旧排列，第一条自动标记“最新版本”
   ========================================================================== */
const CATALOG = [
  {
    id: "interactive", name: "互动软件", children: [
      {
        id: "interactive-windows", name: "Windows 版本",
        desc: "Motic 互动软件 Windows 版本下载与更新记录。",
        folder: "",
        versions: [
          {
            version: "v1.2.0", date: "2026-12-05",
            notes: ["【示例日志】请在此填写本次版本的新增功能", "【示例日志】修复已知问题，优化软件稳定性"],
            files: [{ label: "Windows 安装包（网盘下载）", url: "", code: "" }]
          },
          {
            version: "v1.1.0", date: "2026-10-18",
            notes: ["【示例日志】历史版本更新说明"],
            files: [{ label: "Windows 安装包（网盘下载）", url: "", code: "" }]
          }
        ]
      },
      {
        id: "interactive-linux", name: "Linux 版本",
        desc: "Motic 互动软件 Linux 版本下载与更新记录。",
        folder: "",
        versions: [
          {
            version: "v1.2.0", date: "2026-12-05",
            notes: ["【示例日志】请在此填写本次版本的新增功能", "【示例日志】适配 Linux 系统环境"],
            files: [{ label: "Linux 安装包（网盘下载）", url: "", code: "" }]
          },
          {
            version: "v1.1.0", date: "2026-10-18",
            notes: ["【示例日志】历史版本更新说明"],
            files: [{ label: "Linux 安装包（网盘下载）", url: "", code: "" }]
          }
        ]
      }
    ]
  },
  {
    id: "analysis", name: "Analysis 系列软件", children: [
      {
        id: "analysis-bio", name: "Analysis BIO",
        desc: "Analysis BIO 软件下载与更新记录。",
        folder: "",
        versions: [
          {
            version: "v3.8.0", date: "2026-11-28",
            notes: ["【示例日志】请在此填写本次版本的新增功能", "【示例日志】优化图像分析与测量体验"],
            files: [{ label: "Analysis BIO 安装包（网盘下载）", url: "", code: "" }]
          },
          {
            version: "v3.7.2", date: "2026-09-12",
            notes: ["【示例日志】历史版本更新说明"],
            files: [{ label: "Analysis BIO 安装包（网盘下载）", url: "", code: "" }]
          }
        ]
      },
      {
        id: "analysis-pro", name: "Analysis Pro",
        desc: "Analysis Pro 软件下载与更新记录。",
        folder: "",
        versions: [
          {
            version: "v3.8.0", date: "2026-11-28",
            notes: ["【示例日志】请在此填写本次版本的新增功能", "【示例日志】提升图像处理性能"],
            files: [{ label: "Analysis Pro 安装包（网盘下载）", url: "", code: "" }]
          },
          {
            version: "v3.7.2", date: "2026-09-12",
            notes: ["【示例日志】历史版本更新说明"],
            files: [{ label: "Analysis Pro 安装包（网盘下载）", url: "", code: "" }]
          }
        ]
      }
    ]
  },
  {
    id: "general", name: "通用软件", children: [
      {
        id: "plus-31", name: "Plus 3.1",
        desc: "Plus 3.1 软件下载与更新记录。",
        folder: "",
        versions: [
          {
            version: "v3.1.6", date: "2026-11-10",
            notes: ["【示例日志】请在此填写本次版本的新增功能", "【示例日志】修复部分环境下的兼容性问题"],
            files: [{ label: "Plus 3.1 安装包（网盘下载）", url: "", code: "" }]
          },
          {
            version: "v3.1.5", date: "2026-08-22",
            notes: ["【示例日志】历史版本更新说明"],
            files: [{ label: "Plus 3.1 安装包（网盘下载）", url: "", code: "" }]
          }
        ]
      },
      {
        id: "plus-20", name: "Plus 2.0",
        desc: "Plus 2.0 软件下载与更新记录。",
        folder: "",
        versions: [
          {
            version: "v2.0.9", date: "2026-10-30",
            notes: ["【示例日志】请在此填写本次版本的新增功能", "【示例日志】优化运行状态提示"],
            files: [{ label: "Plus 2.0 安装包（网盘下载）", url: "", code: "" }]
          },
          {
            version: "v2.0.8", date: "2026-07-16",
            notes: ["【示例日志】历史版本更新说明"],
            files: [{ label: "Plus 2.0 安装包（网盘下载）", url: "", code: "" }]
          }
        ]
      }
    ]
  },
  {
    id: "digital", name: "数字切片系列软件", children: [
      {
        id: "dse", name: "DSE 软件",
        desc: "DSE 数字切片系列软件下载与更新记录。",
        folder: "",
        versions: [
          {
            version: "v2.5.0", date: "2026-12-02",
            notes: ["【示例日志】请在此填写本次版本的新增功能", "【示例日志】优化切片浏览与标注体验"],
            files: [{ label: "DSE 安装包（网盘下载）", url: "", code: "" }]
          },
          {
            version: "v2.4.1", date: "2026-09-05",
            notes: ["【示例日志】历史版本更新说明"],
            files: [{ label: "DSE 安装包（网盘下载）", url: "", code: "" }]
          }
        ]
      },
      {
        id: "dsa", name: "DSA 软件",
        desc: "DSA 数字切片系列软件下载与更新记录。",
        folder: "",
        versions: [
          {
            version: "v2.5.0", date: "2026-12-02",
            notes: ["【示例日志】请在此填写本次版本的新增功能", "【示例日志】提升切片加载速度"],
            files: [{ label: "DSA 安装包（网盘下载）", url: "", code: "" }]
          },
          {
            version: "v2.4.1", date: "2026-09-05",
            notes: ["【示例日志】历史版本更新说明"],
            files: [{ label: "DSA 安装包（网盘下载）", url: "", code: "" }]
          }
        ]
      }
    ]
  },
  {
    id: "firmware", name: "X 相机固件", children: [
      {
        id: "x5", name: "X5 固件", children: [
          {
            id: "x5-general", name: "通用版",
            desc: "Motic X5 相机固件（通用版）下载与更新记录。",
            folder: "",
            versions: [
              {
                version: "v1.0.4", date: "2026-11-20",
                notes: ["【示例日志】请在此填写本次固件的更新内容", "【示例日志】修复已知问题"],
                files: [{ label: "X5 通用版固件（网盘下载）", url: "", code: "" }]
              },
              {
                version: "v1.0.3", date: "2026-08-11",
                notes: ["【示例日志】历史版本更新说明"],
                files: [{ label: "X5 通用版固件（网盘下载）", url: "", code: "" }]
              }
            ]
          },
          {
            id: "x5-interactive", name: "互动版",
            desc: "Motic X5 相机固件（互动版）下载与更新记录。",
            folder: "",
            versions: [
              {
                version: "v1.0.4", date: "2026-11-20",
                notes: ["【示例日志】请在此填写本次固件的更新内容", "【示例日志】优化互动功能表现"],
                files: [{ label: "X5 互动版固件（网盘下载）", url: "", code: "" }]
              },
              {
                version: "v1.0.3", date: "2026-08-11",
                notes: ["【示例日志】历史版本更新说明"],
                files: [{ label: "X5 互动版固件（网盘下载）", url: "", code: "" }]
              }
            ]
          }
        ]
      },
      {
        id: "x6", name: "X6 固件", children: [
          {
            id: "x6-general", name: "通用版",
            desc: "Motic X6 相机固件（通用版）下载与更新记录。",
            folder: "",
            versions: [
              {
                version: "v1.0.4", date: "2026-11-20",
                notes: ["【示例日志】请在此填写本次固件的更新内容", "【示例日志】修复已知问题"],
                files: [{ label: "X6 通用版固件（网盘下载）", url: "", code: "" }]
              },
              {
                version: "v1.0.3", date: "2026-08-11",
                notes: ["【示例日志】历史版本更新说明"],
                files: [{ label: "X6 通用版固件（网盘下载）", url: "", code: "" }]
              }
            ]
          },
          {
            id: "x6-interactive", name: "互动版",
            desc: "Motic X6 相机固件（互动版）下载与更新记录。",
            folder: "",
            versions: [
              {
                version: "v1.0.4", date: "2026-11-20",
                notes: ["【示例日志】请在此填写本次固件的更新内容", "【示例日志】优化互动功能表现"],
                files: [{ label: "X6 互动版固件（网盘下载）", url: "", code: "" }]
              },
              {
                version: "v1.0.3", date: "2026-08-11",
                notes: ["【示例日志】历史版本更新说明"],
                files: [{ label: "X6 互动版固件（网盘下载）", url: "", code: "" }]
              }
            ]
          }
        ]
      }
    ]
  }
];
