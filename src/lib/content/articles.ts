import { decibelChart } from "./decibel-chart.ts";
import { soundDetails } from "./decibel-details/index.ts";
import { noiseHealth } from "./noise-health.ts";
import { noiseReduction } from "./noise-reduction.ts";
import { hearingProtection } from "./hearing-protection.ts";
import { chinaNoiseStandards } from "./china-noise-standards.ts";
import { workplaceNoiseStandards } from "./workplace-noise-standards.ts";
import { professionalMeter } from "./professional-meter.ts";
import { decibelUnits } from "./decibel-units.ts";
import { translations as t, type SiteContent } from "./types.ts";

const mdnAudio = {
  title: "MDN · Web Audio API",
  url: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API",
};
const mdnInput = {
  title: "MDN · getUserMedia",
  url: "https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia",
};

export const articles: SiteContent[] = [
  noiseHealth,
  noiseReduction,
  hearingProtection,
  chinaNoiseStandards,
  workplaceNoiseStandards,
  decibelUnits,
  {
    id: "phone-accuracy",
    slug: "knowledge/phone-decibel-accuracy",
    kind: "article",
    updated: "2026-11-23",
    title: t(
      "手机测分贝准吗？常见误差与测量方法",
      "Are Phone Decibel Meters Accurate?",
      "手機測分貝準嗎？常見誤差與測量方法",
    ),
    summary: t(
      "手机测分贝准不准，要看设备、软件和测量条件。了解读数不一致的原因，按同一设备、位置和距离比较声音变化，分清读数修正的作用，以及何时需要专业声级计或检测。",
      "Why do phones show different decibel readings? Learn how microphones, audio processing and distance affect results, how to compare noise consistently and when you need a professional meter.",
      "手機測分貝準不準，要看裝置、軟體和量測條件。瞭解讀數不一致的原因，按同一裝置、位置和距離比較聲音變化，分清讀數修正的作用，以及何時需要專業噪音計或檢測。",
    ),
    description: t(
      "手机测分贝准不准，要看设备、软件和测量条件。了解麦克风灵敏度、自动增益、降噪、声源距离与摆放位置为什么会改变读数，按同一设备和设置比较开关窗或家电运行前后的声音变化。文章说明手动读数修正能做什么、不能做什么，区分专业应用的验证结果与本站未经校准的网页估算，并列出投诉、职业暴露等需要专业声级计或检测服务的情况及准备方向。",
      "Why do phones show different decibel readings? Learn how microphones, audio processing and distance affect results, how to compare noise consistently and when you need a professional meter.",
      "手機測分貝準不準，要看裝置、軟體和量測條件。瞭解麥克風靈敏度、自動增益、降噪、聲源距離與擺放位置為什麼會改變讀數，依同一裝置和設定比較開關窗或家電運轉前後的聲音變化。文章說明手動讀數修正能做什麼、不能做什麼，區分專業軟體的驗證結果與本站未經校正的網頁估算，並列出申訴、職業暴露等需要專業噪音計或檢測服務的情況及準備方向。",
    ),
    takeaway: t(
      "手机测分贝能否测准，要看设备、软件和测量条件。本站的读数是未经专业校准的估算，更适合在同一设备与位置下比较声音变化。需要准确声级或正式检测时，请选择专业测量。",
      "Repeat observations with the same device and settings can reveal changes. Without a verified reference, digital input level is not environmental sound pressure level.",
      "手機測分貝能否測準，要看裝置、軟體和量測條件。本站的讀數是未經專業校正的估算，更適合在同一裝置與位置下比較聲音變化。需要準確聲級或正式檢測時，請選擇專業量測。",
    ),
    sections: [
      {
        id: "purpose",
        tocTitle: t("先看适用范围", "What can I use it for?", "先看適用範圍"),
        title: t(
          "手机测分贝，哪些结果可以参考？",
          "What can I use it for?",
          "手機測分貝，哪些結果可以參考？",
        ),
        paragraphs: [
          t(
            "比较空调开关、关窗前后的声音时，先保持设备、位置和测量条件一致，再看一段时间的读数与趋势。更换手机后，不能把两个显示值直接当成同一尺度比较。",
            "Comparing an appliance on and off is a different task from checking compliance. The first needs repeatable conditions. The second also needs suitable instruments, methods and an applicable standard.",
            "比較空調開關、關窗前後的聲音時，先保持裝置、位置和量測條件一致，再看一段時間的讀數與趨勢。更換手機後，不能把兩個顯示值直接當成同一尺度比較。",
          ),
          t(
            "本站默认显示“通用估算 · 未修正”，未经专业校准，也没有完成跨设备声学精度验证。本站没有可承诺的统一误差范围；需要准确的环境声级时，应使用适合用途的专业测量。",
            "This tool defaults to a noise estimate without professional calibration for observing change. The generic mapping has not undergone cross-device acoustic accuracy validation. Optional manual adjustment changes the estimate live, without certifying the browser as a sound level meter.",
            "本站預設顯示「通用估算 · 未修正」，未經專業校正，也沒有完成跨裝置聲學精度驗證。本站沒有可承諾的統一誤差範圍；需要準確的環境聲級時，應使用適合用途的專業量測。",
          ),
        ],
      },
      {
        id: "devices",
        tocTitle: t("误差与测量方法", "Why can two phones disagree?", "誤差與量測方法"),
        title: t(
          "为什么不同手机读数不一样？",
          "Why can two phones disagree?",
          "為什麼不同手機讀數不一樣？",
        ),
        paragraphs: [
          t(
            "麦克风型号、朝向、手机壳遮挡、与声源的距离和周围背景声，都会影响读数。系统或浏览器还可能自动调节输入音量、降噪或消除回声；本站会请求关闭这些处理，是否实际关闭仍取决于设备和浏览器。",
            "Sensitivity, frequency response, orientation, an obstructed microphone and distance all affect the input. Browsers and operating systems may also apply gain control, noise reduction or echo cancellation. A request to disable processing does not guarantee the device will do so.",
            "麥克風型號、朝向、手機殼遮擋、與聲源的距離和周圍背景聲，都會影響讀數。系統或瀏覽器還可能自動調節輸入音量、降噪或消除回聲；本站會請求關閉這些處理，是否實際關閉仍取決於裝置和瀏覽器。",
          ),
        ],
        items: [
          t(
            "固定同一设备、麦克风、距离和朝向，保持相同的输入设置与读数修正值。",
            "Keep the device, input, distance and orientation fixed, and note the conditions.",
            "固定同一裝置、麥克風、距離和朝向，保持相同的輸入設定與讀數修正值。",
          ),
          t(
            "把设备放稳，再比较开关窗或家电前后的声音；避免手持摩擦、风吹麦克风和突然移动。",
            "Avoid handling noise, wind at the microphone and sudden movement.",
            "把裝置放穩，再比較開關窗或家電前後的聲音；避免手持摩擦、風吹麥克風和突然移動。",
          ),
          t(
            "在背景声相近时重复观察，记下位置、距离和家电状态。结合一段时间的读数与趋势，避免只比较两次最高值。",
            "Repeat the observation and keep its context, rather than only a maximum number.",
            "在背景聲相近時重複觀察，記下位置、距離和家電狀態。結合一段時間的讀數與趨勢，避免只比較兩次最高值。",
          ),
        ],
      },
      {
        id: "reference",
        tocTitle: t("读数修正的作用", "What does manual adjustment change?", "讀數修正的作用"),
        title: t(
          "手动修正后，读数就准确了吗？",
          "What does manual adjustment change?",
          "手動修正後，讀數就準確了嗎？",
        ),
        paragraphs: [
          t(
            "手动修正只是给当前估算值整体加上或减去一个数。它不会自动补偿手机在不同声音频率、大小下的差异，也不能解决自动调节音量或声音过强造成的失真。更换麦克风或输入设置后，需要重新核对修正值。",
            "Manual adjustment adds to or subtracts from the generic estimate, changing only its display scale. It cannot correct microphone response across frequencies and levels, eliminate gain changes or repair clipping. Changing the microphone or input settings resets the adjustment; check it again.",
            "手動修正只是給目前估算值整體加上或減去一個數。它不會自動補償手機在不同聲音頻率、大小下的差異，也不能解決自動調節音量或聲音過強造成的失真。更換麥克風或輸入設定後，需要重新核對修正值。",
          ),
          t(
            "某个手机应用的准确度验证，只适用于对应的设备、软件和测试条件。例如 NIOSH 声级计应用有自己的验证条件，相关结果不能当成本网页或所有手机的准确度保证。",
            "An accuracy result belongs to the hardware, software and test conditions that were validated. A result from another application is not an accuracy guarantee for this website or every phone.",
            "某個手機應用程式的準確度驗證，只適用於對應的裝置、軟體和測試條件。例如 NIOSH 噪音計應用程式有自己的驗證條件，相關結果不能當成本網頁或所有手機的準確度保證。",
          ),
        ],
      },
      {
        id: "choose",
        tocTitle: t("需要专业检测吗", "When do I need professional measurement?", "需要專業檢測嗎"),
        title: t(
          "什么时候需要声级计或专业检测？",
          "When do I need professional measurement?",
          "什麼時候需要噪音計或專業檢測？",
        ),
        paragraphs: [
          t(
            "日常想了解声音有没有变化，可以先按相同条件反复观察。需要知道准确环境声级、判断是否符合噪音规定，或用于职业噪音和健康相关决定时，应先确定测量目的、适用标准与设备要求，再选择声级计或专业检测服务。",
            "For observing change, start with the generic estimate and fixed conditions. With a reference meter, follow the adjustment guide to change the estimate live. For legal, occupational or health decisions, use an appropriate professional assessment.",
            "日常想瞭解聲音有沒有變化，可以先按相同條件反覆觀察。需要知道準確環境聲級、判斷是否符合噪音規定，或用於職業噪音和健康相關決定時，應先確定量測目的、適用標準與裝置要求，再選擇噪音計或專業檢測服務。",
          ),
        ],
      },
    ],
    sources: [
      mdnInput,
      {
        title: "CDC/NIOSH · Sound Level Meter App and its validation conditions",
        url: "https://www.cdc.gov/niosh/noise/about/app.html",
      },
    ],
    related: ["db-dba", "calibration", "dbfs-spl", "microphone-help", "when-professional-meter"],
  },
  {
    id: "dbfs-spl",
    slug: "knowledge/dbfs-vs-db-spl",
    kind: "article",
    updated: "2026-10-25",
    title: t(
      "dBFS 与 dB SPL 有什么区别？为什么读数不同",
      "dBFS vs dB SPL: Why Do Meter Readings Differ?",
      "dBFS 與 dB SPL 有什麼區別？為什麼讀數不同",
    ),
    description: t(
      "手机、网页和专业声级计测出来为什么不同？用简单说明了解 dBFS 与 dB SPL 的区别，看看本站如何估算分贝、手动修正会改变什么，以及比较读数时需要注意的设备和测量条件。",
      "Why do browser, phone and sound level meter readings differ? Understand dBFS vs dB SPL, how this tool estimates decibels and what a manual adjustment changes, with simple examples.",
      "手機、網頁和專業噪音計測出來為什麼不同？用簡單說明瞭解 dBFS 與 dB SPL 的區別，看看本站如何估算分貝、手動修正會改變什麼，以及比較讀數時需要注意的裝置和測量條件。",
    ),
    takeaway: t(
      "网页先读到麦克风产生的数字输入，而声级计测量的是声压。前者通常用 dBFS 表示，后者常写作 dB SPL。没有当前设备的可靠参考关系，就不能把两个数字直接当成同一回事。",
      "A browser reads digital microphone input, while a sound level meter measures sound pressure. These use different references, called dBFS and dB SPL. Without a reliable reference for the current input, the two numbers cannot be treated as equivalent.",
      "網頁先讀到麥克風產生的數字輸入，而聲級計測量的是聲壓。前者通常用 dBFS 表示，後者常寫作 dB SPL。沒有當前裝置的可靠參考關係，就不能把兩個數字直接當成同一回事。",
    ),
    sections: [
      {
        id: "chain",
        title: t(
          "从空气中的声音，到屏幕上的数字",
          "From air pressure to a number on screen",
          "從空氣中的聲音，到螢幕上的數字",
        ),
        paragraphs: [
          t(
            "麦克风先把声学信号转换为电信号，设备输入链路再将其转为数字采样。灵敏度、输入增益和音频处理会影响同一个声音最终产生多大的采样值。网页读取的是这条链路末端的数据。",
            "A microphone converts an acoustic signal into an electrical one, then the input chain produces digital samples. Sensitivity, gain and processing affect those samples. The browser reads data at the end of this chain.",
            "麥克風先把聲學訊號轉換為電訊號，裝置輸入鏈路再將其轉為數字取樣。靈敏度、輸入增益和音訊處理會影響同一個聲音最終產生多大的取樣值。網頁讀取的是這條鏈路末端的資料。",
          ),
          t(
            "因此，两套输入链路的 -40 dBFS 不一定对应同一个环境声级。把一个固定常数加到所有设备读数上，不能建立可靠的声压级对应关系。",
            "Consequently, -40 dBFS from two input chains need not represent the same environmental level. Adding a fixed constant to all devices does not establish a reliable sound pressure relationship.",
            "因此，兩套輸入鏈路的 -40 dBFS 不一定對應同一個環境聲級。把一個固定常數加到所有裝置讀數上，不能建立可靠的聲壓級對應關係。",
          ),
        ],
      },
      {
        id: "rms",
        title: t(
          "麦克风输入的数字怎么算？",
          "How is the microphone input level calculated?",
          "麥克風輸入的數字怎麼算？",
        ),
        paragraphs: [
          t(
            "本站对采样窗口求均方能量，采用 10 × log10(均方能量)，以满幅样本幅度 1 为参考，标为 RMS dBFS。这里不采用将满幅正弦定义为 0 的其他计量约定。",
            "This tool uses 10 × log10(mean square energy), referenced to a full-scale sample amplitude of 1, labelled RMS dBFS. It does not use conventions that define a full-scale sine wave as 0.",
            "本站對取樣視窗求均方能量，採用 10 × log10(均方能量)，以滿幅樣本幅度 1 為參考，標為 RMS dBFS。這裡不採用將滿幅正弦定義為 0 的其他計量約定。",
          ),
          t(
            "在这个约定下，幅度为 1 的理想正弦约为 -3.01 dBFS。数字零输入的对数是负无穷，原始计算使用 -100 dBFS 下限；主界面换算后保留 ≤ 标记，并提示它不是房间的实际声学下限。",
            "With this convention, an ideal sine of amplitude 1 is about -3.01 dBFS. Digital zero has a logarithm of negative infinity. Raw calculations use a -100 dBFS floor; the converted display retains a ≤ marker and explains that this is not the room's acoustic floor.",
            "在這個約定下，幅度為 1 的理想正弦約為 -3.01 dBFS。數字零輸入的對數是負無窮，原始計算使用 -100 dBFS 下限；主介面換算後保留 ≤ 標記，並提示它不是房間的實際聲學下限。",
          ),
        ],
      },
      {
        id: "estimate",
        title: t(
          "手动修正如何影响估算读数？",
          "How does manual adjustment change the estimate?",
          "手動修正如何影響估算讀數？",
        ),
        paragraphs: [
          t(
            "本站默认通用模型为 generic-rms-v1：估算 dB = RMS dBFS + 100。例如原始 -40 dBFS 显示约 60 dB。100 是用于粗略显示的产品假设，不是设备灵敏度或通用声压换算常数，没有获得跨设备声学精度验证。仪表 0–150 的刻度也不代表经过验证的测量量程。",
            "The default generic-rms-v1 model is estimated dB = RMS dBFS + 100: for example, -40 dBFS displays about 60 dB. The offset of 100 is a product assumption for rough display, not device sensitivity or a universal SPL conversion, and has no cross-device acoustic validation. The 0–150 dial is not a validated measurement range.",
            "本站預設通用模型為 generic-rms-v1：估算 dB = RMS dBFS + 100。例如原始 -40 dBFS 顯示約 60 dB。100 是用於粗略顯示的產品假設，不是裝置靈敏度或通用聲壓換算常數，沒有獲得跨裝置聲學精度驗證。儀表 0–150 的刻度也不代表經過驗證的測量量程。",
          ),
          t(
            "开启读数修正后，可在通用估算上实时加减 −50 至 +50 dB。例如原始 −40 dBFS 默认显示约 60 dB，修正 +5 后约为 65 dB。仪表、统计和趋势一起更新，报告保留修正值与模型。手动修正不是 dBA 或认证测量，历史参考校准记录仍按原口径显示。",
            "Enable Adjust reading to add or subtract −50 to +50 dB from the generic estimate live. Raw −40 dBFS normally displays about 60 dB; +5 makes it about 65 dB. The meter, statistics and trend update together, and reports retain the adjustment and model. This is not dBA or a certified measurement. Legacy reference-calibrated records retain their original scale.",
            "開啟讀數修正後，可在通用估算上即時加減 −50 至 +50 dB。例如原始 −40 dBFS 預設顯示約 60 dB，修正 +5 後約為 65 dB。儀表、統計和趨勢一起更新，報告保留修正值與模型。手動修正不是 dBA 或認證測量，歷史參考校正記錄仍按原口徑顯示。",
          ),
        ],
      },
      {
        id: "average",
        title: t(
          "为什么不能直接平均分贝数字？",
          "Why not simply average decibel numbers?",
          "為什麼不能直接平均分貝數字？",
        ),
        paragraphs: [
          t(
            "分贝是对数值。本站先对实际观察到的采样窗口能量求均值，再转回分贝；例如 -20 与 -40 dBFS 两个等权窗口，能量均值约为 -22.97 dBFS，而不是 -30。",
            "Decibels are logarithmic. This tool averages the energy of observed sample windows before converting back. Two equally weighted windows at -20 and -40 dBFS produce an energy mean of about -22.97 dBFS, rather than -30.",
            "分貝是對數值。本站先對實際觀察到的取樣視窗能量求均值，再轉回分貝；例如 -20 與 -40 dBFS 兩個等權視窗，能量均值約為 -22.97 dBFS，而不是 -30。",
          ),
          t(
            "这是抽样窗口统计，并非对全部时间进行连续积分的专业 LAeq。记录中的最高值也是观察窗口最高值，不是专业峰值声压指标。",
            "These are sampled-window statistics, not a professional continuously integrated LAeq. The recorded maximum is a window maximum, not a professional peak sound pressure metric.",
            "這是抽樣視窗統計，並非對全部時間進行連續積分的專業 LAeq。記錄中的最高值也是觀察視窗最高值，不是專業峰值聲壓指標。",
          ),
        ],
      },
    ],
    sources: [
      mdnAudio,
      {
        title: "MDN · AnalyserNode.getFloatTimeDomainData",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/AnalyserNode/getFloatTimeDomainData",
      },
    ],
    related: ["db-dba", "how-it-works", "phone-accuracy", "calibration", "guide"],
  },
  decibelChart,
  ...soundDetails.map((detail) => detail.content),
  {
    id: "microphone-help",
    slug: "knowledge/microphone-permission",
    kind: "article",
    updated: "2026-10-25",
    title: t(
      "麦克风打不开怎么办？网页权限与设备排查",
      "Microphone Not Working? Fix Browser Access",
      "麥克風打不開怎麼辦？網頁權限與裝置排查",
    ),
    summary: t(
      "分贝测试没反应，或一直提示等待麦克风？按问题检查浏览器和系统权限、设备连接与应用占用，找到授权被拒绝、找不到输入或测量突然中断时的处理方法，恢复噪音测试。",
      "Decibel meter not responding or waiting for the microphone? Check browser and system permissions, device connections and app conflicts to fix denied access, missing inputs or interrupted capture.",
      "分貝測試沒反應，或一直提示等待麥克風？依問題檢查瀏覽器和系統權限、裝置連線與應用程式占用，找到授權被拒絕、找不到輸入或測量突然中斷時的處理方法，恢復噪音測試。",
    ),
    description: t(
      "分贝测试没反应，或一直提示等待麦克风？从安全连接、浏览器授权和系统权限开始，检查设备连接、输入选择及其他应用占用，区分授权被拒绝、找不到麦克风、无法读取和采集中断等情况。按步骤恢复测量，了解后台与锁屏限制，以及结束后怎样停止访问麦克风。页面说明输入信号与估算分贝的区别；未获得数据时，不把零值当作测量成功。",
      "Decibel meter not responding or waiting for the microphone? Check browser and system permissions, device connections and app conflicts to fix denied access, missing inputs or interrupted capture.",
      "分貝測試沒反應，或一直提示等待麥克風？從安全連線、瀏覽器授權和系統權限開始，檢查裝置連線、輸入選擇及其他應用程式占用，區分授權被拒絕、找不到麥克風、無法讀取和採集中斷等情況。依步驟恢復測量，瞭解背景與鎖定螢幕的限制，以及結束後怎樣停止存取麥克風。頁面說明輸入訊號與估算分貝的區別；未取得資料時，不把零值當作測量成功。",
    ),
    takeaway: t(
      "先确认页面使用安全连接，再区分授权等待、权限未获得和设备读取失败。未采集到数据时，界面不会用零值假装测量成功。",
      "Check the secure connection, then distinguish a pending request, access not granted and an unreadable device. Missing input is never presented as a successful zero reading.",
      "先確認頁面使用安全連線，再區分授權等待、權限未獲得和裝置讀取失敗。未採集到資料時，介面不會用零值假裝測量成功。",
    ),
    sections: [
      {
        id: "waiting",
        title: t(
          "一直停在“等待授权”",
          "The permission request stays pending",
          "一直停在“等待授權”",
        ),
        paragraphs: [
          t(
            "浏览器允许用户暂不回答权限请求，因此等待不一定意味着程序卡住。检查地址栏或浏览器的权限提示；不准备授权时可以取消等待，再按需要重新开始。",
            "A browser may leave the request pending until you choose. Look for its permission prompt or address-bar indicator. You can cancel the wait and start again later.",
            "瀏覽器允許使用者暫不回答權限請求，因此等待不一定意味著程式卡住。檢查位址列或瀏覽器的權限提示；不準備授權時可以取消等待，再按需要重新開始。",
          ),
          t(
            "取消不会修改浏览器已记住的权限。即使之前的请求稍后返回了音轨，本站也会立即释放，不把它接到下一次会话。",
            "Cancelling does not change permissions remembered by the browser. If an earlier request returns an audio track late, this tool releases it rather than attaching it to a later session.",
            "取消不會修改瀏覽器已記住的權限。即使之前的請求稍後返回了音軌，本站也會立即釋放，不把它接到下一次會話。",
          ),
        ],
      },
      {
        id: "denied",
        title: t(
          "提示未获得麦克风权限",
          "Microphone access was not granted",
          "提示未獲得麥克風權限",
        ),
        paragraphs: [
          t(
            "查看当前网站的麦克风权限，并检查系统是否允许这个浏览器访问麦克风。在手机上，App 内置浏览器可能有额外限制；可尝试在 Safari、Chrome 等系统浏览器中打开。具体入口会随浏览器与系统版本变化。",
            "Check microphone permission for the current site and whether the operating system permits this browser to use it. An in-app browser may impose extra limits; try Safari, Chrome or another system browser. The exact settings vary by version.",
            "檢視當前網站的麥克風權限，並檢查系統是否允許這個瀏覽器存取麥克風。在手機上，App 內建瀏覽器可能有額外限制；可嘗試在 Safari、Chrome 等系統瀏覽器中開啟。具體入口會隨瀏覽器與系統版本變化。",
          ),
          t(
            "访问被拒绝也可能与页面策略或不安全连接有关，并不总是用户点了拒绝。使用本站 HTTPS 地址或本地开发的 localhost；不要为使用工具关闭浏览器安全保护。",
            "Access may also be blocked by a document policy or an insecure connection. It is not always a user rejection. Use the HTTPS site or localhost for development; do not disable browser security to use the tool.",
            "存取被拒絕也可能與頁面策略或不安全連線有關，並不總是使用者點了拒絕。使用本站 HTTPS 地址或本地開發的 localhost；不要為使用工具關閉瀏覽器安全保護。",
          ),
        ],
      },
      {
        id: "input",
        title: t(
          "没有设备，或设备无法读取",
          "No input was found or it could not be read",
          "沒有裝置，或裝置無法讀取",
        ),
        paragraphs: [
          t(
            "麦克风选择旁的小信号柱反映原始输入幅度，状态文字说明是否正在采集。信号柱很低不自动代表设备故障，也不等于房间安静；主仪表中的估算噪音分贝使用单独标注的估算口径。",
            "The small bars beside Microphone reflect raw input amplitude, while the text indicates capture status. Low bars alone do not establish a device fault or a quiet room. The main noise estimate uses its separately labelled estimation scale.",
            "麥克風選擇旁的小訊號柱反映原始輸入幅度，狀態文字說明是否正在採集。訊號柱很低不自動代表裝置故障，也不等於房間安靜；主儀表中的估算噪音分貝使用單獨標註的估算口徑。",
          ),
          t(
            "确认麦克风已连接、未被系统禁用，并选中需要的输入。外接设备移除或浏览器记住了已经不存在的设备时，先选择默认麦克风重试。设备读取失败时，可结束其他正在占用麦克风的应用，再重新开始。",
            "Confirm the microphone is connected and enabled, and choose the intended input. If an external input was removed or the browser remembers an unavailable device, retry with the default microphone. Close other apps using it if the input cannot be read.",
            "確認麥克風已連線、未被系統停用，並選中需要的輸入。外接裝置移除或瀏覽器記住了已經不存在的裝置時，先選擇預設麥克風重試。裝置讀取失敗時，可結束其他正在佔用麥克風的應用，再重新開始。",
          ),
        ],
      },
      {
        id: "interrupted",
        title: t(
          "切到后台、锁屏或输入突然中断",
          "The page moves to the background or capture stops",
          "切到背景、鎖定螢幕或輸入突然中斷",
        ),
        paragraphs: [
          t(
            "手机系统可能暂停后台页面或音频上下文。首版在页面离开前台或输入结束时停止本次测量，保留已取得的有效摘要。它不承诺锁屏或后台整夜监测。返回后重新开始，并核对输入与读数修正。",
            "Mobile systems can suspend a background page or its audio context. This version stops when the page leaves the foreground or the input ends, keeping the valid summary. It does not promise overnight or lock-screen monitoring. Start again and check the input and adjustment.",
            "手機系統可能暫停背景頁面或音訊上下文。首版在頁面離開前臺或輸入結束時停止本次測量，保留已取得的有效摘要。它不承諾鎖定螢幕或背景整夜監測。返回後重新開始，並核對輸入與讀數修正。",
          ),
        ],
      },
      {
        id: "privacy",
        title: t("结束后怎样停止访问？", "How does access stop?", "結束後怎樣停止存取？"),
        paragraphs: [
          t(
            "点击结束后，本站停止音轨；开启同步录音时会先整理尾部采样，再关闭音频上下文。浏览器仍可能保留你为网站授予的权限，可在网站权限界面更改。录音默认关闭，开启后可播放、下载，并在保存报告时选择将同次录音保存在当前浏览器，供历史记录下载 MP3、PCM；音频不上传，也不嵌入数据摘要。",
            "Finishing stops the tracks and closes the audio context after any recording tail is collected. Your browser may remember the site's permission; change it in site settings when you choose. Recording is off by default. Optional audio can be played, downloaded and saved with its report in this browser for later MP3 / PCM downloads. Audio is never uploaded or embedded in data summaries.",
            "點選結束後，本站停止音軌；開啟同步錄音時會先整理尾部取樣，再關閉音訊上下文。瀏覽器仍可能保留你為網站授予的權限，可在網站權限介面更改。錄音預設關閉，開啟後可播放、下載，並在儲存報告時選擇將同次錄音儲存在當前瀏覽器，供歷史記錄下載 MP3、PCM；音訊不上傳，也不嵌入資料摘要。",
          ),
        ],
      },
    ],
    sources: [
      mdnInput,
      {
        title: "MDN · Permissions-Policy: microphone",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Permissions-Policy/microphone",
      },
    ],
    related: ["guide", "privacy", "phone-accuracy"],
  },
  professionalMeter,
];
