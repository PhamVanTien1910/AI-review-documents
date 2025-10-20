import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import { HumanMessage } from '@langchain/core/messages';
import langdetect from 'langdetect';

const llm = new ChatGoogleGenerativeAI({
  apiKey: process.env.GEMINI_API_KEY,
  model: 'models/gemini-2.5-flash',
  temperature: 0.2,
});

export async function analyzeDocumentNode(state: any) {
  const { documentText, documentName, previousReview } = state;
  const detectedLang = langdetect.detect(documentText)[0].lang;

  const languageInstruction =
    detectedLang === 'vi'
      ? 'Hãy phản hồi bằng tiếng Việt.'
      : 'Please respond in English.';

  let prompt = `You are an expert document reviewer. Analyze the following document and provide a comprehensive review.
    ${languageInstruction}
    Document Name: ${documentName}
    Document Content:
    ---
    ${documentText}
    ---

    Please provide:
    1. Summary of the document
    2. Key strengths
    3. Areas for improvement
    4. Specific recommendations
    5. Overall quality score (1-10)

    Format your response clearly with sections.`;

  if (previousReview) {
    prompt += `\n\nPrevious Review:\n${previousReview}\n\nPlease provide an IMPROVED review based on the previous feedback. Highlight what has been improved or changed from the previous version.`;
  }

  const message = new HumanMessage(prompt);
  const response = await llm.invoke([message]);

  return {
    ...state,
    review: response.content,
    improvementNotes: previousReview ? 'Review improved based on previous feedback' : 'Initial review',
  };
}