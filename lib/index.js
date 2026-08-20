import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "手机摄影";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "phone_photo",
    description: "手机摄影：按参数返回摄影构图方案。",
    parameters: {"scene":{"type":"string","description":"场景（日常/夜景/人像/美食/自拍/旅行），默认日常"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const scene = a.scene || "日常";
  const rows = {
    "日常": { tips: ["擦镜头", "点按对焦+调曝光", "开启网格线"], tip: "网格线帮三分法构图" },
    "夜景": { tips: ["用夜景模式", "手机稳定（倚靠）", "避免数码变焦"], tip: "夜景模式手持数秒，尽量稳" },
    "人像": { tips: ["人像模式（虚化）", "逆光拍剪影/轮廓", "连拍抓表情"], tip: "人像模式主体与背景有距离" },
    "美食": { tips: ["俯拍45°", "侧光/窗边光", "后期提亮"], tip: "手机近摄能力强，拍细节" },
    "自拍": { tips: ["前置广角", "光线找窗户", "连拍选表情"], tip: "前置镜头广角畸变，脸别太近" },
    "旅行": { tips: ["广角拍大景", "人小景大", "拍当地人+人文"], tip: "旅行照加人更有故事感" },
  };
  const r = rows[scene] || rows["日常"];
  return { output: { scene, tips: r.tips, tip: r.tip, note: "手机摄影：先构图（网格线）→对焦曝光（点按）→稳定（连拍/夜景）；光线>后期。" } };
})(args),
  }));
}

export { apply, inject, name };
