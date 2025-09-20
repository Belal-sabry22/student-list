export interface Student {
    id: number;
    fullName: string;
    age: string;
    email: string;
    class: string;
}

export const data: Student[] = [{
    id: 1,
    fullName: 'John Doe',
    age: "20",
    email: 'john.doe@example.com',
    class: 'MBA'
}]