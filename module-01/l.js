"use strict";
//Organized in Arrow Object form
const student = [
    {
        firstName: 'ali',
        lastName: 'Zaid',
        email: 'ali@gmail.com',
        id: 1,
        isOnsiteAllowed: true,
        RollNo: 2001,
        entryTest: {
            isPassed: true,
            TotalMarks: 25,
            obtainedMarks: 24
        }
    },
    {
        firstName: 'zaid',
        lastName: 'Harisa',
        email: 'zaid@gmail.com',
        id: 2,
        isOnsiteAllowed: true,
        RollNo: 2002,
        entryTest: {
            isPassed: true,
            TotalMarks: 25,
            obtainedMarks: 25
        }
    },
    {
        firstName: 'Fizza',
        lastName: 'Ali',
        email: 'Fizza@gmail.com',
        id: 3,
        isOnsiteAllowed: true,
        RollNo: 2003,
        entryTest: {
            isPassed: true,
            TotalMarks: 25,
            obtainedMarks: 23
        }
    },
    {
        firstName: 'Maryam',
        lastName: 'Imran',
        email: 'Maryam@gmail.com',
        id: 4,
        isOnsiteAllowed: true,
        RollNo: 2004,
        entryTest: {
            isPassed: true,
            TotalMarks: 25,
            obtainedMarks: 23
        }
    },
    {
        firstName: 'Manahil',
        lastName: 'rauf',
        email: 'Manahil@gmail.com',
        id: 5,
        isOnsiteAllowed: false,
        RollNo: 2005,
        entryTest: {
            isPassed: false,
            TotalMarks: 25,
            obtainedMarks: 18
        }
    }
];
const getAllStudents = () => {
    return student;
};
// console.log(getAllStudents());
const getOnsiteStudents = () => {
    const result = student.filter((x) => x.isOnsiteAllowed === true);
    return result;
};
const onsiteStudent = getOnsiteStudents();
console.log('onsiteStudent', onsiteStudent);
const getOnlineeStudents = () => {
    const result2 = student.filter((x) => !x.isOnsiteAllowed === true);
    return result2;
};
const offlineStudent = getOnlineeStudents();
console.log('OFFLINE STUDENTS:', offlineStudent);
