// Three questions every creator answers in their own words, on both plans. Tapped answers set the
// topic and tone; these are what make a post sound like one person. Shared with the post writer.
export type Story = { id: string; tag: string; q: string; placeholder: string };

export const STORIES: Story[] = [
  {
    id: 'start',
    tag: 'How it started',
    q: 'How did you get into what you post about?',
    placeholder: 'I started running at 24 because my flatmate dared me to do a 5k. I walked half of it.',
  },
  {
    id: 'lesson',
    tag: 'Hard lesson',
    q: 'What did you get wrong at first?',
    placeholder: 'I spent $300 on shoes before I had run 10 km in total. They gave me blisters.',
  },
  {
    id: 'asked',
    tag: 'Always asked',
    q: 'What do people always ask you about?',
    placeholder: "Everyone at work asks how I get up at 5. I sleep in my running gear, that's the whole trick.",
  },
];
