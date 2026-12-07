import { useState, useMemo, useEffect } from 'react';
import type { OperationMode, ThemeMode } from './types';
import { buildTuringMachine, computeTrace } from './utils/turingLogic';

import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { ControlPanel } from './components/ControlPanel';
import { TuringTable } from './components/TuringTable';
import { TestingSection } from './components/TestingSection';
import { TutorialSection } from './components/TutorialSection';
import { PracticeSection } from './components/PracticeSection';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const isDark = theme === 'dark';

  // Динамічно фарбує html та body під колір поточної теми для мобільних браузерів
  useEffect(() => {
    const bgColor = isDark ? '#020617' : '#f8fafc'; // slate-950 або slate-50
    document.documentElement.style.backgroundColor = bgColor;
    document.body.style.backgroundColor = bgColor;

    // Оновлює колір системної шторки/статус-бару на телефоні
    let metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (!metaThemeColor) {
      metaThemeColor = document.createElement('meta');
      metaThemeColor.setAttribute('name', 'theme-color');
      document.head.appendChild(metaThemeColor);
    }
    metaThemeColor.setAttribute('content', bgColor);
  }, [isDark]);

  // Стан бічного меню
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);

  // Стан користувача та адміна
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);

  const [activeTab, setActiveTab] = useState<'constructor' | 'practice'>('constructor');

  const [mode, setMode] = useState<OperationMode>('add');
  const [nInput, setNInput] = useState<string>('225');
  const [nVal, setNVal] = useState<number | null>(225);
  const [nError, setNError] = useState<string>('');

  const [xInput, setXInput] = useState<string>('727');
  const [xError, setXError] = useState<string>('');
  const [hoveredRule, setHoveredRule] = useState<{ state: string; sym: string } | null>(null);

  const [tutorialOpen, setTutorialOpen] = useState<boolean>(false);

  const tutorialMachineAdd225 = useMemo(() => buildTuringMachine(225, 'add'), []);
  const tutorialMachineSub225 = useMemo(() => buildTuringMachine(225, 'sub'), []);

  const mainMachine = useMemo(() => {
    if (!nVal || nVal <= 1 || nVal >= 9999) return null;
    return buildTuringMachine(nVal, mode);
  }, [nVal, mode]);

  const handleBuildMachine = () => {
    const val = parseInt(nInput);
    if (isNaN(val) || val <= 1 || val >= 9999) {
      setNError('Помилка: Число n повинно строго задовольняти умову 1 < n < 9999!');
      setNVal(null);
      return;
    }
    setNError('');
    setNVal(val);
    setHoveredRule(null);
  };

  const traceFrames = useMemo(() => {
    if (!mainMachine || !nVal) return null;
    const x = parseInt(xInput);
    return computeTrace(mainMachine, nVal, x, mode);
  }, [mainMachine, xInput, mode, nVal]);

  const handleXChange = (val: string) => {
    setXInput(val);
    const parsed = parseInt(val);
    if (isNaN(parsed) || parsed < 0 || parsed > 1000000) {
      setXError('x має бути в межах від 0 до 1 000 000');
    } else {
      setXError('');
    }
  };

  return (
    <div className={`min-h-screen p-4 md:p-8 font-sans transition-colors duration-200 ${
      isDark ? 'bg-slate-950 text-slate-100 selection:bg-cyan-500 selection:text-black' : 'bg-slate-50 text-slate-900 selection:bg-cyan-200 selection:text-black'
    }`}>
      {/* 0. БІЧНЕ МЕНЮ (SIDEBAR) */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        isLoggedIn={isLoggedIn}
        onLogin={() => setIsLoggedIn(true)}
        onLogout={() => setIsLoggedIn(false)}
        isAdmin={isAdmin}
        onToggleAdmin={() => setIsAdmin(!isAdmin)}
        isDark={isDark}
      />

      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* 1. ШАПКА З КНОПКОЮ БУРГЕРОМ */}
        <Header
          theme={theme}
          setTheme={setTheme}
          mode={mode}
          tutorialOpen={tutorialOpen}
          setTutorialOpen={setTutorialOpen}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onOpenSidebar={() => setSidebarOpen(true)}
        />

        {/* 2. ТУТОРІАЛ */}
        {tutorialOpen && (
          <TutorialSection
            mode={mode}
            tutorialMachineAdd={tutorialMachineAdd225}
            tutorialMachineSub={tutorialMachineSub225}
            isDark={isDark}
          />
        )}

        {/* 3. ОСНОВНИЙ ВМІСТ */}
        {activeTab === 'constructor' ? (
          <>
            <ControlPanel
              mode={mode}
              onModeChange={setMode}
              nInput={nInput}
              setNInput={setNInput}
              onBuildMachine={handleBuildMachine}
              nError={nError}
              isDark={isDark}
            />

            {mainMachine && nVal && (
              <TuringTable
                machine={mainMachine}
                nVal={nVal}
                mode={mode}
                hoveredRule={hoveredRule}
                isDark={isDark}
              />
            )}

            {mainMachine && nVal && (
              <TestingSection
                xInput={xInput}
                setXInput={handleXChange}
                xError={xError}
                traceFrames={traceFrames}
                nVal={nVal}
                mode={mode}
                hoveredRule={hoveredRule}
                setHoveredRule={setHoveredRule}
                isDark={isDark}
              />
            )}
          </>
        ) : (
          <PracticeSection isDark={isDark} isAdmin={isAdmin} />
        )}

      </div>
    </div>
  );
}