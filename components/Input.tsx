interface Childprops {
  name: string;
  age: number;
  email: string;
}

const ChildComponent: React.FC<Childprops> = ({ name, age, email }) => {
  return (
    <div className="min-h-screen flex justify-center items-center flex-col">
      <div className="w-[25%] h-64 flex flex-col justify-center items-center bg-amber-200 rounded-lg shadow-md text-2xl gap-3">
        <p>Name:{name}</p>
        <p>Age:{age}</p>
        <p>Email:{email}</p>
      </div>
    </div>
  );
};
export default ChildComponent;
