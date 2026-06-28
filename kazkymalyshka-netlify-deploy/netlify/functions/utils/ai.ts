import OpenAI from 'openai';
import fs from 'fs';
import path from 'path';
import type { StoryJson, Locale } from './types.js';
import { getBooksDir } from './db.js';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const LANGUAGE_NAMES: Record<Locale, string> = {
  uk: 'Ukrainian',
  en: 'English',
  ru: 'Russian',
  pl: 'Polish',
};

export async function generateStory(
  childName: string,
  childAge: number,
  traits: string[],
  language: Locale
): Promise<StoryJson> {
  const langName = LANGUAGE_NAMES[language];
  const traitsStr = traits.length > 0 ? traits.join(', ') : 'curious and kind';

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    response_format: { type: 'json_object' },
    messages: [
      {
        role: 'system',
        content: `You are a children's book author. Write a personalized story for a ${childAge}-year-old child named ${childName}. 
The child is ${traitsStr}.
Write the story in ${langName}.
Return JSON with this exact structure:
{
  "title": "Story title in ${langName}",
  "pages": [
    { "text": "Page text (2-4 sentences, age-appropriate)", "image_prompt": "Detailed illustration prompt featuring ${childName} as the main character" }
  ]
}
Create exactly 8 pages. Each image_prompt should describe a consistent children's book illustration style: warm watercolor, soft colors, friendly characters. Always mention "${childName}" as the child character with consistent appearance.`,
      },
      {
        role: 'user',
        content: `Create a magical adventure story for ${childName}, age ${childAge}.`,
      },
    ],
    temperature: 0.8,
    max_tokens: 4000,
  });

  const content = response.choices[0]?.message?.content;
  if (!content) throw new Error('No story generated');

  const story = JSON.parse(content) as StoryJson;
  if (!story.title || !Array.isArray(story.pages) || story.pages.length === 0) {
    throw new Error('Invalid story structure');
  }
  return story;
}

export async function generateImage(
  prompt: string,
  bookId: string,
  pageIndex: number,
  referencePhotoPath?: string | null
): Promise<string> {
  const stylePrefix =
    "Children's book illustration, warm watercolor style, soft pastel colors, friendly and whimsical, high quality digital art. ";
  const fullPrompt = stylePrefix + prompt;

  const response = await openai.images.generate({
    model: 'dall-e-3',
    prompt: fullPrompt,
    n: 1,
    size: '1024x1024',
    quality: 'standard',
    response_format: 'b64_json',
  });

  const b64 = response.data[0]?.b64_json;
  if (!b64) throw new Error('No image generated');

  const booksDir = path.join(getBooksDir(), bookId);
  if (!fs.existsSync(booksDir)) {
    fs.mkdirSync(booksDir, { recursive: true });
  }

  const filename = pageIndex === -1 ? 'cover.png' : `page-${pageIndex}.png`;
  const filePath = path.join(booksDir, filename);
  fs.writeFileSync(filePath, Buffer.from(b64, 'base64'));

  return `/api/books/${bookId}/images/${filename}`;
}

export async function generateBookImages(
  bookId: string,
  pages: Array<{ image_prompt: string }>,
  childName: string,
  onProgress?: (current: number, total: number) => void
): Promise<Array<{ image_path: string }>> {
  const results: Array<{ image_path: string }> = [];

  for (let i = 0; i < pages.length; i++) {
    const enhancedPrompt = `${pages[i].image_prompt}. The main child character is named ${childName}, appearing consistently across all pages.`;
    const imagePath = await generateImage(enhancedPrompt, bookId, i);
    results.push({ image_path: imagePath });
    onProgress?.(i + 1, pages.length);
  }

  return results;
}
