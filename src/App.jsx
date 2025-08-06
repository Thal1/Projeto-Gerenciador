import { useState } from "react";
import ProjectForm from './components/ProjectForm';
import ProjectList from './components/ProjectList';
import SearchBar from './components/SearchBar';

function App() {

  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState('');

  const handleAddProject = (project) => {
    setProjects([...projects, project]);
  };

  const filteredProjects = projects.filter(p =>
  p.title.toLowerCase().includes(search.toLowerCase()) ||
  p.theme.toLowerCase().includes(search.toLocaleLowerCase())
  );

  return (
    <div className="p-4">
      <h1>Gerenciador de Projetos Empresariais</h1>
      <SearchBar search={search} setSearch={setSearch} />
      <ProjectForm onAdd={handleAddProject} />
      <ProjectList projects={filteredProjects} />
      </div>
  );

}

export default App;