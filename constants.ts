import { Video } from './types';

export const MOCK_VIDEOS: Video[] = [
  {
    id: '1',
    title: "Building a YouTube Clone in 10 Minutes",
    thumbnailUrl: "https://picsum.photos/seed/tech1/640/360",
    channelName: "Code Master",
    channelAvatarUrl: "https://picsum.photos/seed/avatar1/100/100",
    views: "1.2M views",
    uploadedAt: "2 days ago",
    duration: "10:05",
    description: "Learn how to build a complex web application using React and Tailwind CSS."
  },
  {
    id: '2',
    title: "Top 10 AI Tools You Need to Know",
    thumbnailUrl: "https://picsum.photos/seed/ai2/640/360",
    channelName: "Future Tech",
    channelAvatarUrl: "https://picsum.photos/seed/avatar2/100/100",
    views: "850K views",
    uploadedAt: "1 week ago",
    duration: "15:30",
    description: "Artificial Intelligence is changing the world. Here are the best tools available today."
  },
  {
    id: '3',
    title: "Relaxing Rain Sounds for Sleep",
    thumbnailUrl: "https://picsum.photos/seed/rain3/640/360",
    channelName: "Nature Vibes",
    channelAvatarUrl: "https://picsum.photos/seed/avatar3/100/100",
    views: "5M views",
    uploadedAt: "1 month ago",
    duration: "3:00:00",
    description: "Fall asleep instantly with these soothing rain sounds."
  },
  {
    id: '4',
    title: "Spicy Noodle Challenge GONE WRONG",
    thumbnailUrl: "https://picsum.photos/seed/food4/640/360",
    channelName: "Mukbang King",
    channelAvatarUrl: "https://picsum.photos/seed/avatar4/100/100",
    views: "2.1M views",
    uploadedAt: "3 days ago",
    duration: "12:45",
    description: "I tried the spiciest noodles in the world and instantly regretted it."
  },
];

export const SAMPLE_VIDEO_URL = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";
