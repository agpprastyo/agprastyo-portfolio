import { useState } from 'react';
import ProjectCard from './ProjectCard';
import { LayoutGrid, Table, ExternalLink, Github, Store, Layers, FileCode, Terminal, Code2 } from 'lucide-react';
import { PROJECTS } from '../data/projects';

const CATEGORY_ICONS = {
    All: Layers,
    TypeScript: FileCode,
    Go: Terminal,
};

const Projects = () => {
    const projects = PROJECTS;
    const categories = ['All', ...new Set(projects.map(p => p.category))];
    const [activeFilter, setActiveFilter] = useState('All');
    const [viewMode, setViewMode] = useState('gallery'); // 'gallery' | 'database'

    const filtered = activeFilter === 'All'
        ? projects
        : projects.filter(p => p.category === activeFilter);

    return (
        <div className="min-w-0 space-y-[var(--density-stack)] pt-[var(--density-space-6)]">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <h2 className="text-[length:var(--density-text-h2)] font-bold text-foreground">Projects</h2>

                {/* View Switcher: Gallery vs Table Database (Notion Style) */}
                <div
                    role="tablist"
                    aria-label="Project view mode"
                    className="flex items-center gap-1 p-0.5 rounded-lg border border-border/60 bg-secondary/40 self-start sm:self-auto text-xs font-medium"
                >
                    <button
                        type="button"
                        role="tab"
                        aria-selected={viewMode === 'gallery'}
                        aria-label="Gallery View"
                        title="Gallery View"
                        onClick={() => setViewMode('gallery')}
                        className={`inline-flex items-center justify-center px-2.5 py-1 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                            viewMode === 'gallery'
                                ? 'bg-background text-foreground shadow-xs font-semibold'
                                : 'text-muted-foreground hover:text-foreground'
                        }`}
                    >
                        <LayoutGrid className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
                        <span
                            className={`grid transition-[grid-template-columns,opacity] duration-200 ease-out motion-reduce:transition-none sm:grid-cols-[1fr] sm:opacity-100 ${
                                viewMode === 'gallery'
                                    ? 'grid-cols-[1fr] opacity-100'
                                    : 'grid-cols-[0fr] opacity-0'
                            }`}
                        >
                            <span className="overflow-hidden whitespace-nowrap">
                                <span className="pl-1.5">Gallery</span>
                            </span>
                        </span>
                    </button>
                    <button
                        type="button"
                        role="tab"
                        aria-selected={viewMode === 'database'}
                        aria-label="Database / Table View"
                        title="Database / Table View"
                        onClick={() => setViewMode('database')}
                        className={`inline-flex items-center justify-center px-2.5 py-1 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                            viewMode === 'database'
                                ? 'bg-background text-foreground shadow-xs font-semibold'
                                : 'text-muted-foreground hover:text-foreground'
                        }`}
                    >
                        <Table className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
                        <span
                            className={`grid transition-[grid-template-columns,opacity] duration-200 ease-out motion-reduce:transition-none sm:grid-cols-[1fr] sm:opacity-100 ${
                                viewMode === 'database'
                                    ? 'grid-cols-[1fr] opacity-100'
                                    : 'grid-cols-[0fr] opacity-0'
                            }`}
                        >
                            <span className="overflow-hidden whitespace-nowrap">
                                <span className="pl-1.5">Database</span>
                            </span>
                        </span>
                    </button>
                </div>
            </div>

            {/* Notion Database View Category Tabs — icon-only inactive + expanding active label on mobile, full labels on sm+ */}
            <div
                role="tablist"
                aria-label="Project categories"
                className="flex flex-nowrap overflow-x-auto no-scrollbar items-center gap-1 border-b border-border/50 pb-1.5"
            >
                {categories.map(cat => {
                    const count = cat === 'All' ? projects.length : projects.filter(p => p.category === cat).length;
                    const isActive = activeFilter === cat;
                    const CategoryIcon = CATEGORY_ICONS[cat] || Code2;
                    return (
                        <button
                            key={cat}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            aria-label={`${cat} (${count})`}
                            title={`${cat} (${count})`}
                            onClick={() => setActiveFilter(cat)}
                            className={`flex-shrink-0 px-2.5 sm:px-3 py-1.5 text-xs font-medium rounded-md transition-colors inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                                isActive
                                    ? 'bg-secondary text-foreground font-semibold'
                                    : 'text-muted-foreground hover:bg-secondary/50 hover:text-foreground'
                            }`}
                        >
                            <CategoryIcon className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
                            <span
                                className={`grid transition-[grid-template-columns,opacity] duration-200 ease-out motion-reduce:transition-none sm:grid-cols-[1fr] sm:opacity-100 ${
                                    isActive
                                        ? 'grid-cols-[1fr] opacity-100'
                                        : 'grid-cols-[0fr] opacity-0'
                                }`}
                            >
                                <span className="overflow-hidden whitespace-nowrap">
                                    <span className="inline-flex items-center gap-1.5 pl-1.5">
                                        <span>{cat}</span>
                                        <span className="font-mono text-[10px] text-muted-foreground/70">({count})</span>
                                    </span>
                                </span>
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* View Render */}
            {viewMode === 'gallery' ? (
                /* Notion Gallery Grid View */
                <div className="grid grid-cols-1 gap-[var(--density-grid-gap)] min-w-0">
                    {filtered.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            ) : (
                /* Notion Table / Database View */
                <div className="rounded-lg border border-border/60 bg-background overflow-x-auto shadow-sm max-w-full">
                    <table className="w-full text-left text-xs font-mono border-collapse min-w-[650px]">
                        <thead>
                            <tr className="border-b border-border/60 bg-secondary/30 text-muted-foreground">
                                <th className="py-2.5 px-4 font-semibold uppercase tracking-wider text-[11px] font-sans">Project Name</th>
                                <th className="py-2.5 px-4 font-semibold uppercase tracking-wider text-[11px] font-sans">Category</th>
                                <th className="py-2.5 px-4 font-semibold uppercase tracking-wider text-[11px] font-sans">Key Architecture</th>
                                <th className="py-2.5 px-4 font-semibold uppercase tracking-wider text-[11px] font-sans">Stack</th>
                                <th className="py-2.5 px-4 font-semibold uppercase tracking-wider text-[11px] font-sans text-right">Links</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border/40 text-foreground">
                            {filtered.map((proj) => {
                                const Icon = proj.iconType === "store" ? Store : proj.iconType === "layers" ? Layers : FileCode;
                                return (
                                    <tr key={proj.id} className="hover:bg-secondary/30 transition-colors">
                                        <td className="py-3 px-4 font-sans font-medium text-sm">
                                            <span className="flex items-center gap-2">
                                                <Icon className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                                                <span>
                                                    {proj.name}
                                                    <span className="block text-[11px] font-normal text-muted-foreground">{proj.subtitle}</span>
                                                </span>
                                            </span>
                                        </td>
                                        <td className="py-3 px-4">
                                            <span className="px-2 py-0.5 rounded bg-secondary text-foreground text-[11px]">
                                                {proj.category}
                                            </span>
                                        </td>
                                        <td className="py-3 px-4 text-muted-foreground font-sans text-xs max-w-xs truncate" title={proj.architecture?.name}>
                                            {proj.architecture?.name || "-"}
                                        </td>
                                        <td className="py-3 px-4">
                                            <div className="flex flex-wrap gap-1 max-w-[200px]">
                                                {proj.stack.slice(0, 3).map((s) => (
                                                    <span key={s} className="px-1.5 py-0.5 rounded bg-muted/60 text-[10px] text-muted-foreground">
                                                        {s}
                                                    </span>
                                                ))}
                                                {proj.stack.length > 3 && (
                                                    <span className="text-[10px] text-muted-foreground self-center">+{proj.stack.length - 3}</span>
                                                )}
                                            </div>
                                        </td>
                                        <td className="py-3 px-4 text-right">
                                            <div className="inline-flex items-center gap-2">
                                                {proj.githubUrl && (
                                                    <a
                                                        href={proj.githubUrl}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="p-1 hover:bg-secondary rounded text-muted-foreground hover:text-foreground"
                                                        title="GitHub"
                                                    >
                                                        <Github className="w-3.5 h-3.5" />
                                                    </a>
                                                )}
                                                {proj.demoUrl && (
                                                    <a
                                                        href={proj.demoUrl}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="p-1 hover:bg-secondary rounded text-muted-foreground hover:text-foreground"
                                                        title="Live Demo"
                                                    >
                                                        <ExternalLink className="w-3.5 h-3.5" />
                                                    </a>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};
export default Projects;
