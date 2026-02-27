import { Leader, Post, LeaderPost } from './types';

export const initialLeaders: Leader[] = [
  {
    id: 'pm-1', name: 'Narendra Modi', role: 'Prime Minister', state: 'India', party: 'BJP', gender: 'male',
    budget: { allocated: 4820512, spent: 2100000 },
    expenditures: [
      { id: 'e1', category: 'Defense', amount: 621540, description: 'Modernization of armed forces, procurement of advanced weaponry, border infrastructure development, and defense pensions. Includes significant investments in indigenous defense manufacturing under Atmanirbhar Bharat.', imageUrl: 'https://images.unsplash.com/photo-1579912437766-7992ef4b4ce6?auto=format&fit=crop&q=80&w=800' },
      { id: 'e2', category: 'Road Transport & Highways', amount: 278000, description: 'Construction of new expressways (like Delhi-Mumbai Expressway), expansion of national highways, and Bharatmala Pariyojana to improve freight logistics and passenger connectivity across the country.', imageUrl: 'https://images.unsplash.com/photo-1545082695-1596707b625a?auto=format&fit=crop&q=80&w=800' },
      { id: 'e3', category: 'Railways', amount: 252000, description: 'Introduction of Vande Bharat trains, station redevelopment under Amrit Bharat Station Scheme, 100% electrification of broad gauge routes, and safety enhancements like Kavach system.', imageUrl: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&q=80&w=800' },
    ]
  },
  {
    id: 'cm-ap', name: 'N. Chandrababu Naidu', role: 'Chief Minister', state: 'Andhra Pradesh', party: 'TDP', gender: 'male',
    budget: { allocated: 294427, spent: 140000 },
    expenditures: [
      { id: 'ap1', category: 'Amaravati Capital', amount: 15000, description: 'Resumption of construction for the greenfield capital city Amaravati, including secretariat, high court, and core infrastructure development.' },
      { id: 'ap2', category: 'Polavaram Project', amount: 10000, description: 'Accelerated funding for the Polavaram multi-purpose irrigation project on the Godavari river to provide drinking water and irrigation to multiple districts.' },
    ]
  },
  {
    id: 'cm-ar', name: 'Pema Khandu', role: 'Chief Minister', state: 'Arunachal Pradesh', party: 'BJP', gender: 'male',
    budget: { allocated: 29512, spent: 12000 },
    expenditures: [
      { id: 'ar1', category: 'Border Infrastructure', amount: 5000, description: 'Vibrant Villages Programme to develop infrastructure, roads, and telecommunications in remote villages along the LAC to prevent out-migration.' },
    ]
  },
  {
    id: 'cm-as', name: 'Himanta Biswa Sarma', role: 'Chief Minister', state: 'Assam', party: 'BJP', gender: 'male',
    budget: { allocated: 321742, spent: 150000 },
    expenditures: [
      { id: 'as1', category: 'Flood Management', amount: 8000, description: 'Construction of embankments, dredging of the Brahmaputra river, and implementation of early warning systems to mitigate annual flood damage.' },
      { id: 'as2', category: 'Women Empowerment', amount: 12000, description: 'Expansion of the Orunodoi scheme providing monthly financial assistance of ₹1,250 directly to the bank accounts of over 27 lakh women.' },
    ]
  },
  {
    id: 'cm-br', name: 'Nitish Kumar', role: 'Chief Minister', state: 'Bihar', party: 'JDU', gender: 'male',
    budget: { allocated: 278725, spent: 130000 },
    expenditures: [
      { id: 'br1', category: 'Education', amount: 40000, description: 'Massive recruitment drive for teachers, upgrading school buildings, and providing bicycles and uniforms to students to reduce dropout rates.' },
      { id: 'br2', category: 'Health', amount: 15000, description: 'Upgrading Primary Health Centers (PHCs) and district hospitals, and expanding the coverage of free medicine and diagnostic schemes.' },
    ]
  },
  {
    id: 'cm-cg', name: 'Vishnu Deo Sai', role: 'Chief Minister', state: 'Chhattisgarh', party: 'BJP', gender: 'male',
    budget: { allocated: 147500, spent: 70000 },
    expenditures: [
      { id: 'cg1', category: 'Agriculture', amount: 25000, description: 'Krishak Unnati Yojana for procurement of paddy at ₹3,100 per quintal, and providing pending bonus payments to farmers.' },
    ]
  },
  {
    id: 'cm-ga', name: 'Pramod Sawant', role: 'Chief Minister', state: 'Goa', party: 'BJP', gender: 'male',
    budget: { allocated: 26855, spent: 12000 },
    expenditures: [
      { id: 'ga1', category: 'Tourism', amount: 3000, description: 'Development of hinterland tourism, heritage circuits, and upgrading infrastructure around major beaches to attract premium tourists.' },
    ]
  },
  {
    id: 'cm-gj', name: 'Bhupendrabhai Patel', role: 'Chief Minister', state: 'Gujarat', party: 'BJP', gender: 'male',
    budget: { allocated: 332465, spent: 160000 },
    expenditures: [
      { id: 'gj1', category: 'Industrial Development', amount: 35000, description: 'Development of Dholera SIR, GIFT City infrastructure, and providing subsidies for semiconductor and green hydrogen manufacturing units.' },
      { id: 'gj2', category: 'Renewable Energy', amount: 15000, description: 'Setting up massive solar and wind energy parks in Kutch and Banaskantha to achieve the state\'s renewable energy targets.' },
    ]
  },
  {
    id: 'cm-hr', name: 'Nayab Singh Saini', role: 'Chief Minister', state: 'Haryana', party: 'BJP', gender: 'male',
    budget: { allocated: 189876, spent: 90000 },
    expenditures: [
      { id: 'hr1', category: 'Agriculture', amount: 12000, description: 'Procurement of 14 crops at MSP, compensation for crop damage, and subsidies for micro-irrigation systems.' },
    ]
  },
  {
    id: 'cm-hp', name: 'Sukhvinder Singh Sukhu', role: 'Chief Minister', state: 'Himachal Pradesh', party: 'INC', gender: 'male',
    budget: { allocated: 58444, spent: 25000 },
    expenditures: [
      { id: 'hp1', category: 'Hydropower', amount: 5000, description: 'Investment in new run-of-the-river hydroelectric projects and upgrading transmission networks to increase state revenue from power sales.' },
    ]
  },
  {
    id: 'cm-jh', name: 'Hemant Soren', role: 'Chief Minister', state: 'Jharkhand', party: 'JMM', gender: 'male',
    budget: { allocated: 128900, spent: 60000 },
    expenditures: [
      { id: 'jh1', category: 'Tribal Welfare', amount: 15000, description: 'Maiya Samman Yojana providing ₹1,000 monthly to women, and scholarships for tribal students pursuing higher education.' },
    ]
  },
  {
    id: 'cm-ka', name: 'Siddaramaiah', role: 'Chief Minister', state: 'Karnataka', party: 'INC', gender: 'male',
    budget: { allocated: 371383, spent: 180000 },
    expenditures: [
      { id: 'ka1', category: 'Guarantee Schemes', amount: 52000, description: 'Funding the five guarantees: Gruha Jyothi (free power), Gruha Lakshmi (₹2000 for women head), Anna Bhagya (free rice), Shakti (free bus travel), and Yuva Nidhi (unemployment allowance).', imageUrl: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=800' },
      { id: 'ka2', category: 'Urban Development', amount: 22000, description: 'Brand Bengaluru initiatives including white-topping of roads, expansion of Namma Metro, and resolving traffic bottlenecks.' },
    ]
  },
  {
    id: 'cm-kl', name: 'Pinarayi Vijayan', role: 'Chief Minister', state: 'Kerala', party: 'CPI(M)', gender: 'male',
    budget: { allocated: 176000, spent: 85000 },
    expenditures: [
      { id: 'kl1', category: 'Healthcare', amount: 18000, description: 'Upgrading medical colleges, expanding the Karunya health insurance scheme, and setting up virology institutes.' },
      { id: 'kl2', category: 'Education', amount: 20000, description: 'Modernization of public schools into centers of excellence with smart classrooms and high-tech labs.' },
    ]
  },
  {
    id: 'cm-mp', name: 'Mohan Yadav', role: 'Chief Minister', state: 'Madhya Pradesh', party: 'BJP', gender: 'male',
    budget: { allocated: 348986, spent: 160000 },
    expenditures: [
      { id: 'mp1', category: 'Women Welfare', amount: 18000, description: 'Ladli Behna Yojana providing ₹1,250 monthly financial assistance to eligible women across the state.' },
      { id: 'mp2', category: 'Agriculture', amount: 22000, description: 'Ken-Betwa river linking project and subsidies for agricultural equipment and fertilizers.' },
    ]
  },
  {
    id: 'cm-mh', name: 'Eknath Shinde', role: 'Chief Minister', state: 'Maharashtra', party: 'Shiv Sena', gender: 'male',
    budget: { allocated: 600522, spent: 280000 },
    expenditures: [
      { id: 'mh1', category: 'Infrastructure', amount: 90000, description: 'Completion of Mumbai Coastal Road, expansion of Mumbai Metro network, Samruddhi Mahamarg extension, and Pune ring road project.', imageUrl: 'https://images.unsplash.com/photo-1545082695-1596707b625a?auto=format&fit=crop&q=80&w=800' },
      { id: 'mh2', category: 'Agriculture', amount: 45000, description: 'Namo Shetkari Maha Samman Nidhi providing ₹6,000 annually to farmers, and investments in micro-irrigation projects in Marathwada.' },
    ]
  },
  {
    id: 'cm-mn', name: 'N. Biren Singh', role: 'Chief Minister', state: 'Manipur', party: 'BJP', gender: 'male',
    budget: { allocated: 35022, spent: 15000 },
    expenditures: [
      { id: 'mn1', category: 'Security & Relief', amount: 5000, description: 'Deployment of security forces, construction of relief camps for internally displaced persons, and rehabilitation packages.' },
    ]
  },
  {
    id: 'cm-ml', name: 'Conrad Sangma', role: 'Chief Minister', state: 'Meghalaya', party: 'NPP', gender: 'male',
    budget: { allocated: 27072, spent: 12000 },
    expenditures: [
      { id: 'ml1', category: 'Rural Development', amount: 4000, description: 'FOCUS scheme providing financial assistance to producer groups and farmers for agricultural and allied activities.' },
    ]
  },
  {
    id: 'cm-mz', name: 'Lalduhoma', role: 'Chief Minister', state: 'Mizoram', party: 'ZPM', gender: 'male',
    budget: { allocated: 14392, spent: 6000 },
    expenditures: [
      { id: 'mz1', category: 'Agriculture', amount: 2000, description: 'Bana Shirh Zawn (Hand-holding) policy to support farmers with minimum support prices for selected crops.' },
    ]
  },
  {
    id: 'cm-nl', name: 'Neiphiu Rio', role: 'Chief Minister', state: 'Nagaland', party: 'NDPP', gender: 'male',
    budget: { allocated: 23727, spent: 10000 },
    expenditures: [
      { id: 'nl1', category: 'Infrastructure', amount: 3000, description: 'Improvement of state highways and district roads to enhance connectivity in hilly terrains.' },
    ]
  },
  {
    id: 'cm-od', name: 'Mohan Charan Majhi', role: 'Chief Minister', state: 'Odisha', party: 'BJP', gender: 'male',
    budget: { allocated: 255000, spent: 110000 },
    expenditures: [
      { id: 'od1', category: 'Women Empowerment', amount: 10000, description: 'Subhadra Yojana providing ₹50,000 over five years to eligible women for economic independence.' },
      { id: 'od2', category: 'Infrastructure', amount: 25000, description: 'Biju Expressway construction and upgrading disaster management infrastructure in coastal districts.' },
    ]
  },
  {
    id: 'cm-pb', name: 'Bhagwant Mann', role: 'Chief Minister', state: 'Punjab', party: 'AAP', gender: 'male',
    budget: { allocated: 204918, spent: 95000 },
    expenditures: [
      { id: 'pb1', category: 'Power Subsidy', amount: 20000, description: 'Providing 300 units of free electricity per month to domestic consumers and free power for agricultural tube wells.' },
      { id: 'pb2', category: 'Health', amount: 5000, description: 'Establishment and operation of Aam Aadmi Clinics (Mohalla Clinics) for free primary healthcare and diagnostics.' },
    ]
  },
  {
    id: 'cm-rj', name: 'Bhajan Lal Sharma', role: 'Chief Minister', state: 'Rajasthan', party: 'BJP', gender: 'male',
    budget: { allocated: 312561, spent: 140000 },
    expenditures: [
      { id: 'rj1', category: 'Water Resources', amount: 15000, description: 'Implementation of the Eastern Rajasthan Canal Project (ERCP) to address drinking water and irrigation needs in 13 districts.' },
    ]
  },
  {
    id: 'cm-sk', name: 'Prem Singh Tamang', role: 'Chief Minister', state: 'Sikkim', party: 'SKM', gender: 'male',
    budget: { allocated: 14490, spent: 6000 },
    expenditures: [
      { id: 'sk1', category: 'Tourism', amount: 1500, description: 'Development of eco-tourism infrastructure and homestays to boost local employment.' },
    ]
  },
  {
    id: 'cm-tn', name: 'M. K. Stalin', role: 'Chief Minister', state: 'Tamil Nadu', party: 'DMK', gender: 'male',
    budget: { allocated: 365320, spent: 170000 },
    expenditures: [
      { id: 'tn1', category: 'Social Welfare', amount: 35000, description: 'Kalaignar Magalir Urimai Thittam providing ₹1,000 monthly to women heads of families, and Chief Minister\'s Breakfast Scheme for school children.' },
      { id: 'tn2', category: 'Industrial Development', amount: 20000, description: 'Setting up new SIPCOT industrial parks, EV manufacturing hubs, and global capability centers.' },
    ]
  },
  {
    id: 'cm-tg', name: 'Revanth Reddy', role: 'Chief Minister', state: 'Telangana', party: 'INC', gender: 'male',
    budget: { allocated: 275891, spent: 120000 },
    expenditures: [
      { id: 'tg1', category: 'Agriculture', amount: 25000, description: 'Implementation of crop loan waiver up to ₹2 lakhs and Rythu Bharosa investment support for farmers.' },
      { id: 'tg2', category: 'Urban Development', amount: 15000, description: 'Musi Riverfront Development project and expansion of Hyderabad Metro Rail.' },
    ]
  },
  {
    id: 'cm-tr', name: 'Manik Saha', role: 'Chief Minister', state: 'Tripura', party: 'BJP', gender: 'male',
    budget: { allocated: 27804, spent: 12000 },
    expenditures: [
      { id: 'tr1', category: 'Infrastructure', amount: 4000, description: 'Construction of national highways and improving cross-border connectivity with Bangladesh.' },
    ]
  },
  {
    id: 'cm-up', name: 'Yogi Adityanath', role: 'Chief Minister', state: 'Uttar Pradesh', party: 'BJP', gender: 'male',
    budget: { allocated: 736437, spent: 350000 },
    expenditures: [
      { id: 'up1', category: 'Education', amount: 85000, description: 'Operation Kayakalp to upgrade infrastructure in primary schools, distribution of tablets, and setting up new state universities.', imageUrl: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800' },
      { id: 'up2', category: 'Infrastructure', amount: 65000, description: 'Construction of Ganga Expressway, Gorakhpur Link Expressway, and development of metro rail networks in multiple cities.', imageUrl: 'https://images.unsplash.com/photo-1545082695-1596707b625a?auto=format&fit=crop&q=80&w=800' },
    ]
  },
  {
    id: 'cm-ut', name: 'Pushkar Singh Dhami', role: 'Chief Minister', state: 'Uttarakhand', party: 'BJP', gender: 'male',
    budget: { allocated: 89230, spent: 40000 },
    expenditures: [
      { id: 'ut1', category: 'Tourism', amount: 5000, description: 'Development of Manaskhand temples, Char Dham all-weather road project, and ropeway projects for easier access to shrines.' },
    ]
  },
  {
    id: 'cm-wb', name: 'Mamata Banerjee', role: 'Chief Minister', state: 'West Bengal', party: 'AITC', gender: 'female',
    budget: { allocated: 339162, spent: 150000 },
    expenditures: [
      { id: 'wb1', category: 'Social Welfare', amount: 45000, description: 'Lakshmir Bhandar scheme providing monthly basic income to women, and Swasthya Sathi health insurance scheme covering millions of families.', imageUrl: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb0?auto=format&fit=crop&q=80&w=800' },
      { id: 'wb2', category: 'Education', amount: 38000, description: 'Kanyashree Prakalpa to prevent child marriage and promote education among girls, and Sabooj Sathi scheme for distributing bicycles.', imageUrl: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800' },
    ]
  }
];

export const initialPosts: Post[] = [
  {
    id: 'p1', leaderId: 'pm-1', author: { name: 'Ramesh Kumar', avatarUrl: 'https://picsum.photos/seed/user1/100/100' },
    content: 'The new highway projects announced in the recent budget look promising for logistics, but we need to see faster execution on the ground. The allocation of ₹2,78,000 Cr is massive.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), likes: 145, retweets: 23, replies: 12,
  },
  {
    id: 'p2', leaderId: 'cm-up', author: { name: 'Priya Singh', avatarUrl: 'https://picsum.photos/seed/user2/100/100' },
    content: 'Law and order has improved significantly in UP, but the education budget needs more efficient utilization in rural areas. ₹85,000 Cr is a good start.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(), likes: 89, retweets: 15, replies: 8,
  },
  {
    id: 'p3', leaderId: 'cm-mh', author: { name: 'Amit Desai', avatarUrl: 'https://picsum.photos/seed/user3/100/100' },
    content: 'The coastal road is a game changer for Mumbai traffic. Great allocation of infrastructure funds this year.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), likes: 210, retweets: 45, replies: 32,
  },
  {
    id: 'p4', leaderId: 'cm-ka', author: { name: 'Karthik N', avatarUrl: 'https://picsum.photos/seed/user4/100/100' },
    content: 'The guarantee schemes are taking up a large chunk of the budget (₹52,000 Cr). Wondering how this will impact capital expenditure for Bengaluru infrastructure.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), likes: 342, retweets: 89, replies: 56,
  },
  {
    id: 'p5', leaderId: 'pm-1', author: { name: 'Sneha Sharma', avatarUrl: 'https://picsum.photos/seed/user5/100/100' },
    content: 'Defense allocation at ₹6,21,540 Cr shows a strong commitment to national security and modernization of armed forces.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(), likes: 512, retweets: 124, replies: 89,
  }
];

export const initialLeaderPosts: LeaderPost[] = [
  {
    id: 'lp1', leaderId: 'pm-1', content: 'We are accelerating the development of the Delhi-Mumbai Expressway to ensure it is completed ahead of schedule, boosting our logistics sector.', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), votes: 15420
  },
  {
    id: 'lp2', leaderId: 'cm-up', content: 'Operation Kayakalp is transforming our primary schools. We have successfully upgraded infrastructure in over 1.3 lakh schools across the state.', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), votes: 8540
  },
  {
    id: 'lp3', leaderId: 'cm-mh', content: 'The first phase of the Mumbai Coastal Road is now open to the public, significantly reducing travel time between Worli and Marine Drive.', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(), votes: 12300
  },
  {
    id: 'lp4', leaderId: 'cm-ka', content: 'Our guarantee schemes are empowering millions of families across Karnataka. We remain committed to inclusive growth and social justice.', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 36).toISOString(), votes: 9850
  },
  {
    id: 'lp5', leaderId: 'cm-wb', content: 'The Lakshmir Bhandar scheme continues to provide essential financial support to women in West Bengal, ensuring their economic independence.', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 60).toISOString(), votes: 11200
  }
];
