import student from "./data"

getAllStudent = () => {
    const result2 = student.filter ((x) => !x.isOnsiteAllowed===true);
return student;}

export const getOnsiteStudents = () => {
    const result = abc.filter((student) => student.isOnsiteAllowed)
    return result;
}

