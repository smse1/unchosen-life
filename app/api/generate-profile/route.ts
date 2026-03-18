import OpenAI from "openai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      age,
      stage,
      major,
      city,
      question,
      stability,
      priority,
      feedback,
      decisionStyle,
      workStyle,
    } = body ?? {};

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "未检测到 OPENAI_API_KEY，请先在环境变量中配置。" },
        { status: 500 }
      );
    }

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const prompt = `
你是《未选择的人生》产品中的“用户画像分析引擎”。

你的任务不是算命，也不是断言真实未来。
你只能基于用户当前输入，生成克制、具体、有人味的画像分析。

请根据下面的用户资料，输出一个 JSON 对象，字段必须严格为：
{
  "summaryTitle": "一句画像标题",
  "summaryText": ["第一段分析", "第二段分析", "第三段分析"]
}

要求：
1. summaryTitle 简洁、有判断感，但不能夸张玄学。
2. summaryText 必须是长度为 3 的字符串数组。
3. 每一段都要具体、自然、像一个认真理解用户处境后的总结。
4. 不要说“我预测”“命运”“注定”之类的话。
5. 不要输出 JSON 之外的任何多余内容。

用户资料如下：
- 年龄：${age || "未填写"}
- 当前阶段：${stage || "未填写"}
- 专业 / 方向：${major || "未填写"}
- 所在城市：${city || "未填写"}
- 当前最重要的问题：${question || "未填写"}
- 稳定 / 冒险倾向：${stability || "未填写"}
- 更看重什么：${priority || "未填写"}
- 反馈偏好：${feedback || "未填写"}
- 决策风格：${decisionStyle || "未填写"}
- 推进方式：${workStyle || "未填写"}
`;

    const response = await client.responses.create({
      model: "gpt-5-mini",
      input: prompt,
    });

    const rawText = response.output_text?.trim();

    if (!rawText) {
      return NextResponse.json(
        { error: "模型没有返回有效内容。" },
        { status: 500 }
      );
    }

    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      return NextResponse.json(
        {
          error: "模型返回内容不是合法 JSON。",
          raw: rawText,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(parsed);
  } catch (error) {
    console.error("generate-profile error:", error);
    return NextResponse.json(
      { error: "生成画像失败，请检查 API Key、额度或网络连接。" },
      { status: 500 }
    );
  }
}