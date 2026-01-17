
import React from 'react';
import { Subject, SubjectContent } from './types';

export const SUBJECT_METADATA: Record<Subject, SubjectContent> = {
  [Subject.CHINESE]: {
    title: '语文天地',
    icon: '📚',
    color: 'bg-red-400',
    topics: ['汉字听写', '古诗赏析', '阅读理解', '优美词句'],
  },
  [Subject.MATH]: {
    title: '数学王国',
    icon: '🧮',
    color: 'bg-blue-400',
    topics: ['万以内的加减法', '倍的认识', '多位数乘一位数', '长方形和正方形', '分数的初步认识'],
  },
  [Subject.ENGLISH]: {
    title: '英语乐园',
    icon: '🔤',
    color: 'bg-green-400',
    topics: ['Unit 1 Hello', 'Unit 2 Colors', 'Unit 3 Body', 'Unit 4 Animals', 'Numbers 1-10'],
  }
};

export const PRAISE_MESSAGES = [
  "太棒了！你是全校最聪明的宝贝！🌟",
  "满分完成！你简直就是学习小天才！🏆",
  "百尺竿头，更进一步！完美无缺！🎊",
  "智慧的光芒在你身上闪耀，继续加油！✨",
  "你是我的骄傲，所有的题目都难不倒你！🌈"
];
