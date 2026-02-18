
import { GoogleGenAI, Type } from "@google/genai";
import { Question } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateQuestionsBatch = async (categoryAr: string, categoryEn: string, count: number): Promise<Question[]> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `صمم ${count} سؤالاً مختلفاً عن رمضان في فئة "${categoryAr}" / "${categoryEn}". 
      ملاحظة هامة جداً: يجب أن تكون الأسئلة والخيارات والمعلومات مبنية حصراً على معتقدات وتاريخ وفقه "مذهب أهل البيت (الشيعة الإمامية)". 
      - أريد الأسئلة والخيارات والشرح باللغتين العربية والإنجليزية.
      - تنوع في مستوى الصعوبة بين (سهل، متوسط، صعب).
      - ذكر الأئمة (ع) بصيغة التبجيل.
      - الإجابة يجب أن تكون مصفوفة JSON تحتوي على كائنات الأسئلة.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              textAr: { type: Type.STRING },
              textEn: { type: Type.STRING },
              optionsAr: { type: Type.ARRAY, items: { type: Type.STRING } },
              optionsEn: { type: Type.ARRAY, items: { type: Type.STRING } },
              correctAnswer: { type: Type.INTEGER },
              difficultyAr: { type: Type.STRING },
              difficultyEn: { type: Type.STRING },
              explanationAr: { type: Type.STRING },
              explanationEn: { type: Type.STRING }
            },
            required: ['textAr', 'textEn', 'optionsAr', 'optionsEn', 'correctAnswer', 'difficultyAr', 'difficultyEn', 'explanationAr', 'explanationEn']
          }
        }
      }
    });

    const questions: any[] = JSON.parse(response.text || '[]');
    return questions.map((q, index) => ({
      id: Date.now() + index,
      category: categoryAr,
      ...q
    }));
  } catch (error) {
    console.error("Error generating questions batch:", error);
    return [];
  }
};

export const getRamadanFact = async (lang: 'ar' | 'en' | string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `أعطني معلومة رمضانية قصيرة ومفيدة جداً (حوالي ٢٠ كلمة) مرتبطة بفضائل أهل البيت (ع) في شهر رمضان. اللغة المطلوبة: ${lang === 'ar' ? 'العربية' : 'الإنجليزية'}.`,
    });
    return response.text || (lang === 'ar' ? "شهر رمضان هو ربيع القرآن." : "Ramadan is the spring of the Quran.");
  } catch (error) {
    return lang === 'ar' ? "رمضان شهر الصبر والمواساة." : "Ramadan is the month of patience.";
  }
};
