export type ScenarioKey = 'cake' | 'sweets' | 'handoff' | 'followup' | 'status';

export type MessageType = 'user' | 'bot' | 'system';

export interface ChatMessage {
  id: string;
  type: MessageType;
  text: string;
  time?: string;
}

export type StatTone = 'positive' | 'warning' | 'urgent' | 'neutral';

export interface DashboardStat {
  label: string;
  value: string;
  sub: string;
  tone: StatTone;
  isTextValue?: boolean;
}

export type OrderStatusKind =
  | 'new'
  | 'ready'
  | 'pending'
  | 'priority'
  | 'urgent'
  | 'done'
  | 'kitchen';

export interface OrderRecord {
  id: string;
  item: string;
  details: string;
  customer: string;
  fulfillment: string;
  amount: string;
  statusLabel: string;
  statusKind: OrderStatusKind;
}

export interface KpiRow {
  label: string;
  value: string;
  note: string;
}

export interface ScenarioData {
  key: ScenarioKey;
  label: string;
  customerName: string;
  workflowSummary: string;
  messages: ChatMessage[];
  stats: DashboardStat[];
  orders: OrderRecord[];
  kpis: KpiRow[];
}

export const SCENARIO_ORDER: ScenarioKey[] = [
  'cake',
  'sweets',
  'handoff',
  'followup',
  'status',
];

export const SCENARIOS: Record<ScenarioKey, ScenarioData> = {
  cake: {
    key: 'cake',
    label: 'Cake Order',
    customerName: 'Aarav’s Family · +91 98220 41102',
    workflowSummary:
      'Captures cake weight & eggless preference, records custom message, sends UPI payment link, and generates kitchen ticket.',
    messages: [
      {
        id: 'cake-1',
        type: 'user',
        text: 'Hi, kal ke liye 1kg Black Forest cake chahiye. Eggless.',
        time: '10:12 AM',
      },
      {
        id: 'cake-2',
        type: 'bot',
        text: 'Namaste ji 🙏 Devidas Confectionery & Bakers mein aapka swagat hai.\nBilkul ji, kal ke liye 1kg Black Forest eggless cake. Kya cake pe message likhna hai?',
        time: '10:12 AM',
      },
      {
        id: 'cake-3',
        type: 'user',
        text: 'Happy Birthday Aarav',
        time: '10:13 AM',
      },
      {
        id: 'cake-4',
        type: 'bot',
        text: 'Ji likh dunga. Delivery chahiye ya shop se pickup? Agar delivery, to pin code bata dijiye.',
        time: '10:13 AM',
      },
      {
        id: 'cake-5',
        type: 'user',
        text: 'Pickup, kal 6pm',
        time: '10:14 AM',
      },
      {
        id: 'cake-6',
        type: 'bot',
        text: 'Ji bilkul. Order summary:\n\n🎂 1kg Black Forest Eggless — ₹650\n✍️ Message: Happy Birthday Aarav\n📍 Pickup: kal 6:00 PM\n\nTotal: ₹650\n\nPayment link bhej raha hoon ji.',
        time: '10:14 AM',
      },
      {
        id: 'cake-7',
        type: 'system',
        text: '💳 Payment link sent',
      },
      {
        id: 'cake-8',
        type: 'user',
        text: 'Paid ✅',
        time: '10:16 AM',
      },
      {
        id: 'cake-9',
        type: 'bot',
        text: 'Payment mil gaya ji ✅\n\nOrder ID: DCB-2026-0412\nKal 6pm pickup ke liye ready rahega.\n\nDhanyavaad ji 🙏',
        time: '10:16 AM',
      },
      {
        id: 'cake-10',
        type: 'system',
        text: '🧾 Kitchen ticket generated',
      },
    ],
    stats: [
      { label: "Today's Orders", value: '18', sub: '+3 vs yesterday', tone: 'positive' },
      { label: 'Revenue', value: '₹12,450', sub: '+12% daily pace', tone: 'positive' },
      { label: 'Missed Chats', value: '0', sub: '100% replied', tone: 'positive' },
      { label: 'Pending', value: '5', sub: 'Kitchen active', tone: 'warning' },
      {
        label: 'Top Item',
        value: 'Black Forest',
        sub: '9 orders today',
        tone: 'positive',
        isTextValue: true,
      },
      { label: 'Festival Pre-orders', value: '7', sub: 'Diwali rush', tone: 'positive' },
    ],
    orders: [
      {
        id: 'DCB-2026-0412',
        item: 'Black Forest 1kg Eggless',
        details: 'Message: "Happy Birthday Aarav" · Prepaid UPI',
        customer: 'Aarav’s Family',
        fulfillment: 'Shop Pickup · Tomorrow 6:00 PM',
        amount: '₹650',
        statusLabel: 'New',
        statusKind: 'new',
      },
      {
        id: 'DCB-2026-0413',
        item: 'Kaju Katli 2kg',
        details: 'Silver leaf gift box · Delivery scheduled',
        customer: 'Deshmukh Household',
        fulfillment: 'Home Delivery · 411038',
        amount: '₹1,800',
        statusLabel: 'Ready',
        statusKind: 'ready',
      },
      {
        id: 'DCB-2026-0414',
        item: 'Photo Cake 1kg',
        details: 'Edible print · Advance booking',
        customer: 'Sneha Kulkarni',
        fulfillment: 'Shop Pickup · Tomorrow 4:30 PM',
        amount: '₹950',
        statusLabel: 'Pending',
        statusKind: 'pending',
      },
      {
        id: 'DCB-2026-0415',
        item: 'Motichoor Laddoo 500g',
        details: 'Festival box · Pure ghee saffron',
        customer: 'Raghav Joshi',
        fulfillment: 'Shop Pickup · Today 7:00 PM',
        amount: '₹260',
        statusLabel: 'Priority',
        statusKind: 'priority',
      },
    ],
    kpis: [
      { label: 'Avg. Response Time', value: '3 seconds', note: '24/7 instant Hinglish reply' },
      { label: 'Order Conversion', value: '42%', note: 'Chat inquiries to paid orders' },
      { label: 'Missed Chats', value: '0', note: 'Zero unanswered customer messages' },
      { label: 'Avg. Order Value', value: '₹692', note: 'Across cakes & confectionery' },
      { label: 'Human Handoff Rate', value: '8%', note: 'Escalated only when needed' },
    ],
  },

  sweets: {
    key: 'sweets',
    label: 'Festival Bulk Order',
    customerName: 'Sharma ji · Kothrud (411004)',
    workflowSummary:
      'Applies tiered bulk mithai pricing, verifies pin-code delivery eligibility, and supports 50% advance booking.',
    messages: [
      {
        id: 'sweets-1',
        type: 'user',
        text: 'Diwali ke liye 5kg Kaju Katli aur 3kg Motichoor Laddoo chahiye. Bulk discount milega?',
        time: '11:05 AM',
      },
      {
        id: 'sweets-2',
        type: 'bot',
        text: 'Namaste ji 🙏 Diwali ki shubhkamnayein!\nBilkul ji, bulk order pe discount milta hai. Main check karta hoon...',
        time: '11:05 AM',
      },
      {
        id: 'sweets-3',
        type: 'bot',
        text: 'Aapke liye special price:\n\n🍬 Kaju Katli 5kg — ₹4,250 (₹50/kg off)\n🍡 Motichoor Laddoo 3kg — ₹1,260\n\nTotal: ₹5,510\nDelivery chahiye ya pickup?',
        time: '11:06 AM',
      },
      {
        id: 'sweets-4',
        type: 'user',
        text: 'Delivery, 3 din pehle',
        time: '11:07 AM',
      },
      {
        id: 'sweets-5',
        type: 'bot',
        text: 'Ji bilkul. Pin code bata dijiye ji.',
        time: '11:07 AM',
      },
      {
        id: 'sweets-6',
        type: 'user',
        text: '411004, Sharma ji, Kothrud',
        time: '11:08 AM',
      },
      {
        id: 'sweets-7',
        type: 'bot',
        text: 'Ji Sharma ji 🙏\n\nDelivery: 411004 — free (₹5000+)\nTotal: ₹5,510\nPayment link bhej raha hoon. Advance 50% bhi chalega ji.',
        time: '11:08 AM',
      },
      {
        id: 'sweets-8',
        type: 'system',
        text: '📦 Bulk order created · Priority tag added',
      },
    ],
    stats: [
      { label: "Today's Orders", value: '22', sub: '+6 bulk added', tone: 'positive' },
      { label: 'Revenue', value: '₹18,860', sub: '+51% festival lift', tone: 'positive' },
      { label: 'Missed Chats', value: '0', sub: '100% replied', tone: 'positive' },
      { label: 'Pending', value: '8', sub: 'Bulk in progress', tone: 'warning' },
      {
        label: 'Top Item',
        value: 'Kaju Katli',
        sub: '14 orders today',
        tone: 'positive',
        isTextValue: true,
      },
      { label: 'Festival Pre-orders', value: '12', sub: 'Diwali rush', tone: 'positive' },
    ],
    orders: [
      {
        id: 'DCB-2026-0416',
        item: 'Kaju Katli 5kg',
        details: 'Sharma ji · ₹50/kg bulk discount · Free delivery',
        customer: 'Sharma ji (Kothrud)',
        fulfillment: 'Delivery · 411004 (3 days prior)',
        amount: '₹4,250',
        statusLabel: 'Priority',
        statusKind: 'priority',
      },
      {
        id: 'DCB-2026-0417',
        item: 'Motichoor Laddoo 3kg',
        details: 'Festival bulk batch · 50% advance option',
        customer: 'Sharma ji (Kothrud)',
        fulfillment: 'Delivery · 411004 (3 days prior)',
        amount: '₹1,260',
        statusLabel: 'New',
        statusKind: 'new',
      },
      {
        id: 'DCB-2026-0412',
        item: 'Black Forest 1kg Eggless',
        details: 'Message: "Happy Birthday Aarav"',
        customer: 'Aarav’s Family',
        fulfillment: 'Shop Pickup · 6:00 PM',
        amount: '₹650',
        statusLabel: 'Ready',
        statusKind: 'ready',
      },
      {
        id: 'DCB-2026-0418',
        item: 'Assorted Sweets 2kg',
        details: 'Corporate Diwali hamper · Ribbon pack',
        customer: 'Patil Associates',
        fulfillment: 'Delivery · 411001',
        amount: '₹1,640',
        statusLabel: 'Pending',
        statusKind: 'pending',
      },
    ],
    kpis: [
      { label: 'Avg. Response Time', value: '2 seconds', note: 'Instant bulk rate calculation' },
      { label: 'Order Conversion', value: '58%', note: 'High festival pre-book close rate' },
      { label: 'Missed Chats', value: '0', note: 'Peak rush handled automatically' },
      { label: 'Avg. Order Value', value: '₹857', note: 'Lifted by 5kg+ bulk combos' },
      { label: 'Human Handoff Rate', value: '4%', note: 'Discount rules automated' },
    ],
  },

  handoff: {
    key: 'handoff',
    label: 'Complaint + Handoff',
    customerName: 'Order DCB-2026-0412 · Urgent',
    workflowSummary:
      'Detects urgency & frustration, flags an urgent ticket, patches Devidas ji directly, and sends recovery confirmation.',
    messages: [
      {
        id: 'handoff-1',
        type: 'user',
        text: 'Cake late ho gaya, birthday ka time nikal raha hai! Ye kya ho raha hai?',
        time: '6:42 PM',
      },
      {
        id: 'handoff-2',
        type: 'bot',
        text: 'Arre ji, bilkul samajh sakta hoon. Aapki baat Devidas ji ko abhi bata deta hoon. Ek minute ji 🙏',
        time: '6:42 PM',
      },
      {
        id: 'handoff-3',
        type: 'system',
        text: '🚨 Urgent ticket created · Owner notified',
      },
      {
        id: 'handoff-4',
        type: 'bot',
        text: 'Devidas ji ko call kar raha hoon abhi. Aapka order DCB-2026-0412 priority pe daala hai.',
        time: '6:43 PM',
      },
      {
        id: 'handoff-5',
        type: 'system',
        text: '📞 Devidas ji connected on call',
      },
      {
        id: 'handoff-6',
        type: 'bot',
        text: 'Ji, Devidas ji ne confirm kiya — 10 minute mein ready. Aapke liye complimentary pastry bhi rakh rahe hain ji. Sorry for trouble 🙏',
        time: '6:48 PM',
      },
      {
        id: 'handoff-7',
        type: 'user',
        text: 'Ok, thank you',
        time: '6:49 PM',
      },
      {
        id: 'handoff-8',
        type: 'bot',
        text: 'Bilkul ji. 10 minute baad confirmation bhejta hoon. Dhanyavaad 🙏',
        time: '6:49 PM',
      },
    ],
    stats: [
      { label: "Today's Orders", value: '18', sub: '+3 vs yesterday', tone: 'positive' },
      { label: 'Revenue', value: '₹12,450', sub: '+12% daily pace', tone: 'positive' },
      { label: 'Missed Chats', value: '0', sub: '100% replied', tone: 'positive' },
      { label: 'Urgent Tickets', value: '1', sub: 'Action needed', tone: 'urgent' },
      {
        label: 'Top Item',
        value: 'Black Forest',
        sub: '9 orders today',
        tone: 'positive',
        isTextValue: true,
      },
      { label: 'Handoff Alerts', value: '1', sub: 'Owner notified', tone: 'urgent' },
    ],
    orders: [
      {
        id: 'DCB-2026-0412',
        item: 'Black Forest 1kg',
        details: 'LATE · Priority kitchen rush + complimentary pastry',
        customer: 'Aarav’s Family',
        fulfillment: 'Priority Pickup · Ready in 10 min',
        amount: '₹650',
        statusLabel: 'URGENT',
        statusKind: 'urgent',
      },
      {
        id: 'DCB-2026-0413',
        item: 'Kaju Katli 2kg',
        details: 'Silver leaf gift box · Dispatched',
        customer: 'Deshmukh Household',
        fulfillment: 'Home Delivery · 411038',
        amount: '₹1,800',
        statusLabel: 'Ready',
        statusKind: 'ready',
      },
      {
        id: 'DCB-2026-0414',
        item: 'Photo Cake 1kg',
        details: 'Advance booking · Scheduled tomorrow',
        customer: 'Sneha Kulkarni',
        fulfillment: 'Shop Pickup · Tomorrow 4:30 PM',
        amount: '₹950',
        statusLabel: 'Pending',
        statusKind: 'pending',
      },
      {
        id: 'DCB-2026-0415',
        item: 'Motichoor Laddoo 500g',
        details: 'Festival box',
        customer: 'Raghav Joshi',
        fulfillment: 'Shop Pickup · Today 7:00 PM',
        amount: '₹260',
        statusLabel: 'Priority',
        statusKind: 'priority',
      },
    ],
    kpis: [
      { label: 'Avg. Response Time', value: '3 seconds', note: 'Immediate empathy & de-escalation' },
      { label: 'Order Conversion', value: '42%', note: 'Retention protected via recovery' },
      { label: 'Missed Chats', value: '0', note: 'Urgent issue surfaced immediately' },
      { label: 'Human Handoff Rate', value: '8%', note: 'Direct Devidas ji escalation' },
      { label: 'Escalation Resolved', value: '100%', note: 'Confirmed within 6 minutes' },
    ],
  },

  followup: {
    key: 'followup',
    label: 'Follow-up + Review',
    customerName: 'Post-Order · Next Day 11:00 AM',
    workflowSummary:
      'Sends a warm next-day check-in, shares a one-tap Google review link, and tags happy customers as Repeat-Ready.',
    messages: [
      {
        id: 'followup-1',
        type: 'system',
        text: '⏰ Next day — 11:00 AM',
      },
      {
        id: 'followup-2',
        type: 'bot',
        text: 'Namaste ji 🙏 Kal ka Black Forest cake kaisa laga?\n\nAgar accha laga ho to 2 minute mein Google review de dijiye. Aapke ek review se Devidas Confectionery ko bahut madad milti hai 🙏',
        time: '11:00 AM',
      },
      {
        id: 'followup-3',
        type: 'system',
        text: '⭐ Review link sent',
      },
      {
        id: 'followup-4',
        type: 'user',
        text: 'Cake bahut tasty tha! 5 star de diya 😊',
        time: '11:15 AM',
      },
      {
        id: 'followup-5',
        type: 'bot',
        text: 'Bahut dhanyavaad ji 🙏 Next time koi bhi special occasion ho to zaroor yaad kariye ji. 😊',
        time: '11:15 AM',
      },
      {
        id: 'followup-6',
        type: 'system',
        text: '⭐ Review collected · Customer tag: Repeat-Ready',
      },
    ],
    stats: [
      { label: "Today's Orders", value: '19', sub: '+4 vs yesterday', tone: 'positive' },
      { label: 'Revenue', value: '₹13,100', sub: '+18% daily pace', tone: 'positive' },
      { label: 'Missed Chats', value: '0', sub: '100% replied', tone: 'positive' },
      { label: 'Reviews Today', value: '6', sub: '4.8 avg rating', tone: 'positive' },
      {
        label: 'Top Item',
        value: 'Black Forest',
        sub: '9 orders today',
        tone: 'positive',
        isTextValue: true,
      },
      { label: 'Repeat Customers', value: '11', sub: '+2 new tagged', tone: 'positive' },
    ],
    orders: [
      {
        id: 'DCB-2026-0412',
        item: 'Black Forest 1kg',
        details: '5-star Google review given · Tagged Repeat-Ready',
        customer: 'Aarav’s Family',
        fulfillment: 'Completed · Yesterday 6:00 PM',
        amount: '₹650',
        statusLabel: 'Done',
        statusKind: 'done',
      },
      {
        id: 'DCB-2026-0413',
        item: 'Kaju Katli 2kg',
        details: 'Delivered on schedule',
        customer: 'Deshmukh Household',
        fulfillment: 'Home Delivery · 411038',
        amount: '₹1,800',
        statusLabel: 'Ready',
        statusKind: 'ready',
      },
      {
        id: 'DCB-2026-0419',
        item: 'Photo Cake 1kg',
        details: 'Repeat customer booking',
        customer: 'Mehta Family',
        fulfillment: 'Shop Pickup · Tomorrow 5:00 PM',
        amount: '₹950',
        statusLabel: 'New',
        statusKind: 'new',
      },
      {
        id: 'DCB-2026-0415',
        item: 'Motichoor Laddoo 500g',
        details: 'Festival box',
        customer: 'Raghav Joshi',
        fulfillment: 'Shop Pickup · Today 7:00 PM',
        amount: '₹260',
        statusLabel: 'Priority',
        statusKind: 'priority',
      },
    ],
    kpis: [
      { label: 'Avg. Response Time', value: '3 seconds', note: 'Automated next-day follow-up' },
      { label: 'Order Conversion', value: '45%', note: 'Boosted by returning buyers' },
      { label: 'Review Rate', value: '33%', note: '1 in 3 buyers leaves a review' },
      { label: 'Avg. Order Value', value: '₹689', note: 'Steady celebration ticket size' },
      { label: 'Repeat Customer Rate', value: '58%', note: 'Tagged for festival reminders' },
    ],
  },

  status: {
    key: 'status',
    label: 'Order Status',
    customerName: 'Order DCB-2026-0412 · Status Check',
    workflowSummary:
      'Looks up live kitchen progress by Order ID, confirms finishing time, and suggests the ideal pickup arrival.',
    messages: [
      {
        id: 'status-1',
        type: 'user',
        text: 'Hi, mera order kab ready hoga? DCB-2026-0412',
        time: '2:30 PM',
      },
      {
        id: 'status-2',
        type: 'bot',
        text: 'Namaste ji 🙏 Main check karta hoon...',
        time: '2:30 PM',
      },
      {
        id: 'status-3',
        type: 'bot',
        text: 'Ji, order DCB-2026-0412 — Black Forest 1kg Eggless — kitchen mein chal raha hai. Devidas ji bata rahe hain 30 minute mein ready. Pickup time 6pm tha, aap 5:50 pe aa jaiye 🙏',
        time: '2:31 PM',
      },
      {
        id: 'status-4',
        type: 'user',
        text: 'Ok perfect, thanks',
        time: '2:31 PM',
      },
      {
        id: 'status-5',
        type: 'bot',
        text: 'Bilkul ji. Aapke aane se pehle fresh cream laga ke ready rakhne ko bol dunga. Dhanyavaad 🙏',
        time: '2:31 PM',
      },
    ],
    stats: [
      { label: "Today's Orders", value: '18', sub: '+3 vs yesterday', tone: 'positive' },
      { label: 'Revenue', value: '₹12,450', sub: '+12% daily pace', tone: 'positive' },
      { label: 'Missed Chats', value: '0', sub: '100% replied', tone: 'positive' },
      { label: 'In Kitchen', value: '5', sub: 'Currently baking', tone: 'warning' },
      {
        label: 'Top Item',
        value: 'Black Forest',
        sub: '9 orders today',
        tone: 'positive',
        isTextValue: true,
      },
      { label: 'Ready for Pickup', value: '3', sub: 'Counter staged', tone: 'positive' },
    ],
    orders: [
      {
        id: 'DCB-2026-0412',
        item: 'Black Forest 1kg',
        details: 'In Kitchen · Fresh cream finish at 5:45 PM',
        customer: 'Aarav’s Family',
        fulfillment: 'Shop Pickup · 5:50 PM suggested',
        amount: '₹650',
        statusLabel: 'In Kitchen',
        statusKind: 'kitchen',
      },
      {
        id: 'DCB-2026-0413',
        item: 'Kaju Katli 2kg',
        details: 'Packed & sealed for dispatch',
        customer: 'Deshmukh Household',
        fulfillment: 'Home Delivery · 411038',
        amount: '₹1,800',
        statusLabel: 'Ready',
        statusKind: 'ready',
      },
      {
        id: 'DCB-2026-0414',
        item: 'Photo Cake 1kg',
        details: 'Sponge baking in deck oven',
        customer: 'Sneha Kulkarni',
        fulfillment: 'Shop Pickup · Tomorrow 4:30 PM',
        amount: '₹950',
        statusLabel: 'In Kitchen',
        statusKind: 'kitchen',
      },
      {
        id: 'DCB-2026-0415',
        item: 'Motichoor Laddoo 500g',
        details: 'Boxed at front counter',
        customer: 'Raghav Joshi',
        fulfillment: 'Shop Pickup · Ready now',
        amount: '₹260',
        statusLabel: 'Ready',
        statusKind: 'ready',
      },
    ],
    kpis: [
      { label: 'Avg. Response Time', value: '3 seconds', note: 'Live kitchen sync without phone calls' },
      { label: 'Order Conversion', value: '42%', note: 'Consistent daily order flow' },
      { label: 'Status Queries Handled', value: '12', note: 'Saved ~40 mins of counter calls' },
      { label: 'Avg. Order Value', value: '₹692', note: 'Across custom cakes & mithai' },
      { label: 'Human Handoff Rate', value: '8%', note: 'Handled end-to-end by assistant' },
    ],
  },
};
