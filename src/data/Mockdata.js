export const currentUser = {
  id: 'me',
  name: 'You',
  avatar: null,
  initials: 'ME',
  status: 'Hey there! I am using WhatsApp.',
  phone: '+91 98765 43210',
}

export const contacts = [
  {
    id: '1',
    name: 'Priya Sharma',
    avatar: null,
    initials: 'PS',
    color: '#6b3fa0',
    status: 'At work',
    phone: '+91 99000 11223',
    lastSeen: 'last seen today at 2:30 PM',
    isOnline: true,
  },
  {
    id: '2',
    name: 'Rahul Mehta',
    avatar: null,
    initials: 'RM',
    color: '#d4380d',
    status: 'Busy, will reply later.',
    phone: '+91 88001 22334',
    lastSeen: 'last seen today at 10:15 AM',
    isOnline: false,
  },
  {
    id: '3',
    name: 'Anjali Reddy',
    avatar: null,
    initials: 'AR',
    color: '#0958d9',
    status: '🌸 Life is beautiful',
    phone: '+91 77002 33445',
    lastSeen: 'last seen yesterday at 9:00 PM',
    isOnline: true,
  },
  {
    id: '4',
    name: 'Dev Team 🚀',
    avatar: null,
    initials: 'DT',
    color: '#006d75',
    status: null,
    phone: null,
    lastSeen: null,
    isOnline: false,
    isGroup: true,
    members: ['Priya Sharma', 'Rahul Mehta', 'Anjali Reddy', 'You'],
  },
  {
    id: '5',
    name: 'Karthik Nair',
    avatar: null,
    initials: 'KN',
    color: '#7cb305',
    status: 'Exploring the world 🌍',
    phone: '+91 66003 44556',
    lastSeen: 'last seen today at 8:45 AM',
    isOnline: false,
  },
  {
    id: '6',
    name: 'Sneha Patel',
    avatar: null,
    initials: 'SP',
    color: '#c41d7f',
    status: 'Available',
    phone: '+91 55004 55667',
    lastSeen: 'last seen today at 12:00 PM',
    isOnline: true,
  },
  {
    id: '7',
    name: 'College Reunion 🎓',
    avatar: null,
    initials: 'CR',
    color: '#1677ff',
    status: null,
    phone: null,
    lastSeen: null,
    isOnline: false,
    isGroup: true,
    members: ['Karthik Nair', 'Sneha Patel', 'Priya Sharma', 'You'],
  },
  {
    id: '8',
    name: 'Aditya Kumar',
    avatar: null,
    initials: 'AK',
    color: '#d48806',
    status: 'In a meeting',
    phone: '+91 44005 66778',
    lastSeen: 'last seen today at 3:00 PM',
    isOnline: false,
  },
]

const now = new Date()
const mins = (m) => new Date(now - m * 60 * 1000)
const hours = (h) => new Date(now - h * 60 * 60 * 1000)
const days = (d) => new Date(now - d * 24 * 60 * 60 * 1000)

export const chats = [
  {
    id: 'chat_1',
    contactId: '1',
    messages: [
      { id: 'm1', from: '1', text: 'Hey! How are you doing?', time: hours(2), status: 'read' },
      { id: 'm2', from: 'me', text: 'I\'m great! Thanks for asking. What about you?', time: hours(2), status: 'read' },
      { id: 'm3', from: '1', text: 'Doing well! Are you free this weekend?', time: hours(1), status: 'read' },
      { id: 'm4', from: 'me', text: 'Yes, I am! What do you have in mind?', time: hours(1), status: 'read' },
      { id: 'm5', from: '1', text: 'Let\'s grab coffee and catch up 😊', time: mins(30), status: 'read' },
      { id: 'm6', from: 'me', text: 'Sounds amazing! I know a great place near the park.', time: mins(25), status: 'read' },
      { id: 'm7', from: '1', text: 'Perfect! Saturday at 10 AM?', time: mins(20), status: 'read' },
      { id: 'm8', from: 'me', text: 'Done! See you then 🎉', time: mins(15), status: 'delivered' },
      { id: 'm9', from: '1', text: 'Let\'s grab coffee ☕', time: mins(5), status: 'read' },
    ],
    unread: 0,
    pinned: true,
    muted: false,
  },
  {
    id: 'chat_2',
    contactId: '2',
    messages: [
      { id: 'm1', from: '2', text: 'Did you check the PR I sent?', time: hours(5), status: 'read' },
      { id: 'm2', from: 'me', text: 'Yes, looking at it now. Looks good overall.', time: hours(4), status: 'read' },
      { id: 'm3', from: '2', text: 'Any issues?', time: hours(4), status: 'read' },
      { id: 'm4', from: 'me', text: 'Just a minor comment on the auth middleware.', time: hours(3), status: 'read' },
      { id: 'm5', from: '2', text: 'Okay, will fix it. Thanks for the review!', time: hours(1), status: 'read' },
      { id: 'm6', from: '2', text: 'PR is ready for final review 👍', time: mins(45), status: 'read' },
    ],
    unread: 1,
    pinned: false,
    muted: false,
  },
  {
    id: 'chat_3',
    contactId: '3',
    messages: [
      { id: 'm1', from: '3', text: 'Have you seen the new design mockups?', time: days(1), status: 'read' },
      { id: 'm2', from: 'me', text: 'Yes! They look fantastic!', time: days(1), status: 'read' },
      { id: 'm3', from: '3', text: 'Right? The color palette is so elegant 🎨', time: days(1), status: 'read' },
      { id: 'm4', from: 'me', text: 'Exactly. Should we share feedback in the team channel?', time: hours(20), status: 'read' },
      { id: 'm5', from: '3', text: 'Good idea! Let me draft a message.', time: hours(18), status: 'read' },
    ],
    unread: 0,
    pinned: false,
    muted: true,
  },
  {
    id: 'chat_4',
    contactId: '4',
    messages: [
      { id: 'm1', from: '1', text: 'Sprint planning is at 11 AM tomorrow', time: hours(8), status: 'read', groupSender: 'Priya Sharma' },
      { id: 'm2', from: '2', text: 'Got it, will join from home', time: hours(7), status: 'read', groupSender: 'Rahul Mehta' },
      { id: 'm3', from: 'me', text: 'I\'ll prepare the backlog beforehand', time: hours(6), status: 'read' },
      { id: 'm4', from: '3', text: 'Should I pull the velocity report?', time: hours(5), status: 'read', groupSender: 'Anjali Reddy' },
      { id: 'm5', from: 'me', text: 'Yes please! That would be great 🙌', time: hours(4), status: 'read' },
      { id: 'm6', from: '1', text: 'Velocity chart is looking really good this sprint 📈', time: hours(1), status: 'read', groupSender: 'Priya Sharma' },
      { id: 'm7', from: '2', text: 'Deployment pipeline is ready 🚀', time: mins(20), status: 'read', groupSender: 'Rahul Mehta' },
    ],
    unread: 2,
    pinned: true,
    muted: false,
  },
  {
    id: 'chat_5',
    contactId: '5',
    messages: [
      { id: 'm1', from: '5', text: 'Check this out — amazing hiking trail near Munnar!', time: days(2), status: 'read' },
      { id: 'm2', from: 'me', text: 'Wow, that looks breathtaking!', time: days(2), status: 'read' },
      { id: 'm3', from: '5', text: 'We should plan a trip!', time: days(2), status: 'read' },
      { id: 'm4', from: 'me', text: 'Absolutely! When are you free?', time: days(2), status: 'read' },
      { id: 'm5', from: '5', text: 'Maybe next month? After the project deadline.', time: days(2), status: 'read' },
    ],
    unread: 0,
    pinned: false,
    muted: false,
  },
  {
    id: 'chat_6',
    contactId: '6',
    messages: [
      { id: 'm1', from: '6', text: 'Did you submit the report?', time: hours(3), status: 'read' },
      { id: 'm2', from: 'me', text: 'Yes, just sent it over.', time: hours(3), status: 'read' },
      { id: 'm3', from: '6', text: 'Perfect! The manager seemed happy with the last one.', time: hours(2), status: 'read' },
      { id: 'm4', from: '6', text: 'Hey, are you joining the team lunch tomorrow?', time: mins(10), status: 'read' },
    ],
    unread: 1,
    pinned: false,
    muted: false,
  },
  {
    id: 'chat_7',
    contactId: '7',
    messages: [
      { id: 'm1', from: '5', text: 'Guys the venue is confirmed for the reunion!', time: days(3), status: 'read', groupSender: 'Karthik Nair' },
      { id: 'm2', from: '6', text: 'Yesss finally! 🥳', time: days(3), status: 'read', groupSender: 'Sneha Patel' },
      { id: 'm3', from: 'me', text: 'Can\'t wait! How many people are coming?', time: days(3), status: 'read' },
      { id: 'm4', from: '1', text: 'Around 40+ people confirmed already', time: days(2), status: 'read', groupSender: 'Priya Sharma' },
      { id: 'm5', from: '5', text: 'Sharing the invite link now 🔗', time: days(2), status: 'read', groupSender: 'Karthik Nair' },
    ],
    unread: 0,
    pinned: false,
    muted: false,
  },
  {
    id: 'chat_8',
    contactId: '8',
    messages: [
      { id: 'm1', from: '8', text: 'Can you review the architecture doc?', time: days(1), status: 'read' },
      { id: 'm2', from: 'me', text: 'Sure, send me the link.', time: days(1), status: 'read' },
      { id: 'm3', from: '8', text: 'Sent! Look at the microservices section especially.', time: hours(22), status: 'read' },
      { id: 'm4', from: 'me', text: 'Will do, give me an hour.', time: hours(21), status: 'read' },
      { id: 'm5', from: '8', text: 'Thanks! No rush.', time: hours(20), status: 'read' },
    ],
    unread: 0,
    pinned: false,
    muted: false,
  },
]

export function getChatContact(chat, contacts) {
  return contacts.find(c => c.id === chat.contactId)
}

export function getLastMessage(chat) {
  if (!chat.messages.length) return null
  return chat.messages[chat.messages.length - 1]
}

export function formatTime(date) {
  if (!date) return ''
  const now = new Date()
  const d = new Date(date)
  const diffDays = Math.floor((now - d) / (1000 * 60 * 60 * 24))
  
  if (diffDays === 0) {
    return d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })
  } else if (diffDays === 1) {
    return 'Yesterday'
  } else if (diffDays < 7) {
    return d.toLocaleDateString('en-IN', { weekday: 'short' })
  } else {
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: '2-digit', year: '2-digit' })
  }
}

export function formatMessageDate(date) {
  if (!date) return ''
  const now = new Date()
  const d = new Date(date)
  const diffDays = Math.floor((now - d) / (1000 * 60 * 60 * 24))
  
  if (diffDays === 0) return 'Today'
  if (diffDays === 1) return 'Yesterday'
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
}