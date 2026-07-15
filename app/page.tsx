"use client";

import { useState } from "react";

type Language = "zh" | "en";

const copy = {
  zh: {
    nav: [
      ["产品", "#product"],
      ["运行时", "#runtime"],
      ["实机视频", "#demos"],
      ["场景", "#use-cases"],
      ["路线", "#roadmap"],
    ],
    switchLabel: "EN",
    heroEyebrow: "FIELD EPISODE 001 · GO2 · 本地实机闭环",
    heroTitleTop: "Agent Robotics",
    heroTitleBottom: "Operating System",
    heroText:
      "把自然语言任务、机器人技能、安全门、Episode 日志与回放评测串成一条闭环，让机器人从一次性 Demo 走向可派单、可复盘、可验收的真实交付。",
    heroPrimary: "观看实机闭环",
    heroSecondary: "查看运行时",
    heroProof: ["自然语言派单", "安全边界执行", "可回放任务证据"],
    introKicker: "THE MISSING LAYER",
    introTitle: "意图与运动之间，缺的不是再一个模型。",
    introLead:
      "机器人已经能展示导航、感知与动作，但企业真正购买的是稳定完成任务的能力。Agent Robotics OS 是夹在客户工作流与机器人本体之间的任务级运行时。",
    introBody:
      "它不接管毫秒级控制，而是负责接收任务、选择技能、适配本体、执行安全检查、记录全过程，并把结果变成可解释的任务回执。",
    loopLabel: "从命令到证据",
    loopTitle: "一条完整、可审计的机器人任务链",
    loopText:
      "高层 Agent 负责意图与规划，本地机器人运行时负责确定性执行；每一步都留下状态、失败码和回放证据。",
    steps: [
      ["01", "任务入口", "自然语言、飞书、App 或 API", "LIVE"],
      ["02", "技能规划", "Schema、工具调用、任务分解", "LOCAL"],
      ["03", "机器人适配", "G1 / Go2 / Go2 EDU / ROS2", "READY"],
      ["04", "安全门", "限速、限时、动作白名单、人工升级", "GUARDED"],
      ["05", "Episode 日志", "状态、传感器、操作与失败原因", "REC"],
      ["06", "回放与评测", "指标、验收证据与数据飞轮", "EVAL"],
    ],
    capabilityLabel: "LOCAL CAPABILITIES",
    capabilityTitle: "不是概念图，是已经存在的本地能力",
    capabilities: [
      [
        "01 / AGENT ENTRY",
        "自然语言任务入口",
        "OpenClaw 负责高层意图，DimOS MCP 暴露低频机器人技能。任务从聊天或语音进入，但实时控制始终留在本地。",
        "OpenClaw → MCP → Robot",
      ],
      [
        "02 / MULTI-BODY",
        "多机器人运行时",
        "同一任务协议覆盖 Unitree G1、Go2 与 Go2 EDU；Go2W 适配保持实验状态，能力边界公开可见。",
        "G1 · Go2 · Go2 EDU",
      ],
      [
        "03 / SAFETY",
        "内建安全约束",
        "移动速度、角速度和单次持续时间默认限幅；翻滚、跳跃等动态动作需要显式授权，危险工具不会直接暴露给 Agent。",
        "Bounded by default",
      ],
      [
        "04 / SPATIAL",
        "空间导航与记忆",
        "融合三维建图、目标点记忆、路径规划与自主巡航，让任务从“走一步”升级为“完成一个区域目标”。",
        "Map · Plan · Navigate",
      ],
      [
        "05 / EVIDENCE",
        "Episode 证据闭环",
        "记录观察、动作、安全检查、人工介入与结果，让失败可定位、过程可回放、交付可验收。",
        "Log · Replay · Accept",
      ],
      [
        "06 / SKILL PROTOCOL",
        "可移植技能协议",
        "用版本、输入输出、权限和验证规则描述机器人技能，为技能注册、复用和市场化留下统一接口。",
        "Schema · Version · Verify",
      ],
    ],
    commandLabel: "MISSION CONTROL",
    commandTitle: "一次任务，在同一屏里被看见",
    commandText:
      "任务计划、空间状态、机器人视频、安全门与回执不再散落在五套工具里。运行时将它们组织成一个 Episode。",
    mission: {
      title: "巡检办公区",
      status: "RUNNING",
      plan: ["识别任务与目标点", "规划覆盖路线", "逐区域排查值守", "返回起点并生成回执"],
      log: [
        ["10:54:17", "route", "办公室 → 硬件调试间"],
        ["10:54:33", "safety", "速度限制 0.20 m/s"],
        ["10:55:08", "vision", "识别到人员目标"],
        ["10:55:41", "episode", "进度写入任务日志"],
      ],
    },
    demoLabel: "LOCAL ROBOT VIDEO",
    demoTitle: "同一个真实任务的三个阶段",
    demoText:
      "素材来自本地 Go2 办公区巡检实录，并按 Agent Robotics OS 的任务链拆分：先接收意图，再执行空间任务，最后形成回执。",
    demos: [
      [
        "01",
        "任务下达",
        "飞书语音触发巡检，系统识别目标区域并生成任务计划。",
        "/media/task-intake.mp4",
        "/media/task-intake.jpg",
      ],
      [
        "02",
        "自主巡航",
        "机器人沿地图执行路线，在真实办公区持续更新位置与任务状态。",
        "/media/autonomous-patrol.mp4",
        "/media/autonomous-patrol.jpg",
      ],
      [
        "03",
        "任务回执",
        "完成区域排查后返回，Episode 留下路径、状态与可复查证据。",
        "/media/mission-report.mp4",
        "/media/mission-report.jpg",
      ],
    ],
    proof: [
      ["3", "本地任务阶段"],
      ["G1 / Go2", "现有桥接路径"],
      ["4", "默认安全限幅"],
      ["1 Episode", "统一任务证据"],
    ],
    casesLabel: "DEPLOYMENT WEDGES",
    casesTitle: "从买方已经需要验收的场景切入",
    cases: [
      [
        "01",
        "楼宇 / 园区巡检",
        "固定路线、区域排查、目标确认、任务回执。当前本地视频已经覆盖任务入口、地图、机器人视角和返回闭环。",
        "AVAILABLE NOW",
      ],
      [
        "02",
        "割草机 + 机械臂",
        "识别障碍、规划处置动作、执行安全交互，并用 Episode 数据形成 30 天联合 PoC 的验收指标。",
        "POC PACKAGE",
      ],
      [
        "03",
        "工业机器人二次开发",
        "把厂商 SDK、ROS2 能力与客户任务协议连接起来，减少每个项目从零写集成脚本的重复成本。",
        "ADAPTER FIRST",
      ],
    ],
    roadmapLabel: "ROADMAP",
    roadmapTitle: "公开能力边界，比大而全的承诺更重要",
    roadmap: [
      [
        "NOW",
        "任务入口与实机闭环",
        "Go2 巡检视频、G1/Go2 MCP 桥接、安全限幅、导航与 Episode 证据结构。",
        "LOCAL EVIDENCE",
      ],
      [
        "NEXT",
        "跨本体任务协议",
        "统一技能 Schema、适配更多机器人、批量回放评测，并把失败码接入验收报告。",
        "BUILDING",
      ],
      [
        "HORIZON",
        "部署数据飞轮",
        "让每个付费 PoC 同时产生可复用运行时、评测数据和技能资产，而不是一次性集成。",
        "COMPOUNDING",
      ],
    ],
    footerTitle: "Turn robot demos into deployable work.",
    footerText: "Agent Robotics OS · 面向真实交付的机器人任务操作系统",
    footerCta: "查看 GitHub",
    mediaNote: "本页视频来自本地实机任务记录。",
  },
  en: {
    nav: [
      ["Product", "#product"],
      ["Runtime", "#runtime"],
      ["Field video", "#demos"],
      ["Use cases", "#use-cases"],
      ["Roadmap", "#roadmap"],
    ],
    switchLabel: "中文",
    heroEyebrow: "FIELD EPISODE 001 · GO2 · LOCAL ROBOT LOOP",
    heroTitleTop: "Agent Robotics",
    heroTitleBottom: "Operating System",
    heroText:
      "A task-level runtime connecting natural-language requests, robot skills, safety gates, episode logs and replay evaluation—turning one-off demos into assignable, auditable deployments.",
    heroPrimary: "Watch the field loop",
    heroSecondary: "Explore the runtime",
    heroProof: ["Natural-language tasks", "Safety-bounded execution", "Replay-ready evidence"],
    introKicker: "THE MISSING LAYER",
    introTitle: "The gap between intent and motion is not another model.",
    introLead:
      "Robots can already demonstrate navigation, perception and motion. What buyers need is a dependable way to complete work. Agent Robotics OS is the task runtime between customer workflows and robot bodies.",
    introBody:
      "It does not replace millisecond control loops. It receives tasks, selects skills, adapts robot interfaces, enforces safety, records every step and produces an explainable mission receipt.",
    loopLabel: "FROM COMMAND TO EVIDENCE",
    loopTitle: "One complete, auditable robot task chain",
    loopText:
      "High-level agents handle intent and planning. The local runtime owns deterministic execution. Every step produces state, failure codes and replay evidence.",
    steps: [
      ["01", "Task intake", "Language, Feishu, app or API", "LIVE"],
      ["02", "Skill planning", "Schemas, tools and decomposition", "LOCAL"],
      ["03", "Robot adapter", "G1 / Go2 / Go2 EDU / ROS2", "READY"],
      ["04", "Safety gate", "Limits, allowlists and escalation", "GUARDED"],
      ["05", "Episode logger", "State, sensors, actions and failures", "REC"],
      ["06", "Replay & eval", "Metrics, acceptance and data flywheel", "EVAL"],
    ],
    capabilityLabel: "LOCAL CAPABILITIES",
    capabilityTitle: "Existing local capability, not a conceptual diagram",
    capabilities: [
      [
        "01 / AGENT ENTRY",
        "Natural-language task intake",
        "OpenClaw owns high-level intent while DimOS MCP exposes bounded robot skills. Tasks can begin in chat or voice; real-time control remains local.",
        "OpenClaw → MCP → Robot",
      ],
      [
        "02 / MULTI-BODY",
        "Multi-robot runtime",
        "A shared task protocol covers Unitree G1, Go2 and Go2 EDU. Go2W remains explicitly experimental until its adapter is complete.",
        "G1 · Go2 · Go2 EDU",
      ],
      [
        "03 / SAFETY",
        "Safety by construction",
        "Movement, rotation and duration are bounded by default. Dynamic actions require explicit authorization and unsafe low-level tools stay hidden from agents.",
        "Bounded by default",
      ],
      [
        "04 / SPATIAL",
        "Spatial navigation & memory",
        "3D mapping, named locations, route planning and autonomous patrol turn step-wise control into region-level task execution.",
        "Map · Plan · Navigate",
      ],
      [
        "05 / EVIDENCE",
        "Episode evidence loop",
        "Observations, actions, safety checks, interventions and outcomes are recorded so failures can be diagnosed and deployments can be accepted.",
        "Log · Replay · Accept",
      ],
      [
        "06 / SKILL PROTOCOL",
        "Portable skill protocol",
        "Versioned inputs, outputs, permissions and validation rules create a common interface for registering, reusing and distributing robot skills.",
        "Schema · Version · Verify",
      ],
    ],
    commandLabel: "MISSION CONTROL",
    commandTitle: "See the whole task on one screen",
    commandText:
      "Plans, spatial state, robot video, safety gates and receipts no longer live in five separate tools. The runtime organizes them as one Episode.",
    mission: {
      title: "Inspect the office",
      status: "RUNNING",
      plan: ["Parse task and locations", "Plan coverage route", "Inspect each zone", "Return and generate receipt"],
      log: [
        ["10:54:17", "route", "Office → hardware lab"],
        ["10:54:33", "safety", "Speed limited to 0.20 m/s"],
        ["10:55:08", "vision", "Person target detected"],
        ["10:55:41", "episode", "Progress written to task log"],
      ],
    },
    demoLabel: "LOCAL ROBOT VIDEO",
    demoTitle: "Three stages of one real mission",
    demoText:
      "The footage comes from a local Go2 office-inspection run and is split along the Agent Robotics OS task chain: intake, spatial execution and mission receipt.",
    demos: [
      [
        "01",
        "Task intake",
        "A Feishu voice request starts inspection, resolves target zones and creates a mission plan.",
        "/media/task-intake.mp4",
        "/media/task-intake.jpg",
      ],
      [
        "02",
        "Autonomous patrol",
        "The robot follows the map through a real office while continuously updating location and task state.",
        "/media/autonomous-patrol.mp4",
        "/media/autonomous-patrol.jpg",
      ],
      [
        "03",
        "Mission receipt",
        "After inspection, the robot returns and the Episode retains route, state and reviewable evidence.",
        "/media/mission-report.mp4",
        "/media/mission-report.jpg",
      ],
    ],
    proof: [
      ["3", "local mission stages"],
      ["G1 / Go2", "existing bridge paths"],
      ["4", "default safety limits"],
      ["1 Episode", "unified task evidence"],
    ],
    casesLabel: "DEPLOYMENT WEDGES",
    casesTitle: "Start where buyers already need verification",
    cases: [
      [
        "01",
        "Building / campus inspection",
        "Fixed routes, zone checks, target confirmation and task receipts. Current local video already covers intake, mapping, robot view and return.",
        "AVAILABLE NOW",
      ],
      [
        "02",
        "Mower + arm obstacle handling",
        "Detect obstacles, plan safe handling and turn every Episode into measurable acceptance criteria for a 30-day joint PoC.",
        "POC PACKAGE",
      ],
      [
        "03",
        "Industrial robot secondary development",
        "Connect vendor SDKs and ROS2 capabilities to a customer task protocol instead of rebuilding one-off integration scripts for every project.",
        "ADAPTER FIRST",
      ],
    ],
    roadmapLabel: "ROADMAP",
    roadmapTitle: "Honest capability boundaries beat vague platform promises",
    roadmap: [
      [
        "NOW",
        "Task intake and real-robot loop",
        "Go2 field video, G1/Go2 MCP bridges, safety limits, navigation and the Episode evidence structure.",
        "LOCAL EVIDENCE",
      ],
      [
        "NEXT",
        "Cross-body task protocol",
        "Unify skill schemas, add robot adapters, batch replay evaluation and connect failure codes to acceptance reports.",
        "BUILDING",
      ],
      [
        "HORIZON",
        "Deployment data flywheel",
        "Make every paid PoC produce reusable runtime, evaluation data and skill assets—not throwaway integration work.",
        "COMPOUNDING",
      ],
    ],
    footerTitle: "Turn robot demos into deployable work.",
    footerText: "Agent Robotics OS · Task infrastructure for real robot delivery",
    footerCta: "View on GitHub",
    mediaNote: "All videos on this page come from a local real-robot mission record.",
  },
} as const;

function SectionHeading({
  label,
  title,
  text,
  light = false,
}: {
  label: string;
  title: string;
  text?: string;
  light?: boolean;
}) {
  return (
    <div className={`section-heading${light ? " section-heading--light" : ""}`}>
      <p className="section-label">{label}</p>
      <h2>{title}</h2>
      {text ? <p className="section-description">{text}</p> : null}
    </div>
  );
}

export default function Home() {
  const [language, setLanguage] = useState<Language>("zh");
  const t = copy[language];

  return (
    <main className="site-shell">
      <nav className="top-nav" aria-label={language === "zh" ? "主导航" : "Main navigation"}>
        <a className="brand" href="#top" aria-label="Agent Robotics OS">
          <span className="brand-mark" aria-hidden="true">
            AR<span>/</span>OS
          </span>
          <span className="brand-copy">AGENT ROBOTICS OS</span>
        </a>
        <div className="nav-links">
          {t.nav.map(([label, href]) => (
            <a href={href} key={href}>
              {label}
            </a>
          ))}
        </div>
        <button
          className="language-switch"
          type="button"
          onClick={() => setLanguage(language === "zh" ? "en" : "zh")}
          aria-label={language === "zh" ? "Switch to English" : "切换到中文"}
        >
          {t.switchLabel}
        </button>
      </nav>

      <header className="hero" id="top">
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/media/autonomous-patrol.jpg"
          aria-hidden="true"
        >
          <source src="/media/autonomous-patrol.mp4" type="video/mp4" />
        </video>
        <div className="hero-scrim" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-content page-width">
          <p className="hero-eyebrow">
            <span className="live-dot" /> {t.heroEyebrow}
          </p>
          <h1>
            <span>{t.heroTitleTop}</span>
            <span className="hero-title-accent">{t.heroTitleBottom}</span>
          </h1>
          <p className="hero-text">{t.heroText}</p>
          <div className="hero-actions">
            <a className="button button--primary" href="#demos">
              {t.heroPrimary} <span aria-hidden="true">↘</span>
            </a>
            <a className="button button--ghost" href="#runtime">
              {t.heroSecondary} <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="hero-proof" aria-label={language === "zh" ? "核心能力" : "Core capabilities"}>
            {t.heroProof.map((item, index) => (
              <div key={item}>
                <span>0{index + 1}</span>
                <strong>{item}</strong>
              </div>
            ))}
          </div>
        </div>
        <a className="scroll-cue" href="#product" aria-label={language === "zh" ? "向下浏览" : "Scroll down"}>
          <span>SCROLL</span>
          <i aria-hidden="true" />
        </a>
      </header>

      <section className="intro-section" id="product">
        <div className="page-width intro-grid">
          <p className="section-label">{t.introKicker}</p>
          <div className="intro-copy">
            <h2>{t.introTitle}</h2>
            <p className="intro-lead">{t.introLead}</p>
            <p>{t.introBody}</p>
          </div>
          <div className="signal-card" aria-hidden="true">
            <div className="signal-orbit signal-orbit--one" />
            <div className="signal-orbit signal-orbit--two" />
            <div className="signal-core">TASK</div>
            <span className="signal-tag signal-tag--one">INTENT</span>
            <span className="signal-tag signal-tag--two">SAFETY</span>
            <span className="signal-tag signal-tag--three">EVIDENCE</span>
          </div>
        </div>
      </section>

      <section className="runtime-section" id="runtime">
        <div className="page-width">
          <SectionHeading label={t.loopLabel} title={t.loopTitle} text={t.loopText} light />
          <div className="runtime-flow">
            {t.steps.map(([number, title, description, status], index) => (
              <article className="runtime-step" key={number}>
                <div className="runtime-step-top">
                  <span className="runtime-number">{number}</span>
                  <span className="runtime-status">{status}</span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
                {index < t.steps.length - 1 ? <span className="runtime-arrow" aria-hidden="true">→</span> : null}
              </article>
            ))}
          </div>

          <div className="capability-heading">
            <p className="section-label">{t.capabilityLabel}</p>
            <h3>{t.capabilityTitle}</h3>
          </div>
          <div className="capability-grid">
            {t.capabilities.map(([eyebrow, title, description, tag]) => (
              <article className="capability-card" key={eyebrow}>
                <p className="card-eyebrow">{eyebrow}</p>
                <h4>{title}</h4>
                <p>{description}</p>
                <span>{tag}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="command-section">
        <div className="page-width">
          <SectionHeading label={t.commandLabel} title={t.commandTitle} text={t.commandText} />
          <div className="command-center">
            <div className="command-bar">
              <div>
                <span className="command-kicker">EPISODE / 2026-05-11 / 001</span>
                <strong>{t.mission.title}</strong>
              </div>
              <span className="command-running"><i />{t.mission.status}</span>
            </div>
            <div className="command-body">
              <div className="mission-plan">
                <p>MISSION PLAN</p>
                <ol>
                  {t.mission.plan.map((item, index) => (
                    <li className={index < 2 ? "is-complete" : index === 2 ? "is-active" : ""} key={item}>
                      <span>{index + 1}</span>
                      {item}
                    </li>
                  ))}
                </ol>
                <div className="safety-card">
                  <span>SAFETY GATE</span>
                  <strong>PASS</strong>
                  <small>velocity · duration · action scope</small>
                </div>
              </div>
              <div className="mission-map" aria-label={language === "zh" ? "任务空间地图示意" : "Mission spatial map visualization"}>
                <div className="map-scan" />
                <div className="map-floorplan" aria-hidden="true">
                  <i className="map-zone map-zone--one" />
                  <i className="map-zone map-zone--two" />
                  <i className="map-zone map-zone--three" />
                  <i className="map-zone map-zone--four" />
                  <i className="map-route-line map-route-line--one" />
                  <i className="map-route-line map-route-line--two" />
                  <i className="map-route-line map-route-line--three" />
                  <i className="map-point map-point--start" />
                  <i className="map-point map-point--active" />
                  <i className="map-point map-point--end" />
                </div>
                <div className="robot-pulse"><span>GO2</span></div>
                <span className="map-label map-label--a">START</span>
                <span className="map-label map-label--b">OFFICE</span>
                <span className="map-label map-label--c">LAB</span>
              </div>
              <div className="mission-log">
                <p>EPISODE LOG</p>
                {t.mission.log.map(([time, type, value]) => (
                  <div className="log-line" key={`${time}-${type}`}>
                    <time>{time}</time>
                    <span>{type}</span>
                    <p>{value}</p>
                  </div>
                ))}
                <div className="episode-progress">
                  <span>EPISODE COMPLETION</span>
                  <strong>68%</strong>
                  <i><b /></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="demo-section" id="demos">
        <div className="page-width">
          <SectionHeading label={t.demoLabel} title={t.demoTitle} text={t.demoText} />
          <div className="demo-grid">
            {t.demos.map(([number, title, description, src, poster]) => (
              <article className="demo-card" key={number}>
                <div className="video-frame">
                  <video controls playsInline preload="metadata" poster={poster} aria-label={`${number} ${title}`}>
                    <source src={src} type="video/mp4" />
                  </video>
                  <span className="video-index">{number}</span>
                </div>
                <div className="demo-copy">
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="media-note">{t.mediaNote}</p>
        </div>
      </section>

      <section className="proof-strip" aria-label={language === "zh" ? "本地证据摘要" : "Local evidence summary"}>
        <div className="page-width proof-grid">
          {t.proof.map(([value, label]) => (
            <div key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="cases-section" id="use-cases">
        <div className="page-width">
          <SectionHeading label={t.casesLabel} title={t.casesTitle} />
          <div className="case-grid">
            {t.cases.map(([number, title, description, status]) => (
              <article className="case-card" key={number}>
                <div>
                  <span className="case-number">{number}</span>
                  <span className="case-status">{status}</span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
                <i aria-hidden="true">↗</i>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="roadmap-section" id="roadmap">
        <div className="page-width">
          <SectionHeading label={t.roadmapLabel} title={t.roadmapTitle} light />
          <div className="roadmap-list">
            {t.roadmap.map(([stage, title, description, status], index) => (
              <article key={stage}>
                <div className="roadmap-stage">
                  <span>0{index + 1}</span>
                  <strong>{stage}</strong>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="roadmap-status">{status}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="page-width footer-grid">
          <div>
            <p className="section-label">AGENT ROBOTICS OS</p>
            <h2>{t.footerTitle}</h2>
            <p>{t.footerText}</p>
          </div>
          <a className="footer-link" href="https://github.com/zhangyinxina-ui" target="_blank" rel="noreferrer">
            {t.footerCta} <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="page-width footer-bottom">
          <span>© 2026 AGENT ROBOTICS OS</span>
          <a href="https://g.dev/updatezhang" target="_blank" rel="noreferrer">YIXIN ZHANG · GOOGLE ML GDE</a>
        </div>
      </footer>
    </main>
  );
}
