import { useEffect, useMemo, useState } from 'react';
import TalentSidebar from '../../components/talent/TalentSidebar';
import AvailableTasksList from '../../components/talent/AvailableTasksList';
import MyTasksList from '../../components/talent/MyTasksList';
import { fetchAvailableTasks, fetchMyTasks } from '../../api/talent';
import { useAuth } from '../../context/useAuth';

const completedStatuses = ['Approved'];
const activeStatuses = ['Claimed', 'Submitted'];

const TalentDashboard = () => {
  const { user } = useAuth();
  const [availableTasks, setAvailableTasks] = useState([]);
  const [myTasks, setMyTasks] = useState([]);
  const [error, setError] = useState(null);

  const loadAvailable = async () => {
    try { const { data } = await fetchAvailableTasks(); setAvailableTasks(data); }
    catch { setError('Failed to load available tasks'); }
  };

  const loadMyTasks = async () => {
    try { const { data } = await fetchMyTasks(); setMyTasks(data); }
    catch { setError('Failed to load your tasks'); }
  };

  useEffect(() => {
    const loadInitialData = async () => {
      await Promise.all([loadAvailable(), loadMyTasks()]);
    };
    loadInitialData();
  }, []);
  const handleRefresh = () => { loadAvailable(); loadMyTasks(); };

  const stats = useMemo(() => {
    const completed = myTasks.filter((task) => completedStatuses.includes(task.status)).length;
    const active = myTasks.filter((task) => activeStatuses.includes(task.status)).length;
    const underReview = myTasks.filter((task) => task.status === 'Submitted').length;
    const completionRate = myTasks.length ? Math.round((completed / myTasks.length) * 100) : 0;
    const earned = completed * 250;

    return { completed, active, underReview, completionRate, earned };
  }, [myTasks]);

  const firstName = user?.name?.split(' ')[0] || 'there';

  return (
    <div className="flex min-h-screen" style={{ background: 'var(--theme-bg-dark)' }}>
      <TalentSidebar />

      <main className="ml-[220px] flex-1 px-8 py-8" style={{ maxWidth: 'calc(100vw - 220px)' }}>
        <section className="talent-command-hero page-section">
          <div className="talent-command-copy">
            <p className="talent-command-kicker">Talent Command Center</p>
            <h1>Welcome back, {firstName}</h1>
            <p>Track current workload, review progress, and keep every active task moving through the pipeline.</p>
          </div>

          <div className="talent-progress-ring" style={{ '--progress': `${stats.completionRate * 3.6}deg` }}>
            <div>
              <strong>{stats.completionRate}%</strong>
              <span>Complete</span>
            </div>
          </div>

          <div className="talent-stat-grid">
            <div className="talent-stat-card">
              <span>Active Tasks</span>
              <strong>{stats.active}</strong>
            </div>
            <div className="talent-stat-card">
              <span>Under Review</span>
              <strong>{stats.underReview}</strong>
            </div>
            <div className="talent-stat-card">
              <span>Completed</span>
              <strong>{stats.completed}</strong>
            </div>
            <div className="talent-stat-card">
              <span>Total Earned</span>
              <strong>${stats.earned.toLocaleString()}</strong>
            </div>
          </div>
        </section>

        {error && (
          <p className="text-[13px] mb-4 px-4 py-3 rounded-lg"
            style={{ color: '#F87171', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)' }}>
            {error}
          </p>
        )}

        <section className="mb-7 page-section">
          <div className="talent-section-header">
            <div>
              <p>Current Workload</p>
              <h2>Active Tasks Timeline</h2>
            </div>
            <span>{myTasks.length} assigned</span>
          </div>
          <MyTasksList tasks={myTasks} onRefresh={handleRefresh} />
        </section>

        <section className="mb-7 page-section">
          <div className="talent-section-header compact">
            <div>
              <p>Opportunity Queue</p>
              <h2>Available Tasks</h2>
            </div>
            <span>{availableTasks.length} open</span>
          </div>
          <AvailableTasksList tasks={availableTasks} onClaimed={handleRefresh} />
        </section>
      </main>
    </div>
  );
};

export default TalentDashboard;