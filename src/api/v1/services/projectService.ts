/**
 * Project Properties Interface
 */
export interface ProjectsProperties {
    id: number;
    name: string;
    status: string;
    createdAt: string;
}

/**
 * Project List
 */
export const projectList: ProjectsProperties[] = [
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


export const getAllProjects = (): ProjectsProperties[] => {
    return projectList;
};

export const getProject = (id: number): ProjectsProperties | null => {
    return projectList.find(project => project.id === id) || null;
};

// export const createProject = (project: string): string => {
//     // Logic to add a new project to the database
//     return "Project added";
// };

// export const updateItem = (id: number, item: string): string => {
//     // Logic to update an project in the database
//     return "Project updated";
// };

// export const deleteItem = (id: number): string => {
//     // Logic to delete an project from the database
//     return "Project deleted";
// };