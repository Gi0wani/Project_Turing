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
  // Визначаємо ім'я користувача за умовою: для адміна Mykola, інакше Dimon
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
              <span className="text-xs font-mono font-bold tracking-wider uppercase text-slate-500">
                Кабінет учня
              </span>
              <button
                onClick={onClose}
                className="p-1 rounded-lg hover:bg-slate-800/40 text-slate-400 hover:text-white transition-colors"
                title="Закрити меню"
              >
                ✕
              </button>
            </div>

            {isLoggedIn ? (
              <div className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-slate-900/60 border border-slate-800">
                <div className="flex items-center gap-3">
                  {/* Стандартна іконка людини */}
                  <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-cyan-600 to-indigo-600 p-0.5 flex items-center justify-center shadow">
                    <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-cyan-400">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                      </svg>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 font-black text-base">
                      <span>{userName}</span>
                      {isAdmin && (
                        <span
                          className="px-1.5 py-0.2 rounded text-[10px] font-black bg-rose-500/20 text-rose-400 border border-rose-500/40 inline-flex items-center gap-0.5"
                          title="Адміністратор системи"
                        >
                          🛡️ ADMIN
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-slate-400 block font-mono">
                      {isAdmin ? 'Статус: Викладач' : 'Статус: Студент'}
                    </span>
                  </div>
                </div>

                {/* Кнопка виходу */}
                <button
                  onClick={onLogout}
                  className="p-2 rounded-xl text-xs font-bold text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                  title="Вийти з акаунту"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                </button>
              </div>
            ) : (
              /* Стан, коли користувач вийшов з акаунту */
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
          <hr className={`border-t-2 ${isDark ? 'border-slate-800' : 'border-slate-200'}`} />

          {/* РОЗДІЛ КУРСІВ */}
          <div className="space-y-4">
            {/* Великий не тактильний напис */}
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block">
                Розділ курсу
              </span>
              <h3 className="text-xl md:text-2xl font-black text-slate-200 tracking-tight mt-0.5">
                Математична логіка
              </h3>
            </div>

            {/* Напис для переходу на курс (повноцінний білий колір, жирний шрифт) */}
            <div className="space-y-1">
              <button
                onClick={onClose}
                className="w-full text-left px-4 py-3 rounded-xl bg-cyan-600/20 border-2 border-cyan-500/60 shadow-lg shadow-cyan-950 flex items-center justify-between group transition-all"
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-xl">⚙️</span>
                  <span className="text-white font-black text-base tracking-wide">
                    Машина Тюрінга
                  </span>
                </div>
                <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-500 text-slate-950 font-black">
                  Активно
                </span>
              </button>

              {/* Плейсхолдери для наступних глав (демонструє повноцінність платформи) */}
              <div className="opacity-40 px-4 py-2 text-xs font-semibold text-slate-400 select-none">
                • Булева алгебра (незабаром)
              </div>
              <div className="opacity-40 px-4 py-2 text-xs font-semibold text-slate-400 select-none">
                • Теорія алгоритмів (незабаром)
              </div>
            </div>
          </div>
        </div>

        {/* НИЖНЯ ЧАСТИНА: КНОПКА АДМІНА ПОСЕРЕДИНІ */}
        <div className="pt-4 border-t border-slate-800/80 flex flex-col items-center justify-center">
          <button
            onClick={onToggleAdmin}
            className={`w-full py-2.5 px-4 rounded-xl border-2 text-xs font-black transition-all flex items-center justify-center gap-2 shadow-lg ${
              isAdmin
                ? 'bg-rose-500/20 border-rose-500 text-rose-300 shadow-rose-950 animate-pulse'
                : isDark
                ? 'bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200'
                : 'bg-slate-100 border-slate-300 text-slate-600 hover:text-slate-900'
            }`}
          >
            <span>🛡️</span>
            <span>Режим адміна:</span>
            <span className={isAdmin ? 'text-rose-400 font-extrabold' : 'text-slate-500'}>
              {isAdmin ? 'УВІМКНЕНО' : 'ВИМКНЕНО'}
            </span>
          </button>
        </div>
      </aside>
    </>
  );
};