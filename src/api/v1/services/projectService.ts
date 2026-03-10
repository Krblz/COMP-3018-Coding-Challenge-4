export interface Project {
    "id": number,
    "title": string,
    "description": string,
    "priority": string,
    "status": string,
    "createdAt": string
}

const urgencyBaseScore = (
    type: "critical" | "high" | "medium" | "low"
): number => {
    switch (type) {
        case "critical":
            return 50;
        case "high":
            return 30;
        case "medium":
            return 20;
        case "low":
            return 10;
        default:
            return 0;
    }
};

export const getAllProjectsService = (): Project[] => {
    return projects;
};

export const getProjectService = (id: number): Project | undefined => {
    let project = projects.find(x => x.id === id);
    return project;
};

export const getProjectUrgencyService = (id: number): any => {
    let project = projects.find(x => x.id === id);
    let urgencyScore;
    let urgencyLevel;

    if (!project) {
        return undefined;
    }

    let baseScore = urgencyBaseScore(project.priority as "critical" | "high" | "medium" | "low");

    if (project.status === "resolved") {
        urgencyScore = 0;
        urgencyLevel = "Minimal. Project resolved." 
    } 
    else {
        urgencyScore = baseScore + (projectAge[id] * 5);
        urgencyLevel = urgencyScore <= 25 ?
                            "Low urgency. Address when capacity allows.":
                        urgencyScore <= 50 ?
                            "Moderate. Schedule for attention.":
                        urgencyScore <= 75 ?
                            "High urgency. Prioritize resolution.":
                        // urgencyScore is higher than 80
                        "Critical. Immediate attention required.";
    }

    return {
        id: project.id,
        title: project.title,
        description: project.description,
        priority: project.priority,
        status: project.status,
        createdAt: project.createdAt,
        projectAge: projectAge[id],
        urgencyScore: urgencyScore,
        urgencyLevel: urgencyLevel
    }
}

export const createProjectService = (
        title: string,
        description: string,
        priority: string
    ): Project => {
    let id = projects.length + 1;
    let createdAt = new Date().toISOString();
    
    const newProject: Project = {
        id: id,
        title: title,
        description: description,
        priority: priority,
        status: "open",
        createdAt: createdAt,
    }
    projects.push(newProject)
    return newProject;
};

export const updateProjectService = (
        id: number, 
        title?: string,
        description?: string,
        priority?: string,
        status?: string,
        createdAt?: string
    ): Project | undefined => {
    let project = projects.find(x => x.id === id);

    if (!project) {
        return undefined;
    }

    if (title !== undefined) project.title = title;
    if (description !== undefined) project.description = description;
    if (priority !== undefined) project.priority = priority;
    if (status !== undefined) project.status = status;
    if (createdAt !== undefined) project.createdAt = createdAt;
    
    return project;
};

export const deleteProjectService = (id: number): boolean => {
    let projectToDelete = projects.findIndex(x => x.id === id);

    if (projectToDelete === -1) {
        return false;
    }

    projects.splice(projectToDelete, 1)
    return true;
}