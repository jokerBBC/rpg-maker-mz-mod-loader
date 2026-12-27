# ModLoader 更新日志

## V4.6.2 (2026-12-27)

### 安全

- **修复**：Mod 商店与管理器更新的 HTTP 重定向改为目标主机白名单（fail-closed）：仅允许同主机、catalog 条目 `hosts` 列出的主机、以及平台官方跳转（Gitee → `*.giteeusercontent.com`；GitHub → `*.githubusercontent.com`），其余重定向直接中止。自建 CDN 与源不同域时，请把 CDN 域名写进 catalog 条目的 `hosts`。
- **修复**：Mod 商店本地自签证书例外（`rejectUnauthorized:false`）改为默认关闭，仅在 `mod_store.json` 显式开启 `allowInsecureLocalHttps` 时对 localhost 生效，且不会被跨主机重定向触发。

### 版本计划

- **说明**：V5 起 Mod 商店与管理器在线更新将启用目录签名（Ed25519）与防回滚机制，不再接受未签名目录。**V4.6.X 不启用签名校验**：使用的 Mod 源若已停止维护（未签名），请留在 V4.6.X 继续使用，不要手动升级到 V5。Mod 源作者如愿意跟进，请使用 V5 版发布工具对目录签名并重新分发。

## V4.6.1 (2026-12-27)

### 多语言

- **修复**：切换语言后，设置卡片中的「管理器更新」「Mod 商店」入口文案及面板标题实时刷新，不再停留在启动时的语言

## V4.6.0 (2026-12-27)

### 安全

- **修复**：更新日志 Markdown 渲染增加 DOMPurify 消毒，移除事件属性、`javascript:` 链接与 SVG 等危险内容；消毒依赖缺失或不可用时回退为转义纯文本，避免 NW.js 页面 XSS 与 Node.js RCE 风险。
- **修复**：Mod 商店安装先在暂存目录校验版本，再触碰正式目录；版本缺失、无法解析或与 catalog 不一致时失败关闭，旧包与备份不受影响。
- **改善**：安装改为同盘重命名提交，移除冗余 ZIP 副本和逐文件复制；新增安装日志、失败回滚与启动时崩溃恢复。

### Mod 商店

- **变更**：商店工具栏的「订阅管理」按钮与设置页标题改为「商店设置」
- **改善**：商店设置改为左右分栏——左侧「基础设置」「订阅管理」两项；基础设置集中放置单包体积上限与「进入游戏时自动拉取更新信息」开关（默认开启，与原先进入游戏即后台拉取的行为一致），两项统一保存后生效
- **改善**：订阅管理页把「添加新订阅源」移到顶部，已订阅来源列表放在下方；添加来源后停留在当前页并刷新列表

### 清理

- **移除**：Mod 商店发布 GUI（`tools/modstore/gui/`）及相关文档入口；发布统一走 AI 代办 / 脚本调用 `modStorePublishCore.js`，不再在本地保存访问令牌
- **移除**：反盗版扩展 `libs/piracyGate.js` 及 `registerManagerGate` 接口；不再检测或拦截非 Steam 环境，需要反盗版的游戏作者自行在游戏内实现
- **兼容**：管理器在线更新不删除玩家本地已有的旧发布 GUI（`tools/modstore/gui/`）与 `libs/piracyGate.js`；项目清理只移除仓库内文件

### 界面自适应

- **改善**：模组管理器、配置预设、管理器更新、Mod 商店现在会铺满整个游戏窗口，不再受原来的 1060×720 上限；窗口拉大/缩小只改变可视区域，**不会再把字号和控件一起放大缩小**，大窗口能看到更多 Mod 信息
- **改善**：管理器按桌面软件方式布局，字号、行高、按钮高度、列表行高、间距由「字体大小」档位统一控制；窗口比例变化时由头部/列表/详情/底部自适应

### 字体大小

- **变更**：设置里的「界面缩放」五档改为「字体大小」四档：小 / 标准 / 大 / 特大；切换后面板仍然铺满，只改变整体密度，不再整体放大缩小面板
- **配置**：`ml_ui_scale` 自动迁移为 `ml_ui_font_level`（70/85/90→小，100→标准，115→大，125/130→特大），旧配置无需手动修改

### 小弹窗

- **变更**：确认框、参数编辑、更新日志、安装页、商店安装完成提示改为固定桌面尺寸，只随「字体大小」档位变化，不再随窗口等比放大；窗口变化时保持居中，内部布局与交互不变
- **改善**：主界面铺满后取消了全屏背景模糊，窗口拖动更轻快；安装页仍保留模糊背景

### 标题画面

- **改善**：标题画面的「模组管理器」按钮按游戏画布的**实际缩放**等比缩放，并对齐到画布左上角；窗口宽高比与游戏不一致出现黑边时，按钮不会落进黑边，视觉上与游戏原生按钮一致
- **修复**：列表/表单开关的滑块位移、下拉框箭头位置在放大字体后偏移，现随尺寸单位一起缩放

### 更新提示

- **改善**：有 Mod 更新或新 Mod 时，绿色数字角标会每隔 8 秒上下弹跳晃动一下，并扩散一圈绿色光晕，方便玩家更快找到管理器更新、Mod 商店的入口；其余时间角标保持静止，不打扰游戏
- **改善**：标题画面的「模组管理器」按钮上的更新角标同样会弹跳提示
- **兼容**：系统开启「减少动态效果」时自动关闭弹跳动画

## V4.5.5 (2026-11-16)

### Mod 商店

- **修复**：国内某些宽带线路会把 Gitee 的文件域名解析到打不通的地址，表现为所有源一起报 `connect ETIMEDOUT 1.1.1.1:443`，且时好时坏、刷新几次能蒙对一次；现主通道失败会自动改走 Gitee 官方接口取同一个文件，**源清单、安装包、更新日志都覆盖**，照常下载安装
- **改善**：源加载失败时不再甩一串英文错误，改成「无法连接某地址（DNS 被劫持到了某 IP，不是源挂了）」这类能看懂的话

### 管理器在线更新

- **修复**：Gitee 源的下载地址与商店一样会被部分宽带线路拦截，中文用户每次检查更新都要先失败一次；现套用商店同款 Gitee API 兜底，catalog 与文件下载都覆盖，AtomGit / Gitee / GitHub 三源链顺序不变
- **改善**：国内三源链 AtomGit → Gitee → GitHub——AtomGit 为官方 API raw，无 302、不经过被链路拦截的文件域名，DNS 污染时最稳；国外仍 GitHub 优先、AtomGit 兜底。三个源全部无法连接时，给出换网络（如手机热点）/ 稍后重试 / Release 整包覆盖安装的指引（三语）

## V4.5.4 (2026-11-15)

### Mod 商店

- **改善**：状态 Tab「全部 / 可更新 / 新增 / 未下载」现在每个都带数字计数，0 也会显示（用较淡的颜色区分）；「全部」是当前来源下的 Mod 总数，其余数字等于点开该 Tab 后列表显示的条数
- **改善**：切换来源 Tab 时四个数字立即重算；刷新目录、消除新增通知、下载或更新完成后同步刷新，计数口径始终与列表一致
- **改善**：状态计数、工具栏按钮与默认状态筛选共用一次统计，减少打开商店时重复读取每个本地 Mod 的版本信息

## V4.5.3 (2026-11-14)

### Mod 商店

- **修复**：部分网络环境下商店里多个来源同时加载失败、点「刷新」也没用，Mod 也下不下来；现在遇到这种情况会自动换一种连接方式再试一次，来源列表和下载都能正常完成，正常网络下用起来没有变化
- **改善**：加载和下载失败时的提示改成能看懂的话——不再弹一串英文错误，而是说清是哪个地址连不上、大概什么原因、你可以怎么办（换手机热点重试、稍后再试、调高单包体积上限等）；所有来源都失败时也会给出同样的指引
- **新增**：添加 Mod 来源的位置加了一条安全提醒——收录审核只代表上架当时安全，不代表以后更新也安全，只添加你信任的源

### 管理器在线更新

- **修复**：Gitee 源的下载地址与商店一样会被部分宽带线路拦截，中文用户默认先走 Gitee 时每次检查更新都要先失败一次、再退回 GitHub；现套用商店同款「自动换一种连接方式再试一次」，GitHub 也连不上时更新同样能完成，原有的双镜像兜底保持不变

## V4.5.2 (2026-10-11)

### Mod 商店

- **修复**：「新增」Tab 计数不再可点击消除——此前整段 Tab 标签都是消除热区，点一下即清空全部新增通知、且无法切换到该筛选；现点击状态 Tab 只切换筛选。消除新增通知仅保留两个入口：「一键消除新增Mod通知」按钮（清空全部）与列表行内 New 气泡 / 条目点击（消除该条）；已读状态仍走 mod_store.json 持久化，F5 重启不复发

### 整合包制作工具（作者向）

- **修复**：整合包安装器「整包跳过」误判——此前按实时文件状态判断玩家是否已有某 Mod 包，而安装过程复制每包第一个文件时就会创建该包目录，同包其余文件随后全部被误跳，每个新装包只落入 CHANGELOG.md、随包 Mod 全部不可用；现改为安装前快照「有内容」的包目录：空目录（含玩家删档残留）视为未安装、包内文件正常落入，只有 CHANGELOG.md 的半装包仍整包跳过（引导玩家走商店源下载）
- **修复**：整合包安装器完成页勾选「启动游戏」后，点窗口关闭按钮（X）不启动游戏——启动逻辑此前只挂在「退出」按钮上；现退出按钮与 X 关闭走同一逻辑，两者都会按勾选拉起游戏

## V4.5.1 (2026-10-10)

### 在线更新修复

- **修复**：GBK 编码的「Mod管理器注入工具.bat」导致在线更新 sha256 校验必失败——catalog 摘要此前把非图片扩展名都当 UTF-8 文本做归一化，GBK 字节被损化，catalog 记录的哈希与 raw 下载字节必然不符；现 `.bat` 按裸字节入 catalog（配合 `.gitattributes` 精确存字节），磁盘 / git / 下载三方一致。影响面：所有经在线更新升级 V4.5.0 的玩家；手动安装 release 整包不受影响；更新为原子操作，失败自动回滚、无半安装
- **改善**：sha256 不符的日志提示补充「非 UTF-8 编码」原因与处置（原提示仅提 CRLF，会误导为重打 tag）（三语）

## V4.5.0 (2026-10-09)

### Mod 管理器整合包 · 制作工作流（生态闭环）

- **新增**：`tools/modpack/` Mod管理器整合包 制作工作流（作者向，随在线更新分发，受「不更新作者工具」勾选控制，默认勾选即不下载）：
  - `install_builder.py` 安装向导——游戏目录别名 / exe / 窗口文案 / 精选 Mod 全部外置到 `installer_config.json`，安装器 exe 构筑一次即可被不同 RMMZ 游戏复用；自动定位游戏目录、可选备份 save、向游戏已有 index.html 注入管理器入口（不覆盖版本号与 mod_config.json）
  - `build_package.py` 配置驱动打包——入包 Mod / 商店源 / 产物命名由 `bundle_config.json` 决定，自动派生安装器配置与玩家说明
  - `gen_inject_bat.py` 生成 GBK「Mod管理器注入工具.bat」——游戏更新覆盖 index.html 后，玩家可自行注入 / 取消注入管理器
  - `README.md` AI 代办构筑指南——询问清单 → 填配置 → 干跑核对 → 构筑分发
- **闭环**：整合包初始分发 + 管理器在线更新 + Mod 商店在线更新 + 玩家订阅新源，Mod 生产链路自此全链路打通（AI agent 可代办）

### 管理器更新

- **修复**：「不更新作者工具」勾选此前仅覆盖 `tools/modstore/`，新增的 `tools/modpack/` 会被无条件下载；现两类作者工具统一受勾选控制，勾选文案同步点名两类（三语）

### 整合包安装器 · 重装保护

- **修复**：整合包安装不再无条件覆盖玩家状态，三类玩家自有数据统一「无则复制、有则保留」：
  - `config/modloader_config.json`（管理器偏好）：作为种子入包——首装玩家获得构筑机预置的默认值（语言 / 主题 / 工坊 AppID 等），重装保留玩家配置不动；
  - `config/mod_store.json`（商店订阅）：已有则按源 id 追加包内新源，玩家自配源、启停状态与已读状态全部保留（此前为整文件覆盖，重装会冲掉玩家自己加的源）；
  - `_localmods/<入包 Mod>`：玩家已有同名包则整包跳过，防止玩家魔改过的 Mod 被包内版覆盖；
  - `mod_config.json`（Mod 开关 / 参数 / 顺序）从不入包，玩家配置永远不受影响

### 仓库

- **调整**：README 资源区新增两份 AI 代办指南（Mod 商店发布工作流 / 整合包构筑）；运用案例补「暗源崛起」演示视频与三个 Mod 商店仓库实例；UI 截图更新——主界面换新，新增配置预设 / 管理器更新 / Mod 商店 / 订阅管理四张；安装方式补充「Mod管理器注入工具.bat」一键注入 / 游戏更新后一键还原说明；项目结构补全 `tools/` 作者工具树（modstore 全套 + modpack 整合包制作工作流）；使用手册作者章节重整——仓库获取指引（未随包分发的文档 / 示例 / 前置 Mod 统一走仓库链接）、3.4 参考示例更新为可发布规范写法（mydrop 补全 manifest / CHANGELOG 成完整样例）、3.5 补 AI 代办发布指引、新增 3.6 Mod管理器整合包制作指引、相关文档表更新

## V4.4.10 (2026-10-09)

### 体验改善批次

#### 管理器更新

- **改善**：「不更新 Mod 商店作者工具」「不更新文档」勾选项补充勾选后果说明——勾选后无法获取的具体内容与目录提示（三语）；勾选行为与过滤逻辑不变

#### 快捷键与分层关闭

- **新增**：`~` 键呼出管理器（仅呼出、不关闭；管理器关闭时常驻生效，输入框聚焦时不触发）
- **新增**：右键与 ESC 等价——只关最顶层、管理器内屏蔽系统右键菜单；输入框聚焦时两者均不处理
- **修复**：ESC 关闭层层透传——安装界面 ESC 会关掉主界面却留下安装界面、拓展界面 ESC 连带关闭管理器；现按「确认框 > 参数编辑器 > 安装界面 > 更新日志弹窗 > 拓展界面 > 主界面」六层优先级逐层关闭，任一层处理即终止
- **新增**：界面底部快捷键提示行「~ 呼出管理器 · ESC / 右键 关闭当前窗口」（三语）

#### 同名冲突小圆球

- **新增**：开启中的 Mod 与**启用中**的游戏插件同名时，开关胶囊小圆球变红（与前置缺失排除错误同色），胶囊底色不变；其余冲突态维持现有文字说明

#### Mod 商店

- **改善**：「订阅管理」「← 返回」按钮改用主题色底色，与「刷新」一致
- **改善**：新增通知可消除——列表 New 气泡（短文案「New(点击消除)」）与「新增」Tab 计数均可点击消除，悬停有提示；已读状态持久化，F5 重启不复发
- **新增**：「一键消除新增Mod通知」按钮——带数字后缀、0 时禁用置灰，与「更新已安装」语义对齐
- **改善**：更新失败指引分工（三语）——下载返回 HTTP 404（玩家拿着过期目录条目点更新、安装包已被作者新版发布替换）时，行内提示「HTTP 404：安装包不存在（作者可能已推送新版本）。请先点界面左上角「刷新」按钮或按 F5 重启游戏后再更新。」；安装后校验发现 catalog 版本与 zip 内 manifest 版本不一致（Mod 作者打包不规范）时，提示「远程仓库catalog版本号和zip包内的manifest版本不一致，Mod作者请检查修复后再次推送更新。」

#### 仓库布局

- **调整**：开发文档（测试文档 / 开发规范 / 前置Mod相关文档）迁出随发行目录至开发仓；`js/mods/docs` 仅保留用户向文档（README / README-en / 使用手册 / 更新日志 / mod商店拓展）

#### 前置失效列表文字提示

- **新增**：列表行名字后显示前置失效文字——`@base` 硬守卫（红）：「前置Mod未开，本Mod不生效。」「排序错误，本Mod不生效。」（两条可同显，前者在前）；纯 `@orderAfter`（黄，Mod 仍生效）：「排序错误，可能出现Bug。」
- **修正**：开启确认弹窗 `@orderAfter` 措辞由「可能导致插件失效」改为「可能出现Bug」，与「仅排序建议、Mod 仍生效」的语义一致
- **样式**：与同名冲突文字同风格（简单色字、名字过长时自动换行显示全部）；详情区逐条原因不变

## V4.4.9 (2026-10-09)

### Mod 商店作者工具 · 文档下发

- **新增**：`tools/modstore/README.md`（Mod 商店发布工作流 · AI 代办搭建指南）——面向 Mod 作者及其 AI 编程助手：Gitee 仓库 / 2FA / 推送校验等前期准备、白名单 + 黑名单发布治理与通用模板、推送前干跑清单、`batchPublishGitee` 一键推送契约、AGENTS.md 防 AI 乱操作规则、>10M 大包改走 Releases 附件的避坑（Gitee raw 直链对大文件可能无法下载）
- **下发方式**：该文档首次纳入在线更新 catalog（`tools/modstore/` 在 catalog 白名单内）；玩家默认勾选「在线更新时不更新 Mod 商店作者工具」不受影响，取消勾选后随本次更新下载（本地无则落盘、有则覆盖为最新版）
- **代码**：无功能变更，仅版本号例行 bump

## V4.4.8 (2026-09-27)

### 参数编辑器

- **修复**：数值输入框失焦校验抛 `ReferenceError: normalizeNumberField is not defined`（解构漏绑；齿轮→退出、滑条点数字等任意数值框 blur 均可触发）
- **改善**：打开参数编辑界面不再自动聚焦第一个输入框，便于直接用鼠标滚轮浏览可编辑参数

### Mod 商店

- **修复**：多源下来源 Tab 从「全部」切到具体源时，状态 Tab（可更新 / 新增 / 未下载）计数未跟随来源变化，仍显示全部源统计；现与当前来源列表一致
- **改善**：切换来源 Tab 时，若玩家未手动固定状态筛选，按新来源自动重选默认状态（可更新 → 新增 → 未下载 → 全部）

## V4.4.7 (2026-09-24)

### 管理器在线更新 · 文档默认不更新

- **新增**：「在线更新时不更新文档（保留管理器更新日志 · docs/）」选项（`excludeDocsExceptChangelog`，**默认勾选**）— 跳过 `docs/` 下除 `docs/modloader_CHANGELOG.md`（及 catalog `changelogPath`）外的文档下载/清理，**不删除**本地已有文档；避免文档修订打扰玩家
- **过滤**：与 `excludeAuthorTools` 同构，经 `catalogForApply` 同时作用于检查差异与实际更新；仅文档变更且勾选时不提示可更新
- **取消勾选**后文档随在线更新一并更新
- **发版排除**：`pathRules` / updater 内嵌排除增加 `tools/gitee-catalog-seed/`（独立目录源种子仓，不进发行仓 / catalog）
- **发版修复**：可选插件（`CATALOG_ONLY_EXCLUDE`，如 `piracyGate.js`）更新语义为**未选用不添加、已选用不删除** — 不进 `catalog.files[]`/`remove[]`；游戏仓未收录时发行仓仍保留；SYNC_EXCLUDE 误落盘只清 dest、不写玩家 `remove[]`

## V4.4.6 (2026-08-29)

### 配置预设 polish

- **滚动条**：预设列表 / 预览区沿用管理器 `ml-list-scroll` 样式（与商店同修法）
- **排序**：按 `savedAt` 新→旧；列表副文案为「启用 n  YYYY.MM.DD  HH:MM:SS」
- **结构**：纯逻辑并入 `libs/modConfigPresets.js`；`modloader/modPresets.js` 保留薄 re-export 供单测

### 文档清理（方案稿已落地，可从 git 历史回溯）

- **删除**（能力已进代码 / ADR / 常驻文档，无需再维护长方案稿）：
  - `docs/ModLoader_配置预设方案.md` → 见本 CHANGELOG + `libs/modConfigPresets.js` / `modloader/modPresets.js`
  - `docs/ModLoader_第5波拆分方案.md` → 见 `adr/0002-modloader-wave5-scan-install-seams.md`
  - `docs/ModLoader_技术债调查.md` → 已知取舍并入 `ModLoader_模块结构.md` §8
  - `docs/管理器在线更新plan.md` → 见 `tools/manager-release/README.md`、使用手册 §2.8、测试文档 Q
- **外链**：开发规范 / 使用手册 / 测试文档 / Skill / `pathRules` / updater 排除列表已改指上述常驻位置

## V4.4.5 (2026-08-29)

### 配置预设迁入 libs 扩展

- **迁出**：预设面板 UI / 接线从主文件改为 `libs/modConfigPresets.js`（存在即生效，删除即关闭）
- **一体 UI**：与 Mod 商店 / 管理器更新相同，填满 `#ml-log-panel`（`ml-presets-panel-root`），去掉壳套壳卡片与外层滚轮抖动
- **主文件**：仅保留薄 API（`t` / `getManagedModList` / `afterManagedPresetApplied` / `resolvePackageVersion` 等）；纯逻辑仍在 `modloader/modPresets.js`
- **扩展**：`registerLogEntry` 支持可选 `getLabel`，语言切换时菜单文案可刷新

## V4.4.4 (2026-08-29)

### 界面缩放（DOM）

- **新增**：设置卡「界面缩放」五档（70 / 85 / 100 / 115 / 130），写入 `ml_ui_scale`；主界面与安装页经 `.ml-scale-root` 缩放
- **配置**：`configCore` / `modloader_config.json` 默认 `ml_ui_scale: "100"`；清理遗留 `ml_ui_font`

### 配置预设（DOM + 设置日志壳）

- **新增**：`modloader/modPresets.js` — 预设目录读写、diff、应用到当前列表（不改 `mod_config` schema）
- **UI**：⚙ 设置 →「配置预设」走现有 `#ml-log-panel`（`registerLogEntry`），非顶栏独立遮罩
- **能力**：保存当前为预设、预览将开启/将关闭与版本提示、删除、应用并预览 / 应用并保存
- **存储**：`config/mod_presets/<name>.json`（一预设一文件）
- **文档**：`docs/ModLoader_配置预设方案.md`（发版 sync 排除）
- **测试**：`modPresets.test.js` 纳入 `run-all`

## V4.4.3 (2026-08-27)

### ModLoader 架构（`modloader/` 第 5 波）

- **新增**：`modloader/modCatalog.js` — Mod ID/loadPath、包版本与 CHANGELOG 判定、`mod_config` order 分配
- **新增**：`modloader/workshopBridge.js` — Steam 路径解析（自模块 2 迁出）、`_workshop` junction/逐文件桥接、`removePathSafe`
- **新增**：`modloader/scanPipeline.js` — 本地/工坊扫描与 merge；主文件 `scanAllMods` 改为薄壳编排
- **新增**：`modloader/installIo.js` — 安装复制 I/O（`copyFolderRecursive` / `copyFileToLocalMod`）；确认框与刷新仍留主文件
- **加深**：`paramValues` 新增 `normalizeNumberField` / `normalizeColorField` / `normalizeTextField`；参数编辑器 blur 与运行时/配置加载共用同一管道
- **测试**：新增 `modCatalog`、`workshopBridge`、`scanPipeline`、`installIo` 四套单测；`run-all.js` 现为 12 套 `*.test.js` + 语法检查
- **文档**：`ModLoader_第5波拆分方案.md`、`adr/0002-modloader-wave5-scan-install-seams.md`；`ModLoader_模块结构.md` / 技术债调查同步
- **发版排除**：`pathRules` / updater 内嵌排除增加 `docs/ModLoader_技术债调查.md`、`docs/ModLoader_第5波拆分方案.md`（仅留开发仓 git，不 sync / 不进 catalog）
- **说明**：玩家行为与 V4.4.2 一致；`ModLoader.js` 约 5763 → 5435 行，属内部可维护性升 patch；模块 6 UI 仍留主文件（Vue / 机械拆 UI 试验不在本版）

## V4.4.2 (2026-08-27)

- **新增**：`modloader/test/run-all.js` — 全量跑 `*.test.js` + `ModLoader.js` 语法检查（`run-all.bat` 供 Windows 双击）

- **修复**：`paramTypeKit` 改由 `createModMetadata(deps)` 注入，与 `paramValues` 工厂 DI 一致

### 配置写入统一

- **修复**：`mod_config` 写入统一为 `persistModListToConfig`（全量 `serializeModListToConfig(_modData)`）；移除 `appendNewModsToConfig` merge 路径
- **修复**：参数编辑器保存改走 `saveAllChanges()`，避免丢弃其他 Mod 未保存的开关/顺序；任意写盘即迁移 legacy 键

### Schema 隔离

- **修复**：`@define-schema` 改为每次 `parseModInfo` 局部字典，不再跨 Mod 累积；参数挂载克隆后的 `schemaFields`；嵌套 struct 在文件内链接；`renderStructField` 不再 fallback 全局字典
- **测试**：`modMetadata.test.js` 新增同名 schema 两 Mod 隔离用例（`modMetadata-schema-mod-b.js`）

### 脚本基名同名冲突

- **新增**：`modloader/pluginNameConflict.js` — 检测游戏 `plugins.js` 插件与 Mod 列表脚本基名重复；管理器内多 Mod 同名时按运行时规则标出「无效」项（已启用游戏插件优先；否则 **order 编号最小** 的 Mod 优先生效）
- **UI**：列表 Mod 名旁红字提示「与游戏插件 / 编号 N 的 Mod 同名」；详情区「同名冲突」段落；开启无效 Mod 时确认框
- **说明**：与 `@base` 依赖检测独立；`@base` 仍只能写脚本名，冲突由玩家自行取舍

### 参数管道

- **修复**：`applyModConfigToEntry` 统一走 `paramValues.normalizeSingleParamValue`（配置加载与运行时下发一致）；parity 测试见 `modMetadata.test.js`

### 整 mods 文件夹安装

- **清理**：移除 V3.x 平铺时代「根目录 .js 新增/更新清单」；确认框仅提示将覆盖 mods 下已有文件（整合包一次性更新）；成功后仍报告复制文件总数

## V4.4.1 (2026-08-26)

### 本地 Mod 安装管线

- **重构**：安装输入分类下沉至 `modloader/installClassifier.js`；拖放 / 浏览 `.js` / 浏览 mods 文件夹经 `dispatchInstallItems` 统一决策（单 mods 整包 → 顶层 `.js` → 拒绝并报告忽略项）
- **新增**：安装页「浏览 mods 文件夹」（NW.js `nwdirectory` input）
- **统一**：无效输入、非 mods 文件夹、混合拖放时忽略非 `.js` / 文件夹的提示文案（拖放与浏览一致）
- **修复**：拖入 mods 文件夹时 `dataTransfer.items` 仅识别目录项、未附带路径导致「无法定位 mods 文件夹」
- **清理**：移除废弃 `install.*` 翻译键（`noFiles`、`noValidFiles`、`dragCorrect`、`browseFolderFallback` 等）
- **改善**：`.js` 与 mods 整包导入成功后共用 `showInstallDoneDialog`，留在安装页继续操作

## V4.4.0 (2026-08-26)

### ModLoader 架构（`modloader/` 子模块）

- **重构**：第 1～3 波规则下沉完成——`paramTypeKit`、`modMetadata`、`dependencyResolver`、`paramValues`、`packageDiscovery`、`configCore`；`ModLoader.js` 保留编排、界面、配置 I/O 外壳与 `window.ModLoader` API
- **新增**：`modloader/test/` Node 自动测与 fixture（`modloader/test/` 不进 sync / 在线 catalog）
- **配置**：`configCore` 负责 `mod_config` 新/旧键解析、meta 键过滤、workshop 段默认合并、保存时全量序列化（旧键 `../mods/<脚本>` 读取兼容，保存仅写 `local:` / `ws:`）
- **包发现**：`packageDiscovery` 负责 `modloader.json` entries 安全校验与包根脚本扫描
- **说明**：玩家安装方式不变（整合包整包拷贝 `js`）；功能行为与 V4.3.x 一致，属内部可维护性升 minor

## V4.3.8 (2026-08-26)

### 管理器在线更新（`libs/modLoaderUpdater.js`）

- **改善**：「检查更新」阶段区分 `remove[]` 遗弃路径——本地仍存在者列入「更新后将清理」；本地已不存在者单独提示「更新时跳过」（与提交阶段「清理跳过（已不存在）」一致）

## V4.3.7 (2026-08-26)

### 标题画面入口角标

- **新增**：标题画面「模组管理器」入口按钮左上角显示绿色可更新角标，与设置齿轮汇总一致（Mod 商店可更新 + 未读新增 + 管理器在线更新）；复用 `ml-settings-update-badge` 样式；后台 catalog 预拉完成后自动刷新

### 管理器升级拓展插件
- **新增**：升级过程失败后流程终止时，文本提示该如何后续处理。

## V4.3.6 (2026-08-25)

### 管理器在线更新（`libs/modLoaderUpdater.js`）

- **改善**：「检查更新」列出需更新 / 与 catalog 一致文件数及路径清单（LF 归一 hash 比对）
- **改善**：版本号相同但文件 hash 不一致时仍可触发更新（修复同版本热修场景）
- **改善**：「复制升级过程日志」— 减少与 更新日志 的语义混淆
- **新增**：有可更新内容时显示「更新日志」— 弹窗展示远端 `(本地, 远端]` 区间 CHANGELOG（非仅当前 tag 一段）
- **修复**：Gitee / GitHub 镜像在 **hash 校验失败** 时也会切换下一源（此前仅网络失败切换）
- **发版**：`tools/manager-release/markCatalogTest.js` — 批量插入测试标记，便于全量在线更新测试

## V4.3.5 (2026-08-25)

### 管理器在线更新

- **改善**：sha256 校验失败时输出期望 / 实际 hash、size、下载 URL；并给出 LF 归一 hash 对比提示（排查 CRLF catalog 问题）

## V4.3.4 (2026-08-25)

### 发版 sync / catalog（`tools/manager-release/sync.js`）

- **修复**：Windows 下 catalog `sha256` / `size` 按 **Git LF 归一化** 计算，与 raw 下载字节一致（修复 CRLF 磁盘导致在线更新 hash 全失败）
- **改善**：`release.js verify` 使用同一 LF 规则校验 catalog 与磁盘

## V4.3.3 (2026-08-24)

### 发版工具（`tools/manager-release/`）

- **新增**：`release.js` 工作流 — sync、差异报告、`verify`、pack、Release 说明（`publish` / `all`）
- **新增**：`readmeRoot.js` — 从 `docs/README*.md` 自动生成发行仓根 README（徽章 / 链接改写）
- **改善**：`manager-release/README` 补充 verify、CRLF 注意、完整发版步骤

## V4.3.2 (2026-08-24)

### 发版路径规则（`tools/manager-release/pathRules.js` + updater 内嵌副本）

- **重构**：发行排除分为 **SYNC_EXCLUDE**（不进 Git / catalog）与 **CATALOG_ONLY_EXCLUDE**（进 Git、不进在线 catalog）
- **修复**：`libs/piracyGate.js`、`docs/ModLoader_模块结构.md` 等不再误入在线更新 catalog；updater 校验规则与 sync 对齐

## V4.3.1 (2026-08-24)

### 管理器在线更新

- **修复**：`libs/modLoaderUpdater.js` `validateCatalog()` 中多余 `continue`/`}` 导致脚本语法错误、设置入口不显示
- **新增**：「在线更新时不更新 Mod 商店作者工具」选项（`excludeAuthorTools`，**默认勾选**）— 仅跳过 `tools/modstore/` 下载，**不删除**本地 `tools/` 其它文件
- **发版**：根目录 `README.md` / `README-en.md` 改由 sync 从 `docs/README*.md` 自动生成（含徽章与链接改写）

## V4.3.0 (2026-08-24)

### 管理器在线更新（`libs/modLoaderUpdater.js`）

- **新增**：设置 → **管理器更新** 独立入口（与 Mod 商店分离）；手动检查 / 更新 ModLoader 本体及白名单发行文件
- **协议**：`main/manager/channel.json` 指针 → 同 tag 的 `manager/catalog.json` + raw 单文件；本地 sha256 相同则跳过下载
- **安全**：全量下到 `config/.ml-updater-tmp/` → 备份 → 替换 → 成功后再 `remove[]`；失败从 backup 还原且不执行 remove
- **偏好**：`config/modloader_updater.json`（含 `updatesDisabled`；永不被更新覆盖）
- **角标**：有更新且未禁用时 `getUpdateCount` 返回 `1`，与商店角标加算；禁用时不预拉、无角标
- **镜像**：写死 GitHub + Gitee；`zh_CN` / `zh_TW` 默认 Gitee，其它默认 GitHub；失败自动试另一源
- **发版工具**：`tools/manager-release/sync.js` 同步白名单 + 演示 `_localmods` 到发行仓并生成 channel / catalog
- **说明**：不做自动更新、不做版本回退；完成后须 **F5**；更新器自身可出现在 catalog 中（当次内存旧脚本，F5 后生效）

## V4.2.0 (2026-08-24)

> 自 V4.1.14 以来以补丁、修 bug、UI 改善与历史遗留清理为主；本版统一升 minor，并同步维护 README / 使用手册 / Skill / 模块结构等文档。

### Mod 更新日志（管理器详情 + 公用弹窗）

- **重构**：抽出公用 `showChangelogModal(title, body, options)`；头部「(日志)」仍展示 `docs/modloader_CHANGELOG.md`
- **新增**：详情面板版本旁「更新日志」链接——仅当包元数据有版本号（`modloader.json.version`，单脚本可回退 `@version`）且包根存在 `CHANGELOG.md` 时显示
- **约定**：多脚本包共用包根一份 `CHANGELOG.md`；Mod 商店弹窗改为调用同一公用 API
- **导出**：`window.ModLoader.showChangelogModal` / `hideChangelogModal` / `isChangelogModalOpen`
- **修复**：更新日志链接主题配色；弹窗 Markdown 渲染

### Mod 包更新日志规范

- **统一**：所有 Mod 包（含功能 Mod 与前置 Mod，如 ModDataLoader / ModResourceLoader）更新日志迁至包根 **`CHANGELOG.md`**（唯一合法名）；不再使用 `docs/功能Mod更新日志/[ModName]_CHANGELOG.md` 或 `docs/前置Mod相关文档/*_CHANGELOG.md`
- **插件头**：`@help` 中【更新日志】改为指向包根 `CHANGELOG.md`
- **商店**：catalog `changelogUrl` + 商店列表按钮；已最新时优先读本地包根文件（§5.1）

### Mod 商店 UI 多语言（`libs/modStore.js`）

- **新增**：商店面板 UI 多语言（简体中文 / 繁體中文 / English），内嵌 `STORE_I18N_PACKS`，跟随 `modloader_config.json` → `ml_language`
- **约定**：词条不写入 `config/language/`，与管理器语言包分离；查找链为当前语言 → `zh_CN` 回退 → 键名原文
- **说明**：打开商店面板时按当前语言渲染；切换语言后须重新进入 Mod 商店（或重开管理器）才刷新商店文案

### Mod 商店与历史遗留清理

- **修复**：移除商店面板多余「返回商店」按钮
- **修复**：同名多源 Mod 禁止并发下载，避免覆盖竞态
- **清理**：移除 `modloader.json` 废弃 `title` 字段相关遗留；`manifest.title` 扫描死代码（V4.1.14 已删，本版文档对齐）
- **重构**：`modStore.js` 内部分 `var` 改为 `let`/`const`；删除僵尸代码

### 文档

- **维护**：`docs/README.md` / `README-en.md` / `使用手册.md` / `ModLoader_模块结构.md` / `.trae/skills/*` / `ModLoader_测试文档.md` 同步 V4.2.0 与包根 `CHANGELOG.md` 约定；测试文档去掉版本号前缀

## V4.1.14 (2026-08-22)

### Mod 商店拓展适配（`libs/modStore.js`）

- **新增**：`registerLogEntry` 支持可选 `getUpdateCount()`；设置齿轮左侧显示可更新 Mod 数量角标（`ml-settings-update-badge`）
- **变更**：冲突角标刷新扩展为 `_refreshSettingsBadges`，汇总各日志入口的 `getConflictCount` / `getUpdateCount`；`refreshConflictLog` 仍指向同一刷新函数
- **变更**：工具栏「刷新工坊」文案改为「刷新列表」（`workshop.refresh`），**始终显示**；点击后 `scanAllMods` 全量重扫本地 + 工坊，日志为「Mod 列表已刷新」
- **样式**：`modloader.css` 补充商店列表/来源 Tab 滚动条、`.ml-store-panel-root` 全屏布局、可更新角标样式
- **修复**：设置齿轮下拉卡片中「Mod 商店」「数据/资源冲突日志」等入口文本后方同步显示绿色可更新角标与红色冲突角标（与齿轮汇总角标语义一致）；展开设置卡片时刷新各入口角标
- **新增**：Mod 商店「新增」提醒——`mod_store.json` 落盘 `seenMods` 记录玩家已查看的包名；齿轮角标统计可更新 + 未查看新增（去重）；状态 Tab 增加「新增」；列表项显示 `New` 标识，点击条目后标记已读并移除

### modloader.json 字段约定

- **移除**：扫描本地 Mod 时读取 `manifest.title` 写入 `localPackageTitle`（已无 UI 消费，死代码）
- **约定**：`name` = 包目录名；`description` = 简介；`version` = 包版本（多脚本包必填）。废弃 `title` 字段
- **同步**：测试包 / 工坊自测包 `modloader.json` 与 Mod 商店打包工具改为上述约定

## V4.1.13 (2026-07-29)

### 长文本换行

- **修复**：`note` / `multiline_string` 的 `@default` 与旧配置中字面量 `\n` 在编辑器中显示为真换行（Enter 可继续换行）
- **约定**：存档与下发 PluginManager 均为真换行字符串，不做官方 note 的 JSON 包装；`sanitizeText` 保留换行

## V4.1.12 (2026-07-29)

### struct 控件与顶层对齐

- **重构**：抽出 `appendNumberControl` / `appendNoteControl` / `buildDbOptionsHtml`，顶层参数与 struct 子字段共用同一套 DOM/CSS（无平行复制）
- **新增**：struct 的 `number` 在双侧 `min`/`max` 时用滑动条；仅一侧或无上下限时用 Min/Max 按钮行
- **新增**：struct 支持 `note` / `multiline_string` 多行 textarea
- **对齐**：struct 数据库下拉对无名空位同样显示禁用「(空)」（与顶层一致）

## V4.1.11 (2026-07-29)

### 工坊详情信息密度

- **压缩**：详情去掉管理/订阅说明两行，改为列表悬停 `title` 提示
- **删除**：工坊详情不再显示「工坊ID&订阅名」「安装状态」「文件」（桥接路径）；保留来源 + 工坊目录
- **说明**：`installState` 仅 `ready`/`missing`（桥接失败），无下载中检测；异常仍靠列表 ⚠，详情「就绪」属冗余
- **清理**：移除 `detail.labelWorkshopSub` / `labelInstallState` / `installReady` / `workshop.unnamedPackage` 与 `.ml-detail-subhint`

## V4.1.10 (2026-07-29)

### 详情区布局

- **修复**：预览图与 Mod 名同处 flex 行时，正方形预览把整块撑高，名字与「来源」之间大块留白
- **变更**：预览改为右浮动；名字/来源/作者等紧挨排列并与预览并排；参数与帮助 `clear` 后占满整行

## V4.1.9 (2026-07-29)

### YEP 独立装备数据源兼容

- **修复**：`getDatabaseArray` 兼容 YEP_ItemCore 将 `$dataWeapons` / `$dataArmors` 转为数字键对象后，参数页误判「数据库未加载」
- **新增**：`normalizeDatabaseCollection()`——数组原样返回，数字键对象归一化为可下标遍历数组

## V4.1.8 (2026-07-29)

### 数据库引用类型补全

- **新增**：参数 `@type` 支持 `class` / `troop` / `animation` / `common_event` / `switch` / `variable`（仍不解析 `tileset`）
- **适配**：`switch` / `variable` 从 `$dataSystem.switches` / `.variables` 取名称字符串；其余走 `$dataXxx` 对象数组
- **新增**：`getDatabaseEntryName()`，统一对象 `.name` 与开关/变量字符串的显示名
- **测试**：`_localmods/TestDbTypes/TestDbTypes.js` 覆盖上述 6 种下拉与控制台名称解析

## V4.1.7 (2026-07-29)

### UI 样式外置收尾

- **补洞**：`modloader.css` 补齐工坊态、筛选 Tab active、排序禁用、`ml-badge-danger`、`ml-form-switch` 基样式等原先仅存在于 JS/降级串的规则
- **迁移**：工具栏、头部小按钮、删除按钮、安装拖放页、颜色选择行、确认弹窗、详情路径/提示等静态内联样式改为 class
- **优化**：筛选 Tab / 排序 / 删除开态改为 class 切换，不再写 `el.style.backgroundColor`
- **移除**：删除 `getFallbackCSS_ml()`；`injectStyles()` 只读 `config/modloader.css`，缺失时打日志并跳过注入（避免再维护双份 CSS）

## V4.1.6 (2026-07-29)

### libs 扩展宿主

- **新增**：`js/mods/libs/` 扩展加载——扫描并执行其中 `.js`（跳过依赖库如 `marked.min.js`）；脚本需调用 `window.ModLoader` 注册接口才生效，不调用等于未装
- **新增**：`registerManagerGate(handler)`——打开管理器前依次执行闸门，任一返回 `false` 则阻止进入；扩展自管检测/弹窗，管理器本体无功能特判接线
- **新增**：公共 API 附带 `showConfirmDialog` / `hideConfirmDialog`，供 libs 扩展复用管理器对话框
- **变更**：更新日志 Markdown 改用 `libs/marked.min.js`，移除内置简易 `parseMarkdownToHtml` 实现
- **修复**：libs 扩展改用 `<script>` 注入加载（勿用 Node `require`），避免 NW.js 模块作用域读不到 `window.ModLoader` 导致扩展静默不挂载

### 盗版检测外置

- **变更**：反盗版逻辑整体迁至 `libs/piracyGate.js`（`registerManagerGate`）；**文件存在即开启，删除即关闭**
- **移除**：`modloader_config.json` 的 `piracyDetection` 段及本体入口按钮特判；旧配置残留字段可忽略
- **说明**：发行包随推 `piracyGate.js` 即可启用；开源/社区分发删除该文件即可

## V4.1.5 (2026-07-29)

### 冲突日志迁入设置菜单

- **变更**：拆除右下角浮动 ⚠ 按钮、独立冲突面板及 2 秒 DOM 持久化轮询
- **变更**：冲突日志入口改到管理器左上角设置齿轮菜单底部；未注册源时不显示菜单项
- **变更**：`registerLogEntry` API 改为 `{ id, label, getConflictCount, render }`——管理器只提供空壳面板，内容由前置 Mod 的 `render(container)` 注入
- **新增**：有冲突时设置齿轮旁显示红色「!」提醒；`refreshConflictLog()` 刷新徽标
- **说明**：本次仅打通数据前置（ModDataLoader）；资源前置后续再接

## V4.1.4 (2026-07-29)

### 排序拖拽体验（Steam 风格）

- **优化**：列表排序改为自定义按住拖动（不再使用 HTML5 DnD），手感接近 Steam 创意工坊排序
- **新增**：提起后主题色光圈 + 略提亮；X 轴锁定；原地留空，空位随插入点丝滑让位（约 100ms）
- **新增**：拖行上/下边越过其他行垂直中线后，对方整行滑动让位；快扫时多行可一起滑动
- **新增**：拖拽中可用鼠标滚轮滚动列表；松手后先对齐空位再消光圈（约 280ms），动画结束后再写入 order
- **调整**：动画时长集中在 `SORT_ANIM`（`thresholdPx` / `slideMs` / `releaseMs`）便于手调
- **保留**：序号输入、上移/下移；序号框内按下不起拖；拖拽中不改详情选中

## V4.1.3 (2026-06-03)

### 冲突日志面板

- **新增**：右下角浮动 ⚠ 按钮 + 可展开冲突日志面板，显示 Mod 数据冲突摘要（胜者/已被覆盖方 + 中文字段名翻译）
- **新增**：`window.ModLoader.registerLogEntry()` 公共 API，供前置 Mod 注册冲突日志源
- **新增**：面板仅在模组管理器打开时可见，关闭管理器后自动隐藏
- **修复**：`setInterval` 持久化检查——RMMZ canvas 覆盖或场景切换后自动重建按钮/面板

### @base 依赖守卫

- **新增**：`loadEnabledModsRuntime` 加载循环中自动检查 `@base` 依赖，缺失时跳过加载并打日志 `[依赖守卫]`，防止玩家关闭前置 Mod 后游戏崩溃
- **检查逻辑**：同时检查 `PluginManager._scripts`（已加载）和待加载队列，确保同批次加载的依赖链正确

### 其他

- **修复**：冲突报告去重逻辑——同一 Mod 不同来源（JS API vs manifest）视为独立条目，不再误合并
- **修复**：冲突报告 UI 文案「已覆盖」→「已被覆盖」

## V4.1.2 (2026-05-31)

### 配置调整

- **变更**：盗版环境检测改为 `modloader_config.json` → `piracyDetection.enabled` 控制，**默认关闭**；游戏作者发布更新时设为 `true` 即可开启
- **变更**：检测开启时的提示文案改为源码内明文中文（`showPiracyWarning()`），便于游戏作者自行修改
- **移除**：插件参数 `Mod Button X/Y`（RMMZ 插件管理器无法读取，懒得修了）；标题入口按钮位置改在 `ModLoader.js` 内 `BUTTON_X` / `BUTTON_Y` 常量硬编码

## V4.1.1 (2026-05-31)

### mod_config 旧键兼容

- **新增**：读取时兼容 V3.x 本地键 `../mods/<脚本基名>`（含 V1 布尔值 `true`/`false` 条目），映射到 `local:<包名>:<脚本基名>`
- **行为**：保存/删除后全量重写 config，旧键自动清除，玩家无需跑 `migrate-mod-config-keys.js`
- **文案**：mods 文件夹导入提示改为「检测到导入 mods 文件夹」；无效拖放提示改为「拖放安装仅支持：.js 文件或 mods 文件夹！」
- **清理**：移除工坊 Mod 删除时永不触发的只读弹窗死代码（删除模式下本就不显示垃圾箱）

## V4.1.0 (2026-05-30)

### 统一包结构（破坏性变更）

- **本地**：Mod 脚本迁至 `js/mods/_localmods/<包名>/` 包根；配置键 `local:<包名>:<脚本基名>`
- **工坊**：取消 `js/mods/` 子目录，脚本与 `preview.png`、`modloader.json` 均在订阅包根
- **共用**：`discoverPackageScripts` 扫描包根一层 `.js`；本地/工坊均支持 preview 缩略 + 点击弹窗
- **安装**：拖/选单个 `.js` → `_localmods/<基名>/<基名>.js`；整 mods 文件夹仍复制到 `js/mods/` 根
- **删除**：本地 Mod **整包删除** `_localmods/<包名>/`；多脚本包确认框列出全部脚本；删除后重排 order 并写回 config
- **迁移**：`tools/migrate-local-mods-to-localmods.js`、`tools/migrate-mod-config-keys.js`（不内置管理器）
- **文档**：`docs/V4.1_unified_package_plan.md`、`docs/使用手册.md`

## V4.0.1 (2026-05-30)

### 工坊规范收紧

- **变更**：工坊脚本**必须**位于 `js/mods/`；不再扫描包根目录 `.js`
- **安全**：`modloader.json` 的 `entries` 仅接受文件名（如 `YourMod.js`），带路径的项忽略，固定解析为 `js/mods/<文件名>`
- **新增**：工坊包 `preview.png`（与 `modloader.json` 同目录）；详情区右上角展示，缺失显示「无预览图」
- **文档**：`V4_workshop_作者规范.md` 同步包结构与安全说明

## V4.0.0 (2026-05-28)

### 后续改进

- **修复**：插件模式时序——`injectStyles` 在样式已存在时仍同步配置；`deferLoadEnabledModsRuntime` 延迟加载；`window.load` 已触发时立即 bootstrap；工坊关闭时清理 `_workshop` 桥接
- **修复**：启动时 `ensureModLoaderConfigFile` 生成/补全 `modloader_config.json` 的 `workshop` 段（此前仅切换主题时才写入文件）
- **移除**：`workshop_sim` / `useDevSim` / `workshop_subscriptions.json` 开发模拟（RMMZ 无法加载游戏目录外工坊路径，自测请用 `steamapps/workshop/content/4379740/`）
- **UX**：工坊详情显示「工坊订阅」为 `ID & modloader.json 名称`；来源区三行说明（Steam创意工坊 / 管理器限制 / Steam 订阅）
- **自测**：工坊包 `3000000004` 多脚本（核心 + @base + @orderAfter）演示
- **修复**：多脚本包列表名使用各脚本文件名，不再共用 `modloader.json` 的 `title`
- **修复**：工坊 Mod 可正常排序（`readOnly` 仅限制删除/拖放安装）
- **修复**：依赖检测 modLookup 恢复 V3.17 逻辑，工坊 Mod 仅额外按 `ws:<id>:<脚本名>` 中的脚本名注册
- **修复**：`mod_config` 无记录的工坊/本地新 Mod 排在已有 Mod 之后（按配置最大 order 递增）
- **UX**：筛选为「本地」或「创意工坊」时禁用排序，悬停排序按钮显示提示
- **自测**：`workshop/content/4379740/` 测试包 3000000001~4
- **文档**：`V4_IMPLEMENTATION_PLAN.md` 同步为已实现说明；作者规范补充安全与信任说明

### Steam 创意工坊（磁盘扫描）

- **新增**：`workshop` 配置段（`steamAppId=4379740`、`steamLibraryPath`）
- **新增**：`scanLocalMods` / `scanWorkshopMods` / `scanAllMods`，工坊 Mod 使用 `ws:<fileId>:<name>` 配置键
- **新增**：Mod 对象扩展 `loadPath`、`source`、`workshopId`、`workshopRoot`、`subscribed`、`readOnly`、`installState`
- **变更**：`loadEnabledModsRuntime` 使用 `mod.loadPath` 加载（非 `mod.id`）
- **新增**：UI 筛选（全部/本地/创意工坊）、刷新工坊按钮、工坊角标与只读删除保护

## V3.17.1 (2026-05-28)

### 多语言与标题按钮

- **移除**：`initLangFallback()` 硬编码简中兜底表（仅保留语言包 + zh_CN 回退）
- **清理**：删除 V3.17.0 已废弃的 plugins 重置相关翻译键
- **修复**：确认对话框误用 `button.ok`（语言包仅有 `dialog.ok`）导致按钮显示为 key
- **修复**：标题入口按钮改为 `window.load` 后创建，并内联 `display:none` 避免闪现

## V3.17.0 (2026-05-28)

### 运行时加载（不再写入 plugins.js，其更新后mod不再失效，不需要一键恢复了。）

- **重构**：Mod 开关/参数/排序仅保存至 `mod_config.json`，不再调用 `updatePluginsJs` 改写 `plugins.js`
- **新增**：`PluginManager.setup` Hook，在官方插件加载完毕后按 `order` 调用 `loadEnabledModsRuntime` 加载 Mod
- **新增**：`buildModFinalParameters`、`installBootstrapHooks`、`installWindowLoadFallback`（插件模式首轮兜底）
- **新增**：`cleanupLegacyModEntriesFromPluginsJs`，启动时自动清理旧版 `__isMod` / `../mods/` 注册条目
- **移除**：`updatePluginsJs`、`checkPluginsReset` 及「plugins.js 被重置」恢复对话框

## V3.16.1 (2026-05-23)

### 环境兼容性调整

- **新增**：非 Steam 正版环境使用提示，引导用户前往正确环境或使用旧版整合包
- **说明**：为保障维护效率，后续版本将仅支持 Steam 正版环境运行。非正版用户可继续使用 V3.1 旧版整合包（已停止更新）

## V3.16.0 (2026-05-19)

### 多语言支持 + 系统设置面板

#### 多语言系统

- **新增**：多语言支持体系，采用 `config/language/` 文件夹 + 独立语言包 JSON 文件方案
- **新增**：内置 3 种语言包
  - 简体中文（`zh_CN.json`）—— 同时也是翻译兜底语言
  - 繁体中文（`zh_TW.json`）
  - English（`en.json`）
- **新增**：自动扫描发现机制 —— 扫描 `config/language/` 目录下所有 `.json` 文件，下拉列表自动拓展
- **新增**：`initLangFallback()` 硬编码简中兜底表 —— 即使语言包文件缺失，界面也不会崩溃
- **新增**：`t(key)` 翻译函数 —— 三重兜底链：当前语言包 → zh_CN 语言包 → 代码硬编码兜底表 → key 原始值
- **新增**：`loadLanguageConfigs()` 扫描加载所有语言包文件
- **新增**：`getAvailableLanguages()` 获取已安装语言列表，排序：简体中文 → 繁体中文 → English → 其余按字母
- **新增**：`getLanguageDisplayName()` 获取语言自身文字显示名称
- **新增**：`setLanguage()` 切换语言并自动保存到 `modloader_config.json`
- **新增**：`refreshAllUIText()` 统一刷新界面所有文字
- **新增**：语言设置在切换时即时生效，不触发"有未保存的修改"判定

#### 系统设置面板

- **新增**：⚙ 齿轮图标（系统设置入口），位于模组管理器标题左侧
- **新增**：`ml-settings-gear` 点击展开下拉卡片，hover 旋转动画
- **新增**：`ml-settings-card` 下拉卡片面板，包含语言下拉框和主题切换按钮
- **新增**：点击卡片外部自动关闭，非模态弹窗交互
- **重构**：主题切换从头部 ☀️/🌙 emoji 移入设置卡片，改为"暗黑主题/暖色主题"两个按钮
- **新增**：主题设置也通过 `ml_theme` 保存到 `modloader_config.json`，合并写入不丢失现有配置
- **优化**：齿轮图标根据主题自动适应配色

#### 国际化改造

- **重构**：Mod 管理器全部界面文字替换为 `t('key')` 翻译调用，约 50+ 个翻译标识符
  - 覆盖范围：标题、按钮、详情面板、参数编辑、安装/删除/排序模式、确认对话框、错误提示等
- **新增**：`getDbLabel()` 数据库类型标签翻译函数
- **新增**：依赖检测报错消息（`dep.*`）、数据库标签（`db.*`）、降级提示（`param.db*`）等翻译支持
- **修复**：`t('title')` 在语言系统初始化前被调用导致显示 key 名的问题
- **修复**：多处翻译 key 缺失导致的界面显示原始 key 名问题
- **修复**：安装界面拖放提示文字被误改写的问题

## V3.15.2 (2026-05-18)

### 依赖检测5状态判定 + 配置全量重写

#### 依赖检测5状态判定
- **重构**：依赖检测算法完全重写，从简单"缺失/通过"二元判断升级为5种状态精准判定
  - ✅ **PASS**：依赖插件存在且已开启且排序正确
  - 🔴 **GAME_DISABLED**：游戏原生前置插件未开启
  - 🔴 **NOT_FOUND**：缺少前置插件
  - 🔴 **MOD_DISABLED**：前置Mod插件未开启
  - 🔴 **WRONG_ORDER**：前置Mod插件已开启但排序错误
- **重构**：`getGamePluginInfo()` 替代原 `getGamePluginNames()`，返回 `Map<name, {enabled}>` 支持检测"存在但未开启"的原生插件
- **重构**：`checkModDependencies()` 内部新增 `checkSingleDep()` 函数实现3步检测流程
- **重构**：`getModDepStatus()` 返回值从 `{baseMissing, orderAfterMissing}` 改为 `{baseDetails, orderAfterDetails}`，包含详细原因说明
- **优化**：`toggleMod()` 弹框消息从笼统"缺失"改为逐条列出具体原因
- **优化**：`renderDetail()` 每个依赖项显示插件名 + 原因说明文本，纵向排列
- **新增**：CSS `.ml-dep-item` 和 `.ml-dep-reason` 样式，依赖项行容器和原因说明文本

#### 配置全量重写
- **重构**：`saveAllChanges()` 函数改为全量重写配置，解决手动删除mod后的僵尸信息残留
  - 旧逻辑：读取已有配置 → 增量更新 → 保存
  - 新逻辑：新建空对象 → 只写入当前mod → 保存
- **优化**：玩家手动删除 `js/mods/` 下的 .js 文件后，该mod的配置条目会在下次保存时自动清除

## V3.15.1 (2026-05-18)

### 中文插件名依赖检测修复

- **修复**：中文插件名（如"分解界面UI"）依赖检测失效的Bug
- **重构**：`parseDependencyList()` 算法改进，不再以"是否含中文字符"作为区分标准，统一以 `.js` 后缀作为唯一分界标记
  - 含 `.js` 的 token：提取到 `.js` 为止，去后缀
  - 不含 `.js` 的 token：直接作为插件名
- **测试**：12个测试用例全部通过，覆盖纯英文、纯中文、中英文混合等各种场景

## V3.15.0 (2026-05-18)

### 前置插件依赖检测功能

#### 核心依赖检测系统
- **新增**：`parseDependencyList(rawStr)` 函数，支持4种格式的 `@base` / `@orderAfter` 解析
  - 标准带/不带 `.js` 格式
  - 非标准混中文无空格/有空格格式
  - 自动丢弃中文说明文本
  - 自动去重处理
- **新增**：`getGamePluginNames()` 函数，读取 `plugins.js` 获取已开启的游戏原生插件集合
- **新增**：`checkModDependencies(modList)` 核心检测函数
  - `@base` 检测：前置插件必须存在且已开启
  - `@orderAfter` 检测：前置插件必须存在且已开启且排序在当前mod之前
- **新增**：`refreshDependencyCheck()` / `getModDepStatus(mod)` 全局缓存系统，避免重复计算

#### UI 警告提示
- **优化**：`renderModList()` 中 toggle-thumb 显示警告色
  - `@base` 缺失 → 红色警告
  - `@orderAfter` 缺失 → 黄色警告
- **优化**：`toggleMod()` 开启mod时检测依赖状态，弹框确认后才执行
  - `@base` 缺失提示"可能导致游戏崩溃"
  - `@orderAfter` 缺失提示"可能导致插件失效"
- **新增**：`doToggleMod()` 函数，从原 `toggleMod` 拆分出的实际执行开关逻辑
- **优化**：`renderDetail()` 依赖文本颜色和图标
  - 缺失 → 红色/黄色文本 + ❌ 图标
  - 通过 → 绿色文本 + ✔ 图标
- **优化**：进入管理器、排序变动、安装/删除mod、全部关闭等操作后自动刷新依赖检测

#### CSS 样式
- **新增**：`modloader.css` 新增依赖警告样式类
  - `.ml-dep-base-warning`：toggle-thumb 红色警告
  - `.ml-dep-order-warning`：toggle-thumb 黄色警告
  - `.ml-dep-list`：依赖列表容器
  - 多种文本/标签颜色类
- **优化**：`injectStyles()` 内联降级CSS同步添加所有依赖警告样式

## V3.14.0 (2026-05-17)

### CSS 分离 + 暗黑/暖色双主题系统

#### CSS 外部化

- **重构**：将约 1337 行 CSS 从 ModLoader.js 内联模板字符串提取到外部文件 `js/mods/config/modloader.css`
- **重构**：`injectStyles()` 改为运行时通过 `fs.readFileSync()` 读取外部 CSS 文件
- **新增**：`getFallbackCSS_ml()` 降级函数 —— CSS 文件缺失时使用内置紧凑版 CSS（约 80 行），确保 UI 不崩溃
- **优化**：ModLoader.js 从约 6100 行缩减至约 4900 行（减少约 20%）

#### 暗黑/暖色双主题

- **新增**：使用 `html[data-ml-theme]` 属性控制主题，支持 `"dark"`（暗黑）和 `"warm"`（暖色）两套配色
- **新增**：暖色主题配色方案 —— 米白/浅驼背景 + 深棕文字 + 珊瑚橙强调色
- **新增**：主题切换按钮（☀️/🌙），位于模组管理器头部 `(日志)` 链接旁
- **新增**：主题自动保存到独立配置文件 `js/mods/config/modloader_config.json`，与 Mod 配置完全解耦
- **修复**：大量硬编码颜色替换为 CSS 变量引用（43 处），暖色主题下 UI 元素颜色完整覆盖
- **修复**：struct/table 区域 14 处幽灵变量引用（`--ml-text`→`--ml-text-primary`, `--ml-primary`→`--ml-accent`）
- **修复**：安装 Mod 界面（拖放区、文字、按钮背景）改用 CSS 变量，跟随主题切换
- **修复**：输入框聚焦光晕、滑动条滑轨、下拉框选项背景等组件色系完整适配暖色主题
- **修复**：拨动开关关闭态改为"已禁用"徽章背景色（`--ml-danger-bg`），消除暖色下与背景融为一体的问题
- **修复**：主题切换不再触发"有未保存的修改"提示

#### 新增 RGB 分量变量

- **新增**：`--ml-accent-rgb`、`--ml-danger-rgb`、`--ml-warning-rgb` 变量，支持跨主题的 `rgba(var(...), alpha)` 用法

## V3.13.1 (2026-05-17)

### 更新日志查看器

- **新增**：版本号后 `(日志)` 链接，点击可查看 `docs/modloader_CHANGELOG.md` 更新日志
- **新增**：`parseMarkdownToHtml()` 简易 Markdown→HTML 解析器（零依赖，~65 行）
  - 支持 `#`/`##`/`###`/`####` 标题、`- ` 列表、`**粗体**`、`` `代码` ``、`---` 分割线
- **新增**：`showChangelog()` / `hideChangelog()` 弹窗函数
- **新增**：更新日志弹窗 CSS 样式（宽版模态弹窗，支持 ESC/遮罩/按钮关闭）

## V3.13.0 (2026-05-16)

### 参数支持阶段2：Schema 模板系统 + struct/table 参数类型

#### 新增标签

- **新增**：`@text` 标签支持，可为参数指定中文显示名称，覆盖原始参数名
- **新增**：`@define-schema` 标签，定义可复用的 struct/table 字段模板（JSON 数组格式）
- **新增**：`@schema` 标签，在 struct/table 参数中引用已定义的 Schema 模板

#### 新增参数类型

- **新增**：`struct` 类型 —— 折叠式结构体编辑器，支持无限层级嵌套
  - 子字段支持所有已有参数类型（number/boolean/string/select/color/actor/item 等）
  - 递归渲染，支持 struct 内嵌套 struct（深度标识 CSS 类 `ml-struct-depth-N`）
  - 数据存储格式：`JSON.stringify(内部对象)`
  - 详情面板显示摘要：`{3字段: x, y, z}`
- **新增**：`table` 类型 —— 可增删行的表格列表编辑器
  - 支持添加行、删除行、上移/下移行操作
  - 每行是按照 Schema 模板渲染的完整表单项
  - 数据存储格式：`JSON.stringify(["JSON(行1)", "JSON(行2)", ...])`（双重转义）
  - 详情面板显示摘要：`3 行数据`

#### Schema 模板系统

- **新增**：`parseSchemaDefinitions()` 函数 —— 扫描 `@define-schema` 并存入全局 `_schemaDictionary`
- **新增**：Schema 模板支持 JSON 数组格式定义，自动解析每个字段的 name/type/text/default/min/max/step/options/schema
- **新增**：`generateDefaultFromSchema()` 函数 —— struct/table 类型省略 `@default` 时自动生成 JSON 默认值
- **新增**：struct/table 参数自动挂载 `schemaFields` 子参数列表给渲染器使用

#### 数据收集与保存

- **新增**：`collectStructData()` 函数 —— 递归从 DOM 收集 struct 折叠面板的子字段值
- **新增**：`collectTableData()` 函数 —— 从 DOM 收集 table 所有行的数据并序列化为双重转义格式
- **新增**：保存按钮回调中在写入前自动收集 struct/table 类型的 DOM 数据

#### UI 渲染

- **新增**：`renderStructSubFields()` 函数 —— 递归渲染 struct 子字段，支持所有参数类型
- **新增**：`createTableRow()` 函数 —— 根据 Schema 模板创建表格数据行
- **新增**：struct 折叠面板 CSS 样式（`.ml-struct-details`、`.ml-struct-summary` 等）
- **新增**：table 表格 CSS 样式（`.ml-table-container`、`.ml-table-row` 等）
- **新增**：嵌套 struct 深度标识样式（`.ml-struct-depth-1` 到 `.ml-struct-depth-3`）

#### 详情面板摘要

- **新增**：struct 类型在详情面板显示字段数量摘要
- **新增**：table 类型在详情面板显示行数摘要

## V3.9.1 (2026-05-15)

### 元数据解析优化

- **新增**：添加 `@version` 标签支持，版本号显示更规范
- **修复**：`@help` 内容每行开头的 `*` 标记未去除导致显示异常的问题
- **修复**：帮助信息中的 `@version` 等文本被误解析为元数据标签的问题
- **优化**：解析流程与官方插件管理器保持一致，提升兼容性

## V3.9.0

### 参数编辑功能大升级

- **新增**：数值类型参数在有 min 和 max 时，显示滑动条，支持更直观的调整
- **新增**：滑动条支持自定义 step（@step 标签），自动计算合适的步长
- **新增**：点击滑动条数值可以原地编辑，更精准调整
- **新增**：支持长文本类型（note/multiline\_string），使用多行文本编辑框
- **新增**：支持数据库引用类型（actor/skill/item/weapon/armor/enemy/state），显示下拉选择
- **新增**：数据库引用类型在数据库未加载时降级为文本输入，并有红色提示
- **优化**：详情面板正确显示长文本和数据库引用类型的值
- **优化**：数据库引用类型在详情面板中尝试显示对象名称而不是 ID
- **修复**：滑动条步长固定为 1 导致小数参数无法正确调整的问题

## V3.8.0

### 元数据增强

- **新增**：详情面板显示 `@version`、`@base`、`@orderAfter`、`@orderBefore` 标签信息
- **优化**：这些信息只在有数据时才显示，避免空行
- **优化**：所有标签显示为中文，提升用户体验

## V3.7.0

### UI/功能完善

- **新增**：一键全关按钮，可以一次性关闭所有开启的 Mod
- **优化**：一键全关功能和手动点击关闭效果一致，不自动保存，需手动保存后生效

## V3.6.1

### 发布准备

- **优化**：默认日志级别设置为 0，减少控制台输出
- **优化**：浏览本地文件时打开控制台的功能仅在日志级别 >= 3 时启用
- **完善**：开源协议文本，包含完整的 MIT 许可证中英文版本

## V3.6.0

### UI/功能完善

- **新增**：安装按钮点击时检测未保存修改，提示保存后进入
- **新增**：浏览文件支持多选 js 文件，一次性导入清单
- **新增**：mods 文件夹导入也显示清单，区分新增/更新 mod
- **新增**：导入新 mod 自动排到最后，保存 order 配置
- **优化**：非 js 文件过滤逻辑完善，不显示在清单但正常复制
- **优化**：安装界面 UI 升级，白色虚线拖拽区域，拖入变蓝色特效
- **优化**：删除 mod 功能修复，正确删除配置和更新 plugins.js
- **修复**：新 mod 排序 order 从 19 开始的 bug

## V3.5.0

### UI/功能大更新

- **新增**：【安装 Mod】按钮，点击后弹出全屏拖放界面
- **新增**：在安装界面支持浏览本地文件选择 Mod（笨比友好）
- **新增**：【删除 Mod】按钮，开启删除模式后每个 Mod 尾部显示红底🗑️
- **新增**：删除前检测未保存修改，提示删除时会自动保存
- **优化**：拖放功能移到单独界面，完全不影响排序拖拽！
- **优化**：完整支持拖放整个 mods 文件夹（使用 Node.js fs API）
- **优化**：去掉列表里的拖放区域，界面更清爽

## V3.4.0

### 拖放添加 Mod 功能

- **新增**：支持直接拖放单个 `.js` 文件到 Mod 管理器添加 Mod
- **新增**：支持拖放整个 mods 文件夹（未来完整支持）
- **新增**：重复文件检测，提示用户选择覆盖、重命名或取消
- **优化**：无论是空状态还是有 Mod 的状态，都支持拖放
- **优化**：拖放区域有视觉反馈，体验更棒！

## V3.3.2

### 自动检测游戏更新功能

- **新增**：打开模组管理器时，自动检测 plugins.js 是否被游戏更新重置
- **新增**：如果检测到重置，弹出提示对话框，一键还原所有 Mod 配置
- **优化**：笨比友好，再也不用手动还原开关 Mod 了！

## V3.3.1

### 帮助文档优化

- **优化**：帮助文档更新，详细说明两种使用方式（注入模式/插件模式）
- **修正**：去掉不必要的模式切换参数

## V3.3.0

### 排序功能大更新

- **新增**：模组加载顺序排序功能，支持拖拽排序和手动输入序号
- **新增**：排序功能开关，默认关闭，开启时可拖拽，关闭时不可拖拽
- **新增**：手动保存功能，只有点击保存按钮才会保存修改
- **新增**：未保存修改提示，关闭时弹出确认
- **新增**：通用键盘事件修复方案，覆盖整个管理器界面（主界面+参数编辑）
- **优化**：详情面板去掉重复序号显示
- **优化**：切换不同模组时详情面板滚动条重置到顶部

## V3.2.0

### 参数设置优化

- **新增**：数值类型的参数一键最小（Min）、最大（Max）功能
- **修改**：部分 UI 显示优化，提升用户体验

## V3.0.0

### 原生 UI 交互重构

- **优化**：原生 UI 交互过于原始，操作反人类：用 DOM 重构了 UI 交互
- **新增**：参数修改新增支持颜色类型

## V2.0.0

### 参数编辑功能

- **新增**：参考了 sora 的自定义立绘功能，加入了修改参数的 UI 交互
- **支持**：数值、开关、文本、单选下拉类型参数

## V1.0.0

### 基础框架构建

- **新增**：支持游戏内开关 mod
- **新增**：通过注入技术，不再让玩家手改 plugins.js

