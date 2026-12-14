import { useState } from 'react';
import { ArrowRight, Check, RotateCcw, X } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/heritageData';

export function QuizSection() {
  const [started, setStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [completed, setCompleted] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const selectedOption = selectedAnswers[currentQuestion.id];
  const hasAnswered = selectedOption !== undefined;
  const isCorrect = hasAnswered && selectedOption === currentQuestion.correctIndex;

  const totalScore = QUIZ_QUESTIONS.reduce((acc, q) => {
    return acc + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  const handleSelectOption = (optionIndex: number) => {
    if (hasAnswered) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex,
    }));
  };

  const handleNext = () => {
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setCompleted(true);
    }
  };

  const handleRestart = () => {
    setSelectedAnswers({});
    setCurrentIndex(0);
    setCompleted(false);
    setStarted(true);
  };

  const handleClose = () => {
    setSelectedAnswers({});
    setCurrentIndex(0);
    setCompleted(false);
    setStarted(false);
  };

  return (
    <section
      id="bilgi-testi"
      className="border-b border-[#E2DBD0] bg-[#FBF9F5] py-14 transition-colors duration-200 dark:border-[#2E2A26] dark:bg-[#1C1917] lg:py-16"
    >
      <div className="mx-auto max-w-6xl px-6">
        {!started ? (
          <div className="flex flex-col justify-between gap-6 border border-[#E2DBD0] bg-[#F7F4EE] p-6 sm:p-8 dark:border-[#2E2A26] dark:bg-[#141210] lg:flex-row lg:items-center">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-[#8B2635] dark:text-[#E07A88]">
                İsteğe Bağlı Mini Sınama · 6 Soru
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-[#1C1917] dark:text-[#F5F2EB] sm:text-3xl">
                Balıkesir Mirasını Ne Kadar Tanıyorsunuz?
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#57534E] dark:text-[#A8A29E]">
                Okuduklarınızı pekiştirmek isterseniz gelenekler, el sanatları ve yöresel mutfak
                hakkında kısa bir bilgi testine katılabilirsiniz.
              </p>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => setStarted(true)}
                className="inline-flex items-center gap-2 rounded-sm bg-[#1E3A5F] px-5 py-2.5 text-sm font-semibold text-[#FBF9F5] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#162C49] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] dark:bg-[#2B4C7E] dark:hover:bg-[#365D96]"
              >
                <span>Teste Başla</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : completed ? (
          <div className="border border-[#E2DBD0] bg-[#F7F4EE] p-6 sm:p-8 dark:border-[#2E2A26] dark:bg-[#141210]">
            <div className="flex flex-col justify-between gap-4 border-b border-[#E2DBD0] pb-6 dark:border-[#2E2A26] sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-medium tracking-widest uppercase text-[#8B2635] dark:text-[#E07A88]">
                  Test Tamamlandı
                </p>
                <h2 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F5F2EB] sm:text-3xl">
                  Sonuç:{' '}
                  <span className="tabular-nums text-[#1E3A5F] dark:text-[#93B8E4]">
                    {totalScore} / {QUIZ_QUESTIONS.length}
                  </span>{' '}
                  Doğru
                </h2>
                <p className="mt-2 max-w-xl text-sm text-[#57534E] dark:text-[#A8A29E]">
                  {totalScore >= 5
                    ? 'Balıkesir’in somut olmayan kültürel mirasına oldukça hâkimsiniz.'
                    : totalScore >= 3
                      ? 'Güzel bir başlangıç! İlgili başlıklara göz atarak ayrıntıları inceleyebilirsiniz.'
                      : 'Gelenekler ve el sanatları bölümlerini yeniden gezerek tüm detayları keşfedebilirsiniz.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-1.5 rounded-sm bg-[#1E3A5F] px-4 py-2 text-xs font-semibold text-[#FBF9F5] whitespace-nowrap shrink-0 transition-colors hover:bg-[#162C49] dark:bg-[#2B4C7E] dark:hover:bg-[#365D96]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Yeniden Çöz</span>
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="rounded-sm border border-[#D6CEBE] px-4 py-2 text-xs font-semibold text-[#1C1917] whitespace-nowrap shrink-0 transition-colors hover:bg-[#EDE8DF] dark:border-[#3D3731] dark:text-[#F5F2EB] dark:hover:bg-[#26221F]"
                >
                  Testi Kapat
                </button>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              {QUIZ_QUESTIONS.map((q, idx) => {
                const answeredIdx = selectedAnswers[q.id];
                const ok = answeredIdx === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    className="flex flex-col justify-between border border-[#E2DBD0] bg-[#FBF9F5] p-4 dark:border-[#2E2A26] dark:bg-[#1C1917]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-medium text-[#57534E] dark:text-[#A8A29E]">
                          <span className="tabular-nums">0{idx + 1}.</span> {q.topic}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 font-semibold ${
                            ok
                              ? 'text-[#14532D] dark:text-[#6EE7B7]'
                              : 'text-[#8B2635] dark:text-[#FCA5A5]'
                          }`}
                        >
                          {ok ? (
                            <>
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Doğru</span>
                            </>
                          ) : (
                            <>
                              <X className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Yanlış</span>
                            </>
                          )}
                        </span>
                      </div>
                      <p className="mt-2 text-sm font-medium text-[#1C1917] dark:text-[#F5F2EB]">
                        {q.options[q.correctIndex]}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#57534E] dark:text-[#A8A29E]">
                        {q.explanation}
                      </p>
                    </div>
                    <a
                      href={q.sectionHref}
                      className="mt-3 inline-block text-xs font-semibold text-[#1E3A5F] hover:underline dark:text-[#93B8E4]"
                    >
                      İlgili bölüme git →
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="border border-[#E2DBD0] bg-[#F7F4EE] p-6 sm:p-8 dark:border-[#2E2A26] dark:bg-[#141210]">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2DBD0] pb-4 dark:border-[#2E2A26]">
              <div className="flex items-center gap-2 text-xs text-[#57534E] dark:text-[#A8A29E]">
                <span className="font-semibold text-[#8B2635] dark:text-[#E07A88]">
                  Soru <span className="tabular-nums">{currentIndex + 1}</span> /{' '}
                  <span className="tabular-nums">{QUIZ_QUESTIONS.length}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span>{currentQuestion.topic}</span>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="text-xs font-medium text-[#57534E] hover:text-[#1C1917] dark:text-[#A8A29E] dark:hover:text-[#F5F2EB]"
              >
                Kapat
              </button>
            </div>

            <h3 className="mt-5 max-w-3xl font-serif text-xl font-semibold leading-snug text-[#1C1917] dark:text-[#F5F2EB] sm:text-2xl">
              {currentQuestion.question}
            </h3>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {currentQuestion.options.map((option, idx) => {
                const isSelected = selectedOption === idx;
                const isRightOption = idx === currentQuestion.correctIndex;

                let stateClasses =
                  'border-[#E2DBD0] bg-[#FBF9F5] text-[#1C1917] hover:border-[#1E3A5F] dark:border-[#2E2A26] dark:bg-[#1C1917] dark:text-[#F5F2EB] dark:hover:border-[#93B8E4]';

                if (hasAnswered) {
                  if (isRightOption) {
                    stateClasses =
                      'border-[#14532D] bg-[#ECFDF5] text-[#14532D] dark:border-[#34D399] dark:bg-[#064E3B]/40 dark:text-[#A7F3D0]';
                  } else if (isSelected) {
                    stateClasses =
                      'border-[#8B2635] bg-[#FEF2F2] text-[#8B2635] dark:border-[#F87171] dark:bg-[#7F1D1D]/35 dark:text-[#FECACA]';
                  } else {
                    stateClasses =
                      'border-[#E2DBD0] bg-[#FBF9F5]/60 text-[#78716C] dark:border-[#2E2A26] dark:bg-[#1C1917]/50 dark:text-[#78716C]';
                  }
                }

                return (
                  <button
                    key={option}
                    type="button"
                    disabled={hasAnswered}
                    onClick={() => handleSelectOption(idx)}
                    className={`flex items-center justify-between gap-3 border p-4 text-left text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${stateClasses}`}
                  >
                    <span className="flex items-start gap-3">
                      <span className="font-serif text-xs font-semibold tabular-nums opacity-75">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      <span>{option}</span>
                    </span>

                    {hasAnswered && isRightOption && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold shrink-0">
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Doğru</span>
                      </span>
                    )}
                    {hasAnswered && isSelected && !isRightOption && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold shrink-0">
                        <X className="h-4 w-4" aria-hidden="true" />
                        <span>Yanlış</span>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {hasAnswered && (
              <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[#E2DBD0] pt-5 sm:flex-row sm:items-center dark:border-[#2E2A26]">
                <div className="max-w-2xl">
                  <p
                    className={`text-xs font-semibold uppercase tracking-wider ${
                      isCorrect
                        ? 'text-[#14532D] dark:text-[#6EE7B7]'
                        : 'text-[#8B2635] dark:text-[#FCA5A5]'
                    }`}
                  >
                    {isCorrect ? 'Doğru Yanıt — Bilgi Notu' : 'Bilgi Notu'}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#44403C] dark:text-[#D6D3CD]">
                    {currentQuestion.explanation}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#1E3A5F] px-5 py-2.5 text-xs font-semibold text-[#FBF9F5] whitespace-nowrap shrink-0 transition-colors hover:bg-[#162C49] dark:bg-[#2B4C7E] dark:hover:bg-[#365D96]"
                >
                  <span>
                    {currentIndex < QUIZ_QUESTIONS.length - 1 ? 'Sonraki Soru' : 'Sonucu Gör'}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
