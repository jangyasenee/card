export default function Triangle() {
    return (
        <div className="min-h-screen flex justify-center items-center">
            <div className="flex flex-col gap-10">
                <div className="border-t-60 border-t-transparent border-b-60 border-b-transparent border-l-80 border-l-green-900"></div>
                <div className="border-l-60 border-l-transparent border-r-60 border-r-transparent border-b-80 border-b-black"></div>
                <div className="border-l-60 border-l-transparent border-r-60 border-r-transparent border-t-80 border-t-sky-300"></div>
                <div className=" border-t-60 border-t-transparent border-b-60 border-b-transparent border-r-80 border-r-yellow-600"></div>
            </div>
        </div>
    )
}