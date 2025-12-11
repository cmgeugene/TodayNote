import React, { useState, useEffect } from 'react';
import { Calendar, Plus, Trash2, Copy, Check, Key, Code, FileText, Send, AlertCircle, X } from 'lucide-react';

export default function GitHubReviewApp() {
  const [token, setToken] = useState('');
  const [showTokenInput, setShowTokenInput] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [repositories, setRepositories] = useState([{ title: '', url: '' }]);
  const [codeReview, setCodeReview] = useState('');
  const [workLog, setWorkLog] = useState('');
  const [showWorkLog, setShowWorkLog] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');
  const [urlErrors, setUrlErrors] = useState({});
  const [titleWarnings, setTitleWarnings] = useState({});

  // Load token from localStorage
  useEffect(() => {
    const savedToken = localStorage.getItem('github_token');
    if (savedToken) {
      setToken(savedToken);
    }
  }, []);

  // Save token to localStorage
  const handleTokenSave = (newToken) => {
    setToken(newToken);
    localStorage.setItem('github_token', newToken);
    setShowTokenInput(false);
  };

  const addRepository = () => {
    setRepositories([...repositories, { title: '', url: '' }]);
  };

  const removeRepository = (index) => {
    setRepositories(repositories.filter((_, i) => i !== index));
  };

  // Validate GitHub URL
  const validateGitHubUrl = (url) => {
    if (!url.trim()) return null;

    const githubPattern = /^https?:\/\/(www\.)?github\.com\/[\w-]+\/[\w.-]+\/?$/;
    if (!githubPattern.test(url.trim())) {
      return '올바른 GitHub 리포지토리 URL을 입력하세요 (예: https://github.com/username/repo)';
    }
    return null;
  };

  const updateRepository = (index, field, value) => {
    const updated = [...repositories];
    updated[index] = { ...updated[index], [field]: value };
    setRepositories(updated);

    // Validate URL
    if (field === 'url') {
      const urlError = validateGitHubUrl(value);
      setUrlErrors(prev => ({
        ...prev,
        [index]: urlError
      }));
    }

    // Check for title warning
    if (field === 'url' && value.trim() && !updated[index].title.trim()) {
      setTitleWarnings(prev => ({
        ...prev,
        [index]: '프로젝트 제목을 입력하는 것을 권장합니다'
      }));
    } else if (field === 'title' && value.trim()) {
      setTitleWarnings(prev => ({
        ...prev,
        [index]: null
      }));
    }
  };

  const executeCodeReview = async () => {
    // Clear previous error
    setError('');

    // Validate before execution
    const activeRepos = repositories.filter(r => r.url.trim());
    if (activeRepos.length === 0) {
      setError('최소 1개 이상의 리포지토리 URL을 입력해주세요.');
      return;
    }

    // Check for URL errors
    const hasUrlErrors = Object.values(urlErrors).some(err => err !== null);
    if (hasUrlErrors) {
      setError('올바르지 않은 GitHub URL이 있습니다. 수정 후 다시 시도해주세요.');
      return;
    }

    setIsLoading(true);
    setCodeReview('');
    setWorkLog('');
    setShowWorkLog(false);

    try {
      // TODO: n8n 워크플로우 API 호출
      // const response = await fetch('YOUR_N8N_WEBHOOK_URL', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({
      //     token,
      //     date: selectedDate,
      //     repositories: activeRepos
      //   })
      // });
      //
      // if (!response.ok) {
      //   throw new Error(`API 호출 실패: ${response.status} ${response.statusText}`);
      // }
      //
      // const data = await response.json();
      // setCodeReview(data.codeReview);
      // setWorkLog(data.workLog);

      // 임시 데모 데이터
      await new Promise((resolve) => setTimeout(resolve, 2000));

      const mockReview = `# 코드 리뷰 결과 (${selectedDate})

## 전체 요약
오늘은 ${activeRepos.length}개의 리포지토리에서 총 ${Math.floor(Math.random() * 10 + 5)}개의 커밋이 있었습니다.

## 주요 변경사항

### 1. 새로운 기능 추가
- 사용자 인증 시스템 개선
- API 엔드포인트 추가
- 프론트엔드 UI 개선

### 2. 버그 수정
- null pointer exception 수정
- 메모리 누수 해결
- 성능 최적화

### 3. 코드 품질
- 테스트 커버리지 증가: 75% → 82%
- ESLint 경고 해결
- 타입스크립트 타입 정의 개선

## 개선 제안
- [ ] 에러 처리 로직 추가 필요
- [ ] 주석 추가 권장
- [ ] 리팩토링 고려 대상: utils/helper.js`;

      const mockWorkLog = `[업무일지 - ${selectedDate}]

1. 주요 작업 내용
   - 사용자 인증 시스템 개선 및 보안 강화
   - REST API 엔드포인트 3개 신규 개발
   - 프론트엔드 UI/UX 개선 작업

2. 기술적 성과
   - 테스트 커버리지 7% 향상 (75% → 82%)
   - 코드 품질 개선: ESLint 경고 0건 달성
   - TypeScript 타입 안정성 강화

3. 이슈 해결
   - null pointer exception 버그 수정
   - 메모리 누수 문제 해결
   - 성능 최적화로 응답 시간 30% 단축

4. 다음 작업 계획
   - 에러 처리 로직 보완
   - 코드 문서화 작업
   - utils 모듈 리팩토링`;

      setCodeReview(mockReview);
      setWorkLog(mockWorkLog);
    } catch (err) {
      console.error('Code review error:', err);
      setError(err.message || '코드 리뷰 실행 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(workLog);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950">
      {/* Animated background pattern */}
      <div className="fixed inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(139, 92, 246, 0.1) 35px, rgba(139, 92, 246, 0.1) 70px)`,
          animation: 'slide 20s linear infinite'
        }}></div>
      </div>

      <style>{`
        @keyframes slide {
          0% { transform: translate(0, 0); }
          100% { transform: translate(70px, 70px); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        .fade-in { animation: fadeIn 0.5s ease-out; }
        .stagger-1 { animation-delay: 0.1s; opacity: 0; animation-fill-mode: forwards; }
        .stagger-2 { animation-delay: 0.2s; opacity: 0; animation-fill-mode: forwards; }
        .stagger-3 { animation-delay: 0.3s; opacity: 0; animation-fill-mode: forwards; }
      `}</style>

      <div className="relative max-w-7xl mx-auto px-6 py-8">
        {/* Header with Logo */}
        <header className="mb-12 fade-in">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-indigo-500 rounded-lg flex items-center justify-center">
                  <Code className="w-7 h-7 text-white" />
                </div>
                <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400" style={{ fontFamily: 'system-ui, -apple-system, sans-serif', letterSpacing: '-0.02em' }}>
                  Git Review AI
                </span>
              </div>
            </div>

            {/* Token Input Button */}
            <div className="relative">
              <button
                onClick={() => setShowTokenInput(!showTokenInput)}
                className="flex items-center gap-2 px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg hover:bg-slate-700/50 transition-all text-slate-300 hover:text-white"
              >
                <Key className="w-4 h-4" />
                {token ? '토큰 설정됨' : '토큰 입력'}
              </button>

              {showTokenInput && (
                <div className="absolute right-0 top-full mt-2 w-80 bg-slate-800 border border-slate-700 rounded-lg p-4 shadow-2xl z-50 fade-in">
                  <p className="text-xs text-slate-400 mb-2">
                    Private 리포지토리 접근을 위한 GitHub Personal Access Token
                  </p>
                  <input
                    type="password"
                    placeholder="ghp_..."
                    defaultValue={token}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded text-slate-200 placeholder-slate-500 focus:outline-none focus:border-violet-500 text-sm mb-2"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleTokenSave(e.target.value);
                    }}
                  />
                  <button
                    onClick={(e) => {
                      const input = e.target.parentElement.querySelector('input');
                      handleTokenSave(input.value);
                    }}
                    className="w-full px-3 py-2 bg-violet-600 hover:bg-violet-500 rounded text-white text-sm font-medium transition-colors"
                  >
                    저장
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Error Alert */}
        {error && (
          <div className="mb-6 bg-red-900/20 border border-red-800/50 rounded-lg p-4 flex items-start gap-3 fade-in">
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-red-300 text-sm">{error}</p>
            </div>
            <button
              onClick={() => setError('')}
              className="text-red-400 hover:text-red-300 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Left Section - Input */}
          <div className="space-y-4 fade-in stagger-1">
            <div className="bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 shadow-xl">
              {/* Date Selector */}
              <div className="mb-6">
                <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2">
                  <Calendar className="w-4 h-4 text-violet-400" />
                  날짜 선택
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-600 rounded-lg text-slate-200 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition-all"
                />
              </div>

              {/* Repository Inputs */}
              <div className="mb-6">
                <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2">
                  <Code className="w-4 h-4 text-violet-400" />
                  리포지토리 주소
                </label>
                <div className="space-y-3">
                  {repositories.map((repo, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex gap-2">
                        <div className="flex-1 flex gap-2">
                          <input
                            type="text"
                            value={repo.title}
                            onChange={(e) => updateRepository(index, 'title', e.target.value)}
                            placeholder="프로젝트 제목 (예: 백엔드 API)"
                            className="w-1/3 px-4 py-3 bg-slate-900/50 border border-slate-600 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition-all font-mono text-sm"
                          />
                          <input
                            type="text"
                            value={repo.url}
                            onChange={(e) => updateRepository(index, 'url', e.target.value)}
                            placeholder="https://github.com/username/repo"
                            className={`flex-1 px-4 py-3 bg-slate-900/50 border rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 transition-all font-mono text-sm ${
                              urlErrors[index]
                                ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                                : 'border-slate-600 focus:border-violet-500 focus:ring-violet-500/20'
                            }`}
                          />
                        </div>
                        {repositories.length > 1 && (
                          <button
                            onClick={() => removeRepository(index)}
                            className="px-3 py-3 bg-red-900/30 border border-red-800/50 rounded-lg hover:bg-red-900/50 transition-all text-red-400 hover:text-red-300"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>

                      {/* URL Error Message */}
                      {urlErrors[index] && (
                        <div className="flex items-start gap-2 pl-1">
                          <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                          <p className="text-red-400 text-xs">{urlErrors[index]}</p>
                        </div>
                      )}

                      {/* Title Warning Message */}
                      {titleWarnings[index] && !urlErrors[index] && (
                        <div className="flex items-start gap-2 pl-1">
                          <AlertCircle className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                          <p className="text-yellow-400 text-xs">{titleWarnings[index]}</p>
                        </div>
                      )}
                    </div>
                  ))}
                  <button
                    onClick={addRepository}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-700/30 border border-slate-600 rounded-lg hover:bg-slate-700/50 transition-all text-slate-300 hover:text-white text-sm"
                  >
                    <Plus className="w-4 h-4" />
                    리포지토리 추가
                  </button>
                </div>
              </div>

              {/* Execute Button */}
              <button
                onClick={executeCodeReview}
                disabled={isLoading || repositories.every(r => !r.url.trim())}
                className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 disabled:from-slate-700 disabled:to-slate-700 rounded-lg font-semibold text-white transition-all shadow-lg hover:shadow-violet-500/25 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full" style={{ animation: 'pulse 1s ease-in-out infinite' }}></div>
                    분석 중...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    코드리뷰 실행
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Section - Output */}
          <div className="fade-in stagger-2">
            <div className="bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 shadow-xl h-full">
              <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-200 mb-4">
                <FileText className="w-5 h-5 text-violet-400" />
                코드리뷰 결과
              </h3>
              <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-4 h-[calc(100%-3rem)] overflow-y-auto">
                {codeReview ? (
                  <pre className="text-slate-300 text-sm leading-relaxed whitespace-pre-wrap font-mono">
                    {codeReview}
                  </pre>
                ) : (
                  <p className="text-slate-500 text-sm">
                    코드리뷰 결과가 여기에 표시됩니다.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Work Log Section */}
        {codeReview && (
          <div className="fade-in stagger-3">
            <div className="flex justify-center mb-4">
              <button
                onClick={() => setShowWorkLog(!showWorkLog)}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-lg font-medium text-white transition-all shadow-lg hover:shadow-indigo-500/25"
              >
                {showWorkLog ? '업무일지 숨기기' : '업무일지 보기'}
              </button>
            </div>

            {showWorkLog && (
              <div className="bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 shadow-xl fade-in">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-200">
                    <FileText className="w-5 h-5 text-indigo-400" />
                    업무일지
                  </h3>
                  <button
                    onClick={copyToClipboard}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-700/50 hover:bg-slate-700 border border-slate-600 rounded-lg transition-all text-slate-300 hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-green-400" />
                        <span className="text-green-400">복사됨!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        클립보드에 복사
                      </>
                    )}
                  </button>
                </div>
                <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-6">
                  <pre className="text-slate-300 text-sm leading-relaxed whitespace-pre-wrap">
                    {workLog}
                  </pre>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
