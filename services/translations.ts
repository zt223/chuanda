
import { StyleCategory } from "../types";

type Translation = {
  headerTitle: string;
  headerSubtitle: string;
  appTitle: string;
  appSubtitle: string;
  appSubtitleHighlight: string;
  uploadTitle: string;
  uploadSubtitle: string;
  supports: string;
  consulting: string;
  generating: string;
  curatedTitle: string;
  generatedBy: string;
  download: string;
  share: string;
  shareFail: string;
  edit: string;
  editPlaceholder: string;
  availableInStore: string;
  footer: string;
  errorGeneric: string;
  buyNow: string;
  visitStore: string;
  nearestStore: string;
  distance: string;
  close: string;
  categories: Record<StyleCategory, string>;
  // New fields
  uploadModelTitle: string;
  uploadModelSubtitle: string;
  uploadClothTitle: string;
  uploadClothSubtitle: string;
  useDefaultModel: string;
  customModel: string;
  generate: string;
  remove: string;
};

export const translations: Record<'en' | 'zh', Translation> = {
  en: {
    headerTitle: "Wuyan Stylist",
    headerSubtitle: "AI Fashion Assistant",
    appTitle: "What to wear?",
    appSubtitle: "Upload a clothing item. We'll design the look and find matching items from",
    appSubtitleHighlight: "our collection",
    uploadTitle: "Upload a clothing item",
    uploadSubtitle: "Upload an item (skirt, shirt, etc.)",
    supports: "Supports JPG, PNG, WebP",
    consulting: "Consulting AI Stylist...",
    generating: "Generating outfits...",
    curatedTitle: "Curated Looks & Products",
    generatedBy: "",
    download: "Download",
    share: "Share",
    shareFail: "Sharing is not supported on this browser. Please save the image manually.",
    edit: "Edit",
    editPlaceholder: "e.g. Add a red scarf...",
    availableInStore: "Available in Store",
    footer: "",
    errorGeneric: "Failed to generate outfits. Please try a clear photo of a clothing item.",
    buyNow: "Buy Now",
    visitStore: "Visit Store",
    nearestStore: "Nearest Store",
    distance: "Distance",
    close: "Close",
    categories: {
      [StyleCategory.CASUAL]: "Casual",
      [StyleCategory.BUSINESS]: "Business",
      [StyleCategory.NIGHT_OUT]: "Night Out"
    },
    // New
    uploadModelTitle: "Model Reference (Optional)",
    uploadModelSubtitle: "Upload your own photo",
    uploadClothTitle: "Clothing Item (Required)",
    uploadClothSubtitle: "Upload the item to style",
    useDefaultModel: "Using AI Model",
    customModel: "Custom Model",
    generate: "Generate Outfits",
    remove: "Remove"
  },
  zh: {
    headerTitle: "无颜简汇穿搭师",
    headerSubtitle: "AI 时尚助手",
    appTitle: "今天穿什么？",
    appSubtitle: "上传一件单品，我们为您设计搭配，并从",
    appSubtitleHighlight: "我们的系列中推荐",
    uploadTitle: "上传衣物单品",
    uploadSubtitle: "上传一件衣服 (裙子, 衬衫, 等)",
    supports: "支持 JPG, PNG, WebP",
    consulting: "正在咨询 AI 搭配师...",
    generating: "正在生成搭配方案...",
    curatedTitle: "精选搭配 & 推荐单品",
    generatedBy: "",
    download: "保存",
    share: "分享",
    shareFail: "您的浏览器不支持直接分享，请保存图片后发送。",
    edit: "编辑",
    editPlaceholder: "例如：加一条红围巾...",
    availableInStore: "推荐单品",
    footer: "",
    errorGeneric: "生成失败。请尝试上传一张清晰的衣物照片。",
    buyNow: "立即购买",
    visitStore: "到店购买",
    nearestStore: "最近门店",
    distance: "距离",
    close: "关闭",
    categories: {
      [StyleCategory.CASUAL]: "休闲",
      [StyleCategory.BUSINESS]: "职场",
      [StyleCategory.NIGHT_OUT]: "晚宴派对"
    },
    // New
    uploadModelTitle: "模特参考图 (可选)",
    uploadModelSubtitle: "上传您自己或指定模特照片",
    uploadClothTitle: "衣物单品 (必选)",
    uploadClothSubtitle: "上传需要搭配的衣物",
    useDefaultModel: "使用 AI 模特",
    customModel: "自定义模特",
    generate: "一键生成搭配",
    remove: "移除"
  }
};
