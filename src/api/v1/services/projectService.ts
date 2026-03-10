/**
 * Project Properties Interface
 */
export interface ProjectsProperties {
    id: number;
    name: string;
    date: string;
    capacity: number;
    registrationCount: number;
}

/**
 * Project List
 */
export const projectList: ProjectsProperties[] = [
    {
        id: 1,
        name: "Tech Conference 2025",
        date: "	2025-03-15T09:00:00.000Z",
        capacity: 200,
        registrationCount: 185
    },
    {
        id: 2,
        name: "Startup Pitch Night",
        date: "2025-02-20T18:00:00.000Z",
        capacity: 50,
        registrationCount: 12
    },
    {
        id: 3,
        name: "Web Dev Workshop",
        date: "2025-02-10T10:00:00.000Z",
        capacity: 30,
        registrationCount: 30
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