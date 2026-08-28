import React from 'react';
import { 
  CheckCircle2, 
  Clock, 
  User, 
  AlertCircle, 
  ArrowRight, 
  Tag, 
  Plus,
  Zap
} from 'lucide-react';
import { useOfficeKit } from '../../context/OfficeKitContext';

export const TaskKanban = () => {
  const { activeMeeting, updateTaskStatus } = useOfficeKit();
  const tasks = activeMeeting.actionItems || [];

  const columns = [
    { id: 'todo', title: 'To Do', color: 'border-slate-700 bg-slate-900/40 text-slate-300' },
    { id: 'in-progress', title: 'In Progress', color: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-300' },
    { id: 'done', title: 'Completed', color: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300' },
  ];

  const handleMoveStatus = (taskId, currentStatus) => {
    let nextStatus = 'todo';
    if (currentStatus === 'todo') nextStatus = 'in-progress';
    else if (currentStatus === 'in-progress') nextStatus = 'done';
    else if (currentStatus === 'done') nextStatus = 'todo';

    updateTaskStatus(taskId, nextStatus);
  };

  return (
    <div className="flex flex-col h-full bg-[#0D1322] rounded-2xl border border-slate-800 shadow-xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900/90 border-b border-slate-800 text-xs">
        <div className="flex items-center gap-2">
          <div className="p-1 rounded-lg bg-emerald-500/20 text-emerald-400">
            <CheckCircle2 className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-100 flex items-center gap-2">
              Action Items Kanban
              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-slate-800 text-slate-400">
                {tasks.length} Live Tasks
              </span>
            </h3>
          </div>
        </div>

        <span className="text-[10px] font-mono text-slate-400">
          Auto-Extracted via Snapdragon NPU
        </span>
      </div>

      {/* Kanban Board Grid */}
      <div className="flex-1 p-4 overflow-x-auto overflow-y-auto bg-[#0A0E1A] grid grid-cols-3 gap-3">
        {columns.map((col) => {
          const colTasks = tasks.filter(t => (t.status || 'todo') === col.id);

          return (
            <div
              key={col.id}
              className={`flex flex-col rounded-xl border p-3 ${col.color}`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider font-mono">
                  {col.title} ({colTasks.length})
                </span>
              </div>

              <div className="flex-1 space-y-2 overflow-y-auto pr-1">
                {colTasks.length === 0 ? (
                  <div className="p-4 text-center text-[11px] text-slate-500 font-mono italic">
                    No tasks in {col.title}
                  </div>
                ) : (
                  colTasks.map((task) => (
                    <div
                      key={task.id}
                      onClick={() => handleMoveStatus(task.id, task.status || 'todo')}
                      className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-iqoo-orange/60 shadow-md cursor-pointer transition-all duration-150 space-y-2 group"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-xs font-medium text-slate-200 group-hover:text-white leading-snug">
                          {task.task}
                        </p>
                        <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded uppercase flex-shrink-0 font-mono ${
                          task.priority === 'high' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {task.priority}
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono pt-1 border-t border-slate-800/80">
                        <span className="flex items-center gap-1 text-cyan-400">
                          <User className="w-2.5 h-2.5" /> @{task.assignee}
                        </span>
                        <div className="flex items-center gap-1 text-amber-300">
                          <Clock className="w-2.5 h-2.5" />
                          <span>{task.deadline}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-end text-[9px] text-slate-500 group-hover:text-iqoo-orange transition-colors">
                        <span>Click to advance column</span>
                        <ArrowRight className="w-2.5 h-2.5 ml-1" />
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
