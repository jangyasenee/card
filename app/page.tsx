"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import background from "@/public/images/7990.jpg";
import Password from "@/components/Password";
import Triangle from "@/components/Triangle";
import Counter from "@/components/Counter";
import Card from "@/components/Card";
import BgColor from "@/components/BgColor";
import Timer from "@/components/Timer";
import CharCounter from "@/components/CharCounter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Otp from "@/components/Otp";
import Input from "@/components/Input";
import Form from "@/components/Form";
import AuthInput from "@/components/AuthInput";
import { useState } from "react";

const Page: React.FC = () => {
  const username = "jagii";
  const age = 23;
  // const email = "jagii@gmail.com";

  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [contact, setContact] = useState<string>();

  const [number, SetNumber] = useState<string>();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Name :", name);
    console.log("Email :", email);
    console.log("Contact Number :", contact);
  };

  const router = useRouter();
  return (
    <div className="font-jagii">
      <Navbar />
      <button onClick={() => router.push("/about")}>submit</button>
      <Link href={"/about"}> Hi</Link>
      <div className="relative">
        <Image
          src={background}
          alt="back-graound"
          width={100}
          height={100}
          className="size-96"
        />
        <p className="absolute top-0 left-0 font-jagii">Gayatree</p>
      </div>

      <Triangle />
      <Counter />
      <Password />
      <Card />
      <BgColor />
      <Timer />
      <CharCounter />

      <Otp />

      <Input name={username} age={age} email={email} />
      <Form />

      <div className=" min-h-screen  flex items-center justify-center bg-white">
        <form
          onSubmit={handleSubmit}
          className=" w-[30%] h-96 shadow-xl border rounded-lg flex flex-col items-center bg-blue-200 justify-center space-y-5"
        >
          <AuthInput
            label="Name"
            type="text"
            name="name"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <AuthInput
            label="Email"
            type="email"
            name="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <AuthInput
            label="Contact Number"
            type="number"
            name="contact"
            placeholder="Enter your number"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
          />
          <button
            type="submit"
            className="px-3 py-3 w-24 text-white bg-green-500 rounded-md cursor-pointer"
          >
            Submit
          </button>
        </form>
      </div>

      <Footer />
    </div>
  );
};

export default Page;
