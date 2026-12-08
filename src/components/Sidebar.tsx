import React from 'react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  isLoggedIn: boolean;
  onLogin: () => void;
  onLogout: () => void;
  isAdmin: boolean;
  onToggleAdmin: () => void;
  isDark: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onClose,
  isLoggedIn,
  onLogin,
  onLogout,
  isAdmin,
  onToggleAdmin,
  isDark,
}) => {
  const userName = isAdmin ? 'Mykola' : 'Dimon';

  return (
    <>
      {/* Затемнення фону (Backdrop) */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Бічна панель (Drawer) */}
      <aside
        className={`fixed top-0 left-0 bottom-0 z-50 w-80 max-w-[85vw] flex flex-col justify-between p-6 shadow-2xl transition-transform duration-300 ease-in-out border-r-2 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } ${
          isDark
            ? 'bg-slate-950 border-slate-800 text-slate-100'
            : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        <div className="space-y-6">
          {/* ВЕРХНЯ ЧАСТИНА: ПРОФІЛЬ КОРИСТУВАЧА */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className={`text-xs font-mono font-bold tracking-wider uppercase ${
                isDark ? 'text-slate-500' : 'text-slate-400'
              }`}>
                Кабінет учня
              </span>
              <button
                onClick={onClose}
                className={`p-1.5 rounded-lg transition-colors ${
                  isDark
                    ? 'hover:bg-slate-800 text-slate-400 hover:text-white'
                    : 'hover:bg-slate-100 text-slate-500 hover:text-slate-900'
                }`}
                title="Закрити меню"
              >
                ✕
              </button>
            </div>

            {isLoggedIn ? (
              <div className={`flex items-center justify-between gap-3 p-3.5 rounded-2xl border transition-colors ${
                isDark
                  ? 'bg-slate-900/70 border-slate-800 text-white'
                  : 'bg-slate-50 border-slate-200/80 text-slate-900 shadow-sm'
              }`}>
                <div className="flex items-center gap-3">
                  {/* Аватарка */}
                  <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-cyan-600 to-indigo-600 p-0.5 flex items-center justify-center shadow-sm">
                    <div className={`w-full h-full rounded-full flex items-center justify-center ${
                      isDark ? 'bg-slate-950 text-cyan-400' : 'bg-white text-cyan-600'
                    }`}>
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                      </svg>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 font-black text-base">
                      <span className={isDark ? 'text-white' : 'text-slate-900'}>{userName}</span>
                      {isAdmin && (
                        <span
                          className={`px-1.5 py-0.5 rounded text-[10px] font-black border inline-flex items-center gap-0.5 ${
                            isDark
                              ? 'bg-rose-500/20 text-rose-400 border-rose-500/40'
                              : 'bg-rose-50 text-rose-600 border-rose-300'
                          }`}
                          title="Адміністратор системи"
                        >
                          🛡️ ADMIN
                        </span>
                      )}
                    </div>
                    <span className={`text-xs block font-mono ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}>
                      {isAdmin ? 'Статус: Викладач' : 'Статус: Студент'}
                    </span>
                  </div>
                </div>

                {/* Кнопка виходу */}
                <button
                  onClick={onLogout}
                  className={`p-2 rounded-xl text-xs font-bold transition-colors ${
                    isDark
                      ? 'text-slate-400 hover:text-rose-400 hover:bg-rose-500/10'
                      : 'text-slate-400 hover:text-rose-600 hover:bg-rose-50'
                  }`}
                  title="Вийти з акаунту"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                </button>
              </div>
            ) : (
              <button
                onClick={onLogin}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-black text-sm transition-all shadow-lg shadow-cyan-600/20 flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
                Увійти в акаунт
              </button>
            )}
          </div>

          {/* РОЗДІЛЮВАЛЬНА ЛІНІЯ */}
          <hr className={`border-t ${isDark ? 'border-slate-800' : 'border-slate-200'}`} />

          {/* РОЗДІЛ КУРСІВ */}
          <div className="space-y-4">
            <div>
              <span className={`text-[10px] font-mono uppercase tracking-wider block font-bold ${
                isDark ? 'text-slate-500' : 'text-slate-400'
              }`}>
                Розділ курсу
              </span>
              <h3 className={`text-xl md:text-2xl font-black tracking-tight mt-0.5 ${
                isDark ? 'text-slate-100' : 'text-slate-900'
              }`}>
                Математична логіка
              </h3>
            </div>

            {/* Активний курс «Машина Тюрінга» */}
            <div className="space-y-1.5">
              <button
                onClick={onClose}
                className={`w-full text-left px-4 py-3 rounded-2xl border-2 flex items-center justify-between transition-all select-none ${
                  isDark
                    ? 'bg-cyan-950/40 border-cyan-500/70 shadow-lg shadow-cyan-950/60'
                    : 'bg-cyan-50/90 border-cyan-500 text-slate-900 shadow-sm'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">⚙️</span>
                  <span className={`font-black text-base tracking-wide ${
                    isDark ? 'text-white' : 'text-slate-900'
                  }`}>
                    Машина Тюрінга
                  </span>
                </div>
                <span className={`text-[11px] px-2.5 py-0.5 rounded-full font-black ${
                  isDark
                    ? 'bg-cyan-500 text-slate-950'
                    : 'bg-cyan-600 text-white shadow-sm'
                }`}>
                  Активно
                </span>
              </button>

              {/* Неактивні курси (контрастні та читабельні) */}
              <div className={`px-4 py-2.5 text-xs font-semibold select-none flex items-center gap-2 ${
                isDark ? 'text-slate-500' : 'text-slate-400'
              }`}>
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400/60 inline-block" />
                Булева алгебра (незабаром)
              </div>
              <div className={`px-4 py-2.5 text-xs font-semibold select-none flex items-center gap-2 ${
                isDark ? 'text-slate-500' : 'text-slate-400'
              }`}>
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400/60 inline-block" />
                Теорія алгоритмів (незабаром)
              </div>
            </div>
          </div>
        </div>

        {/* НИЖНЯ ЧАСТИНА: КНОПКА АДМІНА */}
        <div className={`pt-4 border-t flex flex-col items-center justify-center ${
          isDark ? 'border-slate-800' : 'border-slate-200'
        }`}>
          <button
            onClick={onToggleAdmin}
            className={`w-full py-2.5 px-4 rounded-xl border-2 text-xs font-black transition-all flex items-center justify-center gap-2 shadow-sm ${
              isAdmin
                ? isDark
                  ? 'bg-rose-500/20 border-rose-500 text-rose-300 shadow-rose-950 animate-pulse'
                  : 'bg-rose-50 border-rose-400 text-rose-600 shadow-sm animate-pulse'
                : isDark
                ? 'bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200'
                : 'bg-slate-50 border-slate-300 text-slate-700 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <span>🛡️</span>
            <span>Режим адміна:</span>
            <span className={
              isAdmin
                ? isDark ? 'text-rose-400 font-extrabold' : 'text-rose-600 font-extrabold'
                : isDark ? 'text-slate-500' : 'text-slate-600'
            }>
              {isAdmin ? 'УВІМКНЕНО' : 'ВИМКНЕНО'}
            </span>
          </button>
        </div>
      </aside>
    </>
  );
};