import { PipelineState } from '../pipeline/orchestrator';

export async function generateComponentTree(state: PipelineState): Promise<PipelineState> {
  if (!state.architectureDraft) {
    throw new Error('Architecture missing before component tree step');
  }

  console.log('Node: Generating Component Tree');
  
  // The LLM selects components from our registry.
  // It MUST use values from ComponentTypeSchema like 'hero', 'navbar'
  
  const mockComponentTree = [
    {
      type: 'navbar',
      variant: 'simple',
      props: { logoText: 'AI Gen' }
    },
    {
      type: 'hero',
      variant: 'centered',
      props: { title: 'Welcome', subtitle: state.prompt }
    }
  ];

  const finalArchitecture = {
    ...state.architectureDraft,
    components: mockComponentTree
  };

  return {
    ...state,
    componentTree: finalArchitecture,
  };
}
