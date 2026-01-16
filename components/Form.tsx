type Gender = "male" | "female" | "other";

interface StudentCardProps {
  name: string;
  age: number;
  gender: Gender;
}

const students: StudentCardProps[] = [
  { name: "Jagii", age: 23, gender: "female" },
  { name: "Gayatree", age: 24, gender: "female" },
  { name: "Little", age: 17, gender: "male" },
  { name: "Jyoti", age: 28, gender: "male" },
  { name: "Sona", age: 15, gender: "female" },
];

const Form = () => {
  const StudentCard = ({ name, age, gender }: StudentCardProps) => {
    return (
      <div className="border rounded-lg shadow-md p-4 w-52 m-2 bg-white">
        <h3 className="text-lg font-semibold mb-2">{name}</h3>
        <p className="text-gray-700">Age: {age}</p>
        <p className="text-gray-700">Gender: {gender}</p>
        <p className="mt-2 font-medium">
          Status :
          <span className={age >= 18 ? "text-green-600" : "text-red-600"}>
            {age >= 18 ? "Eligible to give Vote" : "Not eligible to give vote"}
          </span>
        </p>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 flex  justify-center items-center p-8">
      {students.map((student, index) => (
        <StudentCard
          key={index}
          name={student.name}
          age={student.age}
          gender={student.gender}
        />
      ))}
    </div>
  );
};

export default Form;

// const selectedStudent = students[0];

// return (
//   <div className="min-h-screen bg-gray-100 flex justify-center items-center p-8">
//     <StudentCard
//       name={selectedStudent.name}
//       age={selectedStudent.age}
//       gender={selectedStudent.gender}
//     />
//   </div>
// );
