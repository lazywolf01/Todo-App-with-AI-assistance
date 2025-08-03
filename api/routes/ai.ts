import express, { type Request, type Response } from 'express';
import OpenAI from 'openai';

const router = express.Router();

// Initialize OpenAI client only if API key is available
let openai: OpenAI | null = null;
if (process.env.OPENAI_API_KEY) {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
}

/**
 * POST /api/ai/ask - Send question to AI and get response
 */
router.post('/ask', async (req: Request, res: Response): Promise<void> => {
  try {
    const { question } = req.body;
    
    if (!question || typeof question !== 'string' || question.trim().length === 0) {
      res.status(400).json({
        success: false,
        error: 'Question is required and must be a non-empty string'
      });
      return;
    }

    if (!openai) {
      res.status(500).json({
        success: false,
        error: 'OpenAI API key is not configured'
      });
      return;
    }

    // Create a system prompt that makes the AI helpful for productivity and task management
    const systemPrompt = `You are QuickTask AI, a helpful assistant for productivity and task management. 
You help users with:
- Task organization and prioritization
- Productivity tips and strategies
- Time management advice
- Goal setting and achievement
- General questions about work and life organization

Provide concise, actionable, and friendly responses. Keep your answers practical and focused on helping users be more productive.`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: systemPrompt
        },
        {
          role: 'user',
          content: question.trim()
        }
      ],
      max_tokens: 500,
      temperature: 0.7,
    });

    const answer = completion.choices[0]?.message?.content;

    if (!answer) {
      res.status(500).json({
        success: false,
        error: 'Failed to get response from AI'
      });
      return;
    }

    res.status(200).json({
      success: true,
      answer: answer.trim()
    });

  } catch (error: any) {
    console.error('OpenAI API Error:', error);
    
    // Handle specific OpenAI errors
    if (error?.status === 401) {
      res.status(500).json({
        success: false,
        error: 'Invalid OpenAI API key'
      });
    } else if (error?.status === 429) {
      res.status(429).json({
        success: false,
        error: 'Rate limit exceeded. Please try again later.'
      });
    } else if (error?.status === 500) {
      res.status(500).json({
        success: false,
        error: 'OpenAI service is currently unavailable'
      });
    } else {
      res.status(500).json({
        success: false,
        error: 'Failed to process AI request'
      });
    }
  }
});

export default router;