import { useRef } from 'react';
import { ReactFlowProvider } from '@xyflow/react';
import { TopBar } from '@/components/layout/TopBar';
import { LeftRail } from '@/components/layout/LeftRail';
import { Canvas } from '@/components/canvas/Canvas';
import { RightPanel } from '@/components/inspector/RightPanel';
import { useAppStore } from '@/store/appStore';
import { cn } from '@/lib/utils';
import { X } from 'lucide-react';

export default function App() {
  const fitViewRef = useRef<(() => void) | null>(null);
  const { isMobilePanelOpen, setIsMobilePanelOpen } = useAppStore();

  return (
    <ReactFlowProvider>
      <div className="flex flex-col h-screen bg-[#0f1117] overflow-hidden">
        <TopBar onFitView={() => fitViewRef.current?.()} />
        <div className="flex flex-1 overflow-hidden">
          <LeftRail />
          <div className="flex-1 overflow-hidden flex flex-col">
            <Canvas fitViewRef={fitViewRef} />
          </div>

          {/* Desktop sidebar */}
          <div className="hidden lg:flex w-64 border-l border-[#2a2f45] bg-[#1a1d27] flex-col overflow-hidden shrink-0">
            <RightPanel />
          </div>

          {/* Mobile drawer overlay */}
          {isMobilePanelOpen && (
            <div
              className="lg:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsMobilePanelOpen(false)}
            />
          )}
          <div
            className={cn(
              'lg:hidden fixed right-0 top-0 h-full z-50 w-72 bg-[#1a1d27] border-l border-[#2a2f45] flex flex-col transition-transform duration-300',
              isMobilePanelOpen ? 'translate-x-0' : 'translate-x-full'
            )}
          >
            <div className="flex items-center justify-between px-3 py-2 border-b border-[#2a2f45]">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Panel</span>
              <button
                onClick={() => setIsMobilePanelOpen(false)}
                className="text-slate-500 hover:text-slate-300 transition-colors"
              >
                <X size={14} />
              </button>
            </div>
            <div className="flex-1 overflow-hidden">
              <RightPanel />
            </div>
          </div>
        </div>
      </div>
    </ReactFlowProvider>
  );
}
