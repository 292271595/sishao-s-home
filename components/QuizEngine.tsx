
import React, { useState, useEffect } from 'react';
import { Question, QuizState } from '../types';
import { PRAISE_MESSAGES } from '../constants';
import { Trophy, CheckCircle, XCircle, ChevronRight, RotateCcw } from 'lucide-react';
import confetti from 'https://cdn.skypack.dev/canvas-confetti';

interface QuizEngineProps {
  questions: Question[];
  onComplete: () => void;
  onReset: () => void;
}

const QuizEngine: React.FC<QuizEngineProps> = ({ questions, onComplete, onReset }) => {
  const [state, setState] = useState<QuizState>({
    questions,
    currentQuestionIndex: 0,
    score: 0,
    isFinished: false,
    userAnswers: []
  });

  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const currentQuestion = state.questions[state.currentQuestionIndex];

  const handleSelect = (idx: number) => {
    if (showExplanation) return;
    setSelectedOption(idx);
  };

  const handleNext = () => {
    const isCorrect = selectedOption === currentQuestion.correctAnswer;
    const newScore = isCorrect ? state.score + 1 : state.score;
    const nextIndex = state.currentQuestionIndex + 1;
    const isEnd = nextIndex >= state.questions.length;

    if (isEnd) {
      if (newScore === state.questions.length) {
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
      setState(prev => ({
        ...prev,
        score: newScore,
        isFinished: true,
        userAnswers: [...prev.userAnswers, selectedOption!]
      }));
    } else {
      setState(prev => ({
        ...prev,
        currentQuestionIndex: nextIndex,
        score: newScore,
        userAnswers: [...prev.userAnswers, selectedOption!]
      }));
      setSelectedOption(null);
      setShowExplanation(false);
    }
  };

  if (state.isFinished) {
    const isPerfect = state.score === state.questions.length;
    return (
      <div className="bg-white rounded-3xl p-8 shadow-xl text-center max-w-2xl mx-auto border-4 border-yellow-200">
        <div className="flex justify-center mb-6">
          <div className="bg-yellow-100 p-6 rounded-full">
            <Trophy className={`w-20 h-20 ${isPerfect ? 'text-yellow-500' : 'text-gray-400'} animate-bounce`} />
          </div>
        </div>
        <h2 className="text-3xl font-kids text-gray-800 mb-2">练习结束啦！</h2>
        <div className="text-6xl font-bold text-blue-600 mb-4">{state.score} / {state.questions.length}</div>
        
        {isPerfect ? (
          <div className="bg-green-50 p-6 rounded-2xl border-2 border-green-200 mb-8">
            <p className="text-2xl font-kids text-green-700">
              {PRAISE_MESSAGES[Math.floor(Math.random() * PRAISE_MESSAGES.length)]}
            </p>
          </div>
        ) : (
          <p className="text-xl text-gray-600 mb-8 font-kids">继续努力，下一次一定能拿满分！加油！💪</p>
        )}

        <div className="flex gap-4 justify-center">
          <button 
            onClick={onReset}
            className="flex items-center gap-2 px-8 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-full font-bold transition-all transform hover:scale-105"
          >
            <RotateCcw size={20} /> 再练一次
          </button>
          <button 
            onClick={onComplete}
            className="flex items-center gap-2 px-8 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-full font-bold transition-all transform hover:scale-105"
          >
            返回主页
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between items-end mb-2">
          <span className="text-lg font-kids text-blue-600">第 {state.currentQuestionIndex + 1} 题 / 共 {state.questions.length} 题</span>
          <span className="text-sm text-gray-400">得分：{state.score}</span>
        </div>
        <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-blue-400 transition-all duration-500" 
            style={{ width: `${((state.currentQuestionIndex + 1) / state.questions.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-3xl p-8 shadow-lg border-2 border-blue-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-full -mr-4 -mt-4 opacity-50"></div>
        
        <h3 className="text-2xl font-bold text-gray-800 mb-8 leading-relaxed">
          {currentQuestion.question}
        </h3>

        <div className="grid grid-cols-1 gap-4">
          {currentQuestion.options.map((option, idx) => (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              className={`
                group flex items-center p-5 rounded-2xl border-2 transition-all text-left relative
                ${selectedOption === idx 
                  ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200' 
                  : 'border-gray-100 hover:border-blue-200 hover:bg-gray-50'
                }
              `}
            >
              <div className={`
                w-10 h-10 rounded-full flex items-center justify-center mr-4 font-bold text-lg
                ${selectedOption === idx ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-500 group-hover:bg-blue-100'}
              `}>
                {String.fromCharCode(65 + idx)}
              </div>
              <span className="text-lg text-gray-700 flex-1">{option}</span>
              {selectedOption === idx && <div className="w-3 h-3 bg-blue-500 rounded-full"></div>}
            </button>
          ))}
        </div>

        {showExplanation && (
          <div className={`mt-6 p-4 rounded-xl border-2 ${selectedOption === currentQuestion.correctAnswer ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
            <div className="flex items-center gap-2 mb-2">
               {selectedOption === currentQuestion.correctAnswer ? <CheckCircle className="text-green-500" /> : <XCircle className="text-red-500" />}
               <span className="font-bold">{selectedOption === currentQuestion.correctAnswer ? '答对啦！' : '哎呀，选错啦～'}</span>
            </div>
            <p className="text-gray-700"><span className="font-bold">解析：</span>{currentQuestion.explanation}</p>
          </div>
        )}

        <div className="mt-8 flex justify-end">
          {!showExplanation ? (
            <button
              disabled={selectedOption === null}
              onClick={() => setShowExplanation(true)}
              className={`
                px-10 py-3 rounded-full font-bold text-white transition-all
                ${selectedOption === null ? 'bg-gray-300 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600 hover:shadow-lg transform hover:-translate-y-1'}
              `}
            >
              提交答案
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="flex items-center gap-2 px-10 py-3 bg-orange-400 hover:bg-orange-500 text-white rounded-full font-bold transition-all transform hover:scale-105 shadow-md"
            >
              {state.currentQuestionIndex === state.questions.length - 1 ? '完成练习' : '下一题'}
              <ChevronRight size={20} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuizEngine;
