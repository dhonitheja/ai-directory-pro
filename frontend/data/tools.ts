import { Tool, Category, PricingModel } from '../types';

export const TOOLS: Tool[] = [
  // TEXT & WRITING
  {
    id: '1',
    name: 'ChatGPT',
    description: 'The industry-leading conversational AI by OpenAI, capable of writing, coding, reasoning, and analysis.',
    category: Category.TEXT,
    rating: 4.9,
    reviewCount: 25420,
    pricing: PricingModel.FREEMIUM,
    website: 'https://chat.openai.com',
    tags: ['chatbot', 'llm', 'writing', 'assistant'],
    imageUrl: 'https://picsum.photos/seed/chatgpt/400/300'
  },
  {
    id: '2',
    name: 'Claude 3',
    description: 'Anthropic’s advanced AI model known for high reliability, large context windows, and nuanced writing.',
    category: Category.TEXT,
    rating: 4.8,
    reviewCount: 8700,
    pricing: PricingModel.FREEMIUM,
    website: 'https://claude.ai',
    tags: ['chatbot', 'analysis', 'coding', 'safe'],
    imageUrl: 'https://picsum.photos/seed/claude/400/300'
  },
  {
    id: '3',
    name: 'Google Gemini',
    description: 'Google’s most capable multimodal model, integrated with the Google ecosystem.',
    category: Category.TEXT,
    rating: 4.7,
    reviewCount: 12500,
    pricing: PricingModel.FREEMIUM,
    website: 'https://gemini.google.com',
    tags: ['google', 'multimodal', 'search'],
    imageUrl: 'https://picsum.photos/seed/gemini/400/300'
  },
  {
    id: '4',
    name: 'Perplexity AI',
    description: 'An AI-powered answer engine that provides real-time, cited answers from the web.',
    category: Category.TEXT,
    rating: 4.8,
    reviewCount: 5800,
    pricing: PricingModel.FREEMIUM,
    website: 'https://perplexity.ai',
    tags: ['search', 'research', 'citations'],
    imageUrl: 'https://picsum.photos/seed/perplexity/400/300'
  },
  {
    id: '5',
    name: 'Jasper',
    description: 'AI content platform purpose-built for enterprise marketing teams and brand voice consistency.',
    category: Category.MARKETING,
    rating: 4.6,
    reviewCount: 4200,
    pricing: PricingModel.PAID,
    website: 'https://jasper.ai',
    tags: ['copywriting', 'marketing', 'brand'],
    imageUrl: 'https://picsum.photos/seed/jasper/400/300'
  },
  {
    id: '6',
    name: 'Copy.ai',
    description: 'AI-powered copywriter that generates high-quality content for blogs, ads, and social media.',
    category: Category.MARKETING,
    rating: 4.5,
    reviewCount: 3100,
    pricing: PricingModel.FREEMIUM,
    website: 'https://copy.ai',
    tags: ['copywriting', 'social media', 'email'],
    imageUrl: 'https://picsum.photos/seed/copyai/400/300'
  },
  {
    id: '7',
    name: 'Quillbot',
    description: 'Advanced paraphrasing tool that helps rewrite and enhance sentences.',
    category: Category.TEXT,
    rating: 4.7,
    reviewCount: 9500,
    pricing: PricingModel.FREEMIUM,
    website: 'https://quillbot.com',
    tags: ['writing', 'paraphrasing', 'grammar'],
    imageUrl: 'https://picsum.photos/seed/quillbot/400/300'
  },
  {
    id: '8',
    name: 'Grammarly',
    description: 'AI writing assistant that corrects grammar, spelling, and style in real-time.',
    category: Category.TEXT,
    rating: 4.8,
    reviewCount: 35000,
    pricing: PricingModel.FREEMIUM,
    website: 'https://grammarly.com',
    tags: ['grammar', 'editing', 'writing'],
    imageUrl: 'https://picsum.photos/seed/grammarly/400/300'
  },
  {
    id: '41',
    name: 'Rytr',
    description: 'An AI writing assistant that helps you create high-quality content, in just a few seconds, at a fraction of the cost.',
    category: Category.TEXT,
    rating: 4.6,
    reviewCount: 3200,
    pricing: PricingModel.FREEMIUM,
    website: 'https://rytr.me',
    tags: ['writing', 'blogging', 'emails'],
    imageUrl: 'https://picsum.photos/seed/rytr/400/300'
  },
  {
    id: '42',
    name: 'Writesonic',
    description: 'AI writer that creates SEO-friendly content for blogs, Facebook ads, Google ads, and Shopify for free.',
    category: Category.TEXT,
    rating: 4.7,
    reviewCount: 5100,
    pricing: PricingModel.FREEMIUM,
    website: 'https://writesonic.com',
    tags: ['seo', 'marketing', 'ads'],
    imageUrl: 'https://picsum.photos/seed/writesonic/400/300'
  },
  {
    id: '43',
    name: 'Sudowrite',
    description: 'The non-judgmental, always-there AI writing partner for fiction authors.',
    category: Category.TEXT,
    rating: 4.8,
    reviewCount: 1200,
    pricing: PricingModel.PAID,
    website: 'https://sudowrite.com',
    tags: ['fiction', 'novels', 'creative writing'],
    imageUrl: 'https://picsum.photos/seed/sudowrite/400/300'
  },

  // IMAGE GENERATION
  {
    id: '9',
    name: 'Midjourney',
    description: 'Generates hyper-realistic and artistic images from text prompts via Discord.',
    category: Category.IMAGE,
    rating: 4.9,
    reviewCount: 18900,
    pricing: PricingModel.PAID,
    website: 'https://midjourney.com',
    tags: ['art', 'realistic', 'creative'],
    imageUrl: 'https://picsum.photos/seed/midjourney/400/300'
  },
  {
    id: '10',
    name: 'DALL-E 3',
    description: 'OpenAI’s image model integrated into ChatGPT, known for following complex instructions.',
    category: Category.IMAGE,
    rating: 4.7,
    reviewCount: 11000,
    pricing: PricingModel.PAID,
    website: 'https://openai.com/dall-e-3',
    tags: ['art', 'chatgpt', 'easy'],
    imageUrl: 'https://picsum.photos/seed/dalle3/400/300'
  },
  {
    id: '11',
    name: 'Stable Diffusion',
    description: 'Open-source latent text-to-image diffusion model with immense customizability.',
    category: Category.IMAGE,
    rating: 4.6,
    reviewCount: 8200,
    pricing: PricingModel.FREE,
    website: 'https://stability.ai',
    tags: ['open source', 'local', 'generation'],
    imageUrl: 'https://picsum.photos/seed/stablediffusion/400/300'
  },
  {
    id: '12',
    name: 'Leonardo.ai',
    description: 'Feature-rich image generation platform for game assets and artistic concepts.',
    category: Category.IMAGE,
    rating: 4.7,
    reviewCount: 4500,
    pricing: PricingModel.FREEMIUM,
    website: 'https://leonardo.ai',
    tags: ['game assets', 'art', 'platform'],
    imageUrl: 'https://picsum.photos/seed/leonardo/400/300'
  },
  {
    id: '13',
    name: 'Adobe Firefly',
    description: 'Generative AI for creators, integrated into Photoshop and Adobe Creative Cloud.',
    category: Category.IMAGE,
    rating: 4.6,
    reviewCount: 6000,
    pricing: PricingModel.FREEMIUM,
    website: 'https://firefly.adobe.com',
    tags: ['adobe', 'design', 'commercial safe'],
    imageUrl: 'https://picsum.photos/seed/firefly/400/300'
  },
  {
    id: '44',
    name: 'Playground AI',
    description: 'A free-to-use online AI image creator. Use it to create art, social media posts, presentations, posters, videos, logos and more.',
    category: Category.IMAGE,
    rating: 4.5,
    reviewCount: 2100,
    pricing: PricingModel.FREEMIUM,
    website: 'https://playgroundai.com',
    tags: ['art', 'editor', 'social'],
    imageUrl: 'https://picsum.photos/seed/playground/400/300'
  },
  {
    id: '45',
    name: 'Clipdrop',
    description: 'An ecosystem of apps, plugins & resources for all creators, powered by AI. Remove backgrounds, relight images, and more.',
    category: Category.IMAGE,
    rating: 4.7,
    reviewCount: 3400,
    pricing: PricingModel.FREEMIUM,
    website: 'https://clipdrop.co',
    tags: ['editing', 'tools', 'cleanup'],
    imageUrl: 'https://picsum.photos/seed/clipdrop/400/300'
  },

  // VIDEO CREATION
  {
    id: '14',
    name: 'Runway Gen-2',
    description: 'Leading video generation AI for cinematic results from text, images, or video.',
    category: Category.VIDEO,
    rating: 4.5,
    reviewCount: 3100,
    pricing: PricingModel.FREEMIUM,
    website: 'https://runwayml.com',
    tags: ['cinematic', 'vfx', 'editor'],
    imageUrl: 'https://picsum.photos/seed/runway/400/300'
  },
  {
    id: '15',
    name: 'HeyGen',
    description: 'Create AI avatar videos for business, marketing, and personalized outreach.',
    category: Category.VIDEO,
    rating: 4.8,
    reviewCount: 2200,
    pricing: PricingModel.PAID,
    website: 'https://heygen.com',
    tags: ['avatars', 'business', 'translation'],
    imageUrl: 'https://picsum.photos/seed/heygen/400/300'
  },
  {
    id: '16',
    name: 'Synthesia',
    description: '#1 AI Video Generation Platform. Turn text into video in minutes.',
    category: Category.VIDEO,
    rating: 4.6,
    reviewCount: 2800,
    pricing: PricingModel.PAID,
    website: 'https://synthesia.io',
    tags: ['corporate', 'training', 'avatars'],
    imageUrl: 'https://picsum.photos/seed/synthesia/400/300'
  },
  {
    id: '17',
    name: 'Pika',
    description: 'Idea-to-video platform that lets you generate and edit videos with simple commands.',
    category: Category.VIDEO,
    rating: 4.5,
    reviewCount: 1500,
    pricing: PricingModel.FREEMIUM,
    website: 'https://pika.art',
    tags: ['animation', 'social', 'creative'],
    imageUrl: 'https://picsum.photos/seed/pika/400/300'
  },
  {
    id: '18',
    name: 'Descript',
    description: 'All-in-one video and audio editor that works like a doc. Includes AI voice cloning.',
    category: Category.VIDEO,
    rating: 4.7,
    reviewCount: 4100,
    pricing: PricingModel.FREEMIUM,
    website: 'https://descript.com',
    tags: ['editing', 'transcription', 'podcasting'],
    imageUrl: 'https://picsum.photos/seed/descript/400/300'
  },
  {
    id: '46',
    name: 'InVideo',
    description: 'Turn text into video with AI. Generates scripts, creates scenes, adds voiceovers, and tweaks the video at your command.',
    category: Category.VIDEO,
    rating: 4.6,
    reviewCount: 5500,
    pricing: PricingModel.FREEMIUM,
    website: 'https://invideo.io',
    tags: ['marketing', 'social media', 'text-to-video'],
    imageUrl: 'https://picsum.photos/seed/invideo/400/300'
  },
  {
    id: '47',
    name: 'Fliki',
    description: 'Turn text into videos with AI voices. Create videos from scripts or blog posts using realistic voices.',
    category: Category.VIDEO,
    rating: 4.5,
    reviewCount: 2800,
    pricing: PricingModel.FREEMIUM,
    website: 'https://fliki.ai',
    tags: ['text-to-video', 'voiceover', 'content'],
    imageUrl: 'https://picsum.photos/seed/fliki/400/300'
  },
  {
    id: '48',
    name: 'Opus Clip',
    description: 'AI video repurposing tool that turns long videos into viral short clips.',
    category: Category.VIDEO,
    rating: 4.8,
    reviewCount: 1900,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.opus.pro',
    tags: ['shorts', 'repurposing', 'social'],
    imageUrl: 'https://picsum.photos/seed/opus/400/300'
  },

  // AUDIO & VOICE
  {
    id: '19',
    name: 'ElevenLabs',
    description: 'The most realistic AI text-to-speech and voice cloning software.',
    category: Category.AUDIO,
    rating: 4.9,
    reviewCount: 5400,
    pricing: PricingModel.FREEMIUM,
    website: 'https://elevenlabs.io',
    tags: ['tts', 'voice cloning', 'dubbing'],
    imageUrl: 'https://picsum.photos/seed/elevenlabs/400/300'
  },
  {
    id: '20',
    name: 'Suno',
    description: 'Create full songs with lyrics and vocals from simple text prompts.',
    category: Category.AUDIO,
    rating: 4.8,
    reviewCount: 3200,
    pricing: PricingModel.FREEMIUM,
    website: 'https://suno.com',
    tags: ['music', 'songs', 'generation'],
    imageUrl: 'https://picsum.photos/seed/suno/400/300'
  },
  {
    id: '21',
    name: 'Udio',
    description: 'Generates high-fidelity music tracks with advanced musicality.',
    category: Category.AUDIO,
    rating: 4.7,
    reviewCount: 1800,
    pricing: PricingModel.FREE,
    website: 'https://udio.com',
    tags: ['music', 'production', 'beta'],
    imageUrl: 'https://picsum.photos/seed/udio/400/300'
  },
  {
    id: '22',
    name: 'Murf.ai',
    description: 'Versatile AI voice generator for professional voiceovers.',
    category: Category.AUDIO,
    rating: 4.5,
    reviewCount: 2100,
    pricing: PricingModel.FREEMIUM,
    website: 'https://murf.ai',
    tags: ['voiceover', 'presentation', 'studio'],
    imageUrl: 'https://picsum.photos/seed/murf/400/300'
  },
  {
    id: '49',
    name: 'Lovo.ai',
    description: 'Award-winning AI Voice Generator and Text to Speech software with 500+ voices in 100+ languages.',
    category: Category.AUDIO,
    rating: 4.6,
    reviewCount: 1500,
    pricing: PricingModel.PAID,
    website: 'https://lovo.ai',
    tags: ['voiceover', 'tts', 'marketing'],
    imageUrl: 'https://picsum.photos/seed/lovo/400/300'
  },
  {
    id: '50',
    name: 'Speechify',
    description: 'The #1 text to speech reader. Turn any text into audio.',
    category: Category.AUDIO,
    rating: 4.7,
    reviewCount: 8000,
    pricing: PricingModel.FREEMIUM,
    website: 'https://speechify.com',
    tags: ['accessibility', 'reading', 'productivity'],
    imageUrl: 'https://picsum.photos/seed/speechify/400/300'
  },
  {
    id: '66',
    name: 'Krisp',
    description: 'AI noise cancellation app that removes background noise and echo from meetings.',
    category: Category.AUDIO,
    rating: 4.8,
    reviewCount: 4200,
    pricing: PricingModel.FREEMIUM,
    website: 'https://krisp.ai',
    tags: ['meetings', 'noise cancellation', 'audio'],
    imageUrl: 'https://picsum.photos/seed/krisp/400/300'
  },
  {
    id: '67',
    name: 'Beatoven.ai',
    description: 'Create unique royalty-free music that elevates your story.',
    category: Category.AUDIO,
    rating: 4.5,
    reviewCount: 900,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.beatoven.ai',
    tags: ['music', 'royalty-free', 'creators'],
    imageUrl: 'https://picsum.photos/seed/beatoven/400/300'
  },

  // CODING
  {
    id: '23',
    name: 'GitHub Copilot',
    description: 'Your AI pair programmer. Autocomplete-style suggestions for code.',
    category: Category.CODING,
    rating: 4.8,
    reviewCount: 15600,
    pricing: PricingModel.PAID,
    website: 'https://github.com/features/copilot',
    tags: ['developer', 'vscode', 'productivity'],
    imageUrl: 'https://picsum.photos/seed/copilot/400/300'
  },
  {
    id: '24',
    name: 'Cursor',
    description: 'An AI-first code editor built for pair programming with AI.',
    category: Category.CODING,
    rating: 4.9,
    reviewCount: 2500,
    pricing: PricingModel.FREEMIUM,
    website: 'https://cursor.sh',
    tags: ['ide', 'editor', 'chat'],
    imageUrl: 'https://picsum.photos/seed/cursor/400/300'
  },
  {
    id: '25',
    name: 'Tabnine',
    description: 'AI code assistant that keeps your code private and secure.',
    category: Category.CODING,
    rating: 4.4,
    reviewCount: 3000,
    pricing: PricingModel.FREEMIUM,
    website: 'https://tabnine.com',
    tags: ['privacy', 'enterprise', 'autocomplete'],
    imageUrl: 'https://picsum.photos/seed/tabnine/400/300'
  },
  {
    id: '26',
    name: 'Replit',
    description: 'Collaborative online IDE with integrated AI coding assistance.',
    category: Category.CODING,
    rating: 4.6,
    reviewCount: 4000,
    pricing: PricingModel.FREEMIUM,
    website: 'https://replit.com',
    tags: ['cloud', 'ide', 'learning'],
    imageUrl: 'https://picsum.photos/seed/replit/400/300'
  },
  {
    id: '51',
    name: 'Amazon Q Developer',
    description: 'A generative AI-powered assistant for software development (formerly CodeWhisperer).',
    category: Category.CODING,
    rating: 4.5,
    reviewCount: 1200,
    pricing: PricingModel.FREE,
    website: 'https://aws.amazon.com/q/developer/',
    tags: ['aws', 'cloud', 'enterprise'],
    imageUrl: 'https://picsum.photos/seed/amazonq/400/300'
  },
  {
    id: '52',
    name: 'Cody',
    description: 'AI coding assistant by Sourcegraph that knows your entire codebase.',
    category: Category.CODING,
    rating: 4.6,
    reviewCount: 800,
    pricing: PricingModel.FREEMIUM,
    website: 'https://sourcegraph.com/cody',
    tags: ['context', 'codebase', 'search'],
    imageUrl: 'https://picsum.photos/seed/cody/400/300'
  },
  {
    id: '69',
    name: 'Phind',
    description: 'The search engine for developers. Optimized for technical questions and code generation.',
    category: Category.CODING,
    rating: 4.8,
    reviewCount: 2100,
    pricing: PricingModel.FREE,
    website: 'https://www.phind.com',
    tags: ['search', 'developer', 'answers'],
    imageUrl: 'https://picsum.photos/seed/phind/400/300'
  },

  // PRODUCTIVITY
  {
    id: '27',
    name: 'Notion AI',
    description: 'Integrated AI assistant for writing, summarizing, and organizing within Notion.',
    category: Category.PRODUCTIVITY,
    rating: 4.7,
    reviewCount: 8100,
    pricing: PricingModel.PAID,
    website: 'https://notion.so',
    tags: ['docs', 'wiki', 'management'],
    imageUrl: 'https://picsum.photos/seed/notion/400/300'
  },
  {
    id: '28',
    name: 'Otter.ai',
    description: 'AI meeting assistant that records audio, writes notes, and captures slides.',
    category: Category.PRODUCTIVITY,
    rating: 4.6,
    reviewCount: 5900,
    pricing: PricingModel.FREEMIUM,
    website: 'https://otter.ai',
    tags: ['meetings', 'transcription', 'notes'],
    imageUrl: 'https://picsum.photos/seed/otter/400/300'
  },
  {
    id: '29',
    name: 'Fireflies.ai',
    description: 'Automate your meeting notes. Record, transcribe, and search voice conversations.',
    category: Category.PRODUCTIVITY,
    rating: 4.5,
    reviewCount: 2300,
    pricing: PricingModel.FREEMIUM,
    website: 'https://fireflies.ai',
    tags: ['meetings', 'automation', 'teams'],
    imageUrl: 'https://picsum.photos/seed/fireflies/400/300'
  },
  {
    id: '30',
    name: 'Mem',
    description: 'The self-organizing workspace. It uses AI to connect your notes and data.',
    category: Category.PRODUCTIVITY,
    rating: 4.4,
    reviewCount: 1200,
    pricing: PricingModel.FREEMIUM,
    website: 'https://mem.ai',
    tags: ['notes', 'knowledge base', 'personal'],
    imageUrl: 'https://picsum.photos/seed/mem/400/300'
  },
  {
    id: '31',
    name: 'Taskade',
    description: 'AI-powered productivity platform for tasks, notes, and mind maps.',
    category: Category.PRODUCTIVITY,
    rating: 4.6,
    reviewCount: 1800,
    pricing: PricingModel.FREEMIUM,
    website: 'https://taskade.com',
    tags: ['tasks', 'collaboration', 'agents'],
    imageUrl: 'https://picsum.photos/seed/taskade/400/300'
  },
  {
    id: '53',
    name: 'Tome',
    description: 'AI-powered storytelling format. Create presentations and docs in seconds.',
    category: Category.PRODUCTIVITY,
    rating: 4.7,
    reviewCount: 3100,
    pricing: PricingModel.FREEMIUM,
    website: 'https://tome.app',
    tags: ['presentations', 'storytelling', 'slides'],
    imageUrl: 'https://picsum.photos/seed/tome/400/300'
  },
  {
    id: '55',
    name: 'Rewind',
    description: 'A personalized AI that captures everything you’ve seen, said, or heard on your Mac.',
    category: Category.PRODUCTIVITY,
    rating: 4.8,
    reviewCount: 1400,
    pricing: PricingModel.PAID,
    website: 'https://www.rewind.ai',
    tags: ['memory', 'mac', 'search'],
    imageUrl: 'https://picsum.photos/seed/rewind/400/300'
  },
  {
    id: '62',
    name: 'Zapier',
    description: 'Automation platform that now includes AI integrations to connect your apps.',
    category: Category.PRODUCTIVITY,
    rating: 4.9,
    reviewCount: 12000,
    pricing: PricingModel.FREEMIUM,
    website: 'https://zapier.com',
    tags: ['automation', 'workflow', 'integration'],
    imageUrl: 'https://picsum.photos/seed/zapier/400/300'
  },
  {
    id: '65',
    name: 'ChatPDF',
    description: 'Chat with any PDF. Ask questions, summarize, and extract information from documents.',
    category: Category.PRODUCTIVITY,
    rating: 4.6,
    reviewCount: 2500,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.chatpdf.com',
    tags: ['pdf', 'research', 'students'],
    imageUrl: 'https://picsum.photos/seed/chatpdf/400/300'
  },

  // DESIGN & UI
  {
    id: '32',
    name: 'Canva Magic Studio',
    description: 'Comprehensive AI design tools for social media, presentations, and more.',
    category: Category.DESIGN,
    rating: 4.8,
    reviewCount: 22000,
    pricing: PricingModel.FREEMIUM,
    website: 'https://canva.com',
    tags: ['graphic design', 'easy', 'templates'],
    imageUrl: 'https://picsum.photos/seed/canva/400/300'
  },
  {
    id: '33',
    name: 'Uizard',
    description: 'Design wireframes, mockups, and prototypes in minutes with AI.',
    category: Category.DESIGN,
    rating: 4.5,
    reviewCount: 1400,
    pricing: PricingModel.FREEMIUM,
    website: 'https://uizard.io',
    tags: ['ui/ux', 'prototyping', 'wireframes'],
    imageUrl: 'https://picsum.photos/seed/uizard/400/300'
  },
  {
    id: '34',
    name: 'Galileo AI',
    description: 'Generates high-fidelity UI designs from simple text descriptions.',
    category: Category.DESIGN,
    rating: 4.4,
    reviewCount: 900,
    pricing: PricingModel.PAID,
    website: 'https://usegalileo.ai',
    tags: ['ui', 'interface', 'figma'],
    imageUrl: 'https://picsum.photos/seed/galileo/400/300'
  },
  {
    id: '35',
    name: 'Gamma',
    description: 'A new medium for presenting ideas. Powered by AI. Create beautiful decks in seconds.',
    category: Category.DESIGN,
    rating: 4.7,
    reviewCount: 2100,
    pricing: PricingModel.FREEMIUM,
    website: 'https://gamma.app',
    tags: ['presentations', 'slides', 'web'],
    imageUrl: 'https://picsum.photos/seed/gamma/400/300'
  },
  {
    id: '54',
    name: 'Beautiful.ai',
    description: 'Generative AI presentation software for the workplace.',
    category: Category.DESIGN,
    rating: 4.6,
    reviewCount: 2200,
    pricing: PricingModel.PAID,
    website: 'https://www.beautiful.ai',
    tags: ['presentations', 'slides', 'business'],
    imageUrl: 'https://picsum.photos/seed/beautifulai/400/300'
  },
  {
    id: '58',
    name: 'Looka',
    description: 'Design your own beautiful brand. Use AI to design a logo and build a brand you love.',
    category: Category.DESIGN,
    rating: 4.5,
    reviewCount: 3500,
    pricing: PricingModel.PAID,
    website: 'https://looka.com',
    tags: ['logo', 'branding', 'startup'],
    imageUrl: 'https://picsum.photos/seed/looka/400/300'
  },

  // DATA & ANALYTICS
  {
    id: '36',
    name: 'Julius AI',
    description: 'Your personal AI data analyst. Analyze and visualize data with chat.',
    category: Category.DATA,
    rating: 4.6,
    reviewCount: 1100,
    pricing: PricingModel.FREEMIUM,
    website: 'https://julius.ai',
    tags: ['data analysis', 'visualization', 'python'],
    imageUrl: 'https://picsum.photos/seed/julius/400/300'
  },
  {
    id: '37',
    name: 'Tableau AI',
    description: 'Enterprise analytics platform enhanced with generative AI capabilities.',
    category: Category.DATA,
    rating: 4.5,
    reviewCount: 5000,
    pricing: PricingModel.PAID,
    website: 'https://tableau.com',
    tags: ['enterprise', 'bi', 'analytics'],
    imageUrl: 'https://picsum.photos/seed/tableau/400/300'
  },
  {
    id: '38',
    name: 'Hugging Face',
    description: 'The platform where the machine learning community collaborates on models and datasets.',
    category: Category.DATA,
    rating: 4.9,
    reviewCount: 10000,
    pricing: PricingModel.FREE,
    website: 'https://huggingface.co',
    tags: ['open source', 'models', 'datasets'],
    imageUrl: 'https://picsum.photos/seed/huggingface/400/300'
  },
  {
    id: '63',
    name: 'Browse AI',
    description: 'The easiest way to extract and monitor data from any website.',
    category: Category.DATA,
    rating: 4.5,
    reviewCount: 1300,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.browse.ai',
    tags: ['scraping', 'monitoring', 'automation'],
    imageUrl: 'https://picsum.photos/seed/browseai/400/300'
  },
  {
    id: '64',
    name: 'Akkio',
    description: 'Generative AI for analytics and predictive modeling. No code required.',
    category: Category.DATA,
    rating: 4.4,
    reviewCount: 600,
    pricing: PricingModel.PAID,
    website: 'https://www.akkio.com',
    tags: ['predictive', 'no-code', 'business'],
    imageUrl: 'https://picsum.photos/seed/akkio/400/300'
  },

  // MARKETING (Additional)
  {
    id: '39',
    name: 'AdCreative.ai',
    description: 'Generate conversion-focused ad creatives and social media posts in seconds.',
    category: Category.MARKETING,
    rating: 4.4,
    reviewCount: 1600,
    pricing: PricingModel.PAID,
    website: 'https://adcreative.ai',
    tags: ['ads', 'social media', 'conversion'],
    imageUrl: 'https://picsum.photos/seed/adcreative/400/300'
  },
  {
    id: '40',
    name: 'Surfer SEO',
    description: 'AI tool for SEO strategy, content creation, and optimization.',
    category: Category.MARKETING,
    rating: 4.6,
    reviewCount: 2400,
    pricing: PricingModel.PAID,
    website: 'https://surferseo.com',
    tags: ['seo', 'ranking', 'content'],
    imageUrl: 'https://picsum.photos/seed/surfer/400/300'
  },
  {
    id: '56',
    name: 'Predis.ai',
    description: 'AI social media post generator. Create ready-to-publish posts in seconds.',
    category: Category.MARKETING,
    rating: 4.5,
    reviewCount: 1100,
    pricing: PricingModel.FREEMIUM,
    website: 'https://predis.ai',
    tags: ['social media', 'instagram', 'content'],
    imageUrl: 'https://picsum.photos/seed/predis/400/300'
  },
  {
    id: '57',
    name: 'Ocoya',
    description: 'A platform to create, schedule, and analyze social media content 10x faster.',
    category: Category.MARKETING,
    rating: 4.4,
    reviewCount: 950,
    pricing: PricingModel.PAID,
    website: 'https://www.ocoya.com',
    tags: ['social media', 'scheduling', 'copywriting'],
    imageUrl: 'https://picsum.photos/seed/ocoya/400/300'
  },
  {
    id: '70',
    name: 'HypeAuditor',
    description: 'AI-powered influencer marketing platform for analytics and discovery.',
    category: Category.MARKETING,
    rating: 4.6,
    reviewCount: 1800,
    pricing: PricingModel.PAID,
    website: 'https://hypeauditor.com',
    tags: ['influencers', 'analytics', 'instagram'],
    imageUrl: 'https://picsum.photos/seed/hypeauditor/400/300'
  },

  // 3D & GAMING
  {
    id: '59',
    name: 'Luma AI',
    description: 'Capture the world in lifelike 3D. Create cinema-quality 3D assets from video.',
    category: Category.THREE_D,
    rating: 4.7,
    reviewCount: 2200,
    pricing: PricingModel.FREE,
    website: 'https://lumalabs.ai',
    tags: ['3d', 'nerf', 'capture'],
    imageUrl: 'https://picsum.photos/seed/luma/400/300'
  },
  {
    id: '60',
    name: 'Spline',
    description: '3D design tool in the browser with real-time collaboration and AI textures.',
    category: Category.THREE_D,
    rating: 4.6,
    reviewCount: 1500,
    pricing: PricingModel.FREEMIUM,
    website: 'https://spline.design',
    tags: ['3d', 'web design', 'interactive'],
    imageUrl: 'https://picsum.photos/seed/spline/400/300'
  },
  {
    id: '61',
    name: 'Blockade Labs',
    description: 'Create 360° skybox environments for games and 3D worlds with text prompts.',
    category: Category.THREE_D,
    rating: 4.8,
    reviewCount: 800,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.blockadelabs.com',
    tags: ['3d', 'skybox', 'environment'],
    imageUrl: 'https://picsum.photos/seed/blockade/400/300'
  },

  // ============================================================
  // ADDITIONAL AI ASSISTANTS & CHATBOTS
  // ============================================================
  {
    id: '71',
    name: 'Microsoft Copilot',
    description: 'Microsoft\'s AI assistant integrated across Microsoft 365 (Teams, Outlook, Word, Excel). Enhances productivity with summaries, drafting, and context-aware assistance.',
    category: Category.PRODUCTIVITY,
    rating: 4.3,
    reviewCount: 8500,
    pricing: PricingModel.FREEMIUM,
    website: 'https://copilot.microsoft.com',
    tags: ['microsoft', 'productivity', 'enterprise'],
    imageUrl: 'https://picsum.photos/seed/mscopilot/400/300'
  },
  {
    id: '72',
    name: 'NotebookLM',
    description: 'Google\'s source-grounded AI research assistant. Analyzes your documents (PDFs, Docs, audio) with minimal hallucinations. Creates study guides and audio overviews.',
    category: Category.PRODUCTIVITY,
    rating: 4.7,
    reviewCount: 4200,
    pricing: PricingModel.FREEMIUM,
    website: 'https://notebooklm.google.com',
    tags: ['research', 'documents', 'google'],
    imageUrl: 'https://picsum.photos/seed/notebooklm/400/300'
  },
  {
    id: '74',
    name: 'Grok',
    description: 'xAI\'s truth-seeking AI with real-time X (Twitter) integration. Grok-4 features fast mode and thinking mode, excels in math reasoning and PhD-level science questions.',
    category: Category.TEXT,
    rating: 4.5,
    reviewCount: 3800,
    pricing: PricingModel.PAID,
    website: 'https://x.ai',
    tags: ['real-time', 'reasoning', 'twitter'],
    imageUrl: 'https://picsum.photos/seed/grok/400/300'
  },
  {
    id: '75',
    name: 'Mistral AI',
    description: 'Europe\'s leading AI startup ($6.2B valuation). Offers open-weight models like Mixtral 8x7B. 30-40% lower costs than GPT-4 with strong multilingual reasoning.',
    category: Category.TEXT,
    rating: 4.6,
    reviewCount: 2900,
    pricing: PricingModel.FREEMIUM,
    website: 'https://mistral.ai',
    tags: ['open source', 'multilingual', 'efficient'],
    imageUrl: 'https://picsum.photos/seed/mistral/400/300'
  },
  {
    id: '84',
    name: 'Baidu Ernie',
    description: 'Baidu\'s multimodal AI with 2.4T parameters. Ernie 5.0 ranks 8th globally in text performance, 2nd in math reasoning. 200M monthly active users.',
    category: Category.TEXT,
    rating: 4.4,
    reviewCount: 12000,
    pricing: PricingModel.FREEMIUM,
    website: 'https://yiyan.baidu.com',
    tags: ['chinese', 'multimodal', 'enterprise'],
    imageUrl: 'https://picsum.photos/seed/ernie/400/300'
  },
  {
    id: '85',
    name: 'Alibaba Qwen',
    description: 'Alibaba\'s Qwen 3.5 with 397B parameters. 3rd best open-weights model globally. 60% cheaper, 8x faster with agentic capabilities. Supports 201 languages.',
    category: Category.TEXT,
    rating: 4.5,
    reviewCount: 8700,
    pricing: PricingModel.FREEMIUM,
    website: 'https://qwenlm.github.io',
    tags: ['chinese', 'multilingual', 'open source'],
    imageUrl: 'https://picsum.photos/seed/qwen/400/300'
  },

  // ============================================================
  // CODING & DEVELOPMENT TOOLS
  // ============================================================
  {
    id: '73',
    name: 'DeepSeek',
    description: 'Chinese AI startup with cost-efficient reasoning models. DeepSeek-R1 excels in coding (65.9% LiveCodeBench) and mathematics (90% accuracy). Open-source focused.',
    category: Category.CODING,
    rating: 4.6,
    reviewCount: 5100,
    pricing: PricingModel.FREE,
    website: 'https://deepseek.ai',
    tags: ['coding', 'reasoning', 'open source'],
    imageUrl: 'https://picsum.photos/seed/deepseek/400/300'
  },
  {
    id: '76',
    name: 'Google AI Studio',
    description: 'Google\'s web-based sandbox for rapid AI prototyping. Access Gemini models with 1M token context, vibe coding, and one-click deployment. Free tier available.',
    category: Category.CODING,
    rating: 4.2,
    reviewCount: 3100,
    pricing: PricingModel.FREEMIUM,
    website: 'https://aistudio.google.com',
    tags: ['google', 'prototyping', 'gemini'],
    imageUrl: 'https://picsum.photos/seed/aistudio/400/300'
  },
  {
    id: '77',
    name: 'Vertex AI',
    description: 'Google Cloud\'s enterprise MLOps platform. Build, deploy, and scale AI with Agent Builder, Model Garden (Gemini 3, Claude, Llama), and managed infrastructure.',
    category: Category.CODING,
    rating: 4.4,
    reviewCount: 2400,
    pricing: PricingModel.PAID,
    website: 'https://cloud.google.com/vertex-ai',
    tags: ['enterprise', 'mlops', 'google cloud'],
    imageUrl: 'https://picsum.photos/seed/vertexai/400/300'
  },
  {
    id: '92',
    name: 'Tabnine',
    description: 'Privacy-first AI coding assistant with on-premise deployment. Supports 80+ languages, trains on your private codebase. Enterprise-ready.',
    category: Category.CODING,
    rating: 4.5,
    reviewCount: 6800,
    pricing: PricingModel.FREEMIUM,
    website: 'https://tabnine.com',
    tags: ['privacy', 'enterprise', 'code completion'],
    imageUrl: 'https://picsum.photos/seed/tabnine/400/300'
  },
  {
    id: '94',
    name: 'Codeium',
    description: 'Free AI code completion tool supporting 70+ languages. Fast autocomplete, chat, and search across your codebase.',
    category: Category.CODING,
    rating: 4.6,
    reviewCount: 4900,
    pricing: PricingModel.FREE,
    website: 'https://codeium.com',
    tags: ['free', 'autocomplete', 'multi-language'],
    imageUrl: 'https://picsum.photos/seed/codeium/400/300'
  },
  {
    id: '128',
    name: 'Bolt.new',
    description: 'Browser-based AI app builder for instant prototyping. Zero setup, WebContainers for Node.js, live preview. Perfect for demos and hackathons.',
    category: Category.CODING,
    rating: 4.7,
    reviewCount: 4600,
    pricing: PricingModel.FREEMIUM,
    website: 'https://bolt.new',
    tags: ['app builder', 'prototyping', 'no-setup'],
    imageUrl: 'https://picsum.photos/seed/boltnew/400/300'
  },
  {
    id: '129',
    name: 'Lovable',
    description: 'AI app builder for full-stack MVPs from plain English prompts. Supabase integration, visual editing, real-time collaboration, and security scanning.',
    category: Category.CODING,
    rating: 4.8,
    reviewCount: 3500,
    pricing: PricingModel.FREEMIUM,
    website: 'https://lovable.dev',
    tags: ['app builder', 'mvp', 'full-stack'],
    imageUrl: 'https://picsum.photos/seed/lovable/400/300'
  },
  {
    id: '130',
    name: 'v0 by Vercel',
    description: 'AI UI component generator specialized for React/Next.js. Converts Figma designs to code, generates high-quality components from text prompts.',
    category: Category.CODING,
    rating: 4.6,
    reviewCount: 5200,
    pricing: PricingModel.FREEMIUM,
    website: 'https://v0.dev',
    tags: ['react', 'ui components', 'nextjs'],
    imageUrl: 'https://picsum.photos/seed/v0dev/400/300'
  },
  {
    id: '131',
    name: 'Windsurf',
    description: 'AI-first IDE with Cascade agent that anticipates bugs, offers real-time previews, and auto-linting. Predictable $15/month pricing.',
    category: Category.CODING,
    rating: 4.7,
    reviewCount: 3800,
    pricing: PricingModel.PAID,
    website: 'https://windsurf.com',
    tags: ['ide', 'agent', 'debugging'],
    imageUrl: 'https://picsum.photos/seed/windsurf/400/300'
  },
  {
    id: '132',
    name: 'Aider',
    description: 'AI pair programming in the terminal. Supports 100+ languages, Git integration with auto-commits, voice-to-code, and deep project context.',
    category: Category.CODING,
    rating: 4.5,
    reviewCount: 2900,
    pricing: PricingModel.FREE,
    website: 'https://aider.chat',
    tags: ['terminal', 'pair programming', 'git'],
    imageUrl: 'https://picsum.photos/seed/aider/400/300'
  },
  {
    id: '133',
    name: 'Codestral',
    description: 'Mistral AI\'s specialized coding model. Optimized for code generation, completion, and explanation across multiple languages.',
    category: Category.CODING,
    rating: 4.5,
    reviewCount: 2200,
    pricing: PricingModel.FREEMIUM,
    website: 'https://mistral.ai/products/codestral',
    tags: ['code generation', 'mistral', 'multi-language'],
    imageUrl: 'https://picsum.photos/seed/codestral/400/300'
  },

  // ============================================================
  // WRITING & CONTENT TOOLS
  // ============================================================
  {
    id: '134',
    name: 'Wordtune',
    description: 'AI writing companion for clarity and rephrasing. Multiple suggestion modes for professional, casual, and academic writing. Chrome extension.',
    category: Category.TEXT,
    rating: 4.6,
    reviewCount: 6800,
    pricing: PricingModel.FREEMIUM,
    website: 'https://wordtune.com',
    tags: ['writing', 'rephrasing', 'clarity'],
    imageUrl: 'https://picsum.photos/seed/wordtune/400/300'
  },
  {
    id: '135',
    name: 'Anyword',
    description: 'Performance-driven AI copywriting with predictive scoring. Analytics to optimize content for conversions. 30% avg lift in business results.',
    category: Category.MARKETING,
    rating: 4.8,
    reviewCount: 3100,
    pricing: PricingModel.PAID,
    website: 'https://anyword.com',
    tags: ['copywriting', 'analytics', 'conversions'],
    imageUrl: 'https://picsum.photos/seed/anyword/400/300'
  },
  {
    id: '136',
    name: 'Writer',
    description: 'Enterprise AI platform for building and deploying AI agents. Maintains brand consistency across large teams. Content governance built-in.',
    category: Category.TEXT,
    rating: 4.6,
    reviewCount: 2400,
    pricing: PricingModel.PAID,
    website: 'https://writer.com',
    tags: ['enterprise', 'brand', 'governance'],
    imageUrl: 'https://picsum.photos/seed/writerai/400/300'
  },
  {
    id: '137',
    name: 'Hemingway Editor',
    description: 'Writing style checker focused on readability. Highlights complex sentences, passive voice, and adverbs. AI-powered rewrites in Plus version.',
    category: Category.TEXT,
    rating: 4.4,
    reviewCount: 8200,
    pricing: PricingModel.FREEMIUM,
    website: 'https://hemingwayapp.com',
    tags: ['readability', 'style', 'editing'],
    imageUrl: 'https://picsum.photos/seed/hemingway/400/300'
  },
  {
    id: '138',
    name: 'Scalenut',
    description: 'AI SEO content platform with Cruise Mode for full blog posts in minutes. Keyword research, real-time SEO scoring, and content optimization.',
    category: Category.MARKETING,
    rating: 4.8,
    reviewCount: 4200,
    pricing: PricingModel.PAID,
    website: 'https://scalenut.com',
    tags: ['seo', 'blog writing', 'content planning'],
    imageUrl: 'https://picsum.photos/seed/scalenut/400/300'
  },
  {
    id: '139',
    name: 'Peppertype.ai',
    description: 'AI content marketing tool for blogs, social media ads, and SEO content. Clean UI, fast generation, and multiple content formats.',
    category: Category.MARKETING,
    rating: 4.6,
    reviewCount: 3800,
    pricing: PricingModel.PAID,
    website: 'https://peppertype.ai',
    tags: ['content marketing', 'blog posts', 'social ads'],
    imageUrl: 'https://picsum.photos/seed/peppertype/400/300'
  },

  // ============================================================
  // VIDEO TOOLS (Additional)
  // ============================================================
  {
    id: '140',
    name: 'CapCut',
    description: 'Free AI video editor with auto captions (130+ languages), AI avatars, script-to-video, background removal, and auto-reframe. Social media focused.',
    category: Category.VIDEO,
    rating: 4.4,
    reviewCount: 18500,
    pricing: PricingModel.FREEMIUM,
    website: 'https://capcut.com',
    tags: ['free editor', 'social media', 'captions'],
    imageUrl: 'https://picsum.photos/seed/capcut/400/300'
  },
  {
    id: '141',
    name: 'Lumen5',
    description: 'AI video maker for content marketing. Converts blog posts to videos with auto-storyboarding, stock footage matching, and brand templates.',
    category: Category.VIDEO,
    rating: 4.7,
    reviewCount: 5800,
    pricing: PricingModel.FREEMIUM,
    website: 'https://lumen5.com',
    tags: ['blog-to-video', 'marketing', 'templates'],
    imageUrl: 'https://picsum.photos/seed/lumen5/400/300'
  },
  {
    id: '142',
    name: 'Captions',
    description: 'AI video tool with auto-captions, multi-language dubbing (29+ languages), 3D avatars, eye contact correction, and noise removal.',
    category: Category.VIDEO,
    rating: 4.1,
    reviewCount: 3400,
    pricing: PricingModel.FREEMIUM,
    website: 'https://captions.ai',
    tags: ['captions', 'dubbing', 'avatars'],
    imageUrl: 'https://picsum.photos/seed/captionsai/400/300'
  },
  {
    id: '143',
    name: 'Pictory',
    description: 'AI video generator that turns long-form content into short branded videos. Auto-summarization, stock library, and team collaboration.',
    category: Category.VIDEO,
    rating: 4.5,
    reviewCount: 4100,
    pricing: PricingModel.PAID,
    website: 'https://pictory.ai',
    tags: ['repurposing', 'branded', 'short-form'],
    imageUrl: 'https://picsum.photos/seed/pictory/400/300'
  },
  {
    id: '144',
    name: 'Colossyan',
    description: 'AI video platform for corporate training. Multilingual AI presenters, scenario branching, and enterprise LMS integrations.',
    category: Category.VIDEO,
    rating: 4.6,
    reviewCount: 2100,
    pricing: PricingModel.PAID,
    website: 'https://colossyan.com',
    tags: ['training', 'corporate', 'multilingual'],
    imageUrl: 'https://picsum.photos/seed/colossyan/400/300'
  },
  {
    id: '145',
    name: 'Veed.io',
    description: 'Online AI video editor with auto-subtitles, background removal, screen recording, and AI avatars. Browser-based, no download needed.',
    category: Category.VIDEO,
    rating: 4.5,
    reviewCount: 7800,
    pricing: PricingModel.FREEMIUM,
    website: 'https://veed.io',
    tags: ['online editor', 'subtitles', 'screen recording'],
    imageUrl: 'https://picsum.photos/seed/veed/400/300'
  },

  // ============================================================
  // IMAGE GENERATION (Additional)
  // ============================================================
  {
    id: '89',
    name: 'Leonardo AI',
    description: 'AI art and design platform for high-quality images, textures, and concept art. Custom model training and integrated editing tools.',
    category: Category.IMAGE,
    rating: 4.7,
    reviewCount: 8900,
    pricing: PricingModel.FREEMIUM,
    website: 'https://leonardo.ai',
    tags: ['art', 'design', 'concept art'],
    imageUrl: 'https://picsum.photos/seed/leonardoai2/400/300'
  },
  {
    id: '90',
    name: 'Ideogram',
    description: 'AI image generator excelling at text rendering in images. Perfect for logos, posters, and social media graphics with clear typography.',
    category: Category.IMAGE,
    rating: 4.8,
    reviewCount: 5600,
    pricing: PricingModel.FREEMIUM,
    website: 'https://ideogram.ai',
    tags: ['text-in-image', 'logos', 'graphics'],
    imageUrl: 'https://picsum.photos/seed/ideogram/400/300'
  },
  {
    id: '91',
    name: 'Flux AI',
    description: 'Open-source image generation model with photorealistic output. Fast generation and creative control for artists and designers.',
    category: Category.IMAGE,
    rating: 4.6,
    reviewCount: 4100,
    pricing: PricingModel.FREE,
    website: 'https://flux.ai',
    tags: ['open source', 'photorealistic', 'fast'],
    imageUrl: 'https://picsum.photos/seed/flux/400/300'
  },
  {
    id: '86',
    name: 'Stability AI',
    description: 'Creator of Stable Diffusion 3.5 for image generation. Open-source, runs on consumer hardware, offers privacy with self-hosting.',
    category: Category.IMAGE,
    rating: 4.6,
    reviewCount: 15200,
    pricing: PricingModel.FREEMIUM,
    website: 'https://stability.ai',
    tags: ['image', 'open source', 'privacy'],
    imageUrl: 'https://picsum.photos/seed/stability/400/300'
  },
  {
    id: '146',
    name: 'NightCafe',
    description: 'AI art community and generator with multiple algorithms (Stable Diffusion, DALL-E). Daily free credits, community features, and print-on-demand.',
    category: Category.IMAGE,
    rating: 4.5,
    reviewCount: 6700,
    pricing: PricingModel.FREEMIUM,
    website: 'https://nightcafe.studio',
    tags: ['community', 'multiple models', 'art'],
    imageUrl: 'https://picsum.photos/seed/nightcafe/400/300'
  },
  {
    id: '147',
    name: 'Canva Magic Studio',
    description: 'AI design suite inside Canva. Magic Design, Magic Write, background remover, text-to-image, and brand kit automation.',
    category: Category.DESIGN,
    rating: 4.7,
    reviewCount: 25400,
    pricing: PricingModel.FREEMIUM,
    website: 'https://canva.com',
    tags: ['design', 'templates', 'all-in-one'],
    imageUrl: 'https://picsum.photos/seed/canvamagic/400/300'
  },

  // ============================================================
  // AUDIO & VOICE (Additional)
  // ============================================================
  {
    id: '148',
    name: 'Play.ht',
    description: 'AI voice generator with 900+ voices in 142 languages. Ultra-realistic speech synthesis for content creators and businesses.',
    category: Category.AUDIO,
    rating: 4.6,
    reviewCount: 3400,
    pricing: PricingModel.FREEMIUM,
    website: 'https://play.ht',
    tags: ['voice', 'multilingual', 'text-to-speech'],
    imageUrl: 'https://picsum.photos/seed/playht/400/300'
  },
  {
    id: '149',
    name: 'Resemble AI',
    description: 'AI voice cloning and synthesis for developers. Real-time voice conversion, custom voice creation, and anti-deepfake watermarking.',
    category: Category.AUDIO,
    rating: 4.5,
    reviewCount: 2100,
    pricing: PricingModel.PAID,
    website: 'https://resemble.ai',
    tags: ['voice cloning', 'developers', 'api'],
    imageUrl: 'https://picsum.photos/seed/resemble/400/300'
  },
  {
    id: '150',
    name: 'Podcastle',
    description: 'AI podcast creation platform. Recording, editing, transcription, and text-to-podcast conversion with studio-quality audio enhancement.',
    category: Category.AUDIO,
    rating: 4.6,
    reviewCount: 3600,
    pricing: PricingModel.FREEMIUM,
    website: 'https://podcastle.ai',
    tags: ['podcast', 'recording', 'editing'],
    imageUrl: 'https://picsum.photos/seed/podcastle/400/300'
  },

  // ============================================================
  // DATA ANALYTICS & BI
  // ============================================================
  {
    id: '95',
    name: 'Julius AI',
    description: 'AI data analyst that connects to databases and spreadsheets. Natural language queries, Python/R execution, and automated reporting.',
    category: Category.PRODUCTIVITY,
    rating: 4.5,
    reviewCount: 2800,
    pricing: PricingModel.FREEMIUM,
    website: 'https://julius.ai',
    tags: ['data analysis', 'databases', 'reporting'],
    imageUrl: 'https://picsum.photos/seed/julius/400/300'
  },
  {
    id: '96',
    name: 'Tableau AI',
    description: 'Industry-leading data visualization with AI-powered insights via Tableau Pulse. Automated anomaly detection and natural language queries.',
    category: Category.PRODUCTIVITY,
    rating: 4.7,
    reviewCount: 18500,
    pricing: PricingModel.PAID,
    website: 'https://tableau.com',
    tags: ['visualization', 'business intelligence', 'analytics'],
    imageUrl: 'https://picsum.photos/seed/tableau/400/300'
  },
  {
    id: '97',
    name: 'ChatCSV',
    description: 'Simple AI tool for CSV analysis through natural language. Quick insights and visualizations for non-technical users.',
    category: Category.PRODUCTIVITY,
    rating: 4.3,
    reviewCount: 1900,
    pricing: PricingModel.FREEMIUM,
    website: 'https://chatcsv.co',
    tags: ['csv', 'data analysis', 'simple'],
    imageUrl: 'https://picsum.photos/seed/chatcsv/400/300'
  },

  // ============================================================
  // CUSTOMER SERVICE AI
  // ============================================================
  {
    id: '98',
    name: 'Intercom Fin',
    description: 'AI customer service agent built on OpenAI. Handles complex queries, escalates to humans when needed. Reduces support volume by 44%.',
    category: Category.PRODUCTIVITY,
    rating: 4.4,
    reviewCount: 5600,
    pricing: PricingModel.PAID,
    website: 'https://intercom.com',
    tags: ['customer service', 'chatbot', 'support'],
    imageUrl: 'https://picsum.photos/seed/intercom/400/300'
  },
  {
    id: '99',
    name: 'Zendesk AI',
    description: 'Autonomous customer support AI trained on billions of interactions. Resolves 80%+ of common inquiries, cuts resolution time by 87%.',
    category: Category.PRODUCTIVITY,
    rating: 4.3,
    reviewCount: 12400,
    pricing: PricingModel.PAID,
    website: 'https://zendesk.com',
    tags: ['customer service', 'automation', 'enterprise'],
    imageUrl: 'https://picsum.photos/seed/zendesk/400/300'
  },
  {
    id: '151',
    name: 'Tidio',
    description: 'AI chatbot builder for e-commerce and small business. Live chat, email integration, and automated customer engagement. Easy setup.',
    category: Category.MARKETING,
    rating: 4.7,
    reviewCount: 6800,
    pricing: PricingModel.FREEMIUM,
    website: 'https://tidio.com',
    tags: ['chatbot', 'e-commerce', 'live chat'],
    imageUrl: 'https://picsum.photos/seed/tidio/400/300'
  },
  {
    id: '152',
    name: 'Freshdesk Freddy',
    description: 'Freshworks AI for customer support. Auto-prioritizes tickets, suggests responses, and provides smart routing across channels.',
    category: Category.PRODUCTIVITY,
    rating: 4.4,
    reviewCount: 5200,
    pricing: PricingModel.PAID,
    website: 'https://freshworks.com',
    tags: ['support', 'ticketing', 'automation'],
    imageUrl: 'https://picsum.photos/seed/freshdesk/400/300'
  },

  // ============================================================
  // PRESENTATIONS & DESIGN
  // ============================================================
  {
    id: '100',
    name: 'Gamma',
    description: 'AI-powered presentation maker. Create beautiful decks, docs, and webpages in seconds with AI-generated content and design.',
    category: Category.DESIGN,
    rating: 4.7,
    reviewCount: 6200,
    pricing: PricingModel.FREEMIUM,
    website: 'https://gamma.app',
    tags: ['presentations', 'slides', 'design'],
    imageUrl: 'https://picsum.photos/seed/gamma/400/300'
  },
  {
    id: '101',
    name: 'Beautiful.ai',
    description: 'Smart presentation software with AI-powered design. Auto-formatting and professional templates for business presentations.',
    category: Category.DESIGN,
    rating: 4.5,
    reviewCount: 3800,
    pricing: PricingModel.PAID,
    website: 'https://beautiful.ai',
    tags: ['presentations', 'business', 'templates'],
    imageUrl: 'https://picsum.photos/seed/beautifulai/400/300'
  },
  {
    id: '153',
    name: 'Figma AI',
    description: 'AI design features integrated into Figma. Auto-layout suggestions, content generation, and smart component recommendations.',
    category: Category.DESIGN,
    rating: 4.8,
    reviewCount: 12600,
    pricing: PricingModel.FREEMIUM,
    website: 'https://figma.com',
    tags: ['ui design', 'collaboration', 'prototyping'],
    imageUrl: 'https://picsum.photos/seed/figmaai/400/300'
  },

  // ============================================================
  // SEO & MARKETING
  // ============================================================
  {
    id: '102',
    name: 'Surfer SEO',
    description: 'AI SEO tool for content optimization. Real-time suggestions, keyword research, and SERP analysis.',
    category: Category.MARKETING,
    rating: 4.6,
    reviewCount: 4500,
    pricing: PricingModel.PAID,
    website: 'https://surferseo.com',
    tags: ['seo', 'content', 'optimization'],
    imageUrl: 'https://picsum.photos/seed/surferseo/400/300'
  },
  {
    id: '103',
    name: 'Frase',
    description: 'AI content optimization and research tool. Creates SEO-optimized briefs and content based on SERP analysis.',
    category: Category.MARKETING,
    rating: 4.5,
    reviewCount: 3200,
    pricing: PricingModel.PAID,
    website: 'https://frase.io',
    tags: ['seo', 'content research', 'briefs'],
    imageUrl: 'https://picsum.photos/seed/frase/400/300'
  },
  {
    id: '105',
    name: 'Lavender',
    description: 'AI email coach for sales teams. Real-time suggestions to improve email effectiveness and response rates.',
    category: Category.MARKETING,
    rating: 4.6,
    reviewCount: 2900,
    pricing: PricingModel.FREEMIUM,
    website: 'https://lavender.ai',
    tags: ['email', 'sales', 'coaching'],
    imageUrl: 'https://picsum.photos/seed/lavender/400/300'
  },
  {
    id: '108',
    name: 'Hootsuite Insights',
    description: 'AI-powered social media management with sentiment analysis, content suggestions, and optimal posting times.',
    category: Category.MARKETING,
    rating: 4.4,
    reviewCount: 9200,
    pricing: PricingModel.PAID,
    website: 'https://hootsuite.com',
    tags: ['social media', 'analytics', 'scheduling'],
    imageUrl: 'https://picsum.photos/seed/hootsuite/400/300'
  },
  {
    id: '109',
    name: 'Predis.ai',
    description: 'AI social media content generator. Creates posts, carousels, and videos for Instagram, Facebook, and LinkedIn.',
    category: Category.MARKETING,
    rating: 4.5,
    reviewCount: 2700,
    pricing: PricingModel.FREEMIUM,
    website: 'https://predis.ai',
    tags: ['social media', 'content creation', 'automation'],
    imageUrl: 'https://picsum.photos/seed/predis/400/300'
  },
  {
    id: '118',
    name: 'Gong',
    description: 'AI revenue intelligence platform. Analyzes sales calls, provides coaching insights, and forecasts deal outcomes.',
    category: Category.MARKETING,
    rating: 4.7,
    reviewCount: 5800,
    pricing: PricingModel.PAID,
    website: 'https://gong.io',
    tags: ['sales', 'revenue', 'analytics'],
    imageUrl: 'https://picsum.photos/seed/gong/400/300'
  },
  {
    id: '119',
    name: 'Clari',
    description: 'AI platform for revenue operations. Forecasting, pipeline management, and deal insights for sales teams.',
    category: Category.MARKETING,
    rating: 4.5,
    reviewCount: 3200,
    pricing: PricingModel.PAID,
    website: 'https://clari.com',
    tags: ['sales', 'forecasting', 'pipeline'],
    imageUrl: 'https://picsum.photos/seed/clari/400/300'
  },
  {
    id: '124',
    name: 'Shopify Magic',
    description: 'AI tools for e-commerce. Product descriptions, email campaigns, and customer support automation.',
    category: Category.MARKETING,
    rating: 4.5,
    reviewCount: 12600,
    pricing: PricingModel.PAID,
    website: 'https://shopify.com',
    tags: ['e-commerce', 'retail', 'automation'],
    imageUrl: 'https://picsum.photos/seed/shopify/400/300'
  },

  // ============================================================
  // EMAIL & COMMUNICATION
  // ============================================================
  {
    id: '104',
    name: 'Superhuman',
    description: 'AI-powered email client with auto-triage, instant replies, and follow-up reminders. Blazingly fast email management.',
    category: Category.PRODUCTIVITY,
    rating: 4.8,
    reviewCount: 5100,
    pricing: PricingModel.PAID,
    website: 'https://superhuman.com',
    tags: ['email', 'productivity', 'fast'],
    imageUrl: 'https://picsum.photos/seed/superhuman/400/300'
  },

  // ============================================================
  // MEETING & TRANSCRIPTION
  // ============================================================
  {
    id: '107',
    name: 'Fathom',
    description: 'Free AI meeting assistant. Records, transcribes, and highlights key moments. Zero-effort meeting notes.',
    category: Category.PRODUCTIVITY,
    rating: 4.7,
    reviewCount: 4300,
    pricing: PricingModel.FREE,
    website: 'https://fathom.video',
    tags: ['meetings', 'free', 'highlights'],
    imageUrl: 'https://picsum.photos/seed/fathom/400/300'
  },
  {
    id: '154',
    name: 'tl;dv',
    description: 'AI meeting recorder for Zoom, Google Meet, and Teams. Auto-timestamps, searchable transcripts, and AI meeting summaries.',
    category: Category.PRODUCTIVITY,
    rating: 4.6,
    reviewCount: 3800,
    pricing: PricingModel.FREEMIUM,
    website: 'https://tldv.io',
    tags: ['meetings', 'recording', 'summaries'],
    imageUrl: 'https://picsum.photos/seed/tldv/400/300'
  },

  // ============================================================
  // LEGAL & DOCUMENT AI
  // ============================================================
  {
    id: '110',
    name: 'Harvey AI',
    description: 'AI legal assistant for law firms. Contract analysis, legal research, and document drafting with domain-specific training.',
    category: Category.PRODUCTIVITY,
    rating: 4.6,
    reviewCount: 1800,
    pricing: PricingModel.PAID,
    website: 'https://harvey.ai',
    tags: ['legal', 'contracts', 'research'],
    imageUrl: 'https://picsum.photos/seed/harvey/400/300'
  },
  {
    id: '111',
    name: 'Docsumo',
    description: 'AI document processing for invoices, receipts, and forms. Automated data extraction with 99%+ accuracy.',
    category: Category.PRODUCTIVITY,
    rating: 4.5,
    reviewCount: 2100,
    pricing: PricingModel.PAID,
    website: 'https://docsumo.com',
    tags: ['documents', 'ocr', 'automation'],
    imageUrl: 'https://picsum.photos/seed/docsumo/400/300'
  },

  // ============================================================
  // HEALTHCARE AI
  // ============================================================
  {
    id: '112',
    name: 'Nabla',
    description: 'AI medical scribe for healthcare providers. Generates clinical notes from patient conversations, saving 2+ hours daily.',
    category: Category.PRODUCTIVITY,
    rating: 4.8,
    reviewCount: 3400,
    pricing: PricingModel.PAID,
    website: 'https://nabla.com',
    tags: ['healthcare', 'medical', 'transcription'],
    imageUrl: 'https://picsum.photos/seed/nabla/400/300'
  },

  // ============================================================
  // TRANSLATION
  // ============================================================
  {
    id: '113',
    name: 'DeepL',
    description: 'AI translation service with superior accuracy. Supports 31 languages with natural-sounding translations.',
    category: Category.PRODUCTIVITY,
    rating: 4.8,
    reviewCount: 14200,
    pricing: PricingModel.FREEMIUM,
    website: 'https://deepl.com',
    tags: ['translation', 'languages', 'accurate'],
    imageUrl: 'https://picsum.photos/seed/deepl/400/300'
  },

  // ============================================================
  // RESEARCH & ACADEMIC
  // ============================================================
  {
    id: '114',
    name: 'Consensus',
    description: 'AI research assistant that searches 200M+ academic papers. Evidence-based answers with citations.',
    category: Category.PRODUCTIVITY,
    rating: 4.6,
    reviewCount: 2900,
    pricing: PricingModel.FREEMIUM,
    website: 'https://consensus.app',
    tags: ['research', 'academic', 'papers'],
    imageUrl: 'https://picsum.photos/seed/consensus/400/300'
  },
  {
    id: '115',
    name: 'Elicit',
    description: 'AI research assistant for literature reviews. Finds relevant papers, extracts key claims, and summarizes findings.',
    category: Category.PRODUCTIVITY,
    rating: 4.5,
    reviewCount: 2400,
    pricing: PricingModel.FREEMIUM,
    website: 'https://elicit.org',
    tags: ['research', 'literature review', 'academic'],
    imageUrl: 'https://picsum.photos/seed/elicit/400/300'
  },
  {
    id: '155',
    name: 'Semantic Scholar',
    description: 'AI-powered academic search engine by Allen Institute. Finds relevant papers, highlights key findings, and tracks citations.',
    category: Category.PRODUCTIVITY,
    rating: 4.7,
    reviewCount: 8100,
    pricing: PricingModel.FREE,
    website: 'https://semanticscholar.org',
    tags: ['research', 'papers', 'citations'],
    imageUrl: 'https://picsum.photos/seed/semantic/400/300'
  },

  // ============================================================
  // PERSONAL ASSISTANTS & SCHEDULING
  // ============================================================
  {
    id: '116',
    name: 'Motion',
    description: 'AI calendar and project manager. Automatically schedules tasks, meetings, and blocks focus time for maximum productivity.',
    category: Category.PRODUCTIVITY,
    rating: 4.7,
    reviewCount: 3600,
    pricing: PricingModel.PAID,
    website: 'https://usemotion.com',
    tags: ['calendar', 'scheduling', 'productivity'],
    imageUrl: 'https://picsum.photos/seed/motion/400/300'
  },
  {
    id: '117',
    name: 'Reclaim.ai',
    description: 'Smart calendar assistant that defends your time. Auto-schedules habits, tasks, and meetings around your priorities.',
    category: Category.PRODUCTIVITY,
    rating: 4.6,
    reviewCount: 4100,
    pricing: PricingModel.FREEMIUM,
    website: 'https://reclaim.ai',
    tags: ['calendar', 'time management', 'habits'],
    imageUrl: 'https://picsum.photos/seed/reclaim/400/300'
  },

  // ============================================================
  // HR & RECRUITMENT
  // ============================================================
  {
    id: '120',
    name: 'Paradox',
    description: 'AI recruiting assistant that screens candidates, schedules interviews, and answers questions 24/7.',
    category: Category.PRODUCTIVITY,
    rating: 4.6,
    reviewCount: 2800,
    pricing: PricingModel.PAID,
    website: 'https://paradox.ai',
    tags: ['hr', 'recruiting', 'automation'],
    imageUrl: 'https://picsum.photos/seed/paradox/400/300'
  },

  // ============================================================
  // FINANCE & ACCOUNTING
  // ============================================================
  {
    id: '121',
    name: 'Truewind',
    description: 'AI-powered bookkeeping and finance for startups. Automated categorization, reconciliation, and financial reporting.',
    category: Category.PRODUCTIVITY,
    rating: 4.7,
    reviewCount: 1600,
    pricing: PricingModel.PAID,
    website: 'https://truewind.ai',
    tags: ['finance', 'accounting', 'startups'],
    imageUrl: 'https://picsum.photos/seed/truewind/400/300'
  },

  // ============================================================
  // EDUCATION & LEARNING
  // ============================================================
  {
    id: '122',
    name: 'Khan Academy Khanmigo',
    description: 'AI tutor for personalized learning. Guides students through problems without giving direct answers.',
    category: Category.PRODUCTIVITY,
    rating: 4.8,
    reviewCount: 5900,
    pricing: PricingModel.PAID,
    website: 'https://khanacademy.org',
    tags: ['education', 'tutoring', 'learning'],
    imageUrl: 'https://picsum.photos/seed/khanmigo/400/300'
  },
  {
    id: '123',
    name: 'Duolingo Max',
    description: 'AI-powered language learning with GPT-4. Conversational practice and personalized explanations.',
    category: Category.PRODUCTIVITY,
    rating: 4.7,
    reviewCount: 18200,
    pricing: PricingModel.FREEMIUM,
    website: 'https://duolingo.com',
    tags: ['language learning', 'education', 'practice'],
    imageUrl: 'https://picsum.photos/seed/duolingo/400/300'
  },

  // ============================================================
  // CYBERSECURITY
  // ============================================================
  {
    id: '125',
    name: 'Darktrace',
    description: 'AI cybersecurity platform that detects and responds to threats in real-time using self-learning AI.',
    category: Category.PRODUCTIVITY,
    rating: 4.6,
    reviewCount: 2100,
    pricing: PricingModel.PAID,
    website: 'https://darktrace.com',
    tags: ['security', 'threat detection', 'enterprise'],
    imageUrl: 'https://picsum.photos/seed/darktrace/400/300'
  },

  // ============================================================
  // PROJECT MANAGEMENT & AUTOMATION
  // ============================================================
  {
    id: '156',
    name: 'ClickUp AI',
    description: 'AI-powered project management with task generation, document summaries, writing assistance, and workflow automation.',
    category: Category.PRODUCTIVITY,
    rating: 4.5,
    reviewCount: 9800,
    pricing: PricingModel.FREEMIUM,
    website: 'https://clickup.com',
    tags: ['project management', 'tasks', 'automation'],
    imageUrl: 'https://picsum.photos/seed/clickup/400/300'
  },
  {
    id: '157',
    name: 'Monday AI',
    description: 'AI features in Monday.com for task management. Auto-assigns tasks, predicts timelines, and generates content for projects.',
    category: Category.PRODUCTIVITY,
    rating: 4.6,
    reviewCount: 11400,
    pricing: PricingModel.PAID,
    website: 'https://monday.com',
    tags: ['project management', 'team', 'workflows'],
    imageUrl: 'https://picsum.photos/seed/mondayai/400/300'
  },
  {
    id: '158',
    name: 'Make (Integromat)',
    description: 'Visual automation platform with AI. Connect 1,500+ apps with no-code workflows, AI-powered data transformation, and smart routing.',
    category: Category.PRODUCTIVITY,
    rating: 4.7,
    reviewCount: 7200,
    pricing: PricingModel.FREEMIUM,
    website: 'https://make.com',
    tags: ['automation', 'no-code', 'integrations'],
    imageUrl: 'https://picsum.photos/seed/make/400/300'
  },

  // ============================================================
  // SEARCH & KNOWLEDGE
  // ============================================================
  {
    id: '159',
    name: 'You.com',
    description: 'AI search engine with built-in AI chat, code generation, and image creation. Privacy-focused with no tracking.',
    category: Category.TEXT,
    rating: 4.4,
    reviewCount: 4200,
    pricing: PricingModel.FREEMIUM,
    website: 'https://you.com',
    tags: ['search', 'privacy', 'ai chat'],
    imageUrl: 'https://picsum.photos/seed/youcom/400/300'
  },
  {
    id: '160',
    name: 'Kagi',
    description: 'Premium AI search engine with zero ads and no tracking. Integrates with AI assistants for research and summarization.',
    category: Category.TEXT,
    rating: 4.8,
    reviewCount: 2800,
    pricing: PricingModel.PAID,
    website: 'https://kagi.com',
    tags: ['search', 'premium', 'no-ads'],
    imageUrl: 'https://picsum.photos/seed/kagi/400/300'
  },

  // ============================================================
  // 3D & SPATIAL AI
  // ============================================================
  {
    id: '161',
    name: 'Meshy',
    description: 'AI 3D model generator from text or image prompts. PBR textures, rigging support, and game-ready assets in minutes.',
    category: Category.DESIGN,
    rating: 4.5,
    reviewCount: 3200,
    pricing: PricingModel.FREEMIUM,
    website: 'https://meshy.ai',
    tags: ['3d', 'game assets', 'modeling'],
    imageUrl: 'https://picsum.photos/seed/meshy/400/300'
  },
  {
    id: '162',
    name: 'Spline AI',
    description: 'AI-powered 3D design tool in the browser. Generate 3D objects, scenes, and animations from text prompts.',
    category: Category.DESIGN,
    rating: 4.6,
    reviewCount: 4100,
    pricing: PricingModel.FREEMIUM,
    website: 'https://spline.design',
    tags: ['3d', 'browser', 'animations'],
    imageUrl: 'https://picsum.photos/seed/spline/400/300'
  },

  // ============================================================
  // NOTETAKING & KNOWLEDGE MANAGEMENT
  // ============================================================
  {
    id: '163',
    name: 'Reflect',
    description: 'AI-powered note-taking app with bidirectional linking. GPT-4 integration for summarization and idea generation.',
    category: Category.PRODUCTIVITY,
    rating: 4.6,
    reviewCount: 2400,
    pricing: PricingModel.PAID,
    website: 'https://reflect.app',
    tags: ['notes', 'knowledge graph', 'thinking'],
    imageUrl: 'https://picsum.photos/seed/reflect/400/300'
  },
  {
    id: '164',
    name: 'Obsidian AI',
    description: 'AI plugins for the popular Obsidian note-taking app. Local-first knowledge management with AI-assisted linking and summarization.',
    category: Category.PRODUCTIVITY,
    rating: 4.7,
    reviewCount: 8400,
    pricing: PricingModel.FREEMIUM,
    website: 'https://obsidian.md',
    tags: ['notes', 'local-first', 'knowledge base'],
    imageUrl: 'https://picsum.photos/seed/obsidian/400/300'
  },

  // ============================================================
  // SALES ENABLEMENT
  // ============================================================
  {
    id: '165',
    name: 'Apollo.io',
    description: 'AI-powered sales intelligence with 275M+ contacts. Automated outreach sequences, lead scoring, and CRM enrichment.',
    category: Category.MARKETING,
    rating: 4.7,
    reviewCount: 8900,
    pricing: PricingModel.FREEMIUM,
    website: 'https://apollo.io',
    tags: ['sales', 'leads', 'outreach'],
    imageUrl: 'https://picsum.photos/seed/apollo/400/300'
  },
  {
    id: '166',
    name: 'Clay',
    description: 'AI data enrichment and outreach platform. Combines 75+ data providers for hyper-personalized sales campaigns.',
    category: Category.MARKETING,
    rating: 4.8,
    reviewCount: 3400,
    pricing: PricingModel.PAID,
    website: 'https://clay.com',
    tags: ['enrichment', 'personalization', 'outbound'],
    imageUrl: 'https://picsum.photos/seed/clay/400/300'
  },

  // ============================================================
  // CAREER & RESUME BUILDING
  // ============================================================
  {
    id: '167',
    name: 'Rezi',
    description: 'AI resume builder that optimizes keywords for ATS systems to help you get hired.',
    category: Category.BUSINESS,
    rating: 4.8,
    reviewCount: 4200,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.rezi.ai',
    tags: ['resume', 'career', 'ats'],
    imageUrl: 'https://picsum.photos/seed/rezi/400/300'
  },
  {
    id: '168',
    name: 'Teal',
    description: 'All-in-one career growth platform. Track jobs, build resumes, and manage your search.',
    category: Category.BUSINESS,
    rating: 4.9,
    reviewCount: 3100,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.tealhq.com',
    tags: ['career', 'tracking', 'resume'],
    imageUrl: 'https://picsum.photos/seed/teal/400/300'
  },
  {
    id: '169',
    name: 'Kickresume',
    description: 'Create beautiful resumes and cover letters with the help of AI and customizable templates.',
    category: Category.BUSINESS,
    rating: 4.7,
    reviewCount: 2800,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.kickresume.com',
    tags: ['resume', 'cover letter', 'design'],
    imageUrl: 'https://picsum.photos/seed/kickresume/400/300'
  },
  {
    id: '170',
    name: 'Resume Worded',
    description: 'AI-powered resume feedback. Improve your resume and LinkedIn profile with instant feedback.',
    category: Category.BUSINESS,
    rating: 4.6,
    reviewCount: 1900,
    pricing: PricingModel.FREEMIUM,
    website: 'https://resumeworded.com',
    tags: ['feedback', 'linkedin', 'optimization'],
    imageUrl: 'https://picsum.photos/seed/resumeworded/400/300'
  },
  {
    id: '171',
    name: 'Jobscan',
    description: 'Optimize your resume, LinkedIn profile, and cover letter for ATS and recruiters.',
    category: Category.BUSINESS,
    rating: 4.5,
    reviewCount: 2500,
    pricing: PricingModel.PAID,
    website: 'https://www.jobscan.co',
    tags: ['ats', 'optimization', 'keywords'],
    imageUrl: 'https://picsum.photos/seed/jobscan/400/300'
  },
  {
    id: '172',
    name: 'WonsultingAI',
    description: 'AI career tools for networking, resume building, and interview prep.',
    category: Category.BUSINESS,
    rating: 4.7,
    reviewCount: 1500,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.wonsulting.com/ai',
    tags: ['networking', 'interview', 'career'],
    imageUrl: 'https://picsum.photos/seed/wonsulting/400/300'
  },

  // ============================================================
  // DOCUMENTATION & KNOWLEDGE
  // ============================================================
  {
    id: '173',
    name: 'Scribe',
    description: 'Turn any process into a step-by-step guide, instantly. Automatically generates how-to guides.',
    category: Category.PRODUCTIVITY,
    rating: 4.9,
    reviewCount: 5200,
    pricing: PricingModel.FREEMIUM,
    website: 'https://scribehow.com',
    tags: ['documentation', 'guides', 'process'],
    imageUrl: 'https://picsum.photos/seed/scribe/400/300'
  },
  {
    id: '174',
    name: 'Tango',
    description: 'Create beautiful how-to guides with screenshots, in seconds. Captures your workflow automatically.',
    category: Category.PRODUCTIVITY,
    rating: 4.8,
    reviewCount: 3800,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.tango.us',
    tags: ['guides', 'workflow', 'training'],
    imageUrl: 'https://picsum.photos/seed/tango/400/300'
  },
  {
    id: '175',
    name: 'Mintlify',
    description: 'Beautiful documentation that lives with your code.  AI-powered documentation writer.',
    category: Category.CODING,
    rating: 4.8,
    reviewCount: 1100,
    pricing: PricingModel.FREEMIUM,
    website: 'https://mintlify.com',
    tags: ['docs', 'developer', 'code'],
    imageUrl: 'https://picsum.photos/seed/mintlify/400/300'
  },
  {
    id: '176',
    name: 'GitBook',
    description: 'Knowledge management for technical teams. Documentation, but better, with AI search.',
    category: Category.CODING,
    rating: 4.7,
    reviewCount: 4500,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.gitbook.com',
    tags: ['docs', 'wiki', 'teams'],
    imageUrl: 'https://picsum.photos/seed/gitbook/400/300'
  },

  // ============================================================
  // PRESENTATIONS (PPT)
  // ============================================================
  {
    id: '177',
    name: 'SlidesAI',
    description: 'Generate professional presentation slides from any text in seconds using AI. Works with Google Slides.',
    category: Category.DESIGN,
    rating: 4.5,
    reviewCount: 12000,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.slidesai.io',
    tags: ['slides', 'google slides', 'presentation'],
    imageUrl: 'https://picsum.photos/seed/slidesai/400/300'
  },
  {
    id: '178',
    name: 'Decktopus',
    description: 'The world\'s #1 AI-powered presentation generator. Create decks in no time.',
    category: Category.DESIGN,
    rating: 4.6,
    reviewCount: 2100,
    pricing: PricingModel.FREEMIUM,
    website: 'https://decktopus.com',
    tags: ['decks', 'presentation', 'business'],
    imageUrl: 'https://picsum.photos/seed/decktopus/400/300'
  },
  {
    id: '179',
    name: 'Pitch',
    description: 'Collaborative presentation software for modern teams, with AI generation features.',
    category: Category.DESIGN,
    rating: 4.7,
    reviewCount: 3300,
    pricing: PricingModel.FREEMIUM,
    website: 'https://pitch.com',
    tags: ['collaboration', 'design', 'decks'],
    imageUrl: 'https://picsum.photos/seed/pitch/400/300'
  },

  // ============================================================
  // VOICE CONVERSATION & EMOTION
  // ============================================================
  {
    id: '180',
    name: 'Pi',
    description: 'A personalized AI, designed to be supportive, smart, and there for you anytime.  Great for voice conversation.',
    category: Category.TEXT,
    rating: 4.8,
    reviewCount: 6700,
    pricing: PricingModel.FREE,
    website: 'https://pi.ai',
    tags: ['conversation', 'support', 'voice'],
    imageUrl: 'https://picsum.photos/seed/pi/400/300'
  },
  {
    id: '181',
    name: 'Hume AI',
    description: 'The Empathic Voice Interface.  AI that understands and responds to human emotion in voice.',
    category: Category.AUDIO,
    rating: 4.7,
    reviewCount: 900,
    pricing: PricingModel.FREEMIUM,
    website: 'https://hume.ai',
    tags: ['emotion', 'voice', 'api'],
    imageUrl: 'https://picsum.photos/seed/hume/400/300'
  },

  // ============================================================
  // EMAIL WRITING
  // ============================================================
  {
    id: '182',
    name: 'Lavender',
    description: 'The #1 AI Sales Email Assistant. Write better emails faster and get more replies.',
    category: Category.MARKETING,
    rating: 4.9,
    reviewCount: 1400,
    pricing: PricingModel.PAID,
    website: 'https://www.lavender.ai',
    tags: ['sales', 'email', 'coaching'],
    imageUrl: 'https://picsum.photos/seed/lavender/400/300'
  },
  {
    id: '183',
    name: 'Warmer.ai',
    description: 'AI email personalization tool that helps you increase reply rates with hyper-personalized intros.',
    category: Category.MARKETING,
    rating: 4.4,
    reviewCount: 800,
    pricing: PricingModel.PAID,
    website: 'https://warmer.ai',
    tags: ['personalization', 'outreach', 'email'],
    imageUrl: 'https://picsum.photos/seed/warmer/400/300'
  },
  {
    id: '184',
    name: 'Ellie',
    description: 'Your AI email assistant. Learn your writing style and craft replies in seconds.',
    category: Category.TEXT,
    rating: 4.6,
    reviewCount: 1100,
    pricing: PricingModel.FREEMIUM,
    website: 'https://tryellie.com',
    tags: ['email', 'reply', 'assistant'],
    imageUrl: 'https://picsum.photos/seed/ellie/400/300'
  },

  // ============================================================
  // ADVANCED VIDEO EDITING
  // ============================================================
  {
    id: '185',
    name: 'Wisecut',
    description: 'AI video editor that automatically cuts silences, adds subtitles, and background music.',
    category: Category.VIDEO,
    rating: 4.5,
    reviewCount: 1600,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.wisecut.video',
    tags: ['editing', 'silence remover', 'subtitles'],
    imageUrl: 'https://picsum.photos/seed/wisecut/400/300'
  },
  {
    id: '186',
    name: 'Munch',
    description: 'Extract the most engaging clips from your long-form videos using AI.',
    category: Category.VIDEO,
    rating: 4.7,
    reviewCount: 2200,
    pricing: PricingModel.PAID,
    website: 'https://www.getmunch.com',
    tags: ['repurposing', 'clips', 'social'],
    imageUrl: 'https://picsum.photos/seed/munch/400/300'
  },
  {
    id: '187',
    name: 'Dumme',
    description: 'Generates shorts from your long videos with zero editing required.',
    category: Category.VIDEO,
    rating: 4.6,
    reviewCount: 1300,
    pricing: PricingModel.PAID,
    website: 'https://dumme.com',
    tags: ['shorts', 'clips', 'automation'],
    imageUrl: 'https://picsum.photos/seed/dumme/400/300'
  },
  {
    id: '188',
    name: 'Gling',
    description: 'AI video editor built for YouTubers. Automatically cuts bad takes and silences.',
    category: Category.VIDEO,
    rating: 4.8,
    reviewCount: 950,
    pricing: PricingModel.PAID,
    website: 'https://gling.ai',
    tags: ['youtube', 'editing', 'creators'],
    imageUrl: 'https://picsum.photos/seed/gling/400/300'
  },
  {
    id: '189',
    name: 'Kapwing',
    description: 'Collaborative online video editor with smart AI tools for modern creators.',
    category: Category.VIDEO,
    rating: 4.7,
    reviewCount: 5000,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.kapwing.com',
    tags: ['editor', 'online', 'collaborative'],
    imageUrl: 'https://picsum.photos/seed/kapwing/400/300'
  },
  {
    id: '190',
    name: 'Veed.io',
    description: 'Professional video editing, recording, hosting, and sharing platform. Powered by AI.',
    category: Category.VIDEO,
    rating: 4.6,
    reviewCount: 7500,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.veed.io',
    tags: ['editor', 'subtitles', 'recorder'],
    imageUrl: 'https://picsum.photos/seed/veed/400/300'
  },

  // ============================================================
  // MEETING ASSISTANTS
  // ============================================================
  {
    id: '191',
    name: 'Fathom',
    description: 'A free AI meeting assistant that records, transcribes, and summarizes your Zoom, Google Meet, and Microsoft Teams calls.',
    category: Category.PRODUCTIVITY,
    rating: 4.9,
    reviewCount: 3200,
    pricing: PricingModel.FREE,
    website: 'https://fathom.video',
    tags: ['meeting', 'recorder', 'summary'],
    imageUrl: 'https://picsum.photos/seed/fathom/400/300'
  },
  {
    id: '192',
    name: 'Supernormal',
    description: 'AI-powered notetaker specifically designed for Google Meet and Zoom. Captures meeting notes automatically.',
    category: Category.PRODUCTIVITY,
    rating: 4.7,
    reviewCount: 1800,
    pricing: PricingModel.FREEMIUM,
    website: 'https://supernormal.com',
    tags: ['notes', 'google meet', 'zoom'],
    imageUrl: 'https://picsum.photos/seed/supernormal/400/300'
  },
  {
    id: '193',
    name: 'Avoma',
    description: 'An AI meeting assistant for customer-facing teams. Analyze calls and get actionable insights.',
    category: Category.PRODUCTIVITY,
    rating: 4.6,
    reviewCount: 1200,
    pricing: PricingModel.PAID,
    website: 'https://www.avoma.com',
    tags: ['sales', 'customer success', 'analytics'],
    imageUrl: 'https://picsum.photos/seed/avoma/400/300'
  },
  {
    id: '194',
    name: 'MeetGeek',
    description: 'Your AI meeting assistant. Automatically record, transcribe, summarize, and share key insights from every meeting.',
    category: Category.PRODUCTIVITY,
    rating: 4.8,
    reviewCount: 2500,
    pricing: PricingModel.FREEMIUM,
    website: 'https://meetgeek.ai',
    tags: ['transcription', 'summary', 'insights'],
    imageUrl: 'https://picsum.photos/seed/meetgeek/400/300'
  },
  {
    id: '195',
    name: 'Grain',
    description: 'AI meeting recording tool that helps you capture, share, and build knowledge from your team\'s conversations.',
    category: Category.PRODUCTIVITY,
    rating: 4.7,
    reviewCount: 1500,
    pricing: PricingModel.FREEMIUM,
    website: 'https://grain.com',
    tags: ['clips', 'sharing', 'knowledge'],
    imageUrl: 'https://picsum.photos/seed/grain/400/300'
  },
  {
    id: '196',
    name: 'tl;dv',
    description: 'The meeting recorder for Zoom and Google Meet. Catch up on meetings in minutes.',
    category: Category.PRODUCTIVITY,
    rating: 4.8,
    reviewCount: 4100,
    pricing: PricingModel.FREEMIUM,
    website: 'https://tldv.io',
    tags: ['zoom', 'google meet', 'recorder'],
    imageUrl: 'https://picsum.photos/seed/tldv/400/300'
  },

  // ============================================================
  // ANIMATION
  // ============================================================
  {
    id: '197',
    name: 'Kaiber',
    description: 'Create animation videos from your own images or text prompts. Known for "Linkin Park" style music videos.',
    category: Category.VIDEO,
    rating: 4.7,
    reviewCount: 3800,
    pricing: PricingModel.PAID,
    website: 'https://kaiber.ai',
    tags: ['animation', 'stylized', 'music'],
    imageUrl: 'https://picsum.photos/seed/kaiber/400/300'
  },
  {
    id: '198',
    name: 'Plask',
    description: 'AI motion capture tool. Extract 3D motion from video without expensive suits.',
    category: Category.THREE_D,
    rating: 4.5,
    reviewCount: 1200,
    pricing: PricingModel.FREEMIUM,
    website: 'https://plask.ai',
    tags: ['mocap', 'animation', '3d'],
    imageUrl: 'https://picsum.photos/seed/plask/400/300'
  },
  {
    id: '199',
    name: 'Artflow.ai',
    description: 'Turn your stories into animated movies with consistent characters and scenes.',
    category: Category.VIDEO,
    rating: 4.6,
    reviewCount: 1500,
    pricing: PricingModel.FREEMIUM,
    website: 'https://artflow.ai',
    tags: ['storytelling', 'animation', 'characters'],
    imageUrl: 'https://picsum.photos/seed/artflow/400/300'
  },
  {
    id: '200',
    name: 'LottieLab',
    description: 'Create, edit and ship Lottie animations. Features AI text-to-animation capabilities.',
    category: Category.DESIGN,
    rating: 4.7,
    reviewCount: 900,
    pricing: PricingModel.FREEMIUM,
    website: 'https://lottielab.com',
    tags: ['lottie', 'web animation', 'ui'],
    imageUrl: 'https://picsum.photos/seed/lottielab/400/300'
  },

  // ============================================================
  // MOBILE APPLICATION BUILDING
  // ============================================================
  {
    id: '201',
    name: 'FlutterFlow',
    description: 'Build beautiful native apps in a visual interface. Use AI to generate code, pages, and components.',
    category: Category.CODING,
    rating: 4.8,
    reviewCount: 5500,
    pricing: PricingModel.FREEMIUM,
    website: 'https://flutterflow.io',
    tags: ['mobile', 'app builder', 'no-code'],
    imageUrl: 'https://picsum.photos/seed/flutterflow/400/300'
  },
  {
    id: '202',
    name: 'Imagica',
    description: 'Build functional AI apps from a simple text prompt. No coding required.',
    category: Category.CODING,
    rating: 4.5,
    reviewCount: 800,
    pricing: PricingModel.FREEMIUM,
    website: 'https://get.imagica.ai',
    tags: ['app builder', 'generative', 'no-code'],
    imageUrl: 'https://picsum.photos/seed/imagica/400/300'
  },
  {
    id: '203',
    name: 'Softr',
    description: 'Build portals and internal tools from Airtable or Google Sheets. AI generator builds apps for you.',
    category: Category.CODING,
    rating: 4.7,
    reviewCount: 2200,
    pricing: PricingModel.FREEMIUM,
    website: 'https://softr.io',
    tags: ['web apps', 'internal tools', 'business'],
    imageUrl: 'https://picsum.photos/seed/softr/400/300'
  },
  {
    id: '204',
    name: 'Glide',
    description: 'Create powerful apps from your data. AI powers the app generation and logic.',
    category: Category.CODING,
    rating: 4.8,
    reviewCount: 3100,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.glideapps.com',
    tags: ['mobile', 'business apps', 'data'],
    imageUrl: 'https://picsum.photos/seed/glide/400/300'
  },

  // ============================================================
  // STORYTELLING & WRITING
  // ============================================================
  {
    id: '205',
    name: 'NovelAI',
    description: 'A monthly subscription service for AI-assisted authorship and storytelling.',
    category: Category.TEXT,
    rating: 4.6,
    reviewCount: 2500,
    pricing: PricingModel.PAID,
    website: 'https://novelai.net',
    tags: ['fiction', 'story', 'writing'],
    imageUrl: 'https://picsum.photos/seed/novelai/400/300'
  },
  {
    id: '206',
    name: 'Charisma.ai',
    description: 'Create interactive stories with believable virtual characters that you can talk to.',
    category: Category.THREE_D,
    rating: 4.5,
    reviewCount: 600,
    pricing: PricingModel.FREEMIUM,
    website: 'https://charisma.ai',
    tags: ['interactive', 'games', 'narrative'],
    imageUrl: 'https://picsum.photos/seed/charisma/400/300'
  },
  {
    id: '207',
    name: 'Storybird.ai',
    description: 'Create personalized stories for children with illustrations in seconds.',
    category: Category.TEXT,
    rating: 4.7,
    reviewCount: 1100,
    pricing: PricingModel.FREEMIUM,
    website: 'https://storybird.ai',
    tags: ['kids', 'books', 'illustrated'],
    imageUrl: 'https://picsum.photos/seed/storybird/400/300'
  },

  // ============================================================
  // EDUCATION & LEARNING
  // ============================================================
  {
    id: '208',
    name: 'Khanmigo',
    description: 'Khan Academy\'s AI-powered guide. It acts as a tutor for students and an assistant for teachers.',
    category: Category.PRODUCTIVITY,
    rating: 4.9,
    reviewCount: 1500,
    pricing: PricingModel.PAID,
    website: 'https://www.khanacademy.org/khan-labs',
    tags: ['tutor', 'education', 'math'],
    imageUrl: 'https://picsum.photos/seed/khanmigo/400/300'
  },
  {
    id: '209',
    name: 'Duolingo Max',
    description: 'Subscription tier of Duolingo powered by GPT-4, featuring Roleplay and Explain My Answer.',
    category: Category.PRODUCTIVITY,
    rating: 4.8,
    reviewCount: 50000,
    pricing: PricingModel.PAID,
    website: 'https://www.duolingo.com',
    tags: ['language', 'learning', 'conversation'],
    imageUrl: 'https://picsum.photos/seed/duolingo/400/300'
  },
  {
    id: '210',
    name: 'Quizlet',
    description: 'AI-powered study tools. Magic Notes turns your notes into flashcards, quizzes, and outlines.',
    category: Category.PRODUCTIVITY,
    rating: 4.7,
    reviewCount: 14000,
    pricing: PricingModel.FREEMIUM,
    website: 'https://quizlet.com',
    tags: ['study', 'flashcards', 'students'],
    imageUrl: 'https://picsum.photos/seed/quizlet/400/300'
  },
  {
    id: '211',
    name: 'Socratic',
    description: 'Google app that helps students understand their school work at a high school and university level.',
    category: Category.PRODUCTIVITY,
    rating: 4.6,
    reviewCount: 8500,
    pricing: PricingModel.FREE,
    website: 'https://socratic.org',
    tags: ['homework', 'math', 'science'],
    imageUrl: 'https://picsum.photos/seed/socratic/400/300'
  },
  {
    id: '212',
    name: 'Coursera Coach',
    description: 'Interactive AI learning assistant integrated into Coursera courses.',
    category: Category.PRODUCTIVITY,
    rating: 4.5,
    reviewCount: 3000,
    pricing: PricingModel.PAID,
    website: 'https://www.coursera.org',
    tags: ['courses', 'professional', 'learning'],
    imageUrl: 'https://picsum.photos/seed/coursera/400/300'
  },

  // ============================================================
  // BUSINESS & MANAGEMENT
  // ============================================================
  {
    id: '213',
    name: 'Attio',
    description: 'A powerfully flexible CRM for modern teams. Real-time collaboration, endless customization, and AI-enhanced data enrichment.',
    category: Category.BUSINESS,
    rating: 4.8,
    reviewCount: 1500,
    pricing: PricingModel.FREEMIUM,
    website: 'https://attio.com',
    tags: ['crm', 'collaboration', 'database'],
    imageUrl: 'https://picsum.photos/seed/attio/400/300'
  },
  {
    id: '214',
    name: 'Jira Intelligence',
    description: 'Atlassian\'s AI features integrated into Jira. Automate tasks, summarize updates, and search across projects with natural language.',
    category: Category.PRODUCTIVITY,
    rating: 4.6,
    reviewCount: 25000,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.atlassian.com/software/jira',
    tags: ['project management', 'agile', 'tasks'],
    imageUrl: 'https://picsum.photos/seed/jira/400/300'
  },
  {
    id: '215',
    name: 'Base44',
    description: 'AI-powered app development platform. Build apps faster by leveraging AI for coding, design, and deployment.',
    category: Category.CODING,
    rating: 4.5,
    reviewCount: 600,
    pricing: PricingModel.PAID,
    website: 'https://www.base44.com',
    tags: ['app builder', 'development', 'ai'],
    imageUrl: 'https://picsum.photos/seed/base44/400/300'
  },

  // ============================================================
  // DEVELOPER TOOLS
  // ============================================================
  {
    id: '216',
    name: 'Google Cloud AI',
    description: 'A suite of machine learning services including Vision, Translation, and Natural Language APIs for developers.',
    category: Category.DATA,
    rating: 4.7,
    reviewCount: 12000,
    pricing: PricingModel.FREEMIUM,
    website: 'https://cloud.google.com/products/ai',
    tags: ['cloud', 'api', 'machine learning'],
    imageUrl: 'https://picsum.photos/seed/googlecloud/400/300'
  },
  {
    id: '217',
    name: 'JetBrains AI',
    description: 'AI assistant integrated into JetBrains IDEs. Context-aware code completion, refactoring, and explanations.',
    category: Category.CODING,
    rating: 4.8,
    reviewCount: 5000,
    pricing: PricingModel.PAID,
    website: 'https://www.jetbrains.com/ai',
    tags: ['ide', 'coding', 'intellij'],
    imageUrl: 'https://picsum.photos/seed/jetbrains/400/300'
  },

  // ============================================================
  // TRENDING 2025 TOOLS
  // ============================================================
  {
    id: '218',
    name: 'Lovable',
    description: 'GPT-4 powered full-stack app builder. Describe your app and get a fully functional react application.',
    category: Category.CODING,
    rating: 4.8,
    reviewCount: 900,
    pricing: PricingModel.PAID,
    website: 'https://lovable.dev',
    tags: ['app builder', 'react', 'full-stack'],
    imageUrl: 'https://picsum.photos/seed/lovable/400/300'
  },
  {
    id: '219',
    name: 'Bolt.new',
    description: 'Browser-based AI web development environment. Prompt to build, edit, and deploy full-stack apps instantly.',
    category: Category.CODING,
    rating: 4.9,
    reviewCount: 1500,
    pricing: PricingModel.FREE,
    website: 'https://bolt.new',
    tags: ['web dev', 'browser', 'instant'],
    imageUrl: 'https://picsum.photos/seed/bolt/400/300'
  },
  {
    id: '220',
    name: 'n8n',
    description: 'Workflow automation for technical people. Fair-code, self-hostable, and AI-native automation.',
    category: Category.PRODUCTIVITY,
    rating: 4.8,
    reviewCount: 2200,
    pricing: PricingModel.FREEMIUM,
    website: 'https://n8n.io',
    tags: ['automation', 'workflow', 'self-hosted'],
    imageUrl: 'https://picsum.photos/seed/n8n/400/300'
  },
  {
    id: '221',
    name: 'Humata AI',
    description: 'Chat with your files. AI that helps you read, understand, and extract data from complex documents faster.',
    category: Category.PRODUCTIVITY,
    rating: 4.6,
    reviewCount: 1800,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.humata.ai',
    tags: ['pdf', 'research', 'analysis'],
    imageUrl: 'https://picsum.photos/seed/humata/400/300'
  },
  {
    id: '222',
    name: 'Talkpal AI',
    description: 'The most advanced AI language tutor. Learn languages by chatting with an AI in realistic scenarios.',
    category: Category.PRODUCTIVITY,
    rating: 4.7,
    reviewCount: 3100,
    pricing: PricingModel.FREEMIUM,
    website: 'https://talkpal.ai',
    tags: ['language', 'tutor', 'learning'],
    imageUrl: 'https://picsum.photos/seed/talkpal/400/300'
  },
  {
    id: '223',
    name: 'Wondershare Filmora',
    description: 'Video editor with integrated AI features for copywriting, image generation, and smart editing.',
    category: Category.VIDEO,
    rating: 4.5,
    reviewCount: 15000,
    pricing: PricingModel.PAID,
    website: 'https://filmora.wondershare.com',
    tags: ['video editor', 'creative', 'effects'],
    imageUrl: 'https://picsum.photos/seed/filmora/400/300'
  },

  // ============================================================
  // ENTERPRISE & ECOSYSTEM
  // ============================================================
  {
    id: '224',
    name: 'Microsoft 365 Copilot',
    description: 'AI integrated into Word, Excel, PowerPoint, Outlook, and Teams to unleash creativity and productivity.',
    category: Category.PRODUCTIVITY,
    rating: 4.7,
    reviewCount: 15000,
    pricing: PricingModel.PAID,
    website: 'https://www.microsoft.com/en-us/microsoft-365/copilot',
    tags: ['enterprise', 'office', 'productivity'],
    imageUrl: 'https://picsum.photos/seed/m365copilot/400/300'
  },
  {
    id: '225',
    name: 'Zoom AI Companion',
    description: 'Generative AI assistant for Zoom. Summaries, smart recordings, and email drafting.',
    category: Category.PRODUCTIVITY,
    rating: 4.6,
    reviewCount: 8000,
    pricing: PricingModel.PAID,
    website: 'https://www.zoom.us/ai-assistant',
    tags: ['meetings', 'video conferencing', 'summary'],
    imageUrl: 'https://picsum.photos/seed/zoomai/400/300'
  },
  {
    id: '226',
    name: 'Google AI Studio',
    description: 'The fastest way to prototype with the latest Gemini models. Build generative AI apps quickly.',
    category: Category.CODING,
    rating: 4.8,
    reviewCount: 3500,
    pricing: PricingModel.FREE,
    website: 'https://aistudio.google.com',
    tags: ['developer', 'prototyping', 'gemini'],
    imageUrl: 'https://picsum.photos/seed/googlestudio/400/300'
  },
  {
    id: '227',
    name: 'NotebookLM',
    description: 'An AI-first notebook by Google. Upload docs and get instant summaries, answers, and synthesized insights.',
    category: Category.PRODUCTIVITY,
    rating: 4.9,
    reviewCount: 2200,
    pricing: PricingModel.FREE,
    website: 'https://notebooklm.google.com',
    tags: ['research', 'notes', 'study'],
    imageUrl: 'https://picsum.photos/seed/notebooklm/400/300'
  },
  {
    id: '228',
    name: 'Apple Intelligence',
    description: 'Personal intelligence system for iPhone, iPad, and Mac that combines generative models with personal context.',
    category: Category.PRODUCTIVITY,
    rating: 4.8,
    reviewCount: 10000,
    pricing: PricingModel.FREE,
    website: 'https://www.apple.com/apple-intelligence',
    tags: ['ios', 'native', 'personal'],
    imageUrl: 'https://picsum.photos/seed/appleintelligence/400/300'
  },
  {
    id: '213',
    name: 'Attio',
    description: 'A powerfully flexible CRM for modern teams. Real-time collaboration, endless customization, and AI-enhanced data enrichment.',
    category: Category.BUSINESS,
    rating: 4.8,
    reviewCount: 1500,
    pricing: PricingModel.FREEMIUM,
    website: 'https://attio.com',
    tags: ['crm', 'collaboration', 'database'],
    imageUrl: 'https://picsum.photos/seed/attio/400/300'
  },
  {
    id: '214',
    name: 'Jira Intelligence',
    description: 'Atlassian\'s AI features integrated into Jira. Automate tasks, summarize updates, and search across projects with natural language.',
    category: Category.PRODUCTIVITY,
    rating: 4.6,
    reviewCount: 25000,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.atlassian.com/software/jira',
    tags: ['project management', 'agile', 'tasks'],
    imageUrl: 'https://picsum.photos/seed/jira/400/300'
  },
  {
    id: '215',
    name: 'Base44',
    description: 'AI-powered app development platform. Build apps faster by leveraging AI for coding, design, and deployment.',
    category: Category.CODING,
    rating: 4.5,
    reviewCount: 600,
    pricing: PricingModel.PAID,
    website: 'https://www.base44.com',
    tags: ['app builder', 'development', 'ai'],
    imageUrl: 'https://picsum.photos/seed/base44/400/300'
  },

  // ============================================================
  // DEVELOPER TOOLS
  // ============================================================
  {
    id: '216',
    name: 'Google Cloud AI',
    description: 'A suite of machine learning services including Vision, Translation, and Natural Language APIs for developers.',
    category: Category.DATA,
    rating: 4.7,
    reviewCount: 12000,
    pricing: PricingModel.FREEMIUM,
    website: 'https://cloud.google.com/products/ai',
    tags: ['cloud', 'api', 'machine learning'],
    imageUrl: 'https://picsum.photos/seed/googlecloud/400/300'
  },
  {
    id: '217',
    name: 'JetBrains AI',
    description: 'AI assistant integrated into JetBrains IDEs. Context-aware code completion, refactoring, and explanations.',
    category: Category.CODING,
    rating: 4.8,
    reviewCount: 5000,
    pricing: PricingModel.PAID,
    website: 'https://www.jetbrains.com/ai',
    tags: ['ide', 'coding', 'intellij'],
    imageUrl: 'https://picsum.photos/seed/jetbrains/400/300'
  },

  // ============================================================
  // TRENDING 2025 TOOLS
  // ============================================================
  {
    id: '218',
    name: 'Lovable',
    description: 'GPT-4 powered full-stack app builder. Describe your app and get a fully functional react application.',
    category: Category.CODING,
    rating: 4.8,
    reviewCount: 900,
    pricing: PricingModel.PAID,
    website: 'https://lovable.dev',
    tags: ['app builder', 'react', 'full-stack'],
    imageUrl: 'https://picsum.photos/seed/lovable/400/300'
  },
  {
    id: '219',
    name: 'Bolt.new',
    description: 'Browser-based AI web development environment. Prompt to build, edit, and deploy full-stack apps instantly.',
    category: Category.CODING,
    rating: 4.9,
    reviewCount: 1500,
    pricing: PricingModel.FREE,
    website: 'https://bolt.new',
    tags: ['web dev', 'browser', 'instant'],
    imageUrl: 'https://picsum.photos/seed/bolt/400/300'
  },
  {
    id: '220',
    name: 'n8n',
    description: 'Workflow automation for technical people. Fair-code, self-hostable, and AI-native automation.',
    category: Category.PRODUCTIVITY,
    rating: 4.8,
    reviewCount: 2200,
    pricing: PricingModel.FREEMIUM,
    website: 'https://n8n.io',
    tags: ['automation', 'workflow', 'self-hosted'],
    imageUrl: 'https://picsum.photos/seed/n8n/400/300'
  },
  {
    id: '221',
    name: 'Humata AI',
    description: 'Chat with your files. AI that helps you read, understand, and extract data from complex documents faster.',
    category: Category.PRODUCTIVITY,
    rating: 4.6,
    reviewCount: 1800,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.humata.ai',
    tags: ['pdf', 'research', 'analysis'],
    imageUrl: 'https://picsum.photos/seed/humata/400/300'
  },
  {
    id: '222',
    name: 'Talkpal AI',
    description: 'The most advanced AI language tutor. Learn languages by chatting with an AI in realistic scenarios.',
    category: Category.PRODUCTIVITY,
    rating: 4.7,
    reviewCount: 3100,
    pricing: PricingModel.FREEMIUM,
    website: 'https://talkpal.ai',
    tags: ['language', 'tutor', 'learning'],
    imageUrl: 'https://picsum.photos/seed/talkpal/400/300'
  },
  {
    id: '223',
    name: 'Wondershare Filmora',
    description: 'Video editor with integrated AI features for copywriting, image generation, and smart editing.',
    category: Category.VIDEO,
    rating: 4.5,
    reviewCount: 15000,
    pricing: PricingModel.PAID,
    website: 'https://filmora.wondershare.com',
    tags: ['video editor', 'creative', 'effects'],
    imageUrl: 'https://picsum.photos/seed/filmora/400/300'
  },

  // ============================================================
  // ENTERPRISE & ECOSYSTEM
  // ============================================================
  {
    id: '224',
    name: 'Microsoft 365 Copilot',
    description: 'AI integrated into Word, Excel, PowerPoint, Outlook, and Teams to unleash creativity and productivity.',
    category: Category.PRODUCTIVITY,
    rating: 4.7,
    reviewCount: 15000,
    pricing: PricingModel.PAID,
    website: 'https://www.microsoft.com/en-us/microsoft-365/copilot',
    tags: ['enterprise', 'office', 'productivity'],
    imageUrl: 'https://picsum.photos/seed/m365copilot/400/300'
  },
  {
    id: '225',
    name: 'Zoom AI Companion',
    description: 'Generative AI assistant for Zoom. Summaries, smart recordings, and email drafting.',
    category: Category.PRODUCTIVITY,
    rating: 4.6,
    reviewCount: 8000,
    pricing: PricingModel.PAID,
    website: 'https://www.zoom.us/ai-assistant',
    tags: ['meetings', 'video conferencing', 'summary'],
    imageUrl: 'https://picsum.photos/seed/zoomai/400/300'
  },
  {
    id: '226',
    name: 'Google AI Studio',
    description: 'The fastest way to prototype with the latest Gemini models. Build generative AI apps quickly.',
    category: Category.CODING,
    rating: 4.8,
    reviewCount: 3500,
    pricing: PricingModel.FREE,
    website: 'https://aistudio.google.com',
    tags: ['developer', 'prototyping', 'gemini'],
    imageUrl: 'https://picsum.photos/seed/googlestudio/400/300'
  },
  {
    id: '227',
    name: 'NotebookLM',
    description: 'An AI-first notebook by Google. Upload docs and get instant summaries, answers, and synthesized insights.',
    category: Category.PRODUCTIVITY,
    rating: 4.9,
    reviewCount: 2200,
    pricing: PricingModel.FREE,
    website: 'https://notebooklm.google.com',
    tags: ['research', 'notes', 'study'],
    imageUrl: 'https://picsum.photos/seed/notebooklm/400/300'
  },
  {
    id: '228',
    name: 'Apple Intelligence',
    description: 'Personal intelligence system for iPhone, iPad, and Mac that combines generative models with personal context.',
    category: Category.PRODUCTIVITY,
    rating: 4.8,
    reviewCount: 10000,
    pricing: PricingModel.FREE,
    website: 'https://www.apple.com/apple-intelligence',
    tags: ['ios', 'native', 'personal'],
    imageUrl: 'https://picsum.photos/seed/appleintelligence/400/300'
  },

  {
    id: '1771447737890',
    name: 'Design Rails',
    description: 'Discussion | Link...',
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/design-rails-ai-native-brand-in-mins',
    tags: ["new", "rss", "auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1771447737890/400/300'
  },
  {
    id: '1771453193291',
    name: 'Jasper Chat',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'An AI chatbot for business that stays on brand and knows your company facts.',
    category: Category.MARKETING,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.PAID,
    website: 'https://www.jasper.ai/chat',
    tags: ["chatbot", "business", "marketing"],
    imageUrl: 'https://picsum.photos/seed/1771453193291/400/300'
  },
  {
    id: '1771486816615',
    name: 'Flixier Generate AI Video in Timeline',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/flixier',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1771486816615/400/300'
  },
  {
    id: '1771500547124',
    name: 'Clawi.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/clawi-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1771500547124/400/300'
  },
  {
    id: '1771576003829',
    name: 'Repaint',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/repaint-ai-website-builder',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1771576003829/400/300'
  },
  {
    id: '1771583030080',
    name: 'keychains.dev',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/keychain-dev',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1771583030080/400/300'
  },
  {
    id: '1771748190278',
    name: 'Straion',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/straion',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1771748190278/400/300'
  },
  {
    id: '1771748190280',
    name: 'Superpowers AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/superpowers-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1771748190280/400/300'
  },
  {
    id: '1771855139246',
    name: 'AnnotateAI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/annotateai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1771855139246/400/300'
  },
  {
    id: '1771925905678',
    name: 'Prosaic',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/prosaic',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1771925905678/400/300'
  },
  {
    id: '1771932650157',
    name: 'Live AI Design Benchmark',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/live-ai-design-benchmark',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1771932650157/400/300'
  },
  {
    id: '1771958506985',
    name: 'Nag Alarm AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/nag-alarm-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1771958506985/400/300'
  },
  {
    id: '1771968156341',
    name: 'semn.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/semn-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1771968156341/400/300'
  },
  {
    id: '1772034368152',
    name: 'RamAIn',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/ramain',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1772034368152/400/300'
  },
  {
    id: '1772038506284',
    name: 'AskAIBase',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/ask-7',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1772038506284/400/300'
  },
  {
    id: '1772082843584',
    name: 'Yuma Social AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/yuma-social-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1772082843584/400/300'
  },
  {
    id: '1772094666212',
    name: 'Rover by rtrvr.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/rtrvr-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1772094666212/400/300'
  },
  {
    id: '1772101976481',
    name: 'Digital Twin by Read AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/read-dashboard',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1772101976481/400/300'
  },
  {
    id: '1772105422884',
    name: 'gpt-realtime-1.5 by OpenAI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/openai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1772105422884/400/300'
  },
  {
    id: '1772109155873',
    name: 'Zavi AI - Voice to Action OS ',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/zavi-ai-voice-talk-to-text',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1772109155873/400/300'
  },
  {
    id: '1772180797340',
    name: 'Superset - IDE for the AI Agent Era',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/superset-5',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1772180797340/400/300'
  },
  {
    id: '1772200179438',
    name: 'lemonpod.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/lemonpod-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1772200179438/400/300'
  },
  {
    id: '1772270041662',
    name: 'Google AI Edge Gallery',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/google',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1772270041662/400/300'
  },
  {
    id: '1772270041663',
    name: 'Producer AI by Google Labs ',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/google',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1772270041663/400/300'
  },
  {
    id: '1772359936771',
    name: 'OpenAI WebSocket Mode for Responses API',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/openai-websocket-mode-for-responses-api',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1772359936771/400/300'
  },
  {
    id: '1772444101533',
    name: 'GojiberryAI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/gojiberry',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1772444101533/400/300'
  },
  {
    id: '1772444101535',
    name: 'Mosaic',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/mosaic-so',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1772444101535/400/300'
  },
  {
    id: '1772472857615',
    name: 'CtrlAI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/ctrlai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1772472857615/400/300'
  },
  {
    id: '1772476112975',
    name: 'WEIR AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/weir-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1772476112975/400/300'
  },
  {
    id: '1772479728249',
    name: 'Voca AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/voca-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1772479728249/400/300'
  },
  {
    id: '1772526321839',
    name: 'Lavalier AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/textio',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1772526321839/400/300'
  },
  {
    id: '1772526321842',
    name: 'Upsolve AI for CSVs',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/upsolve-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1772526321842/400/300'
  },
  {
    id: '1772530146146',
    name: 'Mailercloud Email API Platform',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/mailercloud',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1772530146146/400/300'
  },
  {
    id: '1772533575757',
    name: 'AI Agent Skills Refiner',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/ai-agent-skills-refiner',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1772533575757/400/300'
  },
  {
    id: '1772619776475',
    name: 'Locally AI + Qwen',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/locally-ai-for-mac',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1772619776475/400/300'
  },
  {
    id: '1772623204643',
    name: 'AssemblyAI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/assemblyai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1772623204643/400/300'
  },
  {
    id: '1772627199968',
    name: 'GPT‑5.3 Instant in ChatGPT',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/openai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1772627199968/400/300'
  },
  {
    id: '1772652580800',
    name: 'Personal AI Memory',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/personal-ai-memory',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1772652580800/400/300'
  },
  {
    id: '1772672220133',
    name: 'AssemblyAI: Universal-3 Pro Streaming',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/assemblyai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1772672220133/400/300'
  },
  {
    id: '1772699125853',
    name: 'Aident AI Beta 2',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/aident-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1772699125853/400/300'
  },
  {
    id: '1772792503499',
    name: 'GPT‑5.4',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/openai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1772792503499/400/300'
  },
  {
    id: '1772795898043',
    name: 'SuperPowers AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/superpowers-ai-2',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1772795898043/400/300'
  },
  {
    id: '1772804654686',
    name: 'ChatGPT for Excel',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/chatgpt-for-excel-3',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1772804654686/400/300'
  },
  {
    id: '1772885912870',
    name: 'Tailwind Form Builder',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/sheet-monkey',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1772885912870/400/300'
  },
  {
    id: '1773042100479',
    name: 'BrandingStudio.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/brandingstudio-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1773042100479/400/300'
  },
  {
    id: '1773131119370',
    name: 'sitefire.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/sitefire-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1773131119370/400/300'
  },
  {
    id: '1773135058912',
    name: 'humans fix ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/humans-fix-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1773135058912/400/300'
  },
  {
    id: '1773214479900',
    name: 'Nativeline AI + Cloud',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/nativeline',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1773214479900/400/300'
  },
  {
    id: '1773224756872',
    name: 'MorphMind Launches Steerable AI Platform',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/morphmind-launches-steerable-ai-platform',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1773224756872/400/300'
  },
  {
    id: '1773224756874',
    name: 'Teract AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/teract',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1773224756874/400/300'
  },
  {
    id: '1773246990391',
    name: 'MorphMind: A Steerable AI Platform',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/morphmind-launches-steerable-ai-platform',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1773246990391/400/300'
  },
  {
    id: '1773257611039',
    name: 'ChatGPT Interactive Learning ',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/chatgpt-interactive-learning',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1773257611039/400/300'
  },
  {
    id: '1773263974195',
    name: 'ScreenGeany AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/screengeany-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1773263974195/400/300'
  },
  {
    id: '1773301048775',
    name: 'Noah AI ',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/noah-ai-2',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1773301048775/400/300'
  },
  {
    id: '1773311185369',
    name: 'Email API benchmarks',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/knock-6',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1773311185369/400/300'
  },
  {
    id: '1773314606809',
    name: 'Raccoon AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/raccoon-ai-cursor-for-anything',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1773314606809/400/300'
  },
  {
    id: '1773318477458',
    name: 'Naoma AI Demo Agent',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/naoma',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1773318477458/400/300'
  },
  {
    id: '1773330213278',
    name: 'Personal AI Memory V2',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/personal-ai-memory',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1773330213278/400/300'
  },
  {
    id: '1773346805780',
    name: 'Aligno AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/aligno-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1773346805780/400/300'
  },
  {
    id: '1773353587688',
    name: 'Airpoint',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/airpoint',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1773353587688/400/300'
  },
  {
    id: '1773390289646',
    name: 'ReplylessAI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/replylessai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1773390289646/400/300'
  },
  {
    id: '1773473214857',
    name: 'Rainfrog',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/rainfrog-2',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1773473214857/400/300'
  },
  {
    id: '1773486809765',
    name: 'AI Website Redesign by Shuffle',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/ai-website-redesign',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1773486809765/400/300'
  },
  {
    id: '1773562961487',
    name: 'LaterAI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/laterai-save-read-listen',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1773562961487/400/300'
  },
  {
    id: '1773647964154',
    name: 'Wendi AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/wendi-ai-yc-application',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1773647964154/400/300'
  },
  {
    id: '1773647964155',
    name: 'JetBrains Air',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/jetbrains',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1773647964155/400/300'
  },
  {
    id: '1773651272536',
    name: 'Glam AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/glam-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1773651272536/400/300'
  },
  {
    id: '1773657670952',
    name: 'GitFit.AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/gitfit-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1773657670952/400/300'
  },
  {
    id: '1773740467773',
    name: 'My Computer by Manus AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/manus',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1773740467773/400/300'
  },
  {
    id: '1773740467774',
    name: 'Lightning Rod: Training Data Generator',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/training-data-generator',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1773740467774/400/300'
  },
  {
    id: '1773743834481',
    name: 'Kipps.AI Campaign',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/kipps-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1773743834481/400/300'
  },
  {
    id: '1773822783629',
    name: 'GPT‑5.4 mini and nano',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/openai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1773822783629/400/300'
  },
  {
    id: '1773830275836',
    name: 'Banyan AI Lite',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/banyan-ai-lite',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1773830275836/400/300'
  },
  {
    id: '1773912658649',
    name: 'GB1: The AI from the UK',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/gb1',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1773912658649/400/300'
  },
  {
    id: '1773919522574',
    name: 'Doodles Ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/doodles-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1773919522574/400/300'
  },
  {
    id: '1773938554867',
    name: 'Budibase AI Agents',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/budibase',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1773938554867/400/300'
  },
  {
    id: '1773968219677',
    name: 'Link AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/link-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1773968219677/400/300'
  },
  {
    id: '1773998875505',
    name: 'Cacheless - AI-powered Mac disk cleanup.',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/cacheless-ai-powered-disk-cleanup',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1773998875505/400/300'
  },
  {
    id: '1773998875507',
    name: 'Google AI Studio 2.0',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/google-ai-studio-8',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1773998875507/400/300'
  },
  {
    id: '1774002303679',
    name: 'AI Skills Manager',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/ai-skills-manager',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1774002303679/400/300'
  },
  {
    id: '1774014684587',
    name: 'Joy for Gmail',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/joy-for-gmail',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1774014684587/400/300'
  },
  {
    id: '1774077857397',
    name: 'Everest AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/everest-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1774077857397/400/300'
  },
  {
    id: '1774252370237',
    name: 'Zoer.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/zoer-ai-2',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1774252370237/400/300'
  },
  {
    id: '1774252370240',
    name: 'Tobira.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/tobira-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1774252370240/400/300'
  },
  {
    id: '1774338257714',
    name: 'Replay production API failures locally',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/replay-production-api-failures-locally',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1774338257714/400/300'
  },
  {
    id: '1774345312082',
    name: 'Free AI Video Editor OpenCutAI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/opencutai-video',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1774345312082/400/300'
  },
  {
    id: '1774348665167',
    name: 'LelaAI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/lelaai-learn-languages-naturally',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1774348665167/400/300'
  },
  {
    id: '1774374264304',
    name: 'Library in ChatGPT',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/chatgpt',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1774374264304/400/300'
  },
  {
    id: '1774381447729',
    name: 'Jotform AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/jotform',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1774381447729/400/300'
  },
  {
    id: '1774424589492',
    name: '3Flow AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/3flow',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1774424589492/400/300'
  },
  {
    id: '1774427648608',
    name: 'Agentplace AI Agents',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/agentplace',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1774427648608/400/300'
  },
  {
    id: '1774431575830',
    name: 'Releaslyy AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/releaslyy-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1774431575830/400/300'
  },
  {
    id: '1774514306477',
    name: 'Triqai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/triqai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1774514306477/400/300'
  },
  {
    id: '1774521569006',
    name: 'Trivia by Typito AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/trivia-by-typito-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1774521569006/400/300'
  },
  {
    id: '1774554409394',
    name: 'Venn.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/venn-ai-2',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1774554409394/400/300'
  },
  {
    id: '1774600543242',
    name: 'Cockpit AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/cockpit-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1774600543242/400/300'
  },
  {
    id: '1774668762576',
    name: 'Voxtral TTS by Mistral AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/mistral-7b',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1774668762576/400/300'
  },
  {
    id: '1774693138722',
    name: 'Apparent for Gmail',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/apparent-for-gmail',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1774693138722/400/300'
  },
  {
    id: '1774858396712',
    name: 'AISpace',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/aispace',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1774858396712/400/300'
  },
  {
    id: '1774864987023',
    name: 'Bluor AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/bluor-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1774864987023/400/300'
  },
  {
    id: '1774864987025',
    name: 'nCompass AI Assistant',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/ncompass-tech',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1774864987025/400/300'
  },
  {
    id: '1774943929468',
    name: 'Planana AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/planana-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1774943929468/400/300'
  },
  {
    id: '1774943929477',
    name: 'Pixero AI ',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/pixero-ai-2',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1774943929477/400/300'
  },
  {
    id: '1774975452289',
    name: 'Gallifai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/gallifai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1774975452289/400/300'
  },
  {
    id: '1775047482471',
    name: 'Rent AI Key',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/rent-ai-key',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1775047482471/400/300'
  },
  {
    id: '1775103311165',
    name: 'VoiceZeroAI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/voicezeroai-2',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1775103311165/400/300'
  },
  {
    id: '1775116547741',
    name: 'Roger AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/roger-ai-2',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1775116547741/400/300'
  },
  {
    id: '1775116547744',
    name: 'Raise Your Vibe: Daily Wisdom',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/daily-wisdom-raise-your-vibe',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1775116547744/400/300'
  },
  {
    id: '1775202766561',
    name: 'ChatGPT on CarPlay',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/openai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1775202766561/400/300'
  },
  {
    id: '1775212257075',
    name: 'MAI-Transcribe-1',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/mai-image-2-3',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1775212257075/400/300'
  },
  {
    id: '1775291128561',
    name: 'Klick AI Camera Assistant',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/klick-1-ai-camera-assistant',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1775291128561/400/300'
  },
  {
    id: '1775463294110',
    name: 'Glassbrain',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/glassbrain',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1775463294110/400/300'
  },
  {
    id: '1775469415150',
    name: 'Predflow AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/predflow-2',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1775469415150/400/300'
  },
  {
    id: '1775472481593',
    name: 'Mailero',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/mailero',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1775472481593/400/300'
  },
  {
    id: '1775555703393',
    name: 'TestRelic AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/testrelic-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1775555703393/400/300'
  },
  {
    id: '1775558637564',
    name: 'ChatGPT Ads by Gauge',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/gauge',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1775558637564/400/300'
  },
  {
    id: '1775571797671',
    name: 'Google AI Edge Eloquent',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/google',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1775571797671/400/300'
  },
  {
    id: '1775577688336',
    name: 'Lessie AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/lessie-ai-2',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1775577688336/400/300'
  },
  {
    id: '1775583906754',
    name: 'OpenBrowser-AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/openbrowser-ai-59-less-100-accurate',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1775583906754/400/300'
  },
  {
    id: '1775593910258',
    name: 'Bibby AI ',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/bibby-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1775593910258/400/300'
  },
  {
    id: '1775593910260',
    name: 'AI Designer MCP',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/aidesigner',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1775593910260/400/300'
  },
  {
    id: '1775696239040',
    name: 'Zoho Projects Infinity.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/zoho-projects',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1775696239040/400/300'
  },
  {
    id: '1775718366601',
    name: 'Refaire',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/refaire',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1775718366601/400/300'
  },
  {
    id: '1775734902838',
    name: 'Awshar AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/awshar-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1775734902838/400/300'
  },
  {
    id: '1775734902840',
    name: 'AgentMail',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/agentmail',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1775734902840/400/300'
  },
  {
    id: '1775739118458',
    name: 'Motn AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/motn-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1775739118458/400/300'
  },
  {
    id: '1775842691698',
    name: 'Airlinkee',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/airlinkee-your-professional-link-page',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1775842691698/400/300'
  },
  {
    id: '1775893233074',
    name: 'LLM Ops Toolkit by Lamatic.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/lamatic-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1775893233074/400/300'
  },
  {
    id: '1775980479653',
    name: 'ClarifierAI for IOS',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/clarifierai-rewrite-text-2',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1775980479653/400/300'
  },
  {
    id: '1776154649474',
    name: 'FuseAI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/fuseai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1776154649474/400/300'
  },
  {
    id: '1776167155897',
    name: 'FlutterAIDev',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/flutteraidev',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1776167155897/400/300'
  },
  {
    id: '1776171119819',
    name: 'ElevenAgents Guardrails 2.0',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/elevenagents-guardrails-2-0',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1776171119819/400/300'
  },
  {
    id: '1776189814478',
    name: 'Softr AI Co-Builder',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/softr',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1776189814478/400/300'
  },
  {
    id: '1776247449389',
    name: 'Playbook Intelligence',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/playbook-6',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1776247449389/400/300'
  },
  {
    id: '1776257473585',
    name: 'MiniAi',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/miniai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1776257473585/400/300'
  },
  {
    id: '1776271761134',
    name: 'LayerGen AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/layergen-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1776271761134/400/300'
  },
  {
    id: '1776333813909',
    name: 'Pilot5.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/pilot5-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1776333813909/400/300'
  },
  {
    id: '1776426000703',
    name: 'Ichiba AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/ichiba-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1776426000703/400/300'
  },
  {
    id: '1776426000705',
    name: 'Studio – The AI-Native Media Workspace',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/coreviz-visual-ai-for-teams',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1776426000705/400/300'
  },
  {
    id: '1776429970720',
    name: 'Visual PR Testing with AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/qa-tech',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1776429970720/400/300'
  },
  {
    id: '1776435208113',
    name: 'Codex 2.0 by OpenAI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/openai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1776435208113/400/300'
  },
  {
    id: '1776440704627',
    name: 'Canva AI 2.0',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/canva',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1776440704627/400/300'
  },
  {
    id: '1776447463223',
    name: 'Cloudflare Email Service',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/cloudflare',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1776447463223/400/300'
  },
  {
    id: '1776468481825',
    name: 'AI Mode in Chrome',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/ai-mode-in-chrome',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1776468481825/400/300'
  },
  {
    id: '1776498645461',
    name: 'React Email 6.0 by Resend',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/react-email-6-0-resend',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1776498645461/400/300'
  },
  {
    id: '1776498645464',
    name: 'ChatGPT Shopping',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/chatgpt-shopping',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1776498645464/400/300'
  },
  {
    id: '1776504939808',
    name: 'lindo.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/lindo',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1776504939808/400/300'
  },
  {
    id: '1776668836513',
    name: 'Ona AI: Learning Assistive Technology',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/dumbail',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1776668836513/400/300'
  },
  {
    id: '1776683270421',
    name: 'kaizen',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/kaizen-7',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1776683270421/400/300'
  },
  {
    id: '1776700766894',
    name: 'Auxilius.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/auxilius-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1776700766894/400/300'
  },
  {
    id: '1776759807016',
    name: 'React Email 6.0',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/react-email-6-0',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1776759807016/400/300'
  },
  {
    id: '1776772229198',
    name: 'Devaito',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/devaito',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1776772229198/400/300'
  },
  {
    id: '1776772229200',
    name: 'RankAI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/rankai-2',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1776772229200/400/300'
  },
  {
    id: '1776781587847',
    name: 'Flow AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/agent-maya-by-flow-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1776781587847/400/300'
  },
  {
    id: '1776797481208',
    name: 'PageOn.AI 3.0',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/pageon-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1776797481208/400/300'
  },
  {
    id: '1776858508398',
    name: 'Cai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/cai-layer',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1776858508398/400/300'
  },
  {
    id: '1776858508401',
    name: 'ChatGPT Images 2.0',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/chatgpt-images-2-0',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1776858508401/400/300'
  },
  {
    id: '1776862319851',
    name: 'sneo.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/sneo-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1776862319851/400/300'
  },
  {
    id: '1776862319853',
    name: 'TabMail',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/tabmail',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1776862319853/400/300'
  },
  {
    id: '1776862319855',
    name: 'Trail',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/trail-visualize-your-chrome-browsing',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1776862319855/400/300'
  },
  {
    id: '1776887878350',
    name: 'Trail - visualize your browsing history',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/trail-visualize-your-chrome-browsing',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1776887878350/400/300'
  },
  {
    id: '1776932741357',
    name: 'Typewise AI Customer Service',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/typewise',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1776932741357/400/300'
  },
  {
    id: '1776939041257',
    name: 'Blink AI CFO',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/blink-21',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1776939041257/400/300'
  },
  {
    id: '1776956633677',
    name: 'Foil AI Code Security',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/foil-ai-code-scanner',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1776956633677/400/300'
  },
  {
    id: '1777025572664',
    name: 'MailCue',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/mailcue-realistic-email-testing-server',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1777025572664/400/300'
  },
  {
    id: '1777025572666',
    name: 'Spira AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/spira-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1777025572666/400/300'
  },
  {
    id: '1777025572667',
    name: 'Emotional intelligence AI for live calls',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/emotional-intelligence-ai-for-live-calls',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1777025572667/400/300'
  },
  {
    id: '1777025572671',
    name: 'Codex 3.0 by OpenAI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/codex-3-0-by-openai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1777025572671/400/300'
  },
  {
    id: '1777031370900',
    name: 'Beezi AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/beezi-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1777031370900/400/300'
  },
  {
    id: '1777031370903',
    name: 'Ask Product Hunt AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/producthunt',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1777031370903/400/300'
  },
  {
    id: '1777035006196',
    name: 'NotchNest AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/notchnest-quick-access-hub',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1777035006196/400/300'
  },
  {
    id: '1777059653706',
    name: 'Bansi AI by Writesonic',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/bansi',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1777059653706/400/300'
  },
  {
    id: '1777062740705',
    name: 'Google Workspace Intelligence',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/google',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1777062740705/400/300'
  },
  {
    id: '1777091068477',
    name: 'Haiker',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/haiker',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1777091068477/400/300'
  },
  {
    id: '1777103829605',
    name: 'Inrō AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/inro',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1777103829605/400/300'
  },
  {
    id: '1777106538231',
    name: 'Gemini Personal Intelligence',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/gemini-personal-intelligence',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1777106538231/400/300'
  },
  {
    id: '1777190905059',
    name: 'GPT-5.5 by OpenAI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/openai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1777190905059/400/300'
  },
  {
    id: '1777284055439',
    name: 'Waitlister',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/waitlister',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1777284055439/400/300'
  },
  {
    id: '1777291971443',
    name: ' Jet AI Agents',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/jet-admin',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1777291971443/400/300'
  },
  {
    id: '1777326145991',
    name: 'VIDEO AI ME',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/video-ai-me',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1777326145991/400/300'
  },
  {
    id: '1777370912495',
    name: 'Actian VectorAI DB',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/actian',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1777370912495/400/300'
  },
  {
    id: '1777389122338',
    name: 'AISA AI Skills Test ',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/aisa-ai-skills-test-ai-leaderboard',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1777389122338/400/300'
  },
  {
    id: '1777397137136',
    name: 'OrcaSheets AI Reports',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/orcasheets',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1777397137136/400/300'
  },
  {
    id: '1777449195093',
    name: 'Plurai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/plurai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1777449195093/400/300'
  },
  {
    id: '1777495563060',
    name: 'Venture Factory AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/venture-factory-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1777495563060/400/300'
  },
  {
    id: '1777535762169',
    name: 'Miaw AI secretary',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/miaw-ai-secretary',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1777535762169/400/300'
  },
  {
    id: '1777548106233',
    name: 'KushoAI for Playwright',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/kushoai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1777548106233/400/300'
  },
  {
    id: '1777548106277',
    name: 'Rova AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/rova-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1777548106277/400/300'
  },
  {
    id: '1777554727374',
    name: 'VideoOS by Jupitrr AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/jupitrr',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1777554727374/400/300'
  },
  {
    id: '1777585389801',
    name: 'Crin AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/crin-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1777585389801/400/300'
  },
  {
    id: '1777598935343',
    name: 'MailToDock',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/mailtodock',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1777598935343/400/300'
  },
  {
    id: '1777622076048',
    name: 'Bitgrain',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/bitgrain',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1777622076048/400/300'
  },
  {
    id: '1777627363525',
    name: 'Zush: AI File Renamer',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/zush',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1777627363525/400/300'
  },
  {
    id: '1777964886757',
    name: 'Unity AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/unity',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1777964886757/400/300'
  },
  {
    id: '1777986063319',
    name: 'Airbyte Agents',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/airbyte-agents',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1777986063319/400/300'
  },
  {
    id: '1778080581526',
    name: 'Ads in ChatGPT',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/chatgpt',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1778080581526/400/300'
  },
  {
    id: '1778104393619',
    name: 'Ajelix AI Agent for Work',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/ajelix-ai-excel-tools',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1778104393619/400/300'
  },
  {
    id: '1778151316785',
    name: 'GPT‑5.5 Instant',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/openai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1778151316785/400/300'
  },
  {
    id: '1778193993526',
    name: 'LikeTony.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/liketony-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1778193993526/400/300'
  },
  {
    id: '1778235125628',
    name: 'iOrchestra AI Hardware Engineers',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/vibe-engineer-by-iorchestra',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1778235125628/400/300'
  },
  {
    id: '1778263284805',
    name: 'Fabraix',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/nyx-4',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1778263284805/400/300'
  },
  {
    id: '1778310153569',
    name: 'How AI-pilled are you?',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/how-ai-pilled-are-you',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1778310153569/400/300'
  },
  {
    id: '1778399395209',
    name: 'Tailgrids 3.0',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/tailgrids',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1778399395209/400/300'
  },
  {
    id: '1778489414043',
    name: 'ChatGPT for Google Sheets',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/chatgpt-for-google-sheets',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1778489414043/400/300'
  },
  {
    id: '1778500315591',
    name: 'articuler.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/articuler-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1778500315591/400/300'
  },
  {
    id: '1778592501691',
    name: 'Khaos Brain',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/khaos-brain',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1778592501691/400/300'
  },
  {
    id: '1778610439637',
    name: 'MY AI Agent',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/my-ai-agent',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1778610439637/400/300'
  },
  {
    id: '1778617322812',
    name: 'EmailTemple',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/emailtemple',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1778617322812/400/300'
  },
  {
    id: '1778623134726',
    name: 'Free AI SEO Auditor',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/free-ai-seo-auditor',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1778623134726/400/300'
  },
  {
    id: '1778671253883',
    name: 'Frontdesk AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/frontdesk-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1778671253883/400/300'
  },
  {
    id: '1778671253886',
    name: 'PitchDrop.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/pitchdrop-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1778671253886/400/300'
  },
  {
    id: '1778680553480',
    name: 'IndexedAI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/indexedai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1778680553480/400/300'
  },
  {
    id: '1778736963331',
    name: 'Crade AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/crade',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1778736963331/400/300'
  },
  {
    id: '1778746845961',
    name: 'Raindrop Workshop',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/raindrop',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1778746845961/400/300'
  },
  {
    id: '1778764817095',
    name: 'Naptick AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/naptick-ai-sleep-companion',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1778764817095/400/300'
  },
  {
    id: '1778774464138',
    name: 'RoBrain',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/robrain',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1778774464138/400/300'
  },
  {
    id: '1778774464141',
    name: 'The Augmented AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/the-augmented-ai-live-ai-cortex',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1778774464141/400/300'
  },
  {
    id: '1778823730562',
    name: 'Causo for Fundraising',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/causo-hub-free-tools-for-fundraising',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1778823730562/400/300'
  },
  {
    id: '1778872161184',
    name: 'AgentRail',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/agentrail',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1778872161184/400/300'
  },
  {
    id: '1778881476396',
    name: 'Cleo AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/cleo-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1778881476396/400/300'
  },
  {
    id: '1778888491971',
    name: 'Atter AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/atter-ai-ai-transcription-for-meetings',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1778888491971/400/300'
  },
  {
    id: '1778894806069',
    name: 'DramaBox by Resemble AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/resemble-clone',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1778894806069/400/300'
  },
  {
    id: '1778917420538',
    name: 'ChatGPT for Personal Finance',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/openai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1778917420538/400/300'
  },
  {
    id: '1779004972256',
    name: 'Fere AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/fere-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1779004972256/400/300'
  },
  {
    id: '1779098144849',
    name: 'LandingHero AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/landinghero-ai-2',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1779098144849/400/300'
  },
  {
    id: '1779098144852',
    name: 'Searchad.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/searchad-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1779098144852/400/300'
  },
  {
    id: '1779121153571',
    name: 'Voiser AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/voiser-ai-text-to-speech',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1779121153571/400/300'
  },
  {
    id: '1779180707286',
    name: 'CaseGap AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/casegap-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1779180707286/400/300'
  },
  {
    id: '1779200612943',
    name: 'Trainer',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/trainer-2',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1779200612943/400/300'
  },
  {
    id: '1779224902881',
    name: 'Thinnest AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/thinnest-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1779224902881/400/300'
  },
  {
    id: '1779328287860',
    name: 'mailX by mailwarm',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/mailx-by-mailwarm-yc-s20',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1779328287860/400/300'
  },
  {
    id: '1779365479895',
    name: 'Tycoon AI ',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/tycoon-us',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1779365479895/400/300'
  },
  {
    id: '1779439385173',
    name: 'iPromise - AI focus buddy for deep work.',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/ipromise-ai-focus-buddy-for-deep-work',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1779439385173/400/300'
  },
  {
    id: '1779439385175',
    name: 'JAMtime.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/jamtime-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1779439385175/400/300'
  },
  {
    id: '1779458736872',
    name: 'Nota: AI Notes & Voice',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/nota-ai-notes-voice',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1779458736872/400/300'
  },
  {
    id: '1779475933713',
    name: 'Nugget AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/nugget-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1779475933713/400/300'
  },
  {
    id: '1779494008035',
    name: 'motionvid.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/motionvid-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1779494008035/400/300'
  },
  {
    id: '1779523169711',
    name: 'SignalLEMO - Ai Outreach Made Simple',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/signallemo-ai-outreach-made-simple',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1779523169711/400/300'
  },
  {
    id: '1779610203974',
    name: 'Freu AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/freu-cli',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1779610203974/400/300'
  },
  {
    id: '1779881054832',
    name: 'Pawse.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/pawse-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1779881054832/400/300'
  },
  {
    id: '1779904061025',
    name: 'Calling Skills for AI Agents',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/cometchat-skills',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1779904061025/400/300'
  },
  {
    id: '1779947953490',
    name: 'Coworker AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/coworker-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1779947953490/400/300'
  },
  {
    id: '1780072309322',
    name: 'Firecoach AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/firecoach',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1780072309322/400/300'
  },
  {
    id: '1780128653515',
    name: 'Wingbits AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/wingbits-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1780128653515/400/300'
  },
  {
    id: '1780220275103',
    name: 'Second Brain for AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/second-brain-cloudflare',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1780220275103/400/300'
  },
  {
    id: '1780358519869',
    name: 'Paint By JSON | Figma API Client',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/paint-by-json-an-api-client-for-figma',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1780358519869/400/300'
  },
  {
    id: '1780394057597',
    name: 'Fundraisly',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/fundraisly',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1780394057597/400/300'
  },
  {
    id: '1780407796646',
    name: 'Paste MCP & AI Tools',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/paste',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1780407796646/400/300'
  },
  {
    id: '1780422988188',
    name: 'findloc.ai ',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/findloc-ai-business-location-research',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1780422988188/400/300'
  },
  {
    id: '1780440739627',
    name: 'Sortail',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/sortail',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1780440739627/400/300'
  },
  {
    id: '1780550936577',
    name: 'TaskGPT ',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/taskgpt-2',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1780550936577/400/300'
  },
  {
    id: '1780565783351',
    name: 'Deliveryman.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/deliveryman-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1780565783351/400/300'
  },
  {
    id: '1780589589972',
    name: 'Empromptu AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/empromptu',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1780589589972/400/300'
  },
  {
    id: '1780607959399',
    name: 'Extella.AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/extella-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1780607959399/400/300'
  },
  {
    id: '1780649887892',
    name: 'Veltrix AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/veltrix-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1780649887892/400/300'
  },
  {
    id: '1780703726346',
    name: 'Microsoft MAI-Voice-2',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/mai-image-2-3',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1780703726346/400/300'
  },
  {
    id: '1780733877785',
    name: 'MAI-Image-2.5',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/mai-image-2-5',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1780733877785/400/300'
  },
  {
    id: '1781217811785',
    name: 'Asmi AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/asmi-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1781217811785/400/300'
  },
  {
    id: '1781241729864',
    name: 'Lium AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/lium',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1781241729864/400/300'
  },
  {
    id: '1781241729867',
    name: 'Airbrush Studio',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/airbrush-studio',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1781241729867/400/300'
  },
  {
    id: '1781257714941',
    name: 'Slack AI Data Analyst',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/basedash',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1781257714941/400/300'
  },
  {
    id: '1781309361144',
    name: 'LocIn AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/locin-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1781309361144/400/300'
  },
  {
    id: '1781340048543',
    name: 'CakewordAI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/cakewordai-snap-learn',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1781340048543/400/300'
  },
  {
    id: '1781549858028',
    name: 'Kickbacks.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/kickbacks-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1781549858028/400/300'
  },
  {
    id: '1781559546477',
    name: 'ColibotAI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/colibotai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1781559546477/400/300'
  },
  {
    id: '1781565995367',
    name: 'EmailFlow.AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/emailflow-ai-b2b-lead-generation',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1781565995367/400/300'
  },
  {
    id: '1781645809466',
    name: 'LYQN AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/lyqn-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1781645809466/400/300'
  },
  {
    id: '1781651709195',
    name: 'Fluxmail',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/fluxmail',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1781651709195/400/300'
  },
  {
    id: '1781713855615',
    name: 'BrainFlow',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/brainflow-2',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1781713855615/400/300'
  },
  {
    id: '1781723679885',
    name: 'Tyto by ai-coustics',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/tyto',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1781723679885/400/300'
  },
  {
    id: '1781767259950',
    name: 'Labs AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/labs-ai-text-to-speech',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1781767259950/400/300'
  },
  {
    id: '1781782835472',
    name: 'Ploy.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/ploy-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1781782835472/400/300'
  },
  {
    id: '1781848945336',
    name: 'AI‑Native eCommerce Infrastructure',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/ai-native-ecommerce-infrastructure',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1781848945336/400/300'
  },
  {
    id: '1781896764259',
    name: 'Upsolve AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/upsolve-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1781896764259/400/300'
  },
  {
    id: '1781956046789',
    name: 'Mellum by JetBrains',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/jetbrains',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1781956046789/400/300'
  },
  {
    id: '1782026414965',
    name: 'Grok by SpaceXAI for Word',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/grok-by-spacexai-for-word',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1782026414965/400/300'
  },
  {
    id: '1782026414968',
    name: 'Plansera AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/plansera-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1782026414968/400/300'
  },
  {
    id: '1782026414971',
    name: 'Atomic Mail Agentic',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/atomic-mail-agentic',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1782026414971/400/300'
  },
  {
    id: '1782131902970',
    name: 'HAQQ Legal AI on Mobile',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/haqq-mobile-app',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1782131902970/400/300'
  },
  {
    id: '1782131902973',
    name: 'Alai 2.0',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/alai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1782131902973/400/300'
  },
  {
    id: '1782159949116',
    name: 'AirJelly',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/airjelly',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1782159949116/400/300'
  },
  {
    id: '1782167277993',
    name: 'AlgoFly AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/algofly-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1782167277993/400/300'
  },
  {
    id: '1782196511575',
    name: 'uwait',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/uwait',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1782196511575/400/300'
  },
  {
    id: '1782221522854',
    name: 'Buddy AI Note',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/buddy-ai-note',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1782221522854/400/300'
  },
  {
    id: '1782241047188',
    name: 'Bluerails Discovery ',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/bluerails-discovery',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1782241047188/400/300'
  },
  {
    id: '1782248276699',
    name: 'Jotform AI App Builder',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/jotform',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1782248276699/400/300'
  },
  {
    id: '1782300873607',
    name: 'Crewdle AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/crewdle',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1782300873607/400/300'
  },
  {
    id: '1782376904692',
    name: 'Oxlo.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/oxlo-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1782376904692/400/300'
  },
  {
    id: '1782386959444',
    name: 'Tough Tongue AI for Sales',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/tough-tongue-ai-2',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1782386959444/400/300'
  },
  {
    id: '1782511085535',
    name: 'AI Slide Editor by CubeOne',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/cubeone',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1782511085535/400/300'
  },
  {
    id: '1782548410670',
    name: 'Folio AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/folio-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1782548410670/400/300'
  },
  {
    id: '1782640123098',
    name: 'discode.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/discode-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1782640123098/400/300'
  },
  {
    id: '1782717401226',
    name: 'VisibAI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/visibai-ai-visibility-audit-tool',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1782717401226/400/300'
  },
  {
    id: '1782735524674',
    name: 'Agent Mode by Receiptor AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/receiptor-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1782735524674/400/300'
  },
  {
    id: '1782770450804',
    name: 'Outpaint - Ad Reframe',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/outpaint-com-ad-reframe',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1782770450804/400/300'
  },
  {
    id: '1782897737753',
    name: 'AI Usage, Under Control',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/stigg',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1782897737753/400/300'
  },
  {
    id: '1782908704994',
    name: 'Mark by Airtop',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/airtop',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1782908704994/400/300'
  },
  {
    id: '1782967710391',
    name: 'MailAdept by mailwarm',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/mailadept-by-mailwarm-yc-s20',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1782967710391/400/300'
  },
  {
    id: '1783025244407',
    name: 'Banger Mail',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/banger-mail',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1783025244407/400/300'
  },
  {
    id: '1783152892771',
    name: 'CentryAI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/centryai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1783152892771/400/300'
  },
  {
    id: '1783336660654',
    name: 'Mozaik',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/mozaik-4',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1783336660654/400/300'
  },
  {
    id: '1783359046265',
    name: 'AirKaren',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/airkaren',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1783359046265/400/300'
  },
  {
    id: '1783414679659',
    name: 'Ogment AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/ogment-mcp-builder',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1783414679659/400/300'
  },
  {
    id: '1783432641271',
    name: 'Kadoink AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/say-who-say-why-kadoink-gathers-everyone',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1783432641271/400/300'
  },
  {
    id: '1783450300879',
    name: 'AI Emaily',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/ai-emaily-unified-ai-inbox',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1783450300879/400/300'
  },
  {
    id: '1783512576625',
    name: 'Bono AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/bono-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1783512576625/400/300'
  },
  {
    id: '1783588016857',
    name: 'Constellation Gate AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/gate-ai-2',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1783588016857/400/300'
  },
  {
    id: '1783597801863',
    name: 'Timbal AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/timbal-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1783597801863/400/300'
  },
  {
    id: '1783597801866',
    name: 'Opper AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/opper-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1783597801866/400/300'
  },
  {
    id: '1783616921560',
    name: 'Perfai Security',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/perfai-security-for-vibe-coded-apps',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1783616921560/400/300'
  },
  {
    id: '1783671186508',
    name: 'GPT-5.6',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/openai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1783671186508/400/300'
  },
  {
    id: '1783671186511',
    name: 'Muse Spark 1.1 by Meta AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/muse-spark-1-1-by-meta',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1783671186511/400/300'
  },
  {
    id: '1783761088395',
    name: 'ChatGPT Work',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/chatgpt-work',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1783761088395/400/300'
  },
  {
    id: '1783841259715',
    name: 'Second Brain for AI v2',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/second-brain-cloudflare',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1783841259715/400/300'
  },
  {
    id: '1783931846931',
    name: 'TailMux',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/tailmux',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1783931846931/400/300'
  },
  {
    id: '1783931846934',
    name: 'AI Media Buyer By Creatify',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/creatify',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1783931846934/400/300'
  },
  {
    id: '1784027615436',
    name: 'Mojave Paint',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/mojave-paint',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1784027615436/400/300'
  },
  {
    id: '1784108656374',
    name: 'Review by Eddie AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/eddie-your-ai-video-editor',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1784108656374/400/300'
  },
  {
    id: '1784108656378',
    name: 'Tiptap AI Toolkit',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/tiptap',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1784108656378/400/300'
  },
  {
    id: '1784120405137',
    name: ' Professional Email Templates',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/professional-email-templates',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1784120405137/400/300'
  },
  {
    id: '1784126960316',
    name: 'New AI tools by IFTTT',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/ifttt',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1784126960316/400/300'
  },
  {
    id: '1784142450922',
    name: 'Clerk | AI Assistant for Cap Tables',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/withmantle',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1784142450922/400/300'
  },
  {
    id: '1784185895993',
    name: 'Kit For AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/kit-for-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1784185895993/400/300'
  },
  {
    id: '1784195418739',
    name: 'Albato AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/albato',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1784195418739/400/300'
  },
  {
    id: '1784200974982',
    name: 'Graft AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/graft-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1784200974982/400/300'
  },
  {
    id: '1784200974987',
    name: 'Manta AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/manta-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1784200974987/400/300'
  },
  {
    id: '1784207276643',
    name: 'ChikitAI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/chikitai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1784207276643/400/300'
  },
  {
    id: '1784271958093',
    name: 'Pebbles Ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/pebbles-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1784271958093/400/300'
  },
  {
    id: '1784363280759',
    name: 'Mainichi',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/mainichi-2',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1784363280759/400/300'
  },
  {
    id: '1784369099108',
    name: 'DocuSmart AI ',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/docusmart-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1784369099108/400/300'
  },
  {
    id: '1784536187992',
    name: 'Lunen.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/lunen-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1784536187992/400/300'
  },
  {
    id: '1784536187995',
    name: 'Fuzzy AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/fuzzy-ai-2',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1784536187995/400/300'
  },
  {
    id: '1784547023154',
    name: 'Skippr AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/skippr-3',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1784547023154/400/300'
  },
  {
    id: '1784618642482',
    name: 'CartAI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/cartai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1784618642482/400/300'
  },
  {
    id: '1784636147847',
    name: 'Routine AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/routine',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1784636147847/400/300'
  },
  {
    id: '1784736591088',
    name: 'Migma AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/migma-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1784736591088/400/300'
  },
  {
    id: '1784818569357',
    name: 'Basedash AI Kit',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/basedash',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1784818569357/400/300'
  },
  {
    id: '1784855712115',
    name: 'AI Eyes',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/ai-eyes-2',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1784855712115/400/300'
  },
  {
    id: '1784868886646',
    name: 'PodcastorAI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/podcastorai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1784868886646/400/300'
  },
  {
    id: '1784877749732',
    name: 'Fluree AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/fluree',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1784877749732/400/300'
  },
  {
    id: '1784963146567',
    name: 'Second Brain for Mac and Windows',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/second-brain-cloudflare',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1784963146567/400/300'
  },
  {
    id: '1784994736637',
    name: 'Health in ChatGPT',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/openai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1784994736637/400/300'
  },
  {
    id: '1785052780206',
    name: 'BrainFeed',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/brainfeed-scroll-better',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1785052780206/400/300'
  },
  {
    id: '1785059835341',
    name: 'PureBox.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/purebox-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1785059835341/400/300'
  },
  {
    id: '1785059835347',
    name: 'Aymo AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/aymo-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1785059835347/400/300'
  },
  {
    id: '1785142765958',
    name: 'Robynn AI - Self Improving Websites',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/robynn-ai-self-improving-websites',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1785142765958/400/300'
  },
  {
    id: '1785166361391',
    name: 'Repaint Socials',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/repaint-ai-website-builder',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1785166361391/400/300'
  },
  {
    id: '1785179036424',
    name: 'Robynn AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/robynn-ai-self-improving-websites',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1785179036424/400/300'
  },
  {
    id: '1785179036428',
    name: 'AI YC interview with Gstack agents ',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/gstack-joins-your-meeting',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1785179036428/400/300'
  },
  {
    id: '1785223642407',
    name: 'Ycode AI Agents',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/ycode',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1785223642407/400/300'
  },
  {
    id: '1785251244394',
    name: 'Leaping AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/leaping-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1785251244394/400/300'
  },
  {
    id: '1785287651120',
    name: 'ChatBeacon AIX',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/chatbeacon-2-0-live-chat',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1785287651120/400/300'
  },
  {
    id: '1785329514170',
    name: 'Bo AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/bo-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1785329514170/400/300'
  },
  {
    id: '1785413951012',
    name: 'Sorinai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/sorinai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1785413951012/400/300'
  },
  {
    id: '1785413951015',
    name: 'Caimera',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/caimera-2',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1785413951015/400/300'
  },
  {
    id: '1785442099740',
    name: 'AI Search Console',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/ai-search-console',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1785442099740/400/300'
  },
  {
    id: '1785486237976',
    name: 'Halo by Scam AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/scam-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1785486237976/400/300'
  },
  {
    id: '1785496415450',
    name: 'Cleanlist AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/cleanlist-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1785496415450/400/300'
  },
  {
    id: '1785570845798',
    name: 'Kopai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/kopai-the-marketplace-for-ai-agents',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1785570845798/400/300'
  },
  {
    id: '1785674755081',
    name: 'Bolcho AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/bolcho-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1785674755081/400/300'
  },
  {
    id: '1785747157798',
    name: 'Airtop for Google Ads Automation',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/airtop',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1785747157798/400/300'
  },
  {
    id: '1785758849414',
    name: 'MascotAI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/mascotai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1785758849414/400/300'
  },
  {
    id: '1785818960392',
    name: 'CoachAI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/coachai-fitness-coach',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1785818960392/400/300'
  },
  {
    id: '1785818960395',
    name: 'mpai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/mpai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1785818960395/400/300'
  },
  {
    id: '1785838940099',
    name: 'AirProof AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/airproof-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1785838940099/400/300'
  },
  {
    id: '1785887367763',
    name: 'Crodo AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/crodo-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1785887367763/400/300'
  },
  {
    id: '1785914888374',
    name: 'AdAnt AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/adant-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1785914888374/400/300'
  },
  {
    id: '1785914888378',
    name: 'ngrok AI Gateway',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/ngrok-ai-gateway',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1785914888378/400/300'
  },
  {
    id: '1786020406084',
    name: 'Ticketdesk AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/ticketdesk-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1786020406084/400/300'
  },
  {
    id: '1786055575750',
    name: 'AI Spend Console by Rippling',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/rippling',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1786055575750/400/300'
  },
  {
    id: '1786102468072',
    name: 'Troopr AI Scrum Master',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/troopr',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1786102468072/400/300'
  },
  {
    id: '1786120614533',
    name: 'Progress AI Observability',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/progress-ai-observability',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1786120614533/400/300'
  },
  {
    id: '1786124191239',
    name: 'Coldtea.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/coldtea',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1786124191239/400/300'
  },
  {
    id: '1786350337733',
    name: 'SecondBrain Note by GenSpark',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/genspark',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1786350337733/400/300'
  },
  {
    id: '1786361882317',
    name: 'AI Group Call',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/ai-group-call',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1786361882317/400/300'
  },
  {
    id: '1786480174441',
    name: 'AMP by CanyonTechs AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/amp-by-canyontechs-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1786480174441/400/300'
  },
  {
    id: '1786604644243',
    name: 'WebBrain',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/webbrain',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1786604644243/400/300'
  },
  {
    id: '1786624587974',
    name: 'Scrimba Explain',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/scrimba',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1786624587974/400/300'
  },
  {
    id: '1786781488414',
    name: 'SalesCloser.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/salescloser-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1786781488414/400/300'
  },
  {
    id: '1786867938284',
    name: 'AirAlarm',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/airalarm',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1786867938284/400/300'
  },
  {
    id: '1786958747746',
    name: 'Startup Program by Recall.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/recall-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1786958747746/400/300'
  },
  {
    id: '1787041126394',
    name: 'Clara AI SDR',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/clara-ai-sdr',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1787041126394/400/300'
  },
  {
    id: '1787044689963',
    name: 'Transept AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/transept-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1787044689963/400/300'
  },
  {
    id: '1787051540047',
    name: 'Controller AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/insight-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1787051540047/400/300'
  },
  {
    id: '1787051540053',
    name: 'Superflow AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/superflow-webflow-plugin-for-revisions',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1787051540053/400/300'
  },
  {
    id: '1787055378734',
    name: 'AirBuddy 3',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/airbuddy-2',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1787055378734/400/300'
  },
  {
    id: '1787059951300',
    name: 'Taku AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/taku-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1787059951300/400/300'
  },
  {
    id: '1787066242280',
    name: 'Meterless.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/meterless-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1787066242280/400/300'
  },
  {
    id: '1787124417771',
    name: 'Ressearch AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/ressearch-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1787124417771/400/300'
  },
  {
    id: '1787124417774',
    name: 'Cronloop AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/cronloop-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1787124417774/400/300'
  },
  {
    id: '1787124417779',
    name: 'Fairphone Gen 6+',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/fairphone',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1787124417779/400/300'
  },
  {
    id: '1787152615627',
    name: 'ChatGPT for Teens',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/openai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1787152615627/400/300'
  },
  {
    id: '1787210975899',
    name: 'Cloudways Managed AI Agents',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/cloudways',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1787210975899/400/300'
  },
  {
    id: '1787217605430',
    name: 'bitdrift.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/bitdrift',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1787217605430/400/300'
  },
  {
    id: '1787220937745',
    name: 'Checksum AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/checksum-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1787220937745/400/300'
  },
  {
    id: '1787224400565',
    name: 'Hermai Brand API',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/hermai-brand-api',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1787224400565/400/300'
  },
  {
    id: '1787239240651',
    name: 'MeetStream AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/meetstream-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1787239240651/400/300'
  },
  {
    id: '1787307354869',
    name: 'ShogunAI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/shogunai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1787307354869/400/300'
  },
  {
    id: '1787336190866',
    name: 'PixelRead AI OCR',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/pixelread-ai-ocr',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1787336190866/400/300'
  },
  {
    id: '1787617528865',
    name: 'Lucid Train',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/lucid-train',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1787617528865/400/300'
  },
  {
    id: '1787643155160',
    name: 'Jotform AI Data Assistant',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/jotform',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1787643155160/400/300'
  },
  {
    id: '1787649690406',
    name: 'ChatGPT Ad Library',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/chatgpt-ad-library',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1787649690406/400/300'
  },
  {
    id: '1787656446051',
    name: 'Agnost AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/agnost-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1787656446051/400/300'
  },
  {
    id: '1787674842559',
    name: 'Ninjō AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/ninjo-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1787674842559/400/300'
  },
  {
    id: '1787729657896',
    name: 'Arena AI Agent',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/arena-5',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1787729657896/400/300'
  },
  {
    id: '1787729657898',
    name: 'ReWeaver AI DriftDetector',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/reweaver-driftdetector',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1787729657898/400/300'
  },
  {
    id: '1787732748725',
    name: 'MCP-Builder.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/mcp-builder-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1787732748725/400/300'
  },
  {
    id: '1787736398004',
    name: 'Expertise AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/expertise-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1787736398004/400/300'
  },
  {
    id: '1788102406753',
    name: 'Murfy AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/murfy',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1788102406753/400/300'
  },
  {
    id: '1788258776735',
    name: 'Kilo Code for JetBrains',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/kilocode',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1788258776735/400/300'
  },
  {
    id: '1788258776737',
    name: 'Tovel AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/tovel-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1788258776737/400/300'
  },
  {
    id: '1788275644379',
    name: 'Gauth AI Course',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/gauth-ai-course',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1788275644379/400/300'
  },
  {
    id: '1788349563532',
    name: 'Basedash AI Sources',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/basedash',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1788349563532/400/300'
  },
  {
    id: '1788470770664',
    name: 'Agent Builder by Airtop',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/airtop',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1788470770664/400/300'
  },
  {
    id: '1788478503233',
    name: 'Tabbit AI ',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/tabbitai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1788478503233/400/300'
  },
  {
    id: '1788534625475',
    name: 'GPT-6 Astra',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/openai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1788534625475/400/300'
  },
  {
    id: '1788555876954',
    name: 'myAIcademy',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/myaicademy',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1788555876954/400/300'
  },
  {
    id: '1788615381619',
    name: 'Ponytail',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/ponytail',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1788615381619/400/300'
  },
  {
    id: '1788646959695',
    name: 'BrickForgerAI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/brickforgerai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1788646959695/400/300'
  },
  {
    id: '1788687791445',
    name: 'Notify.domains',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/notify-domains',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1788687791445/400/300'
  },
  {
    id: '1788687791451',
    name: 'AI Toolbox 3.0',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/chatgpt-toolbox',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1788687791451/400/300'
  },
  {
    id: '1788777970414',
    name: 'PR Lens by Coldtea.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/coldtea',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1788777970414/400/300'
  },
  {
    id: '1788822210790',
    name: 'Airuncode',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/airuncode',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1788822210790/400/300'
  },
  {
    id: '1788931443848',
    name: 'Kombai Gallery',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/kombai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1788931443848/400/300'
  },
  {
    id: '1788948563588',
    name: 'Basedash in Español Français & Português',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/basedash',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1788948563588/400/300'
  },
  {
    id: '1788948563592',
    name: 'ChatGPT Images 2.5',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/openai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1788948563592/400/300'
  },
  {
    id: '1788996822770',
    name: 'WorkID.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/workid-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1788996822770/400/300'
  },
  {
    id: '1789041155488',
    name: 'AirPods 5',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/apple',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1789041155488/400/300'
  },
  {
    id: '1789065755764',
    name: 'AI Observability by OpenObserve',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/openobserve',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1789065755764/400/300'
  },
  {
    id: '1789065755767',
    name: 'Athenic AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/athenic-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1789065755767/400/300'
  },
  {
    id: '1789161708956',
    name: 'easyspecs.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/easyspecs-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1789161708956/400/300'
  },
  {
    id: '1789370007511',
    name: 'Naoma AI Demo Agent V2',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/naoma',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1789370007511/400/300'
  },
  {
    id: '1789395989491',
    name: 'OzBrain',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/ozbrain',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1789395989491/400/300'
  },
  {
    id: '1789519857694',
    name: 'OpenAI Agents API',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/openai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1789519857694/400/300'
  },
  {
    id: '1789519857699',
    name: 'Grimo AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/grimo-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1789519857699/400/300'
  },
  {
    id: '1789536142460',
    name: 'Buddy AI Access (MCP)',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/buddy',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1789536142460/400/300'
  },
  {
    id: '1789754109372',
    name: 'Ami AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/ami-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1789754109372/400/300'
  },
  {
    id: '1789754109375',
    name: 'AINA',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/aina',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1789754109375/400/300'
  },
  {
    id: '1789771961992',
    name: 'Dictation API by AssemblyAI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/assemblyai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1789771961992/400/300'
  },
  {
    id: '1789794725328',
    name: 'AI Class by Kanary',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/ai-class-by-kanary',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1789794725328/400/300'
  },
  {
    id: '1789941373593',
    name: 'YABAI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/yabai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1789941373593/400/300'
  },
  {
    id: '1789974974036',
    name: 'Milliseconds.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/milliseconds-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1789974974036/400/300'
  },
  {
    id: '1789974974039',
    name: 'Sai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/simular',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1789974974039/400/300'
  },
  {
    id: '1790097706490',
    name: '2BA.AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/2ba-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1790097706490/400/300'
  },
  {
    id: '1790205261278',
    name: 'Naise AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/naise-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1790205261278/400/300'
  },
  {
    id: '1790271316896',
    name: 'Storytailor®',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/storytailor',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1790271316896/400/300'
  },
  {
    id: '1790319844188',
    name: 'Kairn',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/kairn-2',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1790319844188/400/300'
  },
  {
    id: '1790373137519',
    name: 'Kaiku',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/kaiku',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1790373137519/400/300'
  },
  {
    id: '1790518801962',
    name: 'GPT-6 Sol & Luna',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/openai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1790518801962/400/300'
  },
  {
    id: '1790639951096',
    name: 'vantage.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/vantage-ai-2',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1790639951096/400/300'
  },
  {
    id: '1790699991913',
    name: 'iFixAi',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/ifixai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1790699991913/400/300'
  },
  {
    id: '1790699991916',
    name: 'Jotform Sign for ChatGPT and Claude',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/jotform',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1790699991916/400/300'
  },
  {
    id: '1790729253186',
    name: 'ooon.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/ooon-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1790729253186/400/300'
  },
  {
    id: '1790808001505',
    name: 'WhisperBrain',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/whisperbrain',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1790808001505/400/300'
  },
  {
    id: '1790866216955',
    name: 'Dots by OpenAI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/dots-by-openai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1790866216955/400/300'
  },
  {
    id: '1790884499406',
    name: 'Vitra.ai ',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/vitra-ai-agentic-content-platform',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1790884499406/400/300'
  },
  {
    id: '1790931759187',
    name: 'Syllaby AI Avatar 2.0',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/syllaby-ai-avatar-2-0',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1790931759187/400/300'
  },
  {
    id: '1790956739205',
    name: 'Veltrix AI for E-commerce',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/veltrix-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1790956739205/400/300'
  },
  {
    id: '1791024061849',
    name: 'Thanor AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/thanor-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1791024061849/400/300'
  },
  {
    id: '1791145848518',
    name: 'Clair',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/clair-3',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1791145848518/400/300'
  },
  {
    id: '1791145848557',
    name: 'Eat Train Feel',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/eat-train-feel',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1791145848557/400/300'
  },
  {
    id: '1791167213153',
    name: 'ChatGPT Space',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/chatgpt-space',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1791167213153/400/300'
  },
  {
    id: '1791226356395',
    name: 'Oogwai Beacon',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/oogwai-beacon',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1791226356395/400/300'
  },
  {
    id: '1791294081815',
    name: 'Fuse AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/fuseai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1791294081815/400/300'
  },
  {
    id: '1791328990023',
    name: 'Cosmic AI Support Agent',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/cosmic',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1791328990023/400/300'
  },
  {
    id: '1791365018497',
    name: 'Takweem AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/takweem-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1791365018497/400/300'
  },
  {
    id: '1791365018507',
    name: 'ParakeetAI 2.0',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/parakeetai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1791365018507/400/300'
  },
  {
    id: '1791425898613',
    name: 'Temp Mail',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/temp-mail-370',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1791425898613/400/300'
  },
  {
    id: '1791655503414',
    name: 'Maildun for Mac',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/maildun-for-mac',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1791655503414/400/300'
  },
  {
    id: '1791669788257',
    name: 'KernelAI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/kernelai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1791669788257/400/300'
  },
  {
    id: '1791798558304',
    name: 'Invited - AI Reminder Scanner',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/invited-ai-reminder-scanner',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1791798558304/400/300'
  },
  {
    id: '1791880344088',
    name: 'The Drive AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/the-drive-ai-2',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1791880344088/400/300'
  },
  {
    id: '1791908962916',
    name: 'Kai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/hirekai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1791908962916/400/300'
  },
  {
    id: '1792007095833',
    name: 'Screenwell.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/screenwell-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1792007095833/400/300'
  },
  {
    id: '1792017800802',
    name: 'Spinachi AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/spinachi-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1792017800802/400/300'
  },
  {
    id: '1792025940191',
    name: 'daily.dev for agents',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/daily-dev',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1792025940191/400/300'
  },
  {
    id: '1792042263290',
    name: 'Make0 Brain',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/make0-brain',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1792042263290/400/300'
  },
  {
    id: '1792077651325',
    name: 'SaidTrace',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/saidtrace',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1792077651325/400/300'
  },
  {
    id: '1792111793854',
    name: 'AI Sandboxes by Buddy',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/buddy',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1792111793854/400/300'
  },
  {
    id: '1792305528845',
    name: 'Train with Pasta',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/train-with-pasta',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1792305528845/400/300'
  },
  {
    id: '1792344960613',
    name: 'Tomo for ChatGPT',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/tomo-for-chatgpt',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1792344960613/400/300'
  },
  {
    id: '1792419547253',
    name: 'walkai-talkai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/walkai-talkai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1792419547253/400/300'
  },
  {
    id: '1792440901637',
    name: 'Kai Resolve by Gleap',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/gleap',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1792440901637/400/300'
  },
  {
    id: '1792483540433',
    name: 'GotEmail',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/gotemail',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1792483540433/400/300'
  },
  {
    id: '1792483540439',
    name: 'Jotform App Builder for ChatGPT & Claude',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/jotform',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1792483540439/400/300'
  },
  {
    id: '1792560264788',
    name: 'ESP-Mosaico',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/esp-mosaico',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1792560264788/400/300'
  },
  {
    id: '1792611667468',
    name: 'Lea by LeanAIOS',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/lea-by-leanaios',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1792611667468/400/300'
  },
  {
    id: '1792611667471',
    name: 'The Brains',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/the-brains',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1792611667471/400/300'
  },
  {
    id: '1792737384404',
    name: 'Tetriz Engg Intelligence + Connectors',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/tetriz-engg-intelligence-connectors',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1792737384404/400/300'
  },
  {
    id: '1792737384408',
    name: 'Claire Mail',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/claire-mail',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1792737384408/400/300'
  },
  {
    id: '1792757582262',
    name: 'MOVO AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/movo-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1792757582262/400/300'
  },
  {
    id: '1792827459689',
    name: 'zCAD AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/zcad-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1792827459689/400/300'
  },
  {
    id: '1792844103983',
    name: 'sideOS.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/sideos-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1792844103983/400/300'
  },
  {
    id: '1793036424518',
    name: 'Jobmate AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/jobmate-ai-3',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1793036424518/400/300'
  },
  {
    id: '1793062684598',
    name: 'AI Bridge',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/ai-bridge',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1793062684598/400/300'
  },
  {
    id: '1793099152276',
    name: 'SavorApp_AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/savor-3',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1793099152276/400/300'
  },
  {
    id: '1793119996680',
    name: 'GPT-6.1 Terra',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/openai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1793119996680/400/300'
  },
  {
    id: '1793134852192',
    name: 'Off Grid AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/off-grid-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1793134852192/400/300'
  },
  {
    id: '1793134852196',
    name: 'Revix AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/revix-ai-2',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1793134852196/400/300'
  },
  {
    id: '1793194568403',
    name: 'bytemail',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/bytemail',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1793194568403/400/300'
  },
  {
    id: '1793194568426',
    name: 'Trigger.dev: Webhooks for your AI agents',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/trigger-dev',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1793194568426/400/300'
  },
  {
    id: '1793242633056',
    name: 'LFM3 by Liquid AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/lfm2',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1793242633056/400/300'
  },
  {
    id: '1793264906580',
    name: 'IFTTT.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/ifttt',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1793264906580/400/300'
  },
  {
    id: '1793291228111',
    name: 'Polylane for ChatGPT',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/polylane',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1793291228111/400/300'
  },
  {
    id: '1793370971148',
    name: 'SparkBots AI (Powered by Jev)',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/sparkbots-ai-analyze-pages-and-pdfs',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1793370971148/400/300'
  },
  {
    id: '1793437093127',
    name: 'ChainPoints',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/chainpoints',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1793437093127/400/300'
  },
  {
    id: '1793472953567',
    name: 'BaseTab AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/basetab-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1793472953567/400/300'
  },
  {
    id: '1793483959103',
    name: 'AwaitIO',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/awaitio',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1793483959103/400/300'
  },
  {
    id: '1793572125939',
    name: 'Usage for Claude + ChatGPT 4.0',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/usage-for-claude',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1793572125939/400/300'
  },
  {
    id: '1793695242673',
    name: 'Teamily AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/teamily-ai-human-ai-social-network',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1793695242673/400/300'
  },
  {
    id: '1793760340931',
    name: 'Infino AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/infino-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1793760340931/400/300'
  },
  {
    id: '1793814158127',
    name: 'OpenMail',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/openmail',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1793814158127/400/300'
  },
  {
    id: '1793872584913',
    name: 'Living Brain',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/chatandbuild',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1793872584913/400/300'
  },
  {
    id: '1793872584918',
    name: 'Stitch.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/stitch-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1793872584918/400/300'
  },
  {
    id: '1793872584921',
    name: 'AI Employees by Easy-Peasy.AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/easy-peasy-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1793872584921/400/300'
  },
  {
    id: '1793986988243',
    name: 'DALI AI by SupplyzPro',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/supplyzpro-the-conversational-erp',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1793986988243/400/300'
  },
  {
    id: '1794043104794',
    name: 'ClarifierAI for Chrome',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/clarifierai-rewrite-text-2',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1794043104794/400/300'
  },
  {
    id: '1794043104799',
    name: 'GPT‑6 Cyber',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/openai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1794043104799/400/300'
  },
  {
    id: '1794246651077',
    name: 'Egoist AI Passport',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/egoist-ai-passport',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1794246651077/400/300'
  },
  {
    id: '1794246651080',
    name: 'Dageno AI 2.0',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/agent-powered-geo-by-dageno',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1794246651080/400/300'
  },
  {
    id: '1794296910009',
    name: 'Arcjet AI security models',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/arcjet',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1794296910009/400/300'
  },
  {
    id: '1794360609921',
    name: 'Lottie AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/lottiefiles',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1794360609921/400/300'
  },
  {
    id: '1794438479078',
    name: 'Kippy AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/kippy-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1794438479078/400/300'
  },
  {
    id: '1794457447638',
    name: 'ScroogeFrog AI ',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/scroogefrog-ai-antifraud',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1794457447638/400/300'
  },
  {
    id: '1794535807091',
    name: 'Plurai Simulation',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/plurai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1794535807091/400/300'
  },
  {
    id: '1794535807097',
    name: 'Insight7 Voice AI Agents',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/insight7',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1794535807097/400/300'
  },
  {
    id: '1794564423618',
    name: 'Kairos',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/kairos-18',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1794564423618/400/300'
  },
  {
    id: '1794593359074',
    name: 'Templify AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/templify',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1794593359074/400/300'
  },
  {
    id: '1794705667739',
    name: 'Businesses in ChatGPT',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/openai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1794705667739/400/300'
  },
  {
    id: '1794877630951',
    name: 'ChatGPT Wallet',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/chatgpt',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1794877630951/400/300'
  },
  {
    id: '1794908732323',
    name: 'AI Visibility by TruLata',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/trulata',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1794908732323/400/300'
  },
  {
    id: '1794993425388',
    name: 'AssemblyAI-STT-3.7',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/assemblyai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1794993425388/400/300'
  },
  {
    id: '1794993425392',
    name: 'Ody Ai Business Phone',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/ody-ai-business-phone',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1794993425392/400/300'
  },
  {
    id: '1795110285769',
    name: 'Stripo Email Widgets',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/stripo-email',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1795110285769/400/300'
  },
  {
    id: '1795210428321',
    name: 'Inkrail',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/inkrail',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1795210428321/400/300'
  },
  {
    id: '1795256292773',
    name: 'AI Context Flow MCP',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/ai-context-flow',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1795256292773/400/300'
  },
  {
    id: '1795300078841',
    name: 'Glassmail',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/glassmail',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1795300078841/400/300'
  },
  {
    id: '1795623065335',
    name: 'Airbot',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/airbots',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1795623065335/400/300'
  },
  {
    id: '1795744674467',
    name: 'Kagi Mail',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/kagi',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1795744674467/400/300'
  },
  {
    id: '1795775037872',
    name: 'Spark AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/spark-ai-7',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1795775037872/400/300'
  },
  {
    id: '1795808479837',
    name: 'Depost AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/depost-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1795808479837/400/300'
  },
  {
    id: '1795890961080',
    name: 'airoom',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/airoom',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1795890961080/400/300'
  },
  {
    id: '1795910740926',
    name: 'RetainIQ',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/retainiq-2',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1795910740926/400/300'
  },
  {
    id: '1796010489393',
    name: 'Aide',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/aide-4',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1796010489393/400/300'
  },
  {
    id: '1796102018005',
    name: 'MAI Cyber 2 Flash',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/mai-image-2-3',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1796102018005/400/300'
  },
  {
    id: '1796334727408',
    name: 'Wiro AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/wiro-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1796334727408/400/300'
  },
  {
    id: '1796334727411',
    name: 'MAI Realtime 1',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/mai-image-2-3',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1796334727411/400/300'
  },
  {
    id: '1796381408046',
    name: 'Otari by Mozilla AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/mozilla-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1796381408046/400/300'
  },
  {
    id: '1796412529423',
    name: 'Google Search Console AI Insights',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/google',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1796412529423/400/300'
  },
  {
    id: '1796436402980',
    name: 'AI Mobile Testing',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/qa-tech',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1796436402980/400/300'
  },
  {
    id: '1796719333025',
    name: 'Evals by Agnost AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/agnost-ai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1796719333025/400/300'
  },
  {
    id: '1796844545002',
    name: 'AirAss',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/airass',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1796844545002/400/300'
  },
  {
    id: '1796891778564',
    name: 'camelRun by camelAI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/camelai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1796891778564/400/300'
  },
  {
    id: '1796954600948',
    name: 'Smooth AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/smooth-ai-2',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1796954600948/400/300'
  },
  {
    id: '1797014590301',
    name: 'Altertable.ai',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/altertable',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1797014590301/400/300'
  },
  {
    id: '1797069433970',
    name: 'GPT-6.3 Astra',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/openai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1797069433970/400/300'
  },
  {
    id: '1797408613278',
    name: 'AIDesigner Desktop',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/aidesigner',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1797408613278/400/300'
  },
  {
    id: '1797518428799',
    name: 'Aina Ring',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/dune-4',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1797518428799/400/300'
  },
  {
    id: '1797518428803',
    name: 'Clueso AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/clueso',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1797518428803/400/300'
  },
  {
    id: '1797649740504',
    name: 'Inflow AI',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/meridian-16',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1797649740504/400/300'
  },
  {
    id: '1797750683302',
    name: 'Agentrail',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/agentrail-2',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1797750683302/400/300'
  },
  {
    id: '1798133444977',
    name: 'Railway Express',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/railway-2',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1798133444977/400/300'
  },
  {
    id: '1798166880143',
    name: 'ChatGPT Dot for Meetings',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/openai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1798166880143/400/300'
  },
  {
    id: '1798191298942',
    name: 'LangChain raven-1',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/langchain',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1798191298942/400/300'
  },
  {
    id: '1798217637624',
    name: 'Airgen',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/airgen',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1798217637624/400/300'
  },
  {
    id: '1798295344961',
    name: 'Figma for ChatGPT',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/figma',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1798295344961/400/300'
  },
  {
    id: '1798312138917',
    name: 'GPT-6.2 Cyber',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/openai',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1798312138917/400/300'
  },
  {
    id: '1798312138923',
    name: 'Second Brain for AI 4.2',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/second-brain-cloudflare',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1798312138923/400/300'
  },
  {
    id: '1798448033718',
    name: 'AI Engineering from Scratch',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/ai-engineering-from-scratch',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1798448033718/400/300'
  },
  {
    id: '1798448033722',
    name: 'AIWriteBook',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/aiwritebook',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1798448033722/400/300'
  },
  {
    id: '1798633266826',
    name: 'GitHub Copilot Automations for JetBrains',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/github-copilot',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1798633266826/400/300'
  },
  {
    id: '1798677803718',
    name: 'AI USB Hub',
    // Sanitize description: escape quotes AND remove newlines to prevent syntax errors
    description: 'Discussion             |             Link...', 
    category: Category.PRODUCTIVITY,
    rating: 0,
    reviewCount: 0,
    pricing: PricingModel.FREEMIUM,
    website: 'https://www.producthunt.com/products/ai-usb-hub',
    tags: ["new","rss","auto-discovered"],
    imageUrl: 'https://picsum.photos/seed/1798677803718/400/300'
  }];
