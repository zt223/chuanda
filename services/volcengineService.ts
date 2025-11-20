import { StyleCategory, Language } from "../types";

// 火山引擎豆包大模型API配置
const API_ENDPOINT = "/api/v3";
const MODEL_NAME = "doubao-seedream-4-0-250828"; // 豆包视觉图像生成模型

/**
 * 火山引擎API请求辅助函数
 */
const callVolcengineAPI = async (endpoint: string, payload: any, apiKey: string) => {
  const response = await fetch(`${API_ENDPOINT}${endpoint}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(`火山引擎API错误: ${errorData.error?.message || response.statusText}`);
  }

  return response.json();
};

/**
 * 图像生成API请求辅助函数
 */
const callVolcengineImageAPI = async (payload: any, apiKey: string) => {
  const response = await fetch(`${API_ENDPOINT}/images/generations`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(`火山引擎API错误: ${errorData.error?.message || response.statusText}`);
  }

  return response.json();
};

/**
 * 豆包图像生成API请求辅助函数
 */
const callDoubaoImageAPI = async (payload: any, apiKey: string) => {
  // 使用正确的API端点
  const url = `${API_ENDPOINT}/images/generations`;
  
  console.log("API请求URL:", url);
  console.log("API请求payload:", JSON.stringify(payload, null, 2));
  console.log("API密钥前缀:", apiKey.substring(0, 10) + "...");
  
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify(payload)
    });

    console.log("API响应状态:", response.status, response.statusText);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error("API错误响应:", errorText);
      throw new Error(`豆包API错误 (${response.status}): ${errorText}`);
    }

    const responseData = await response.json();
    console.log("API响应数据:", JSON.stringify(responseData, null, 2));
    return responseData;
  } catch (error) {
    console.error("API请求失败:", error);
    throw error;
  }
};

/**
 * Helper to strip the data prefix from base64 string if present
 */
const stripBase64Prefix = (base64: string): string => {
  return base64.replace(/^data:image\/[a-z]+;base64,/, "");
};

const PROMPTS = {
  en: {
    role: "You are a fashion stylist.",
    // Updated prompts to specifically include the items in mockData.ts
    // Added "Wide angle" and "Zoom out" to compensate for lack of vertical aspect ratio support in config
    casual: "Create a photorealistic FULL BODY shot (including feet) of a fashion model wearing this item. The model MUST be wearing Classic White Sneakers, a Vintage Denim Jacket over the item, and holding a Canvas Tote Bag. Style: Relaxed, stylish Casual. Setting: Natural, bright lifestyle street. COMPOSITION: Wide angle, zoomed out, center subject with space above head and below feet.",
    business: "Create a photorealistic FULL BODY shot (including feet) of a professional model wearing this item. The model MUST be wearing a Structured Blazer over the item, Slim Fit Trousers (if the item is a top) or matching bottom, and Leather Loafers. Style: Sharp Business attire. Setting: Clean, modern office. COMPOSITION: Wide angle, zoomed out, center subject with space above head and below feet.",
    night_out: "Create a photorealistic FULL BODY shot (including feet) of a fashion model wearing this item. The model MUST be wearing Strappy Stilettos, Statement Earrings, and holding a Velvet Clutch. Style: Glamorous Night Out. Setting: Atmospheric evening lighting. COMPOSITION: Wide angle, zoomed out, center subject with space above head and below feet.",
    
    instruction: "The first image is the main clothing item. Generate a high-quality, photorealistic image of a model actually wearing this item. The item must look identical to the input. ENSURE THE SHOES AND ACCESSORIES LISTED ARE VISIBLE.",
    modelInstruction: "The second image is a reference model. You MUST generate the image using this model's physical characteristics (face, hair, body type, skin tone). The model is wearing the item from the first image.",
    editInstruction: "Edit this image based on the following instruction. Maintain the photorealistic look of the model and the outfit."
  },
  zh: {
    role: "你是一位时尚造型师。",
    // Updated prompts to specifically include the items in mockData.ts
    // Added "广角" and "拉远镜头" to compensate for lack of vertical aspect ratio support in config
    casual: "生成一张【包含头部到脚部】的完整全身逼真模特照。模特穿着此单品，并【必须搭配】：简约小白鞋、复古牛仔外套（穿在身上或搭在肩上）、手提帆布托特包。风格：轻松时尚的休闲街拍。光线：明亮自然的户外。构图：广角全身照，镜头拉远，确保头部上方和脚下留有空间。",
    business: "生成一张【包含头部到脚部】的完整全身逼真职业模特照。模特穿着此单品，并【必须搭配】：职场西装外套、修身西裤（如果输入是上衣）或合适下装、真皮乐福鞋。风格：干练的职场商务。背景：干净现代的办公室。构图：广角全身照，镜头拉远，确保头部上方和脚下留有空间。",
    night_out: "生成一张【包含头部到脚部】的完整全身逼真模特照。模特穿着此单品，并【必须搭配】：细高跟凉鞋、手拿丝绒晚宴包、佩戴明显的水晶耳环。风格：迷人的晚宴派对。光线：富有氛围感的晚间灯光。构图：广角全身照，镜头拉远，确保头部上方和脚下留有空间。",
    
    instruction: "第一张图片是核心衣物单品。生成一张高质量、逼真的模特上身效果图。必须确保模特身上的这件单品与输入图片一致。**请务必展示全身，确保鞋子和手包清晰可见**。",
    modelInstruction: "第二张图片是参考模特。请务必使用此人的面部特征、发型、体型和肤色作为模特来生成图片。模特穿着第一张图的衣物。",
    editInstruction: "根据以下指令编辑此图片。保持模特和服装的高度逼真感。"
  }
};

/**
 * Generates an outfit based on an input image and a specific style category.
 * Optional: Accepts a second image as a model reference.
 */
export const generateOutfitImage = async (
  base64Image: string,
  mimeType: string,
  style: StyleCategory,
  lang: Language = 'en',
  modelImage?: string,
  modelMimeType?: string
): Promise<string> => {
  
  const apiKey = process.env.VOLCENGINE_API_KEY;
  console.log("环境变量检查 - NODE_ENV:", process.env.NODE_ENV);
  console.log("环境变量检查 - VOLCENGINE_API_KEY存在:", !!apiKey);
  
  if (!apiKey) {
    throw new Error("缺少火山引擎API密钥，请设置VOLCENGINE_API_KEY环境变量");
  }

  const rawBase64 = stripBase64Prefix(base64Image);
  const t = PROMPTS[lang];

  // Prompt engineering for specific styles
  let stylePrompt = "";
  switch (style) {
    case StyleCategory.CASUAL:
      stylePrompt = t.casual;
      break;
    case StyleCategory.BUSINESS:
      stylePrompt = t.business;
      break;
    case StyleCategory.NIGHT_OUT:
      stylePrompt = t.night_out;
      break;
  }

  let prompt = `${t.role} ${stylePrompt} ${t.instruction}`;
  
  // 构建消息内容
  const messages: any[] = [
    {
      role: "user",
      content: [
        {
          type: "image_url",
          image_url: {
            url: `data:${mimeType};base64,${rawBase64}`
          }
        }
      ]
    }
  ];

  // If a model reference image is provided, add it to the messages and update prompt
  if (modelImage && modelMimeType) {
    const rawModelBase64 = stripBase64Prefix(modelImage);
    messages[0].content.push({
      type: "image_url",
      image_url: {
        url: `data:${modelMimeType};base64,${rawModelBase64}`
      }
    });
    prompt += ` ${t.modelInstruction}`;
  }

  // Add text prompt
  messages[0].content.push({
    type: "text",
    text: prompt
  });

  try {
    // 使用豆包图像生成API，使用正确的请求格式
    const payload: any = {
      model: MODEL_NAME,
      prompt: prompt,
      response_format: {
        type: "b64_json"
      }
    };

    // 如果有参考图像，添加到请求中
    if (modelImage && modelMimeType) {
      payload.input_image = `data:${modelMimeType};base64,${stripBase64Prefix(modelImage)}`;
    } else {
      // 如果没有参考图像，使用输入图像
      payload.input_image = `data:${mimeType};base64,${stripBase64Prefix(base64Image)}`;
    }

    console.log("生成搭配图像 - 准备发送请求...");
    const response = await callDoubaoImageAPI(payload, apiKey);

    // 提取图像数据
    if (response.data && response.data.length > 0) {
      const imageData = response.data[0].b64_json;
      if (imageData) {
        return `data:image/png;base64,${imageData}`;
      }
    }
    
    console.error("豆包API响应:", JSON.stringify(response, null, 2));
    throw new Error("豆包API未返回图像数据。模型可能过滤了响应。");
  } catch (error) {
    console.error("生成搭配图像时出错:", error);
    throw error;
  }
};

/**
 * Edits an existing generated image based on a text prompt.
 */
export const editOutfitImage = async (
  base64Image: string,
  mimeType: string,
  editPrompt: string,
  lang: Language = 'en'
): Promise<string> => {
  
  const apiKey = process.env.VOLCENGINE_API_KEY;
  if (!apiKey) {
    throw new Error("缺少火山引擎API密钥，请设置VOLCENGINE_API_KEY环境变量");
  }

  const rawBase64 = stripBase64Prefix(base64Image);
  const t = PROMPTS[lang];

  try {
    // 使用豆包图像生成API，使用正确的请求格式
    const payload = {
      model: MODEL_NAME,
      prompt: `${t.editInstruction}: ${editPrompt}`,
      input_image: `data:${mimeType};base64,${rawBase64}`,
      response_format: {
        type: "b64_json"
      }
    };

    console.log("编辑搭配图像 - 准备发送请求...");
    const response = await callDoubaoImageAPI(payload, apiKey);

    // 提取图像数据
    if (response.data && response.data.length > 0) {
      const imageData = response.data[0].b64_json;
      if (imageData) {
        return `data:image/png;base64,${imageData}`;
      }
    }
    
    throw new Error("编辑图像时豆包API未返回图像数据。");
  } catch (error) {
    console.error("编辑搭配图像时出错:", error);
    throw error;
  }
};