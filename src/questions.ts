// "$picked" as the only option means: offer back what they chose in the question before.
export type Q = { id: string; q: string; sub?: string; options: string[]; multi?: boolean; then?: Record<string, Q> };
export type Pack = { id: string; name: string; blurb: string; deep?: boolean; questions: Q[] };

// Her identity, from the inside out. Every answer feeds the hooks, captions and post ideas.
// The deep packs come first: they are what make posts sound like her and not like everyone else.
export const packs: Pack[] = [
  {
    id: 'self',
    name: 'Who you really are',
    blurb: 'The you your friends know',
    deep: true,
    questions: [
      {
        id: 'friends',
        q: 'How would your closest friends describe you?',
        sub: 'Pick up to three.',
        multi: true,
        options: ['Warm', 'Funny', 'Driven', 'Calm', 'Chaotic', 'Loyal', 'Honest to a fault', 'The organised one', 'The wild one', 'Thoughtful', 'Stubborn', 'Soft'],
        then: { '*': { id: 'friendsPick', q: 'Which of those do you want your page to feel like most?', options: ['$picked'] } },
      },
      {
        id: 'wrong',
        q: 'What do people get wrong about you at first?',
        options: ['They think I have it all together', 'They think I\'m shy', 'They think I\'m intimidating', 'They think I\'m always happy', 'They think I\'m high maintenance', 'They think I\'m too much', 'Honestly, nothing'],
      },
      {
        id: 'mostYou',
        q: 'You feel most like yourself when',
        options: ['I\'m alone with my thoughts', 'I\'m with my people', 'I\'m creating something', 'I\'m moving my body', 'I\'m somewhere new', 'I\'m looking after someone', 'I\'m dressed up', 'I\'m in nature'],
      },
      {
        id: 'energy',
        q: 'What fills your cup and what drains it?',
        sub: 'Pick what fills it.',
        multi: true,
        options: ['Deep chats', 'Time alone', 'Big nights out', 'Routine', 'Spontaneity', 'Being busy', 'Doing nothing', 'Helping people', 'Learning'],
      },
      {
        id: 'working',
        q: 'Something you\'re working on in yourself right now',
        options: ['People pleasing', 'Overthinking', 'Comparing myself', 'Trusting myself', 'Slowing down', 'Being more disciplined', 'Letting people in', 'Speaking up'],
        then: { '*': { id: 'share', q: 'Would you talk about that on your page?', options: ['Yes, openly', 'Yes, gently', 'Maybe one day', 'No, keep it private'] } },
      },
      {
        id: 'social',
        q: 'At a party you are',
        options: ['Deep in one conversation all night', 'Floating between everyone', 'On the dance floor', 'In the kitchen', 'Leaving early', 'Hosting it'],
      },
    ],
  },
  {
    id: 'believe',
    name: 'What you believe',
    blurb: 'Your values and opinions',
    deep: true,
    questions: [
      {
        id: 'values',
        q: 'What matters most to you?',
        sub: 'Pick up to four.',
        multi: true,
        options: ['Freedom', 'Family', 'Health', 'Honesty', 'Beauty', 'Ambition', 'Peace', 'Adventure', 'Kindness', 'Faith', 'Money', 'Creativity', 'Loyalty', 'Fun'],
        then: { '*': { id: 'valuesWin', q: 'If two of those clash, which one wins?', options: ['$picked'] } },
      },
      {
        id: 'unpopular',
        q: 'An opinion you hold that not everyone agrees with',
        options: [
          'Rest is more important than hustle',
          'You don\'t need to have it figured out by 25',
          'Being single is underrated',
          'Expensive doesn\'t mean better',
          'Most wellness trends are a scam',
          'Ambition is nothing to be embarrassed about',
          'Staying in is better than going out',
          'You can love your body and still want to change it',
        ],
        then: { '*': { id: 'onCamera', q: 'Would you say that on camera?', options: ['Yes, loudly', 'Yes, but gently', 'Only in a caption', 'I\'d keep it to myself'] } },
      },
      {
        id: 'fired',
        q: 'What gets you fired up?',
        multi: true,
        options: ['People being underestimated', 'Fake people', 'Diet culture', 'Wasted potential', 'Hustle culture', 'Unkindness', 'People who don\'t try', 'Gatekeeping'],
      },
      {
        id: 'socialMedia',
        q: 'How do you really feel about social media?',
        options: ['I love it, it\'s my creative outlet', 'Love and hate it', 'It\'s a tool for my goals', 'It makes me compare too much', 'I want to make it a nicer place'],
      },
      {
        id: 'success',
        q: 'Success to you looks like',
        options: ['Time freedom', 'Financial freedom', 'Doing work I love', 'A calm, full life', 'Being known for something', 'Looking after my family', 'Proving people wrong'],
      },
      {
        id: 'love',
        q: 'What you believe about love',
        options: ['Worth waiting for', 'Start by loving yourself', 'It\'s a choice you make daily', 'Friendships count just as much', 'Still figuring that out', 'Rather not say'],
      },
    ],
  },
  {
    id: 'story',
    name: 'Your story',
    blurb: 'Where you came from and why',
    deep: true,
    questions: [
      { id: 'from', q: 'Where you grew up', options: ['Big city', 'Small town', 'By the beach', 'The country', 'Overseas', 'All over the place'] },
      {
        id: 'hardest',
        q: 'Your hardest season so far was about',
        options: ['A breakup', 'My health', 'My mental health', 'Losing someone', 'Money', 'Family stuff', 'Feeling lost', 'Being lonely', 'I\'d rather not say'],
        then: {
          '*': {
            id: 'through',
            q: 'What got you through it?',
            multi: true,
            options: ['My friends', 'My family', 'Therapy', 'Moving my body', 'Faith', 'Time alone', 'Starting something new', 'Writing', 'I\'m still in it'],
          },
          'I\'d rather not say': { id: 'through', q: 'That\'s okay. Would you ever want to share a lesson from it?', options: ['Maybe one day', 'No, that stays mine'] },
        },
      },
      {
        id: 'turning',
        q: 'Your turning point',
        options: ['Moving cities', 'Leaving a job', 'Ending a relationship', 'Burning out', 'Travelling solo', 'Getting healthy', 'Turning a certain age', 'Still waiting for it'],
        then: {
          '*': {
            id: 'changed',
            q: 'What changed in you after?',
            options: ['I put myself first', 'I stopped people pleasing', 'I found what I love', 'I learned to be alone', 'I got braver', 'I slowed down', 'I got serious about my goals'],
          },
        },
      },
      { id: 'proud', q: 'What you\'re proudest of', options: ['My career', 'My health', 'My home', 'My friendships', 'My creativity', 'Starting over', 'Who I\'ve become'] },
      {
        id: 'younger',
        q: 'What did the younger you need to hear?',
        options: ['You\'re not behind', 'You don\'t have to be perfect', 'Your body is fine', 'Leave earlier', 'Trust your gut', 'It gets so much better', 'You\'re allowed to want more'],
      },
      { id: 'lesson', q: 'Something you learned the hard way', options: ['Rest is productive', 'Not everyone is your friend', 'Money matters', 'Your body keeps score', 'Comparison kills joy', 'Say no more', 'Nobody is coming to save you'] },
    ],
  },
  {
    id: 'why',
    name: 'Your why',
    blurb: 'Who you\'re talking to and what you give them',
    deep: true,
    questions: [
      {
        id: 'who',
        q: 'Who are you really talking to on your page?',
        options: ['People a few years younger than me', 'People just like me', 'Busy people who need a breath', 'Someone starting over', 'Students', 'New parents', 'My younger self', 'Guys a few years younger than me', 'Girls a few years younger than me', 'Guys just like me', 'Girls just like me', 'Young dads', 'Young mums', 'Gym beginners'],
        then: {
          '*': {
            id: 'struggle',
            q: 'What are they struggling with most?',
            multi: true,
            options: ['Feeling behind', 'Burnout', 'Confidence', 'Loneliness', 'Money stress', 'Body image', 'Not knowing what they want', 'Comparison'],
          },
        },
      },
      {
        id: 'feel',
        q: 'After seeing your post, they should feel',
        options: ['Calmer', 'Inspired', 'Understood', 'Like laughing', 'Ready to take action', 'Good about themselves', 'Less alone'],
      },
      {
        id: 'teach',
        q: 'What could you teach them without even thinking?',
        multi: true,
        options: ['Styling outfits', 'Skincare', 'Easy healthy meals', 'Saving money', 'Workouts', 'Making a home cosy', 'Travel on a budget', 'Getting your life together', 'Dating', 'Career moves', 'Grooming', 'Makeup', 'Lifting', 'Cooking for one', 'Style basics for guys', 'Hair', 'Side hustles'],
        then: { '*': { id: 'how', q: 'How do you know this stuff?', options: ['I lived it', 'I studied it', 'It\'s my job', 'I\'m learning it out loud'] } },
      },
      { id: 'growWhy', q: 'Why do you want to grow?', options: ['Brand deals', 'Build a business', 'Creative outlet', 'Inspire people', 'Find my people', 'Quit my job'] },
      { id: 'known', q: 'You want to be known for', options: ['Taste', 'Honesty', 'Humour', 'Knowledge', 'Calm', 'Glow ups', 'Realness'] },
    ],
  },
  {
    id: 'inner',
    name: 'Your inner world',
    blurb: 'What\'s on your mind lately',
    deep: true,
    questions: [
      { id: 'mind', q: 'What\'s been on your mind lately?', options: ['Where my life is going', 'A relationship', 'My health', 'Money', 'My friendships', 'Creative ideas', 'Moving somewhere', 'Honestly, not much', 'My training', 'My career', 'Starting a family'] },
      { id: 'daydream', q: 'What do you daydream about?', options: ['Living overseas', 'My own business', 'A slower life', 'A big love', 'A house of my own', 'Financial freedom', 'Being on stage', 'Travelling forever'] },
      { id: 'badDay', q: 'On a bad day you', options: ['Go for a walk', 'Call my best friend', 'Clean everything', 'Cry it out', 'Hit the gym', 'Shut off and watch TV', 'Write it down', 'Lift something heavy', 'Go for a surf', 'Play video games', 'Get my nails done', 'Cook a big meal'] },
      { id: 'scared', q: 'Something that scares you a little', options: ['Being judged', 'Wasting my potential', 'Ending up alone', 'Losing my freedom', 'Not being enough', 'Being seen trying'], then: { '*': { id: 'scaredShare', q: 'How much of that would you share?', options: ['Openly', 'A little', 'Not at all'] } } },
      { id: 'ritual', q: 'A small ritual that keeps you sane', options: ['Morning coffee alone', 'Evening walk', 'Journal', 'Skincare', 'A long shower', 'Cooking', 'Reading before bed', 'Stretching', 'Cold plunge', 'Gym session', 'Fresh haircut', 'Nails done', 'Playlist on the drive', 'Fragrance before I leave'] },
    ],
  },
  {
    id: 'voice',
    name: 'How you talk',
    blurb: 'So captions sound like you',
    questions: [
      { id: 'tone', q: 'Your captions should sound', options: ['Soft and poetic', 'Funny', 'Straight to the point', 'Like a best friend', 'Confident', 'Dreamy'] },
      { id: 'excited', q: 'When you love something, you say it\'s', options: ['Obsessed', 'Beautiful', 'Insane', 'So good', 'Perfect', 'Iconic', 'A ten', 'Unreal', 'Sick', 'Elite', 'Gorgeous', 'Cooked (in a good way)'] },
      { id: 'slang', q: 'Words you actually say', multi: true, options: ['Mate', 'Literally', 'Lowkey', 'Romanticise', 'Main character', 'Ugh', 'Honestly', 'Vibe', 'It\'s giving', 'Bro', 'Babe', 'Bestie', 'Girlies', 'Boys', 'No cap', 'Deadset', 'Slay', 'Bet', 'Fully', 'Obsessed'] },
      { id: 'length', q: 'Caption length', options: ['One line', 'A few lines', 'Mini story', 'Mix it up'] },
      { id: 'emojis', q: 'Emojis in captions', options: ['Lots', 'A couple', 'Never'] },
      { id: 'swear', q: 'Swearing', options: ['Never', 'Sometimes', 'Freely'] },
      { id: 'cta', q: 'How you ask people to engage', options: ['Save this', 'Send this to a friend', 'Tell me below', 'Follow for more', 'I don\'t ask'] },
      { id: 'casing', q: 'Your caption style', options: ['Proper sentences', 'all lowercase', 'Short fragments'] },
    ],
  },
  {
    id: 'content',
    name: 'Your content',
    blurb: 'What you want to post',
    questions: [
      { id: 'topics', q: 'Topics you want to post about', multi: true, options: ['Routines', 'Outfits', 'Food', 'Fitness', 'Travel', 'Home', 'Skincare', 'Mindset', 'Career', 'Relationships', 'Budget living', 'Day in the life', 'Grooming', 'Makeup', 'Hair', 'Cars', 'Sneakers', 'Gaming', 'Sport', 'Style tips', 'Nails', 'Fragrance', 'Parenting'] },
      { id: 'formats', q: 'Formats you like making', multi: true, options: ['Talking to camera', 'Voiceover', 'Text on screen', 'Photo carousels', 'Get ready with me', 'Vlogs', 'Tutorials', 'Fit checks', 'Workout clips', 'Reviews', 'Before and after', 'Challenges'] },
      { id: 'face', q: 'How much of your face?', options: ['All the time', 'Sometimes', 'Rarely', 'Never'] },
      { id: 'avoid', q: 'Never post about', multi: true, options: ['My family', 'My partner', 'My job', 'Where I live', 'My body', 'Money'] },
      { id: 'mix', q: 'Your ideal mix', options: ['Mostly aesthetic', 'Mostly helpful', 'Mostly funny', 'Half aesthetic, half helpful', 'Real and raw'] },
    ],
  },
  {
    id: 'life',
    name: 'Your everyday',
    blurb: 'What a normal week looks like',
    questions: [
      { id: 'work', q: 'What do you do most days?', options: ['Study', 'Office job', 'Work from home', 'Shift work', 'Run my own thing', 'Creative work', 'Hospitality', 'Healthcare', 'Between things'] },
      { id: 'morning', q: 'Your mornings are', options: ['Slow and sacred', 'Gym first', 'Coffee and go', 'Snooze, then panic', 'Walk outside', 'Journal and stretch', 'Cold plunge first', 'Surf first', 'Skincare and matcha', 'Straight to work'] },
      { id: 'evening', q: 'Your perfect night in', options: ['Cook something nice', 'Bath and skincare', 'Book in bed', 'Reality TV', 'Friends over', 'Early night', 'Gaming', 'Watch the footy', 'Late gym', 'Date night', 'Pamper night', 'Nails and a movie'] },
      { id: 'move', q: 'How do you move your body?', multi: true, options: ['Pilates', 'Gym', 'Running', 'Yoga', 'Walking', 'Dance', 'Swimming', 'Not much, honestly', 'Weights', 'Boxing', 'Surfing', 'Footy', 'Cycling', 'Climbing', 'Barre', 'Hiking', 'CrossFit', 'Tennis', 'Golf', 'Reformer'] },
      { id: 'home', q: 'Who do you live with?', options: ['Alone', 'Partner', 'Housemates', 'Family', 'My pet', 'Partner and kids'] },
      { id: 'pace', q: 'Your life right now feels', options: ['Calm', 'Busy but good', 'A bit chaotic', 'In transition', 'Just getting started', 'Thriving'] },
    ],
  },
  {
    id: 'style',
    name: 'Your style and loves',
    blurb: 'Your look and your favourite things',
    questions: [
      { id: 'wardrobe', q: 'Your wardrobe is mostly', options: ['Neutrals', 'Black', 'Pastels', 'Bold colour', 'Prints', 'Denim', 'Activewear', 'Earth tones', 'Workwear', 'Tailoring', 'Streetwear', 'Vintage', 'Florals', 'Pinks and reds', 'Sportswear'] },
      { id: 'icon', q: 'Your style energy', options: ['Parisian', 'Scandi', 'Coastal', 'Y2K', 'Old money', 'Streetwear', 'Boho', 'Clean girl', 'Soft girl', 'Coquette', 'Quiet luxury', 'Gorpcore', 'Skater', 'Preppy', 'Workwear', 'Dark academia', 'Surf', 'Minimalist', 'Techwear', 'Gym fit', 'Western'] },
      { id: 'makeup', q: 'Your grooming routine', options: ['Bare minimum', 'Clean and simple', 'Skincare obsessed', 'Full glam', 'Hair is everything', 'Depends on the day', 'Lashes and lip', 'Natural glow', 'Beard care', 'Fresh fade every fortnight', 'Nails always done', 'Fragrance collector', 'Hair care obsessed'] },
      { id: 'hobbies', q: 'Things you could talk about for hours', multi: true, options: ['Cooking', 'Books', 'Interiors', 'Travel', 'Fitness', 'Fashion', 'Skincare', 'Music', 'Art', 'Plants', 'Coffee', 'Wine', 'Cars', 'Sneakers', 'Gaming', 'Sport', 'Watches', 'Fishing', 'Tech', 'Makeup', 'Nails', 'Jewellery', 'Fragrance', 'Surfing', 'Golf'] },
      { id: 'treat', q: 'Your little treat', options: ['Fresh flowers', 'Iced latte', 'A new candle', 'Pastries', 'Massage', 'Online cart', 'New sneakers', 'A good steak', 'Round of golf', 'Nail appointment', 'Sushi', 'A new fragrance', 'Cold beer', 'Blowout'] },
      { id: 'place', q: 'Where you feel most like you', options: ['By the ocean', 'In the city', 'In nature', 'At home', 'Travelling', 'In a cafe', 'At the gym', 'On the water', 'On the road', 'At the footy'] },
    ],
  },
  {
    id: 'goals',
    name: 'Your goals',
    blurb: 'Where this is going',
    questions: [
      { id: 'goal', q: 'In a year you want', options: ['A feed I love', 'My first brand deal', 'A steady audience', 'To post without stress', 'To launch something', 'To quit my job'] },
      { id: 'brands', q: 'Dream brands to work with', multi: true, options: ['Fashion', 'Beauty', 'Fitness', 'Travel', 'Food and drink', 'Home', 'Tech', 'Grooming', 'Sportswear', 'Cars', 'Jewellery', 'Gaming', 'Watches', 'Haircare', 'Fragrance', 'Supplements'] },
      { id: 'time', q: 'Time you can give each week', options: ['Under 1 hour', '1 to 3 hours', '3 to 5 hours', 'As much as it takes'] },
      { id: 'film', q: 'How often can you film?', options: ['Every day', 'A few times a week', 'Weekends only', 'Whenever it happens'] },
    ],
  },
];

export const totalQuestions = packs.reduce((n, p) => n + p.questions.length, 0);
export const totalWithFollowUps = packs.reduce(
  (n, p) => n + p.questions.reduce((m, q) => m + 1 + (q.then ? 1 : 0), 0),
  0,
);
