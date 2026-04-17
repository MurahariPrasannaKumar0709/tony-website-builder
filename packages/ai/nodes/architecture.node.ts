import { PipelineState } from '../pipeline/orchestrator';
import { PageLayoutSchema } from '../../schemas/layout.schema';

export async function generateArchitecture(state: PipelineState): Promise<PipelineState> {
  if (!state.designSystemDraft) {
    throw new Error('Design system missing before architecture step');
  }

  console.log('Node: Generating Architecture');
  
  // MOCK LLM CALL const layout = await llm.withStructuredOutput(PageLayoutSchema).invoke(...)
  
  const mockArchitecture = {
    id: 'arch-123',
    path: '/',
    title: 'Landing Page generated',
    components: [] // To be filled by the next node
  };

  return {
    ...state,
    architectureDraft: mockArchitecture,
  };
}
