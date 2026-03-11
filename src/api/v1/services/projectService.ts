/**
 * Project Properties Interface
 */
export interface Projects {
    id: number;
    name: string;
    status: string;
    createdAt: string;
}

/**
 * Project List
 */
export const projectList: Projects[] = [
    {
        "id": 1,
        "name": "Website Redesign",
        "status": "active",
        "createdAt": "2025-01-10T10:00:00.000Z"
    },
    {
        "id": 2,
        "name": "Mobile App v2",
        "status": "planning",
        "createdAt": "2025-01-08T10:00:00.000Z"
    },
    {
        "id": 3,
        "name": "API Migration",
        "status": "active",
        "createdAt": "2025-01-05T10:00:00.000Z"
    },
    {
        "id": 4,
        "name": "Security Audit",
        "status": "completed",
        "createdAt": "2025-01-03T10:00:00.000Z"
    }
]


export const getAllProjectsService = (): Projects[] => {
    return projectList;
};

export const getProjectService = (id: number): Projects | null => {
    return projectList.find(project => project.id === id) || null;
};

export const createProjectService = (
        name: string,
        status: string
    ): Projects => {
    let id = projectList.length + 1;
    let createdAt = new Date().toISOString();
    
    const newProject: Projects = {
        id: id,
        name: name,
        status: status,
        createdAt: createdAt,
    }
    projectList.push(newProject)
    return newProject;
};

export const updateProjectService = (
        id: number,
        name: string,
        status: string
    ): Projects | undefined => {
    let project = projectList.find(x => x.id === id);

    if (!project) {
        return undefined;
    }

    if (name !== undefined) project.name = name;
    if (status !== undefined) project.status = status;
    
    return project;
};

export const deleteProjectService = (id: number): boolean => {
    let projectToDelete = projectList.findIndex(x => x.id === id);

    if (projectToDelete === -1) {
        return false;
    }

    projectList.splice(projectToDelete, 1)
    return true;
}