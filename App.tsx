
import React, { useState, useEffect } from 'react';
import { Subject, Difficulty, Question } from './types';
import { SUBJECT_METADATA } from './constants';
import { generateQuizQuestions, getLearningTip } from './services/geminiService';
import QuizEngine from './components/QuizEngine';
import { 
  BookOpen, 
  Lightbulb, 
  Settings, 
  Trophy, 
  Star, 
  ChevronRight, 
  Loader2,
  Sparkles,
  ArrowLeft
} from 'lucide-react';

const App: React.FC = () => {
  const [currentSubject, setCurrentSubject] = useState<Subject>(Subject.MATH);
  const [difficulty, setDifficulty] = useState<Difficulty>(Difficulty.BASIC);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState<'HOME' | 'QUIZ'>('HOME');
  const [dailyTip, setDailyTip] = useState<string>('');

  useEffect(() => {
    loadDailyTip();
  }, [currentSubject]);

  const loadDailyTip = async () => {
    const tip = await getLearningTip(currentSubject, SUBJECT_METADATA[currentSubject].topics[0]);
    setDailyTip(tip);
  };

  const startQuiz = async (topic: string) => {
    setSelectedTopic(topic);
    setLoading(true);
    const qs = await generateQuizQuestions(currentSubject, difficulty, topic);
    setQuestions(qs);
    setLoading(false);
    setView('QUIZ');
  };

  const handleBack = () => {
    setView('HOME');
    setQuestions([]);
    setSelectedTopic(null);
  };

  return (
    <div className="min-h-screen pb-12">
      {/* Top Navigation */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center text-white text-2xl animate-float">
              🏆
            </div>
            <div>
              <h1 className="text-2xl font-kids font-bold text-gray-800">三年级金牌助手</h1>
              <p className="text-xs text-gray-500 font-medium">小学三年级上学期 (Grade 3 Term 1)</p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-1 bg-gray-100 p-1 rounded-2xl">
            {Object.values(Subject).map((sub) => (
              <button
                key={sub}
                onClick={() => {
                  setCurrentSubject(sub);
                  setView('HOME');
                }}
                className={`
                  px-6 py-2 rounded-xl font-bold transition-all
                  ${currentSubject === sub 
                    ? `${SUBJECT_METADATA[sub].color} text-white shadow-md` 
                    : 'text-gray-500 hover:bg-white'
                  }
                `}
              >
                {SUBJECT_METADATA[sub].title}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
             <div className="flex bg-white border-2 border-blue-100 rounded-full px-4 py-2 items-center gap-2">
                <Star className="text-yellow-400 fill-current" size={18} />
                <span className="font-bold text-blue-600">成长值: 880</span>
             </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 mt-8">
        {view === 'HOME' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Sidebar / Level Toggle */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100 mb-6">
                <h3 className="text-lg font-kids font-bold text-gray-700 mb-4 flex items-center gap-2">
                  <Settings size={20} className="text-blue-500" />
                  难度选择
                </h3>
                <div className="flex flex-col gap-2">
                  <button 
                    onClick={() => setDifficulty(Difficulty.BASIC)}
                    className={`flex items-center justify-between p-4 rounded-2xl border-2 transition-all ${difficulty === Difficulty.BASIC ? 'border-green-500 bg-green-50' : 'border-gray-50 bg-gray-50 hover:border-green-200'}`}
                  >
                    <div className="text-left">
                      <div className="font-bold text-green-700">基础级</div>
                      <div className="text-xs text-green-600 opacity-70">巩固课本 夯实基础</div>
                    </div>
                    {difficulty === Difficulty.BASIC && <div className="w-3 h-3 bg-green-500 rounded-full"></div>}
                  </button>
                  <button 
                    onClick={() => setDifficulty(Difficulty.ADVANCED)}
                    className={`flex items-center justify-between p-4 rounded-2xl border-2 transition-all ${difficulty === Difficulty.ADVANCED ? 'border-purple-500 bg-purple-50' : 'border-gray-50 bg-gray-50 hover:border-purple-200'}`}
                  >
                    <div className="text-left">
                      <div className="font-bold text-purple-700">拔高级</div>
                      <div className="text-xs text-purple-600 opacity-70">思维训练 挑战自我</div>
                    </div>
                    {difficulty === Difficulty.ADVANCED && <div className="w-3 h-3 bg-purple-500 rounded-full"></div>}
                  </button>
                </div>
              </div>

              <div className="bg-orange-50 rounded-3xl p-6 border-2 border-orange-100 shadow-sm">
                <div className="flex items-center gap-2 mb-4 text-orange-600">
                  <Lightbulb size={24} />
                  <h3 className="font-kids font-bold text-lg">AI 学习小秘籍</h3>
                </div>
                <p className="text-orange-800 text-sm leading-relaxed italic">
                   &quot;{dailyTip || '加载中...'}&quot;
                </p>
                <div className="mt-4 flex justify-end">
                   <Sparkles className="text-orange-300" />
                </div>
              </div>
            </div>

            {/* Main Content Areas */}
            <div className="lg:col-span-9">
              {/* Subject Header */}
              <div className={`rounded-3xl p-8 text-white flex items-center justify-between mb-8 shadow-xl ${SUBJECT_METADATA[currentSubject].color}`}>
                 <div>
                    <h2 className="text-4xl font-kids mb-2 flex items-center gap-3">
                      {SUBJECT_METADATA[currentSubject].icon}
                      {SUBJECT_METADATA[currentSubject].title}
                    </h2>
                    <p className="opacity-90">掌握核心知识点，做学习的主人！</p>
                 </div>
                 <div className="hidden sm:block text-6xl opacity-20">
                    {SUBJECT_METADATA[currentSubject].icon}
                 </div>
              </div>

              {/* Topics Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {SUBJECT_METADATA[currentSubject].topics.map((topic, idx) => (
                  <div 
                    key={idx}
                    className="bg-white group p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all cursor-pointer flex items-center justify-between"
                    onClick={() => startQuiz(topic)}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl ${SUBJECT_METADATA[currentSubject].color} bg-opacity-10 text-gray-700 group-hover:scale-110 transition-transform`}>
                        {idx + 1}
                      </div>
                      <div>
                        <h4 className="font-bold text-lg text-gray-800">{topic}</h4>
                        <p className="text-sm text-gray-500">点击开始专项练习</p>
                      </div>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-blue-50 group-hover:text-blue-500 transition-colors">
                      <ChevronRight size={24} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Learning Progress Info */}
              <div className="mt-12 bg-white rounded-3xl p-8 border-2 border-dashed border-gray-200">
                 <div className="flex flex-col md:flex-row items-center gap-8">
                    <div className="flex-1">
                       <h3 className="text-2xl font-kids text-gray-800 mb-4">我的学习足迹</h3>
                       <div className="space-y-4">
                          <div className="flex items-center justify-between text-sm">
                             <span className="text-gray-500 italic">本周已学：3.5 小时</span>
                             <span className="text-blue-500 font-bold">目标达成 70%</span>
                          </div>
                          <div className="w-full h-3 bg-gray-100 rounded-full">
                             <div className="w-[70%] h-full bg-blue-400 rounded-full shadow-inner"></div>
                          </div>
                       </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                       <div className="bg-yellow-50 p-4 rounded-2xl text-center">
                          <div className="text-2xl font-bold text-yellow-600">12</div>
                          <div className="text-xs text-yellow-800">获得的奖章</div>
                       </div>
                       <div className="bg-blue-50 p-4 rounded-2xl text-center">
                          <div className="text-2xl font-bold text-blue-600">95%</div>
                          <div className="text-xs text-blue-800">平均正确率</div>
                       </div>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-4">
            <button 
              onClick={handleBack}
              className="flex items-center gap-2 text-gray-500 hover:text-blue-500 font-bold mb-6 transition-colors"
            >
              <ArrowLeft size={20} /> 返回主题列表
            </button>
            
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20">
                <Loader2 className="w-16 h-16 text-blue-500 animate-spin mb-4" />
                <p className="text-xl font-kids text-gray-600 animate-pulse">
                  AI正在为你准备{difficulty === Difficulty.ADVANCED ? '更具挑战性的' : ''}练习题...
                </p>
              </div>
            ) : (
              <QuizEngine 
                questions={questions} 
                onComplete={handleBack} 
                onReset={() => startQuiz(selectedTopic!)}
              />
            )}
          </div>
        )}
      </main>

      {/* Footer Decoration */}
      <footer className="mt-20 py-10 text-center opacity-30 select-none">
         <div className="flex justify-center gap-10 text-5xl">
            <span>🦁</span><span>🚀</span><span>🎈</span><span>🎨</span><span>🍦</span>
         </div>
      </footer>
    </div>
  );
};

export default App;
