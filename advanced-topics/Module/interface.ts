
export interface EntryTest {
    isPassed:boolean,
    TotalMarks:number,
    obtainedMarks:number,
}

export interface Student {
    firstName: string,
    lastName: string,
    email:string,
    id:number,
    isOnsiteAllowed:boolean
    RollNo:number;
    entryTest:EntryTest;
}

