import React from 'react';
import { Problem, ProblemDifficulty, UserStats, TopicMastery, ProgressData, InterviewCategory, UserActivity } from './types';

// Mock Data
export const MOCK_USER_STATS: UserStats = {
  solved: 125,
  streak: 12,
  accuracy: 85,
  ranking: 1234,
};

export const MOCK_TOPIC_MASTERY: TopicMastery[] = [
  { name: 'Arrays', solved: 45 },
  { name: 'Strings', solved: 30 },
  { name: 'Dynamic Programming', solved: 15 },
  { name: 'Trees', solved: 25 },
  { name: 'Graphs', solved: 10 },
];

export const MOCK_PROGRESS_DATA: ProgressData[] = [
  { date: 'Jan', solved: 10 },
  { date: 'Feb', solved: 25 },
  { date: 'Mar', solved: 40 },
  { date: 'Apr', solved: 65 },
  { date: 'May', solved: 90 },
  { date: 'Jun', solved: 125 },
];

export const MOCK_PROBLEMS: Problem[] = [
  {
    id: 1,
    title: "Two Sum",
    difficulty: ProblemDifficulty.Easy,
    acceptance: "49.1%",
    tags: ["Array", "Hash Table"],
    status: 'solved',
    statement: "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.",
    examples: [{ input: "nums = [2,7,11,15], target = 9", output: "[0,1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }],
    constraints: ["2 <= nums.length <= 10^4", "-10^9 <= nums[i] <= 10^9", "Only one valid answer exists."],
  },
  {
    id: 2,
    title: "Add Two Numbers",
    difficulty: ProblemDifficulty.Medium,
    acceptance: "38.2%",
    tags: ["Linked List", "Math"],
    status: 'attempted',
    statement: "You are given two non-empty linked lists representing two non-negative integers. The digits are stored in reverse order, and each of their nodes contains a single digit. Add the two numbers and return the sum as a linked list.",
    examples: [{ input: "l1 = [2,4,3], l2 = [5,6,4]", output: "[7,0,8]", explanation: "342 + 465 = 807." }],
    constraints: ["The number of nodes in each linked list is in the range [1, 100].", "0 <= Node.val <= 9"],
  },
  {
    id: 3,
    title: "Longest Substring Without Repeating Characters",
    difficulty: ProblemDifficulty.Medium,
    acceptance: "33.5%",
    tags: ["Hash Table", "String", "Sliding Window"],
    status: 'none',
    statement: "Given a string `s`, find the length of the longest substring without repeating characters.",
    examples: [{ input: 's = "abcabcbb"', output: "3", explanation: 'The answer is "abc", with the length of 3.' }],
    constraints: ["0 <= s.length <= 5 * 10^4", "s consists of English letters, digits, symbols and spaces."],
  },
  {
    id: 4,
    title: "Median of Two Sorted Arrays",
    difficulty: ProblemDifficulty.Hard,
    acceptance: "34.0%",
    tags: ["Array", "Binary Search", "Divide and Conquer"],
    status: 'none',
    statement: "Given two sorted arrays `nums1` and `nums2` of size `m` and `n` respectively, return the median of the two sorted arrays. The overall run time complexity should be O(log (m+n)).",
    examples: [{ input: "nums1 = [1,3], nums2 = [2]", output: "2.00000" }],
    constraints: ["nums1.length == m", "nums2.length == n", "0 <= m, n <= 1000"],
  },
];

// Reusable Starter Code for Editors
export const starterCode = {
  javascript: `/**\n * @param {number[]} nums\n * @param {number} target\n * @return {number[]}\n */\nvar twoSum = function(nums, target) {\n    \n};`,
  python: `class Solution(object):\n    def twoSum(self, nums, target):\n        \"\"\"\n        :type nums: List[int]\n        :type target: int\n        :rtype: List[int]\n        \"\"\"\n        `,
  java: `class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        \n    }\n}`,
  cpp: `class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        \n    }\n};`,
};


// SVG Icons (acting as Lucide-react replacements)
export const HomeIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>
);
export const CodeIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>
);
export const BotIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12 8V4H8" /><rect width="16" height="12" x="4" y="8" rx="2" /><path d="M2 14h2" /><path d="M20 14h2" /><path d="M15 13v2" /><path d="M9 13v2" /></svg>
);
export const SettingsIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 0 2l-.15.08a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1 0-2l.15-.08a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" /><circle cx="12" cy="12" r="3" /></svg>
);
export const UserIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
);
export const MenuIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
);
export const SunIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m4.93 19.07 1.41-1.41"/><path d="m17.66 6.34 1.41-1.41"/></svg>
);
export const MoonIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
);
export const CheckCircleIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
);
export const XCircleIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
);
export const SendIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
);
export const ClipboardListIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect x="8" y="2" width="8" height="4" rx="1" ry="1" /><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><path d="M12 11h4" /><path d="M12 16h4" /><path d="M8 11h.01" /><path d="M8 16h.01" /></svg>
);
export const FlameIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>
);
export const TargetIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>
);
export const TrophyIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6V2l6 3 6-3v2h-1.5a2.5 2.5 0 0 1 0 5H18v3a6 6 0 0 1-12 0v-3Z"/></svg>
);

// Mock Data for Interviews
export const MOCK_INTERVIEW_CATEGORIES: InterviewCategory[] = [
  {
    id: 'behavioral',
    title: 'Behavioral Questions',
    description: 'Practice common questions about teamwork, leadership, and conflict resolution using the STAR method.',
    icon: BotIcon,
    questions: [
      "Tell me about a time you had a conflict with a coworker and how you resolved it.",
      "Describe a challenging project you worked on. What made it challenging and how did you handle it?",
      "How do you handle tight deadlines and pressure?",
      "Give an example of a goal you set and how you achieved it.",
      "Tell me about a time you made a mistake at work. What did you learn from it?",
    ],
  },
  {
    id: 'arrays-strings',
    title: 'Technical: Arrays & Strings',
    description: 'Warm up with fundamental questions on arrays and strings, focusing on common patterns and edge cases.',
    icon: CodeIcon,
    questions: [
      "How would you find the duplicate number on a given integer array?",
      "Explain the difference between an array and a linked list. When would you use one over the other?",
      "How do you check if a string is a palindrome?",
      "Describe an algorithm to find the longest common prefix among an array of strings.",
      "What is a hash map and how does it work internally?",
    ],
  },
  {
    id: 'system-design',
    title: 'System Design Concepts',
    description: 'Tackle high-level system design prompts. Discuss trade-offs, scalability, and architecture.',
    icon: HomeIcon,
    questions: [
      "How would you design a URL shortening service like TinyURL?",
      "What are the key components of a news feed system like Facebook or Twitter?",
      "Explain the concepts of load balancing and caching in a distributed system.",
      "Describe the difference between SQL and NoSQL databases.",
      "How would you design a system to handle millions of concurrent users for a live streaming event?",
    ],
  },
];

// Mock User Activity Data
export const MOCK_USER_ACTIVITY: UserActivity[] = [
    {
      id: 1,
      type: 'solved',
      description: "Solved problem: 'Two Sum'",
      timestamp: "2 hours ago",
      icon: CheckCircleIcon,
    },
    {
      id: 2,
      type: 'attempted',
      description: "Attempted problem: 'Add Two Numbers'",
      timestamp: "1 day ago",
      icon: XCircleIcon,
    },
    {
      id: 3,
      type: 'interview',
      description: "Started Mock Interview: 'Behavioral Questions'",
      timestamp: "3 days ago",
      icon: ClipboardListIcon,
    },
    {
      id: 4,
      type: 'solved',
      description: "Solved problem: 'Longest Palindromic Substring'",
      timestamp: "5 days ago",
      icon: CheckCircleIcon,
    },
];