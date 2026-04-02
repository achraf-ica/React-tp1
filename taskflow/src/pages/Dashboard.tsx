import { useState, useEffect } from 'react';
import { useAuth } from '../features/auth/AuthContext';
import api from '../api/axios';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import MainContent from '../components/MainContent';
import ProjectForm from '../components/ProjectForm';
import styles from './Dashboard.module.css';
interface Project { id: string; name: string; color: string; }
interface Column { id: string; title: string; tasks: string[]; }
export default function Dashboard() {
 const { state: authState, dispatch } = useAuth();
 const [sidebarOpen, setSidebarOpen] = useState(true);
 const [projects, setProjects] = useState<Project[]>([]);
 const [columns, setColumns] = useState<Column[]>([]);
 const [loading, setLoading] = useState(true);
 const [showForm, setShowForm] = useState(false);
 // GET — charger les données au montage
 useEffect(() => {
  async function fetchData() {
    try {
      const [projRes, colRes] = await Promise.all([
        api.get('/projects'),
        api.get('/columns'),
      ]);
      setProjects(projRes.data);
      setColumns(colRes.data);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  } 
  fetchData();
}, []);
 // POST — ajouter un projet
 async function addProject(name: string, color: string) {
 const { data } = await api.post('/projects', { name, color });
 setProjects(prev => [...prev, data]);
 }
 //PUT
async function renameProject(project: Project) {
  const newName = prompt('Nouveau nom :', project.name);
  if (!newName || newName.trim() === '' || newName === project.name) return;
  
  const { data } = await api.put('/projects/' + project.id, { ...project, name: newName });
  setProjects(prev => prev.map(p => p.id === project.id ? data : p));
}

// DELETE 
async function deleteProject(id: string): Promise<void> {
  if (!confirm('Êtes-vous sûr ?')) return;
  
  await api.delete('/projects/' + id);
  setProjects(prev => prev.filter(p => p.id !== id));
}


 if (loading) return <div className={styles.loading}>Chargement...</div>;
 return (
 <div className={styles.layout}>
 <Header
 title="TaskFlow"
 onMenuClick={() => setSidebarOpen(p => !p)}
 userName={authState.user?.name}
 onLogout={() => dispatch({ type: 'LOGOUT' })}
 />
 <div className={styles.body}>
 <Sidebar projects={projects} isOpen={sidebarOpen} onRename={renameProject}
  onDelete={deleteProject} />
 <div className={styles.content}>
 <div className={styles.toolbar}>
 {!showForm ? (
 <button className={styles.addBtn}
 onClick={() => setShowForm(true)}>
 + Nouveau projet
 </button>
 ) : (
 <ProjectForm
 submitLabel="Créer"
 onSubmit={(name, color) => {
 addProject(name, color);
 setShowForm(false);
 }}
 onCancel={() => setShowForm(false)}
 />
 )}
 </div>
 <MainContent columns={columns} />
 </div>
 </div>
 </div>
 );
}
