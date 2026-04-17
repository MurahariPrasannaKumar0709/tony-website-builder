import { Request, Response } from 'express';
// Note: In a real Next.js API route this would be different, 
// assuming Express.js structure based on the routes/ folder convention provided.
import { runPipeline } from '../../../packages/ai/pipeline/orchestrator';

export const generateWebsiteHandler = async (req: Request, res: Response) => {
  try {
    const { prompt } = req.body;
    
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    // In a real system, we would enqueue a job to BullMQ
    // await queue.add('generate', { prompt });
    // return res.json({ jobId: ... });

    // For now, we synchronously mock the pipeline run for demonstration
    const result = await runPipeline(prompt);
    
    return res.status(200).json({
      success: true,
      message: 'Website generation completed successfully',
      data: result
    });
    
  } catch (error: any) {
    console.error('Generation Flow Error:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};
