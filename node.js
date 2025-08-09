require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');
const cloudinary = require('cloudinary').v2;
const path = require('path');

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const bot = new TelegramBot(process.env.TELEGRAM_BOT_TOKEN, { polling: true });

bot.onText(/\/generate/, async (msg) => {
  const chatId = msg.chat.id;
  try {
    // ဥပမာ local funny video path (သို့) generate video file path
    const videoPath = path.resolve(__dirname, 'videos', 'funny_sample.mp4');

    // Cloudinary upload
    const result = await cloudinary.uploader.upload(videoPath, {
      resource_type: 'video',
      folder: 'mlbb_funny_videos',
    });

    // Telegram user ကို Cloudinary video URL ပို့ပေးမယ်
    await bot.sendMessage(chatId, 'ဒီမှာ သင့် funny video ပါ👇');
    await bot.sendVideo(chatId, result.secure_url);
  } catch (error) {
    console.error(error);
    await bot.sendMessage(chatId, 'Video generate/upload မှားယွင်းနေပါတယ်။ ပြန်ကြိုးစားပါ။');
  }
});

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, 'မင်္ဂလာပါ! MLBB Funny Bot ကိုကြိုဆိုပါတယ် 🎉\n\n/generate လို့ရိုက်ပြီး video ရယူပါ။');
});